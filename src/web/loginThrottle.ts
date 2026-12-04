// Slows down password guessing on this phone: after 5 wrong tries, wait 30 s; every further
// 5 wrong tries doubles it (up to 15 min). Supabase also limits sign-ins on the server per IP.
const KEY = "zh-login-fails";
const FREE_TRIES = 5;
const BASE_MS = 30_000;
const MAX_MS = 15 * 60_000;

type Fails = { n: number; until: number };

function read(): Fails {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Partial<Fails> | null;
    return { n: Number(v?.n) || 0, until: Number(v?.until) || 0 };
  } catch {
    return { n: 0, until: 0 };
  }
}
function write(f: Fails | null) {
  try {
    if (f) window.localStorage.setItem(KEY, JSON.stringify(f));
    else window.localStorage.removeItem(KEY);
  } catch {
    // storage blocked: the server-side limit still applies
  }
}

/** Seconds left before another try is allowed (0 = go ahead). */
export function loginWaitSeconds(now = Date.now()): number {
  return Math.max(0, Math.ceil((read().until - now) / 1000));
}

/** Wait time after `n` wrong tries in a row. */
export function lockoutMs(n: number): number {
  if (n < FREE_TRIES) return 0;
  const steps = Math.floor((n - FREE_TRIES) / FREE_TRIES);
  return Math.min(MAX_MS, BASE_MS * 2 ** steps);
}

export function loginFailed(now = Date.now()) {
  const n = read().n + 1;
  write({ n, until: now + lockoutMs(n) });
}

export function loginSucceeded() {
  write(null);
}
