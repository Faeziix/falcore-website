import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { diaMariaCaseStudySummary } from "./_lib/case-study-summary";
import { diaMariaLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(diaMariaCaseStudySummary);

export default function DiaMariaCaseStudyPage() {
  return <LightCaseStudyPage study={diaMariaLight} />;
}
