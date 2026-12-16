import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { timelessTouchCeramicsCaseStudySummary } from "./_lib/case-study-summary";
import { timelessTouchLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(timelessTouchCeramicsCaseStudySummary);

export default function TimelessTouchCeramicsCaseStudyPage() {
  return <LightCaseStudyPage study={timelessTouchLight} />;
}
