import type { MetadataRoute } from "next";
import { ANSWER_ENGINE_CRAWLERS, BLOCKED_CRAWLERS, MODEL_TRAINING_CRAWLERS_ALLOWED } from "@/lib/ai-crawlers";
import { SITE_URL } from "@/lib/site-config";

const PRIVATE_PATHS = ["/concepts"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      ...[...ANSWER_ENGINE_CRAWLERS, ...MODEL_TRAINING_CRAWLERS_ALLOWED].map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
      ...BLOCKED_CRAWLERS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
