// Sends a custom event to Google Tag Manager. Never pass names, emails or other
// personal data as parameters.
export function track(name, params) {
  if (typeof window !== "undefined") window.dataLayer?.push({ event: name, ...params });
}
