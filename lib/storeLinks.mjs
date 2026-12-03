export function storeListing(value, platform) {
    const raw = value.trim();
    if (!raw) return null;
    try {
        const url = new URL(raw);
        if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
        if (platform === "apple" && url.hostname === "apps.apple.com" && /\/id\d+\/?$/.test(url.pathname)) return url.href;
        if (platform === "google" && url.hostname === "play.google.com" && url.pathname === "/store/apps/details" && url.searchParams.get("id")) return url.href;
        return null;
    } catch {
        return null;
    }
}
