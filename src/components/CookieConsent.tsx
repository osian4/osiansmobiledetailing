import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { Cookie } from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export default function CookieConsent() {
  const { pathname } = useLocation();
  const policy = pathname === "/privacy";
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const privacySignal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const answerNeeded = await needsAnswer(["analytics", "advertising"]);
      if (active) {
        setOpen(answerNeeded);
        setAnalytics(readChoice("analytics") === "granted");
        setAdvertising(readChoice("advertising") === "granted");
      }
    };
    void refresh();
    const unsubscribe = onConsentChange(() => void refresh());
    return () => { active = false; unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const content = document.getElementById("website-content");
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    if (policy) {
      const observer = new ResizeObserver(() => {
        document.documentElement.style.setProperty("--consent-panel-height", `${panel.current?.offsetHeight ?? 0}px`);
      });
      if (panel.current) observer.observe(panel.current);
      return () => { observer.disconnect(); document.documentElement.style.removeProperty("--consent-panel-height"); };
    }
    if (content) content.inert = true;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button, a")?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); return; }
      if (event.key !== "Tab") return;
      const controls = panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => {
      if (content) content.inert = false;
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", trap);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, policy, settings]);

  const save = (acceptAnalytics: boolean, acceptAdvertising = acceptAnalytics) => {
    saveChoices({ analytics: acceptAnalytics ? "granted" : "denied", advertising: acceptAdvertising ? "granted" : "denied" });
    setOpen(false);
    setSettings(false);
  };

  return <>
    <div className="border-t border-border bg-background py-4 text-center text-sm">
      <Button variant="link" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setAdvertising(readChoice("advertising") === "granted"); setSettings(true); setOpen(true); }}>Cookie settings</Button>
      <Button variant="link" asChild><Link to="/privacy">Privacy policy</Link></Button>
    </div>
    {open && createPortal(
      <div className={policy ? "consent-policy-panel" : "consent-backdrop"}>
        <div ref={panel} role={policy ? "region" : "dialog"} aria-modal={policy ? undefined : true} aria-labelledby="consent-heading" aria-describedby="consent-description" className="consent-panel rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6">
          <Cookie className="mb-3 h-7 w-7 text-primary" aria-hidden="true" />
          <h2 id="consent-heading" className="mb-3 text-3xl tracking-normal">{settings ? "Cookie settings" : "Your privacy matters"}</h2>
          <p id="consent-description" className="text-sm leading-relaxed text-muted-foreground">We use optional analytics and advertising cookies to measure visits, behaviour and advertising results, and personalise ads. We also count visits without identifying you; accepting analytics allows us to measure clicks. This helps us improve the site and measure our advertising.</p>
          <Link to="/privacy" className="mt-2 inline-block text-sm text-primary underline underline-offset-4">Read our privacy policy</Link>
          {settings && <div className="my-4 space-y-4">
            <div className="flex items-center justify-between gap-4 border-t border-border pt-4"><div><p className="font-medium">Necessary</p><p className="text-sm text-muted-foreground">Essential website operation and your saved choice.</p></div><span className="shrink-0 text-sm text-muted-foreground">Always on</span></div>
            <div className="flex items-center justify-between gap-4"><label htmlFor="analytics-choice" className="text-sm">Analytics, provided by Google Analytics and Lovable</label><Switch id="analytics-choice" checked={!privacySignal && analytics} disabled={privacySignal} onCheckedChange={setAnalytics} /></div>
            <div className="flex items-center justify-between gap-4"><label htmlFor="advertising-choice" className="text-sm">Advertising, provided by Google</label><Switch id="advertising-choice" checked={!privacySignal && advertising} disabled={privacySignal} onCheckedChange={setAdvertising} /></div>
            {privacySignal && <p className="text-sm text-muted-foreground">Your browser’s privacy signal applies. Optional analytics and advertising are disabled.</p>}
            <Button className="w-full" onClick={() => save(!privacySignal && analytics, !privacySignal && advertising)}>Save preferences</Button>
          </div>}
          <div className="mt-5 grid grid-cols-2 gap-3"><Button onClick={() => save(false)}>Reject all</Button><Button onClick={() => save(!privacySignal)}>Accept all</Button></div>
          {!settings && <Button variant="link" className="mt-2 w-full" onClick={() => setSettings(true)}>Cookie settings</Button>}
        </div>
      </div>, document.body)}
  </>;
}