import type { Metadata } from "next";
import { SiteShell } from "@/components/site-light";
import { STATIC_PAGE_DATES } from "@/lib/data/page-dates";
import { HOMEPAGE_TITLE, SITE_DESCRIPTION } from "@/lib/site-config";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { faqPageNode, webPageNode } from "@/lib/structured-data/page-nodes";
import { websiteNode } from "@/lib/structured-data/site-entities";
import { QUESTIONS } from "./concepts/_lib/concept-content";
import { LightPage } from "./concepts/light/light-page";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const homepageStructuredData = [
  websiteNode,
  webPageNode(
    { path: "/", name: HOMEPAGE_TITLE, description: SITE_DESCRIPTION, dates: STATIC_PAGE_DATES.home },
    false
  ),
  faqPageNode("/", QUESTIONS),
];

export default function Home() {
  return (
    <>
      <SiteShell>
        <LightPage />
      </SiteShell>
      <JsonLd nodes={homepageStructuredData} />
    </>
  );
}
