import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { convoFlowCaseStudySummary } from "./_lib/case-study-summary";
import { convoFlowLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(convoFlowCaseStudySummary);

export default function ConvoFlowCaseStudyPage() {
  return <LightCaseStudyPage study={convoFlowLight} />;
}
