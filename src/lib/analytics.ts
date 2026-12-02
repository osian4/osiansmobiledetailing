import { applySignals, canTrack, onConsentChange } from "./consent";

const CONTAINER_ID = "GTM-5MR24VJK";
type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let started = false;
let version = 0;

function clearGoogleCookies() {
  const domains = location.hostname.split(".");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_") && !name.startsWith("_gcl_")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (let i = 0; i < domains.length - 1; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domains.slice(i).join(".")}`;
    }
  }
}

export function startAnalyticsConsent() {
  const sync = async () => {
    const current = ++version;
    // The container's contents are not verified, so neither purpose alone permits it.
    const [analytics, advertising] = await Promise.all([canTrack("analytics"), canTrack("advertising")]);
    const allowed = analytics && advertising;
    if (current !== version) return;
    if (!allowed) {
      clearGoogleCookies();
      if (started) {
        // Removing the script cannot unload tags already executed by GTM.
        // Deny both signals immediately and reload into the saved blocked state.
        applySignals("analytics", "denied");
        applySignals("advertising", "denied");
        location.reload();
      }
      return;
    }
    if (started) return;
    started = true;
    applySignals("analytics", "granted");
    applySignals("advertising", "granted");
    const google = window as GoogleWindow;
    const gtag = google.gtag;
    gtag?.("set", "developer_id.dZjgwMW", true);
    google.dataLayer ??= [];
    google.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.id = "google-tag-manager";
    script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER_ID}`;
    document.head.appendChild(script);
  };
  const unsubscribe = onConsentChange(() => void sync());
  void sync();
  return unsubscribe;
}