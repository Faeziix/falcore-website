import type { CaseStudySummary } from "@/app/work/_lib/case-study-types";

export const diaMariaCaseStudySummary: CaseStudySummary = {
  slug: "diamaria",
  clientName: "Dia Maria",
  seoTitle: "Dia Maria: jewelry website redesign",
  headline:
    "I redesigned Dia Maria's website and turned one raw studio shoot into a matched set of product images.",
  metaDescription:
    "I redesigned Dia Maria’s website for a high jewelry house and turned one raw studio shoot into a matched set of product images across the whole site.",
  summary: "High jewelry house",
  year: "2026",
  services: ["Web design", "Development", "Product imagery"],
  serviceSlugs: ["web-design"],
  dates: { publishedOn: "2026-10-19", updatedOn: "2026-12-16" },
  liveUrl: "https://www.diamaria.com",
  coverImage: {
    src: "/work/diamaria/thumbnail-v1.webp",
    alt: "The Dia Maria website on a laptop and a phone, resting on ivory travertine beside a fold of ivory silk",
    width: 2752,
    height: 1536,
  },
};
