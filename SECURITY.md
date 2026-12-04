# Security

Zwei Herzen ♡ Until Berlin is a private, personal app. This page explains how it is protected.

## How the app is built
- **No accounts, no AI, no secret API keys.** The web app is static files on Vercel, and progress lives on each device.
- **End-to-end encryption between partners.** Everything one phone sends to the other (messages, secrets, words, duel scores, progress) is encrypted on the phone with XChaCha20-Poly1305 (`@noble/ciphers`, audited, no dependencies). Only the two phones have the key.
- **Pairing by 6-character code.** Codes use letters and digits without look-alikes and expire after 24 hours. Both phones turn the code into a key with slow PBKDF2-SHA256 (200,000 rounds). The joining phone's first message carries a **fresh random 256-bit key**, which is used for everything after that, so the short code only ever protects that one message.
- **Zero-knowledge relay (optional).** For in-app delivery, encrypted messages are dropped into a Supabase "mailbox" (`supabase/migrations/0001_relay.sql`):
  - Mailbox names are SHA-256 hashes of the couple key, so they can't be guessed or listed.
  - Clients have **no table access at all**. They can only call two functions: drop a message, and read a mailbox by its exact name.
  - Inputs are validated, sending is rate-limited (30/min per mailbox), reads are paged, and messages are **deleted after 30 days**. The functions pin `search_path` so they can't be hijacked.
  - Security tests for all of this run on a real Postgres in CI. In an end-to-end test, the relay held 6 messages and none contained any readable word or name.
- **Accounts (Supabase Auth).** Each person has their own account: email and password, or Google sign-in. Passwords are handled by Supabase Auth and never stored by the app. Google sign-in tokens are removed from the address bar right after login. Google accounts lock their backup with a separate **backup passphrase**, since Google gives the app no password.
- **Zero-knowledge account backup** (`supabase/migrations/0002_accounts.sql`, `src/lib/vault.ts`):
  - Progress is encrypted on the phone with a key derived from the password (PBKDF2-SHA256, 200,000 rounds, random per-account salt) before upload. Supabase stores only ciphertext; in an end-to-end test, neither backup contained any readable word or name.
  - Row level security lets a signed-in user read, write or delete **only their own row**. Logged-out visitors have no access, and rows can't be moved to another user. Only base64url ciphertext is accepted, and deleting an account deletes its data. These rules are tested on a real Postgres in CI.
  - Signing out removes the person's data and key from that phone.
  - A forgotten password can't unlock an old backup (by design). Setting a new password re-encrypts what's on the current phone.
- **Strict validation of everything received.** Decrypted messages are checked for type, length, control characters, couple ID, timestamps, valid exam IDs and score ranges. Anything forged or tampered with is rejected with a friendly error.
- **PIN lock.** PINs are stored only as salted PBKDF2-SHA256 hashes (120,000 rounds) and checked in constant time. A forgotten PIN can't be recovered; the only way out is to reset the device's data.
- **Links fallback.** Without the relay, messages travel as links whose secret part sits after `#`, which browsers never send to any server. The app wipes it from the address bar and history after reading it.
- **No third-party scripts, trackers, fonts or analytics.** Every script and style is served from the app's own domain.
- **No raw HTML rendering.** All text (including names you type) is rendered by React as plain text, so it cannot inject scripts. There is no `eval` or `dangerouslySetInnerHTML` in the codebase.
- **Saved data is validated on load** (`migrate()` in `src/state/logic.ts`): unexpected or corrupted values fall back to safe defaults instead of crashing.
- **Crash screen** (`src/components/ErrorBoundary.tsx`): unexpected errors show a friendly retry screen rather than a blank page.

- **Chat archive on the device:** the full chat history is stored in the browser's IndexedDB on that phone only (never uploaded); signing out deletes it, and disappearing messages are removed from it when their timer ends.
- **Disappearing messages** are deleted from both phones (and from the encrypted backup at its next save) when their timer ends. The relay only ever held a scrambled copy, which it deletes automatically after 30 days.
- **Microphone stays on the device.** "Record myself" uses the browser's recorder only after you allow it, keeps the recording in memory and plays it back locally. Nothing is uploaded and no speech service is used.

