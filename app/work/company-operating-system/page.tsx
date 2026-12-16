import { LightCaseStudyPage } from "@/app/work/_light/case-study-page";
import { buildCaseStudyMetadata } from "@/app/work/_lib/case-study-metadata";
import { companyOperatingSystemCaseStudySummary } from "./_lib/case-study-summary";
import { companyOperatingSystemLight } from "./_lib/light-content";

export const metadata = buildCaseStudyMetadata(companyOperatingSystemCaseStudySummary);

export default function CompanyOperatingSystemCaseStudyPage() {
  return <LightCaseStudyPage study={companyOperatingSystemLight} />;
}
