package app.zweiherzen.android;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Updates the app from inside the app (no Play Store, no browser): downloads the newest
 * zwei-herzen.apk from the app's GitHub release and opens Android's installer.
 * Android only installs it if it is signed with the same key as this app.
 */
@CapacitorPlugin(name = "ZhUpdater")
public class UpdaterPlugin extends Plugin {

    // Only our own release file can be installed.
    private static final String ALLOWED = "https://github.com/Aryan15583/German-language-learning-app/releases/download/android/";
    private static final long MAX_BYTES = 200L * 1024 * 1024;

    @PluginMethod
    public void install(PluginCall call) {
        String url = call.getString("url", "");
        if (!url.startsWith(ALLOWED) || !url.endsWith(".apk")) {
            call.reject("Not an update for this app");
            return;
        }
        // Android 8+: the app needs the "Install unknown apps" switch once.
        if (Build.VERSION.SDK_INT >= 26 && !getContext().getPackageManager().canRequestPackageInstalls()) {
            Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getContext().getPackageName()));
            settings.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(settings);
            JSObject r = new JSObject();
            r.put("needsPermission", true);
            call.resolve(r);
            return;
        }
        new Thread(() -> {
            try {
                File dir = new File(getContext().getCacheDir(), "updates");
                if (!dir.exists() && !dir.mkdirs()) throw new Exception("No space for the update");
                File apk = new File(dir, "zwei-herzen.apk");
                download(url, apk);
                Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
                Intent install = new Intent(Intent.ACTION_VIEW);
                install.setDataAndType(uri, "application/vnd.android.package-archive");
                install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(install);
                JSObject r = new JSObject();
                r.put("started", true);
                call.resolve(r);
            } catch (Exception e) {
                call.reject("The update couldn't be downloaded. Check your internet and try again.", e);
            }
        }).start();
    }

    private void download(String address, File out) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection();
        c.setInstanceFollowRedirects(true); // GitHub redirects to its file server (https → https)
        c.setConnectTimeout(20000);
        c.setReadTimeout(30000);
        int code = c.getResponseCode();
        if (code != 200) throw new Exception("HTTP " + code);
        if (!c.getURL().getProtocol().equals("https")) throw new Exception("Not secure");
        long total = c.getContentLengthLong();
        if (total > MAX_BYTES) throw new Exception("Too big");
        long done = 0;
        int lastPct = -1;
        try (InputStream in = c.getInputStream(); FileOutputStream fo = new FileOutputStream(out)) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                done += n;
                if (done > MAX_BYTES) throw new Exception("Too big");
                fo.write(buf, 0, n);
                int pct = total > 0 ? (int) (done * 100 / total) : -1;
                if (pct != lastPct) {
                    lastPct = pct;
                    JSObject p = new JSObject();
                    p.put("percent", pct);
                    notifyListeners("progress", p);
                }
            }
        } finally {
            c.disconnect();
        }
    }
}
