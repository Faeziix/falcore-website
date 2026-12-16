import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { xmaAgencyCaseStudySummary } from "./_lib/case-study-summary";
import { xmaAgencyLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(xmaAgencyCaseStudySummary);

export default function XmaAgencyCaseStudyPage() {
  return <LightCaseStudyPage study={xmaAgencyLight} />;
}
