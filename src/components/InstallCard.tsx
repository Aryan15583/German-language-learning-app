import { CheckCircle2, Download, Smartphone, MoreVertical, RefreshCw, Share, SquarePlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useInstall } from "../web/install";
import { APK_URL, applyWebUpdate, checkWebUpdate, latestAndroidBuild, type WebUpdate } from "../web/appUpdate";
import { isNativeApp, nativeAppBuild, nativeInstallUpdate } from "../web/native";
import { Button, Card } from "./ui";

/** Profile → "Download the app": one button where the browser allows it, simple steps where it doesn't. */
export function InstallCard() {
  const { canPrompt, installed, platform, install } = useInstall();
  const [note, setNote] = useState("");
  if (isNativeApp()) return null; // inside the Android app there's nothing to install

  return (
    <Card className="mt-4">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
        <Download size={20} className="text-plum" /> Download the app
      </h2>
      {installed ? (
        <>
          <p className="flex items-center gap-2 text-good">
            <CheckCircle2 size={18} /> Installed — you’re using the app. 💞
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <UpdateButton />
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-muted">Put Zwei Herzen on your home screen: its own icon, full screen, and it works offline. Free — no app store needed.</p>
          {canPrompt ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                size="lg"
                onClick={async () => {
                  const r = await install();
                  setNote(r === "accepted" ? "Installed! Look for the ♡ icon on your home screen." : r === "dismissed" ? "No problem — you can install it any time." : "");
                }}
              >
                <Download size={20} /> Download the app
              </Button>
              <UpdateButton />
            </div>
          ) : platform === "ios" ? (
            <ol className="mt-3 flex flex-col gap-2 text-ink">
              <Step n={1}>
                Open this page in <b>Safari</b>.
              </Step>
              <Step n={2}>
                Tap <Share size={16} className="inline text-plum" /> <b>Share</b> at the bottom.
              </Step>
              <Step n={3}>
                Tap <SquarePlus size={16} className="inline text-plum" /> <b>Add to Home Screen</b>, then <b>Add</b>.
              </Step>
            </ol>
          ) : platform === "android" ? (
            <ol className="mt-3 flex flex-col gap-2 text-ink">
              <Step n={1}>
                Open this page in <b>Chrome</b>.
              </Step>
              <Step n={2}>
                Tap <MoreVertical size={16} className="inline text-plum" /> (top right).
              </Step>
              <Step n={3}>
                Tap <b>Install app</b> (or <b>Add to Home screen</b>).
              </Step>
            </ol>
          ) : (
            <ol className="mt-3 flex flex-col gap-2 text-ink">
              <Step n={1}>
                Open this page in <b>Chrome</b> or <b>Edge</b>.
              </Step>
              <Step n={2}>
                Click the <Download size={16} className="inline text-plum" /> <b>install</b> icon at the right end of the address bar.
              </Step>
              <Step n={3}>
                Click <b>Install</b>. It opens in its own window.
              </Step>
            </ol>
          )}
          {canPrompt ? null : (
            <div className="mt-3 flex flex-wrap gap-2">
              <UpdateButton />
            </div>
          )}
          {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
        </>
      )}
    </Card>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-plum text-sm font-bold text-white">{n}</span>
      <span className="pt-0.5">{children}</span>
    </li>
  );
}

/**
 * The Android app: a separate, real app (everything built in, no Chrome needed).
 * Website on Android phones: download it once. Inside the app: it updates itself.
 */
