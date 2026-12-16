import { CONTACT_EMAIL } from "@/lib/site-config";

export const CONTACT_PATH = "/contact";

export const CONTACT_TITLE = "Contact: Book a 30-Minute Call";

export const CONTACT_DESCRIPTION =
  "Book a 30-minute call about AI enablement, automations, a new website or a custom web app. Online, on US hours, with a written plan and quote to follow.";

export const CONTACT_LEAD =
  "Thirty minutes, on US hours. A written plan and quote follow.";

export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Replies", value: "Most emails get a reply within 24 hours." },
  { label: "Calls", value: "Online, 30 minutes, on US hours." },
];
