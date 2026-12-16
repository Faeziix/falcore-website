import type { BrandName } from "@/components/site-light";

export type MiniName =
  | "sop"
  | "prompt"
  | "approval"
  | "reply"
  | "follow"
  | "alert"
  | "inquiry"
  | "phone"
  | "search"
  | "sidebar"
  | "portal"
  | "bill";

export type HeroVisualName = "enablement" | "orbit" | "site" | "app";

export type GuardIconName = "approve" | "source" | "lock" | "alert" | "key" | "edit" | "phone" | "search" | "code" | "link" | "support";

export type ServiceContent = {
  heroSoft: string;
  visual: HeroVisualName;
  outcomesTitle: string;
  outcomesSoft: string;
  outcomes: { title: string; soft: string; mini: MiniName }[];
  stepsTitle: string;
  stepsSoft: string;
  steps: { title: string; text: string }[];
  statement: string;
  statementSoft: string;
  guards: { icon: GuardIconName; title: string; text: string }[];
  tools: { icon: BrandName; label: string }[];
  casesTitle: string;
  casesSoft: string;
  extraCase?: { value: string; title: string; text: string };
  cardMini: MiniName;
  problem: string;
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  "ai-enablement": {
    heroSoft: "Less busywork in every department.",
    visual: "enablement",
    outcomesTitle: "What changes.",
    outcomesSoft: "Faster teams, with people still in charge.",
    outcomes: [
      { title: "Every process written down.", soft: "Your SOPs mapped before anything changes.", mini: "sop" },
      { title: "AI takes the busywork.", soft: "Drafting, matching and sorting, done in your tools.", mini: "prompt" },
      { title: "Nothing goes out unchecked.", soft: "Anything a customer sees waits for your OK.", mini: "approval" },
    ],
    stepsTitle: "How it works.",
    stepsSoft: "One department at a time.",
    steps: [
      { title: "Map every department", text: "I sit with each team and write down how the work really gets done." },
      { title: "Pick the jobs for AI", text: "Repetitive, rule-based steps first. Judgment stays with your people." },
      { title: "Rebuild the workflow", text: "AI added inside the tools your team already uses, with approvals where they matter." },
      { title: "Hand over and refine", text: "Your team learns the new flow, and I adjust it as the work changes." },
    ],
    statement: "AI drafts.",
    statementSoft: "People decide.",
    guards: [
      { icon: "approve", title: "Approval first", text: "Anything that reaches a customer waits for a person." },
      { icon: "source", title: "Sources shown", text: "Every answer links to the record it came from." },
      { icon: "lock", title: "Only what you allow", text: "Confidential material can stay out of reach entirely." },
    ],
    tools: [
      { icon: "gmail", label: "Gmail" },
      { icon: "hubspot", label: "HubSpot" },
      { icon: "quickbooks", label: "QuickBooks" },
      { icon: "whatsapp", label: "WhatsApp" },
      { icon: "meet", label: "Google Meet" },
      { icon: "sheets", label: "Google Sheets" },
    ],
    casesTitle: "Where it’s running.",
    casesSoft: "AI doing real work for real teams.",
    cardMini: "sop",
    problem: "Your team spends its day on work a machine could draft.",
  },
  "systems-automations": {
    heroSoft: "Work that moves on its own.",
    visual: "orbit",
    outcomesTitle: "What changes.",
    outcomesSoft: "Leads, bookings and follow-ups stop waiting on someone.",
    outcomes: [
      { title: "Every lead gets a reply in minutes.", soft: "Even at 2 AM, even on weekends.", mini: "reply" },
      { title: "No lead goes cold.", soft: "Follow-ups keep going until someone answers.", mini: "follow" },
      { title: "Nothing fails quietly.", soft: "A person hears about it the moment a step breaks.", mini: "alert" },
    ],
    stepsTitle: "How it works.",
    stepsSoft: "Start from the tools you have.",
    steps: [
      { title: "Map the path", text: "We trace how a lead, booking or order moves through your business today." },
      { title: "Connect the tools", text: "Your CRM, calendar, inbox and payments pass information on their own." },
      { title: "Add the safety nets", text: "Alerts for failed steps, and a person in the loop where it counts." },
      { title: "Hand over and adjust", text: "It runs on your accounts, and I tune it as your process changes." },
    ],
    statement: "Works with the tools",
    statementSoft: "you already pay for.",
    guards: [
      { icon: "key", title: "Your accounts", text: "You keep the logins, the code and the data." },
      { icon: "alert", title: "Loud failures", text: "Broken steps alert a person instead of failing silently." },
      { icon: "link", title: "Keep your CRM", text: "I start from what you have and only change what holds you back." },
    ],
    tools: [
      { icon: "hubspot", label: "HubSpot" },
      { icon: "whatsapp", label: "WhatsApp" },
      { icon: "gmail", label: "Gmail" },
      { icon: "calendar", label: "Google Calendar" },
      { icon: "calendly", label: "Calendly" },
      { icon: "stripe", label: "Stripe" },
      { icon: "sheets", label: "Google Sheets" },
      { icon: "quickbooks", label: "QuickBooks" },
    ],
    casesTitle: "Where it’s running.",
    casesSoft: "Automations behind real businesses.",
    cardMini: "reply",
    problem: "Leads wait hours for a reply, and data gets copied by hand.",
  },
  "web-design": {
    heroSoft: "A site that brings in work.",
    visual: "site",
    outcomesTitle: "What changes.",
    outcomesSoft: "A site that works as hard as your best salesperson.",
    outcomes: [
      { title: "Built to bring in inquiries.", soft: "Every page leads to a call or a booking.", mini: "inquiry" },
      { title: "Edit it yourself.", soft: "Change text and photos without calling a developer.", mini: "phone" },
      { title: "Easy to find.", soft: "Fast pages with the structure search engines read.", mini: "search" },
    ],
    stepsTitle: "How it works.",
    stepsSoft: "First designs within days.",
    steps: [
      { title: "Call and brief", text: "Your customers, your offer and what the site needs to do." },
      { title: "First designs", text: "Real pages in your brand, days after the call, not weeks." },
      { title: "Build, phones first", text: "Every page built for phones, then larger screens, and tested on both." },
      { title: "Launch and hand over", text: "Live on your domain, with an editor you can use from day one." },
    ],
    statement: "Yours to run.",
    statementSoft: "No developer needed for everyday changes.",
    guards: [
      { icon: "edit", title: "Edit every page", text: "Text, images and pages in a simple editor." },
      { icon: "phone", title: "Phones first", text: "Designed for the screen most visitors use." },
      { icon: "search", title: "Search-ready", text: "Clean structure, titles and data search engines read." },
    ],
    tools: [
      { icon: "calendly", label: "Calendly" },
      { icon: "hubspot", label: "HubSpot" },
      { icon: "stripe", label: "Stripe" },
      { icon: "whatsapp", label: "WhatsApp" },
      { icon: "gmail", label: "Gmail" },
    ],
    casesTitle: "Recent sites.",
    casesSoft: "Built for real businesses.",
    cardMini: "inquiry",
    problem: "Your site looks dated and doesn’t bring in inquiries.",
  },
  "custom-web-applications": {
    heroSoft: "Software that fits how you work.",
    visual: "app",
    outcomesTitle: "What changes.",
    outcomesSoft: "One place for the work, instead of a pile of subscriptions.",
    outcomes: [
      { title: "One system instead of a dozen tools.", soft: "Your whole team works in one place.", mini: "sidebar" },
      { title: "Your clients log in too.", soft: "Projects, files and invoices in one portal.", mini: "portal" },
      { title: "Smaller software bills.", soft: "One system saved $30,000 a year in subscriptions.", mini: "bill" },
    ],
    stepsTitle: "How it works.",
    stepsSoft: "Usable pieces early, not one big reveal.",
    steps: [
      { title: "Map the workflow", text: "Who does what, who sees what, and where the current tools get in the way." },
      { title: "Clickable screens", text: "You try the key screens before the build starts." },
      { title: "Build in stages", text: "Each stage is something your team can use, not a demo." },
      { title: "Launch and support", text: "Live on your own accounts, with fixes and new features as you grow." },
    ],
    statement: "Your code. Your data.",
    statementSoft: "Your accounts.",
    guards: [
      { icon: "code", title: "No lock-in", text: "Any developer can pick the code up later." },
      { icon: "link", title: "Connects to your tools", text: "CRM, payments, calendar and accounting." },
      { icon: "support", title: "Support after launch", text: "Fixes and new features as the business grows." },
    ],
    tools: [
      { icon: "stripe", label: "Stripe" },
      { icon: "hubspot", label: "HubSpot" },
      { icon: "quickbooks", label: "QuickBooks" },
      { icon: "calendar", label: "Google Calendar" },
      { icon: "gmail", label: "Gmail" },
      { icon: "whatsapp", label: "WhatsApp" },
    ],
    casesTitle: "Where it’s running.",
    casesSoft: "Software teams use every day.",
    extraCase: {
      value: "$30,000",
      title: "A year of software subscriptions saved",
      text: "Launchpad, the operating system I built for an agency, replaced the tools it used to rent.",
    },
    cardMini: "sidebar",
    problem: "You pay for five tools that each do part of the job.",
  },
};

export function serviceContent(slug: string): ServiceContent {
  const content = SERVICE_CONTENT[slug];
  if (!content) throw new Error(`Missing service content for ${slug}`);
  return content;
}
