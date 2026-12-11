const offices = new Map([
  ["+16095851616", "hamilton"],
  ["+12014330773", "jersey_city"],
]);

export const isSitePreview = import.meta.env.VITE_SITE_PREVIEW === "true";

export function consultationSource() {
  const source = new URLSearchParams(window.location.search).get("utm_source")?.toLowerCase();
  let remembered: string | null = null;
  try {
    remembered = window.sessionStorage.getItem("parmar-consultation-source");
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }
  if (!source && remembered) return remembered;

  let host = "";
  try {
    host = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    // Some browsers omit the referrer.
  }

  let channel: string | undefined;
  if (source === "google_maps" || source === "google_business_profile") channel = "google_maps";
  else if (source === "chatgpt" || source === "chatgpt.com" || host === "chatgpt.com" || host === "chat.openai.com") channel = "chatgpt";
  else if (source === "gemini" || source === "gemini.google.com" || host === "gemini.google.com") channel = "gemini";
  else if (source === "claude" || source === "claude.ai" || host === "claude.ai") channel = "claude";
  else if (source === "instagram" || host === "instagram.com" || host === "l.instagram.com") channel = "instagram";
  else if (source === "google" || host === "google.com" || host === "google.ca" || host === "google.co.uk") channel = "google_search";
  else if (source || (host && host !== window.location.hostname.replace(/^www\./, ""))) channel = "other_referral";

  try {
    if (channel) window.sessionStorage.setItem("parmar-consultation-source", channel);
    return channel || remembered || "direct_or_unknown";
  } catch {
    return channel || "direct_or_unknown";
  }
}

const lastTap = new Map<string, number>();

export function trackOfficeCall(event: MouseEvent) {
  if (event.defaultPrevented) return;
  const phone = event.target instanceof Element ? event.target.closest('a[href^="tel:"]') : null;
  const office = offices.get((phone?.getAttribute("href") ?? "").slice(4).replace(/[^+\d]/g, ""));
  if (!office) return;

  if (isSitePreview) {
    event.preventDefault();
    window.dispatchEvent(new Event("preview-office-call"));
    return;
  }

  const now = Date.now();
  if (now - (lastTap.get(office) ?? 0) < 10_000) return;
  lastTap.set(office, now);

  const endpoint = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!endpoint || !key) return;
  void fetch(`${endpoint}/rest/v1/rpc/record_office_call_tap`, {
    method: "POST",
    keepalive: true,
    referrerPolicy: "no-referrer",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ office_name: office, source_name: consultationSource() }),
  }).catch(() => {});
}
