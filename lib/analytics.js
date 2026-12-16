// No-op until the visitor accepts analytics and GA4 has loaded. Never pass
// names, emails or other personal data as parameters.
export function track(name, params) {
  if (typeof window !== "undefined") window.gtag?.("event", name, params);
}
