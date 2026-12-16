import type { Metadata } from "next";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { caseStudyPath } from "./case-study-index";
import type { CaseStudySummary } from "./case-study-types";

export function buildCaseStudyMetadata(caseStudy: CaseStudySummary): Metadata {
  const path = caseStudyPath(caseStudy.slug);
  return {
    title: caseStudy.seoTitle,
    description: caseStudy.metaDescription,
    alternates: { canonical: path },
    ...buildSocialShareMetadata({
      title: `${caseStudy.seoTitle} | Falcore`,
      description: caseStudy.metaDescription,
      path,
      image: generatedShareCard(`work/${caseStudy.slug}`, `${caseStudy.seoTitle}, a Falcore case study`),
      articleDates: caseStudy.dates,
    }),
  };
}