export function AndroidAppCard() {
  const { platform } = useInstall();
  const [published, setPublished] = useState(false);
  useEffect(() => {
    if (platform !== "android" || isNativeApp()) return;
    let alive = true;
    latestAndroidBuild().then((b) => alive && setPublished(b !== null));
    return () => {
      alive = false;
    };
  }, [platform]);
  if (isNativeApp()) return <NativeAppCard />;
  if (platform !== "android" || !published) return null;
  return (
    <Card className="mt-4">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
        <Smartphone size={20} className="text-plum" /> Also available: the Android app
      </h2>
      <p className="text-sm text-muted">A real app with everything built in — same account, same chats. The website keeps working too.</p>
      <Button size="lg" variant="soft" className="mt-3" href={APK_URL}>
        <Download size={20} /> Get the Android app
      </Button>
      <ol className="mt-4 flex flex-col gap-2 text-sm text-ink">
        <Step n={1}>
          Open <b>zwei-herzen.apk</b> when it has downloaded.
        </Step>
        <Step n={2}>
          If Android asks, allow <b>“Install unknown apps”</b> once.
        </Step>
        <Step n={3}>
          Tap <b>Install</b>, then <b>Open</b>, and log in. After that it updates itself (Me → Check for updates).
        </Step>
      </ol>
    </Card>
  );
}

/** Inside the Android app: its build, and updates downloaded and installed from inside the app. */
function NativeAppCard() {
  const [mine, setMine] = useState<number | null>(null);
  const [latest, setLatest] = useState<number | null | "checking">("checking");
  const [progress, setProgress] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const check = () => {
    setLatest("checking");
    setNote("");
    latestAndroidBuild().then(setLatest);
  };
  useEffect(() => {
    nativeAppBuild().then(setMine).catch(() => {});
    latestAndroidBuild().then(setLatest);
  }, []);
  const newer = typeof latest === "number" && mine !== null && latest > mine;
  const update = async () => {
    setNote("");
    setProgress(0);
    try {
      const r = await nativeInstallUpdate(APK_URL, (p) => setProgress(p));
      if (r === "permission") setNote("Switch on “Allow from this source” for Zwei Herzen, come back, and tap Update again.");
      else setNote("Tap Update in Android’s window. Your chats and progress stay.");
    } catch {
      setNote("The update couldn’t be downloaded. Check your internet and try again.");
    }
    setProgress(null);
  };
  return (
    <Card className="mt-4">
      <p className="flex items-center gap-2 font-semibold text-good">
        <CheckCircle2 size={18} /> You’re using the Zwei Herzen app. 💞
      </p>
      <p className="mt-1 text-sm text-muted">Same account and chats as the website{mine !== null ? ` · App build ${mine}` : ""}.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {progress !== null ? (
          <Button size="md" disabled>
            <RefreshCw size={16} className="animate-spin" /> Downloading… {progress >= 0 ? `${progress}%` : ""}
          </Button>
        ) : newer ? (
          <Button size="md" onClick={update}>
            <Download size={18} /> Update now (build {latest})
          </Button>
        ) : (
          <Button size="md" variant="soft" onClick={check} disabled={latest === "checking"}>
            <RefreshCw size={16} className={latest === "checking" ? "animate-spin" : ""} />
            {latest === "checking" ? "Checking for updates…" : latest === null ? "Couldn’t check — try again" : "Up to date ✓ · Check again"}
          </Button>
        )}
      </div>
      {note ? <p className="mt-2 text-xs text-muted">{note}</p> : null}
    </Card>
  );
}

/** Website / installed web app: is a newer version out? One tap gets it (saved data stays). */
export function UpdateButton() {
  const [state, setState] = useState<WebUpdate | "checking" | "updating">("checking");
  const check = () => {
    setState("checking");
    checkWebUpdate().then(setState);
  };
  useEffect(() => {
    let alive = true;
    checkWebUpdate().then((s) => alive && setState(s));
    return () => {
      alive = false;
    };
  }, []);
  if (state === "new" || state === "updating")
    return (
      <Button
        size="md"
        disabled={state === "updating"}
        onClick={() => {
          setState("updating");
          applyWebUpdate();
        }}
      >
        <RefreshCw size={16} className={state === "updating" ? "animate-spin" : ""} /> {state === "updating" ? "Updating…" : "Update available — update now"}
      </Button>
    );
  return (
    <Button size="md" variant="ghost" className="ring-1 ring-inset ring-rose-soft/60" onClick={check} disabled={state === "checking"}>
      <RefreshCw size={16} className={state === "checking" ? "animate-spin" : ""} />
      {state === "checking" ? "Checking for updates…" : state === "offline" ? "Offline — check again" : "Up to date ✓ · Check again"}
    </Button>
  );
}
