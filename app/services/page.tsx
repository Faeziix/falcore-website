import type { Metadata } from "next";
import { SiteShell } from "@/components/site-light";
import { SERVICES } from "@/lib/data/services";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { STATIC_PAGE_DATES } from "@/lib/data/page-dates";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { breadcrumbNode, collectionPageNode } from "@/lib/structured-data/page-nodes";
import { SERVICES_INDEX_PATH, servicePath } from "./_lib/service-structured-data";
import { ServicesIndex } from "./_components/services-index";

const SERVICES_INDEX_TITLE = "Services: AI, Automation, Web Design & Web Apps";

const SERVICES_INDEX_DESCRIPTION =
  "AI enablement across every department, automations that connect your tools, websites that win inquiries and custom web apps, all for US businesses.";

export const metadata: Metadata = {
  title: SERVICES_INDEX_TITLE,
  description: SERVICES_INDEX_DESCRIPTION,
  alternates: { canonical: SERVICES_INDEX_PATH },
  ...buildSocialShareMetadata({
    title: `${SERVICES_INDEX_TITLE} | Falcore`,
    description: SERVICES_INDEX_DESCRIPTION,
    path: SERVICES_INDEX_PATH,
    image: generatedShareCard("services", "Falcore services: four ways to take manual work off your team"),
  }),
};

const servicesIndexStructuredData = [
  collectionPageNode(
    {
      path: SERVICES_INDEX_PATH,
      name: SERVICES_INDEX_TITLE,
      description: SERVICES_INDEX_DESCRIPTION,
      dates: STATIC_PAGE_DATES.services,
    },
    SERVICES.map((service) => ({ name: service.title, path: servicePath(service) }))
  ),
  breadcrumbNode(SERVICES_INDEX_PATH, [{ name: "Services", path: SERVICES_INDEX_PATH }]),
];

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd nodes={servicesIndexStructuredData} />
      <SiteShell>
        <ServicesIndex />
      </SiteShell>
    </>
  );
}
