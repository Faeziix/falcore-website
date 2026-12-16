import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { sanaaOuahmaneCaseStudySummary } from "./_lib/case-study-summary";
import { sanaaOuahmaneLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(sanaaOuahmaneCaseStudySummary);

export default function SanaaOuahmaneCaseStudyPage() {
  return <LightCaseStudyPage study={sanaaOuahmaneLight} />;
}
