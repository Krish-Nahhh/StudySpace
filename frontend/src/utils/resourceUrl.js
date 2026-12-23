export function resourceUrl(value) {
  if (typeof value !== "string") return null;
  const input = value.trim();
  if (!input || /[\\\r\n\t]/.test(input)) return null;
  const address = input.replace(/^(?:https?:)?\/\//i, "");
  if (!address || address.startsWith("/")) return null;
  try {
    const url = new URL(/^http:\/\//i.test(input) ? input : "https://" + address);
    if (url.username || url.password || !url.hostname.includes(".")) return null;
    return url.href;
  } catch {
    return null;
  }
}
