/**
 * Social platforms creators can list, and how a handle or pasted link becomes the
 * creator's real profile URL, so companies can open their page in one click.
 */
export const SOCIAL_PLATFORMS = [
  { name: "TikTok", domains: ["tiktok.com"], build: (h: string) => `https://www.tiktok.com/@${h}` },
  { name: "Instagram", domains: ["instagram.com"], build: (h: string) => `https://www.instagram.com/${h}` },
  { name: "X", domains: ["x.com", "twitter.com"], build: (h: string) => `https://x.com/${h}` },
  { name: "YouTube", domains: ["youtube.com", "youtu.be"], build: (h: string) => `https://www.youtube.com/@${h}` },
  { name: "Facebook", domains: ["facebook.com", "fb.com"], build: (h: string) => `https://www.facebook.com/${h}` },
  { name: "Threads", domains: ["threads.com", "threads.net"], build: (h: string) => `https://www.threads.com/@${h}` },
] as const;

export const PLATFORM_NAMES = SOCIAL_PLATFORMS.map((p) => p.name);

const HANDLE = /^[A-Za-z0-9._-]{1,60}$/;

/**
 * Turns what the creator typed (a handle like "@amina" or a full link) into a profile URL
 * on that platform. Returns null when it isn't a valid handle or a link to that platform.
 */
export function socialUrl(platform: string, value: string): string | null {
  const p = SOCIAL_PLATFORMS.find((x) => x.name === platform);
  const v = value.trim();
  if (!p || !v) return null;

  const looksLikeLink = /^https?:\/\//i.test(v) || p.domains.some((d) => v.toLowerCase().replace(/^www\./, "").startsWith(d));
  if (looksLikeLink) {
    try {
      const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
      const host = url.hostname.toLowerCase().replace(/^(www|m|mobile)\./, "");
      if (!p.domains.some((d) => host === d || host.endsWith(`.${d}`))) return null;
      if (url.pathname.replace(/\/+$/, "") === "" && !url.search) return null; // just the home page
      url.protocol = "https:";
      return url.toString();
    } catch {
      return null;
    }
  }

  const handle = v.replace(/^@/, "");
  return HANDLE.test(handle) ? p.build(handle) : null;
}

/** Short label for showing a social account, e.g. "@amina". */
export function socialLabel(value: string) {
  const v = value.trim();
  if (/^https?:\/\//i.test(v) || v.includes("/")) {
    try {
      const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
      const last = url.pathname.split("/").filter(Boolean).pop();
      if (!last || last.endsWith(".php")) return "View profile";
      return last.startsWith("@") ? last : `@${last}`;
    } catch {
      return v;
    }
  }
  return v.startsWith("@") ? v : `@${v}`;
}

export const SOCIAL_HELP = "Your @handle or a link to your profile.";
export const SOCIAL_ERROR = (platform: string) => `Enter your ${platform} @handle or a link to your ${platform} profile.`;
