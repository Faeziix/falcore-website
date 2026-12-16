import type { Metadata } from "next";
import { OPERATION_SCENARIOS } from "@/app/_lib/operation-scenarios";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { PROCESS_STEPS } from "@/lib/data/process-steps";
import { SERVICES } from "@/lib/data/services";
import { SHOWCASE_WEBSITES } from "@/lib/data/showcase-websites";
import { BOOKING_URL, CONTACT_EMAIL, FOUNDER_NAME } from "@/lib/site-config";

export const conceptMetadata = (title: string): Metadata => ({
  title,
  robots: { index: false, follow: false },
});

export const HEADLINE = "The technical arm your business is missing.";

export const LEAD =
  "I build websites, custom apps and AI automations for businesses across the US. I map how your business runs, then rebuild it with AI.";

export const SCENARIOS = OPERATION_SCENARIOS;

const SERVICE_VISUALS: Record<string, { src: string; width: number; height: number; alt: string }> = {
  "ai-enablement": {
    src: "/work/company-os/v2/assistant-agentic-run.webp",
    width: 3200,
    height: 1800,
    alt: "An AI assistant working through a task step by step inside an agency's workspace",
  },
  "systems-automations": {
    src: "/work/company-os/v2/whatsapp-inbox.webp",
    width: 3200,
    height: 1800,
    alt: "A shared WhatsApp inbox connected to the company's client records",
  },
  "web-design": {
    src: "/work/corpofino/home-hero-en-desktop.webp",
    width: 2880,
    height: 1800,
    alt: "The Corpofino spa website homepage",
  },
  "custom-web-applications": {
    src: "/work/company-os/v2/project-board.webp",
    width: 3200,
    height: 1800,
    alt: "A project board inside a custom company operating system",
  },
};

export const SERVICE_SUMMARIES = SERVICES.map((service) => ({
  slug: service.slug,
  title: service.title,
  description: service.description,
  inclusions: service.inclusions.map((inclusion) => inclusion.label),
  examples: service.examples.slice(0, 2).map((example) => ({
    title: example.title,
    description: example.description,
  })),
  visual: SERVICE_VISUALS[service.slug],
}));

export const WORK = SHOWCASE_WEBSITES;

export const STEPS = PROCESS_STEPS;

export const QUESTIONS = FAQ_ITEMS.slice(0, 6);

export const PRINCIPLES = [
  { title: "Your process, mapped first.", detail: "Every department’s workflow written down before anything is built." },
  { title: "A written plan before any work.", detail: "Scope, timeline and cost agreed up front." },
  { title: "Built around how you already work.", detail: "I start from your team’s real work, not a feature wishlist." },
  { title: "You own everything.", detail: "Code, data and accounts are yours, on your own servers." },
];

export const CLIENT_LOGOS = [
  { name: "diamaria", width: 800, height: 83 },
  { name: "xma", width: 800, height: 195 },
  { name: "convoflow", width: 800, height: 252 },
  { name: "corpofino", width: 800, height: 104 },
  { name: "timeless-touch", width: 800, height: 226 },
  { name: "sanaa", width: 800, height: 217 },
  { name: "gulf-epco", width: 800, height: 165 },
  { name: "kingdomcapital", width: 800, height: 393 },
  { name: "rossovivo", width: 800, height: 363 },
  { name: "wyzrent", width: 349, height: 54 },
];

export { BOOKING_URL, CONTACT_EMAIL, FOUNDER_NAME };
