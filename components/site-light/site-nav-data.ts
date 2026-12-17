import { SERVICES } from "@/lib/data/services";
import { SERVICE_CONTENT } from "@/app/services/_lib/service-content";
import { LIGHT_CASE_STUDIES } from "@/app/work/_light/registry";
import { CASE_STUDY_INDEX_PATH, caseStudyPath } from "@/app/work/_lib/case-study-index";
import type { NavIconName } from "./nav-icons";
import { primaryLinks, type SiteLink } from "./site-links";

export type NavImage = { src: string; width: number; height: number };

export type NavService = { href: string; title: string; blurb: string; icon: NavIconName };

export type NavStudy = { href: string; name: string; line: string; image: NavImage };

export type NavFeature = { href: string; name: string; value: string; text: string };

export type NavMenu =
  | {
      kind: "services";
      key: "services";
      label: string;
      href: string;
      allLabel: string;
      services: NavService[];
      feature?: NavFeature;
    }
  | { kind: "work"; key: "work"; label: string; href: string; allLabel: string; studies: NavStudy[] };

export type NavItem = NavMenu | { kind: "link"; key: string; label: string; href: string };

const SERVICE_ICONS: Record<string, NavIconName> = {
  "ai-enablement": "ai",
  "systems-automations": "automation",
  "web-design": "web",
  "custom-web-applications": "app",
};

const WORK_ORDER = [
  "diamaria",
  "company-operating-system",
  "sanaa-ouahmane",
  "timeless-touch-ceramics",
  "xma-agency",
  "convoflow",
  "corpofino",
];

const FEATURED_STUDY = "company-operating-system";

const SERVICE_BLURBS: Record<string, string> = {
  "ai-enablement": "Every department mapped, then rebuilt with AI.",
  "systems-automations": "Your tools connected. No more copy and paste.",
  "web-design": "Sites built to turn visits into inquiries.",
  "custom-web-applications": "Portals, dashboards and booking systems.",
};

function navImage(image: { src: string; width: number; height: number }): NavImage {
  return { src: image.src, width: image.width, height: image.height };
}

function navServices(): NavService[] {
  return SERVICES.map((service) => ({
    href: `/services/${service.slug}`,
    title: service.title,
    blurb: SERVICE_BLURBS[service.slug] ?? SERVICE_CONTENT[service.slug]?.heroSoft ?? service.description,
    icon: SERVICE_ICONS[service.slug] ?? "app",
  }));
}

function navStudies(): NavStudy[] {
  const rank = (slug: string) => {
    const index = WORK_ORDER.indexOf(slug);
    return index === -1 ? WORK_ORDER.length : index;
  };
  return [...LIGHT_CASE_STUDIES]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((study) => ({
      href: caseStudyPath(study.slug),
      name: study.name,
      line: study.navLine ?? study.line,
      image: navImage(study.card),
    }));
}

function navFeature(): NavFeature | undefined {
  const study = LIGHT_CASE_STUDIES.find((entry) => entry.slug === FEATURED_STUDY);
  if (!study) return undefined;
  return {
    href: caseStudyPath(study.slug),
    name: "For a creative agency",
    value: "$30,000 a year",
    text: "saved in software subscriptions",
  };
}

export function siteNav(): NavItem[] {
  const rest: SiteLink[] = primaryLinks().filter(
    (link) => link.href !== "/services" && link.href !== CASE_STUDY_INDEX_PATH
  );
  return [
    {
      kind: "services",
      key: "services",
      label: "Services",
      href: "/services",
      allLabel: "All services",
      services: navServices(),
      feature: navFeature(),
    },
    {
      kind: "work",
      key: "work",
      label: "Work",
      href: CASE_STUDY_INDEX_PATH,
      allLabel: "All work",
      studies: navStudies(),
    },
    ...rest.map((link) => ({ kind: "link" as const, key: link.href, label: link.label, href: link.href })),
    { kind: "link", key: "/contact", label: "Contact", href: "/contact" },
  ];
}
