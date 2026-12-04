/** @jest-environment jsdom */
import { lockoutMs, loginFailed, loginSucceeded, loginWaitSeconds } from "../loginThrottle";

describe("login throttle", () => {
  beforeEach(() => window.localStorage.clear());

  it("lets the first 4 wrong tries through, then waits 30 s, doubling", () => {
    expect([1, 2, 3, 4].map(lockoutMs)).toEqual([0, 0, 0, 0]);
    expect(lockoutMs(5)).toBe(30_000);
    expect(lockoutMs(9)).toBe(30_000);
    expect(lockoutMs(10)).toBe(60_000);
    expect(lockoutMs(15)).toBe(120_000);
    expect(lockoutMs(500)).toBe(15 * 60_000);
  });

  it("counts wrong tries and resets after a good login", () => {
    const t = 1_000_000;
    for (let i = 0; i < 4; i++) loginFailed(t);
    expect(loginWaitSeconds(t)).toBe(0);
    loginFailed(t);
    expect(loginWaitSeconds(t)).toBe(30);
    expect(loginWaitSeconds(t + 31_000)).toBe(0);
    loginSucceeded();
    loginFailed(t);
    expect(loginWaitSeconds(t)).toBe(0);
  });
});
