import type { MetadataRoute } from "next";

// Search engines are welcome. Bulk AI scrapers are not — they burn bandwidth
// on a static site and bring no visitors.
const blockedBots = [
  "GPTBot",
  "ChatGPT-User",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Bytespider",
  "PetalBot",
  "Amazonbot",
  "FacebookBot",
  "meta-externalagent",
  "Applebot-Extended",
  "ImagesiftBot",
  "Diffbot",
  "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...blockedBots.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: "https://www.lundy.work/sitemap.xml",
  };
}
