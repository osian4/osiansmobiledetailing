import { beforeEach, describe, expect, it, vi } from "vitest";

const answers = new Map<string, string>();
beforeEach(() => {
  vi.resetModules();
  answers.clear();
  vi.stubGlobal("localStorage", { getItem: (key: string) => answers.get(key) ?? null, setItem: (key: string, value: string) => answers.set(key, value) });
  vi.stubGlobal("window", { consentAskEverywhere: false, gtag: vi.fn(), dispatchEvent: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn() });
  vi.stubGlobal("navigator", { globalPrivacyControl: false });
  vi.stubGlobal("location", { hostname: "www.osiansmobiledetailing.com" });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => "h=www.osiansmobiledetailing.com\nloc=GB\n" }));
});

describe("analytics consent", () => {
  it("blocks Google Analytics for UK visitors until acceptance", async () => {
    const consent = await import("./consent");
    expect(await consent.canTrack("analytics")).toBe(false);
    expect(await consent.needsAnswer(["analytics"])).toBe(true);
    consent.saveChoices({ analytics: "granted" });
    expect(await consent.canTrack("analytics")).toBe(true);
    expect(await consent.needsAnswer(["analytics"])).toBe(false);
  });
  it("rejecting and withdrawing acceptance blocks analytics", async () => {
    const consent = await import("./consent");
    consent.saveChoices({ analytics: "granted" });
    consent.saveChoices({ analytics: "denied" });
    expect(await consent.canTrack("analytics")).toBe(false);
    expect(consent.readChoice("analytics")).toBe("denied");
  });
  it("honours the browser privacy signal over stored acceptance", async () => {
    const consent = await import("./consent");
    consent.saveChoices({ analytics: "granted" });
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(await consent.canTrack("analytics")).toBe(false);
    expect(await consent.needsAnswer(["analytics"])).toBe(false);
  });
  it("blocks analytics if the region cannot be determined", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("unavailable")));
    const consent = await import("./consent");
    expect(await consent.canTrack("analytics")).toBe(false);
  });
  it("asks again after 183 days without automatically undoing a rejection", async () => {
    answers.set("cookie_consent_analytics", JSON.stringify({ choice: "denied", at: Date.now() - 183 * 86400000 }));
    const consent = await import("./consent");
    expect(await consent.needsAnswer(["analytics"])).toBe(true);
    expect(await consent.canTrack("analytics")).toBe(false);
  });
});