## Browser security headers (`vercel.json`)
| Header | Protects against |
|---|---|
| `Content-Security-Policy` (scripts only from this site, network only to this site and Supabase, no plugins, no framing, no form posts) | Cross-site scripting and data exfiltration |
| `Strict-Transport-Security` (2 years, preload) | Downgrade to insecure HTTP |
| `X-Frame-Options: DENY`, `frame-ancestors 'none'` | Clickjacking (embedding the app in another site) |
| `X-Content-Type-Options: nosniff` | MIME-type confusion |
| `Referrer-Policy: no-referrer` | Leaking the app's URL to other sites |
| `Permissions-Policy` (camera, location, payment… all off; microphone only for this site) | Abuse of device features |
| `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy: same-origin` | Cross-origin attacks on the window and its files |
| `X-Robots-Tag: noindex` + `robots.txt` | The private app showing up in search engines |

The site is a static Next.js export built with webpack, which adds no inline scripts, so the policy needs no `unsafe-inline` for scripts. The full app was tested end to end in a browser with these exact headers applied, with no blocked content.

## Automated checks (GitHub)
- **CI** (`.github/workflows/ci.yml`): lint, typecheck, 238 tests, relay and account SQL security tests on Postgres 16, `npm audit` (fails on high/critical issues in shipped dependencies) and a production build on every push.
- **CodeQL** (`.github/workflows/codeql.yml`): GitHub's code security scanner on every push to `main`, every PR and weekly.
- **Dependabot** (`.github/dependabot.yml`): weekly pull requests for dependency updates.

## Known, accepted advisories
`npm audit` reports moderate advisories in `minimatch`/`glob` inside Jest's coverage tooling (`test-exclude`). That is a **test-only** dependency and never ships to browsers; the audit of shipped dependencies (`npm audit --omit=dev`) is clean.

## Keeping it private
- After you've both signed up, turn off **Allow new users to sign up** in Supabase (Authentication → Sign In / Providers).
The headers stop search engines from indexing the site, but anyone with the link can still open it. For a truly private link, turn on **Vercel → Project → Settings → Deployment Protection** (Vercel Authentication, or Password Protection on paid plans).

## Checklist audit (December 2026)
| Check | Status |
| --- | --- |
| API keys not in code | Only the public Supabase URL and publishable key are used in the app (meant to be public; protected by row-level security). Service keys live only in Supabase / GitHub secrets. |
| No `.env` or secret files on GitHub | Never committed. `.gitignore` also blocks `.env*`, keystores, `google-services.json` and service-account files. |
| Old secrets in git history | Whole history scanned for keys, tokens, private keys and connection strings: none found, so nothing to revoke. |
| Each user sees only their own data | Row-level security on every table; SQL tests in `supabase/tests`. Chats and media are end-to-end encrypted. |
| Passwords hashed | Supabase Auth (bcrypt). The backup is encrypted with a key derived from the password (PBKDF2-SHA256, 200k rounds); app PIN hashed with PBKDF2. |
| Input checked | Every database function validates its input; React escapes all text (no `innerHTML`). |
| XSS | Strict CSP (`script-src 'self'`, no inline scripts). |
| Login rate limit | Supabase limits sign-ins per IP; the app also waits 30 s after 5 wrong tries on a phone (doubling, up to 15 min). |
| CORS only our domain | The notify function only allows the website and the Android app. (Supabase's own API allows any origin; RLS protects it.) |
| Security headers on, debug off | CSP, HSTS (preload), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy. No source maps or debug logs in production; Android app debugging off. |
| Packages updated, old code removed | Latest patch/minor versions; shipped dependencies have 0 known vulnerabilities (`tar` pinned to a fixed version). No unused source files. |
| Uploads type and size checked | Storage bucket is private, max 50 MB, encrypted files only, 200 files/day/account, auto-deleted after 30 days. |
| Database not public | No table is readable without RLS; secrets tables have no grants. |

## Reporting
Found a problem? Open a private security advisory on the GitHub repository.
