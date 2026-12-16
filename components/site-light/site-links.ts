import { BLOG_INDEX_PATH, hasPublishedBlogPosts } from "@/app/blog/_lib/blog-posts";
import { SERVICES } from "@/lib/data/services";
import { BOOKING_URL, CONTACT_EMAIL, SOCIAL_PROFILES } from "@/lib/site-config";

export type SiteLink = { href: string; label: string };

export { BOOKING_URL, CONTACT_EMAIL };

export const EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

export function primaryLinks(): SiteLink[] {
  return [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    ...(hasPublishedBlogPosts() ? [{ href: BLOG_INDEX_PATH, label: "Blog" }] : []),
  ];
}

export function serviceLinks(): SiteLink[] {
  return SERVICES.map((service) => ({ href: `/services/${service.slug}`, label: service.title }));
}

export function companyLinks(): SiteLink[] {
  return [...primaryLinks().filter((link) => link.href !== "/services"), { href: "/contact", label: "Contact" }];
}

export const CONTACT_LINKS: SiteLink[] = [
  { href: BOOKING_URL, label: "Book a call" },
  { href: EMAIL_HREF, label: CONTACT_EMAIL },
  { href: SOCIAL_PROFILES.linkedInFounder, label: "LinkedIn" },
];

export function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}
