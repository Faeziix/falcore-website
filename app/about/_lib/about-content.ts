export const ABOUT_PATH = "/about";

export const ABOUT_TITLE = "About Faez Ansari, AI Automation Engineer";

export const ABOUT_DESCRIPTION =
  "Faez Ansari builds AI systems, automations, websites and custom web apps for US businesses, starting with a map of how each department actually works.";

export const ABOUT_LEAD =
  "Websites, custom apps, automations and AI enablement for US businesses. Works US hours, ET to PT.";

export type AboutFactIconName = "location" | "experience" | "craft";

export type AboutFact = { icon: AboutFactIconName; label: string };

export const ABOUT_FACTS: AboutFact[] = [
  { icon: "location", label: "Based in Dubai, works US hours" },
  { icon: "experience", label: "6 years building for agencies and clients" },
  { icon: "craft", label: "Full-stack developer and AI automation engineer" },
];

export type WorkingPrincipleIconName = "directContact" | "writtenPlan" | "yourProcess" | "ownership";

export type WorkingPrinciple = { icon: WorkingPrincipleIconName; title: string; description: string };

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    icon: "directContact",
    title: "Your process, mapped first",
    description: "Every department’s workflow written down before anything is built.",
  },
  {
    icon: "writtenPlan",
    title: "A written plan before any work",
    description: "Scope, timeline and cost agreed up front. No surprises.",
  },
  {
    icon: "yourProcess",
    title: "Built around how you already work",
    description: "I start from your team’s real work, not a feature wishlist.",
  },
  {
    icon: "ownership",
    title: "Fewer tools to pay for",
    description: "The operating system I built for an agency replaced its rented software and saves $30,000 a year.",
  },
];

export type StackToolSlug =
  | "nextdotjs"
  | "react"
  | "typescript"
  | "tailwindcss"
  | "supabase"
  | "postgresql"
  | "claude"
  | "n8n"
  | "whatsapp"
  | "meta"
  | "vercel";

export const STACK_TOOLS: { slug: StackToolSlug; name: string }[] = [
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "react", name: "React" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "tailwindcss", name: "Tailwind CSS" },
  { slug: "supabase", name: "Supabase" },
  { slug: "postgresql", name: "PostgreSQL" },
  { slug: "claude", name: "Claude" },
  { slug: "n8n", name: "n8n" },
  { slug: "whatsapp", name: "WhatsApp" },
  { slug: "meta", name: "Meta" },
  { slug: "vercel", name: "Vercel" },
];

export const RECENT_WORK_COUNT = 4;
