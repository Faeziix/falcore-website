import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { corpofinoCaseStudySummary } from "./_lib/case-study-summary";
import { corpofinoLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(corpofinoCaseStudySummary);

export default function CorpofinoCaseStudyPage() {
  return <LightCaseStudyPage study={corpofinoLight} />;
}
