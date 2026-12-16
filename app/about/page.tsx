import type { Metadata } from "next";
import { ClosingCta, SiteShell } from "@/components/site-light";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { ABOUT_DESCRIPTION, ABOUT_PATH, ABOUT_TITLE } from "./_lib/about-content";
import { aboutStructuredData } from "./_lib/about-structured-data";
import { AboutClients, AboutHero, AboutStory, AboutValues } from "./_components/about-sections";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: ABOUT_PATH },
  ...buildSocialShareMetadata({
    title: `${ABOUT_TITLE} | Falcore`,
    description: ABOUT_DESCRIPTION,
    path: ABOUT_PATH,
    image: generatedShareCard("about", "About Falcore: map how the business runs, then rebuild it with AI"),
  }),
};

export default function AboutPage() {
  return (
    <SiteShell>
      <JsonLd nodes={aboutStructuredData} />
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutClients />
      <ClosingCta />
    </SiteShell>
  );
}
