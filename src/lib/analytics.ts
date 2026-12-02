import { canTrack, onConsentChange } from "./consent";

const MEASUREMENT_ID = "G-HLXHECEMEB";
type GoogleWindow = Window & { gtag?: (...args: unknown[]) => void };
let started = false;
let version = 0;

function clearAnalyticsCookies() {
  const domains = location.hostname.split(".");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (let i = 0; i < domains.length - 1; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domains.slice(i).join(".")}`;
    }
  }
}

export function startAnalyticsConsent() {
  const sync = async () => {
    const current = ++version;
    const allowed = await canTrack("analytics");
    if (current !== version) return;
    Object.assign(window, { [`ga-disable-${MEASUREMENT_ID}`]: !allowed });
    if (!allowed) {
      clearAnalyticsCookies();
      return;
    }
    if (started) return;
    started = true;
    const gtag = (window as GoogleWindow).gtag;
    gtag?.("set", "developer_id.dZjgwMW", true);
    gtag?.("js", new Date());
    gtag?.("config", MEASUREMENT_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.id = "google-analytics-tag";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);
  };
  const unsubscribe = onConsentChange(() => void sync());
  void sync();
  return unsubscribe;
}