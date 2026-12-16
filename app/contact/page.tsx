import type { Metadata } from "next";
import { SiteShell } from "@/components/site-light";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { CONTACT_DESCRIPTION, CONTACT_PATH, CONTACT_TITLE } from "./_lib/contact-content";
import { contactStructuredData } from "./_lib/contact-structured-data";
import { ContactHero, ContactNextSteps, ContactQuestions } from "./_components/contact-sections";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: CONTACT_PATH },
  ...buildSocialShareMetadata({
    title: `${CONTACT_TITLE} | Falcore`,
    description: CONTACT_DESCRIPTION,
    path: CONTACT_PATH,
    image: generatedShareCard("contact", "Contact Falcore: book a 30-minute call, on US hours"),
  }),
};

export default function ContactPage() {
  return (
    <SiteShell>
      <JsonLd nodes={contactStructuredData} />
      <ContactHero />
      <ContactNextSteps />
      <ContactQuestions />
    </SiteShell>
  );
}
