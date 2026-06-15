/**
 * Central site configuration. Single source of truth for URLs, naming,
 * and metadata reused across SEO tags, structured data, and the manifest.
 */
export const siteConfig = {
  name: "ScamShield",
  shortName: "ScamShield",
  url: "https://scamshield.ai",
  title: "ScamShield — The Trust Layer for the Internet",
  description:
    "ScamShield is building the trust layer for the internet. Know what's safe to trust before you click, reply, pay, invest, or share, with clear, explainable verdicts in seconds.",
  tagline: "The Trust Layer for the Internet",
  ogImage: "/opengraph-image.png",
  locale: "en_US",
  twitter: "@scamshield",
  keywords: [
    "scam detection",
    "AI trust assistant",
    "phishing protection",
    "fraud prevention",
    "online safety",
    "scam checker",
    "phishing detector",
    "email scam check",
    "fake website detector",
    "job offer scam",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
