import type { ServeTeamSocialLinks, ServeTeamSocialPlatform } from "@/lib/serve/types";

export const SERVE_TEAM_SOCIAL_PLATFORMS: ServeTeamSocialPlatform[] = [
  "website",
  "instagram",
  "facebook",
  "youtube",
  "linkedin",
  "x",
  "tiktok",
  "whatsapp",
];

export const SERVE_TEAM_SOCIAL_LABELS: Record<ServeTeamSocialPlatform, string> = {
  website: "Website",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  x: "X",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
};

export function parseServeTeamSocialLinks(value: unknown): ServeTeamSocialLinks | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;

  const links: ServeTeamSocialLinks = {};
  for (const platform of SERVE_TEAM_SOCIAL_PLATFORMS) {
    const rawUrl = (value as Record<string, unknown>)[platform];
    if (rawUrl == null || rawUrl === "") continue;
    if (typeof rawUrl !== "string" || rawUrl.trim().length > 500) return null;

    try {
      const url = new URL(rawUrl.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      links[platform] = url.toString();
    } catch {
      return null;
    }
  }

  return links;
}
