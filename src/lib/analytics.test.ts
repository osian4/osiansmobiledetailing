import { beforeEach, describe, expect, it, vi } from "vitest";

const controls = vi.hoisted(() => ({ analytics: false, advertising: false, changed: () => {} }));
vi.mock("./consent", () => ({
  canTrack: vi.fn(async (purpose: string) => purpose === "analytics" ? controls.analytics : controls.advertising),
  applySignals: vi.fn(),
  onConsentChange: vi.fn((listener: () => void) => { controls.changed = listener; return () => {}; }),
}));
const append = vi.fn();
const reload = vi.fn();
const settle = async () => { await new Promise(resolve => setTimeout(resolve, 0)); };
beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  controls.analytics = false;
  controls.advertising = false;
  vi.stubGlobal("window", { dataLayer: [], gtag: vi.fn() });
  vi.stubGlobal("document", { cookie: "", head: { appendChild: append }, createElement: () => ({}) });
  vi.stubGlobal("location", { hostname: "localhost", reload });
});
describe("GTM replacement", () => {
  it("does not load before consent", async () => {
    (await import("./analytics")).startAnalyticsConsent();
    await settle();
    expect(append).not.toHaveBeenCalled();
  });
  it("does not treat analytics acceptance as advertising acceptance", async () => {
    controls.analytics = true;
    (await import("./analytics")).startAnalyticsConsent();
    await settle();
    expect(append).not.toHaveBeenCalled();
  });
  it("loads the requested container once after both permissions", async () => {
    controls.analytics = controls.advertising = true;
    (await import("./analytics")).startAnalyticsConsent();
    await settle();
    controls.changed();
    await settle();
    expect(append).toHaveBeenCalledTimes(1);
    expect(append.mock.calls[0]?.[0].src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-5MR24VJK");
    expect((window as unknown as { dataLayer?: unknown[] }).dataLayer).toContainEqual(
      expect.objectContaining({ event: "gtm.js" }),
    );
  });
  it("unloads executed tags by refreshing when permission is withdrawn", async () => {
    controls.analytics = controls.advertising = true;
    (await import("./analytics")).startAnalyticsConsent();
    await settle();
    controls.advertising = false;
    controls.changed();
    await settle();
    expect(reload).toHaveBeenCalledTimes(1);
  });
});