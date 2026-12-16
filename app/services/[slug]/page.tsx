import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-light";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { ServiceDetail } from "../_components/service-detail";
import { serviceStructuredDataNodes } from "../_lib/service-structured-data";

type ServiceRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const canonicalPath = `/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: canonicalPath },
    ...buildSocialShareMetadata({
      title: `${service.metaTitle} | Falcore`,
      description: service.metaDescription,
      path: canonicalPath,
      image: generatedShareCard(service.slug, `${service.title} by Falcore`),
    }),
  };
}

export default async function ServiceRoute({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd nodes={serviceStructuredDataNodes(service)} />
      <SiteShell>
        <ServiceDetail service={service} />
      </SiteShell>
    </>
  );
}
