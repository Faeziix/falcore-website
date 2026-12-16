import type { CaseStudySummary } from "@/app/work/_lib/case-study-types";

export const companyOperatingSystemCaseStudySummary: CaseStudySummary = {
  slug: "company-operating-system",
  clientName: "Company operating system",
  seoTitle: "Company operating system with AI agents",
  headline:
    "One login where a creative agency's team gets sourced answers about any client, runs every project and has AI do the work they approve.",
  metaDescription:
    "One login where an agency’s team gets sourced answers, runs every project and approves AI work, saving $30,000 a year in software subscriptions.",
  summary: "A creative and growth agency",
  year: "2026",
  services: ["Product design", "Development", "AI agents"],
  serviceSlugs: ["custom-web-applications", "ai-enablement", "systems-automations"],
  dates: { publishedOn: "2026-10-19", updatedOn: "2026-12-16" },
  team: "Me and one other developer",
  coverImage: {
    src: "/work/company-operating-system/thumbnail-v1.webp",
    alt: "A laptop on a dark desk showing the company system's AI assistant answering a question about a client campaign, with six cited sources",
    width: 2752,
    height: 1536,
  },
};
