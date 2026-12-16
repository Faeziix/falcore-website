import { CONTACT_EMAIL } from "@/lib/site-config";

export const CONTACT_PATH = "/contact";

export const CONTACT_TITLE = "Contact: Book a Consultation Call";

export const CONTACT_DESCRIPTION =
  "Book a free 30-minute call about your website, custom app, automation or AI project. Calls happen online, with US businesses.";

export const CONTACT_LEAD =
  "Thirty minutes on what’s slowing your team down. No commitment and no jargon.";

export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
};

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Replies", value: "Most emails get a reply within 24 hours." },
  { label: "Calls", value: "Online, 30 minutes, free." },
];
