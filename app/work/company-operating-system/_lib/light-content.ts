import type { LightCaseStudy } from "@/app/work/_light/types";
import { knowledgeAssistantAnswerImage } from "./case-study-images";

const WORKSPACE_HOST = "Team workspace";

export const companyOperatingSystemLight: LightCaseStudy = {
  slug: "company-operating-system",
  name: "Company operating system",
  line: "Creative and growth agency",
  navLine: "Operating system for an agency",
  soft: "One login for client answers, projects and AI that asks first.",
  host: WORKSPACE_HOST,
  hero: {
    ...knowledgeAssistantAnswerImage,
    alt: "A question about a client’s campaign answered in three points, each linked to its source: a call, a signed brief and WhatsApp.",
  },
  heroUi: "answer",
  card: { ...knowledgeAssistantAnswerImage, alt: "" },
  problem:
    "Client knowledge was scattered across meetings, chats, WhatsApp and PDFs, and projects, sales and production each lived in a different tool.",
  built:
    "One system with sourced answers about any client, AI agents that ask before they act, projects, meeting notes and a shared WhatsApp inbox.",
  result: "$30,000 a year saved in software subscriptions",
  outcome: "Anyone on the team gets an answer with its sources, and the AI does the busywork only after someone approves it.",
  gallery: [
    {
      kind: "ui",
      ui: "approvals",
      title: "AI that asks first.",
      text: "The assistant reads freely, then puts every change it wants to make on a card someone approves or denies, within that person’s permissions.",
    },
    {
      kind: "ui",
      ui: "views",
      wide: true,
      title: "Every project, two ways.",
      soft: "A timeline for planning, a board for the day.",
      text: "",
    },
    {
      kind: "ui",
      ui: "meeting",
      title: "Meetings that file their own to-dos.",
      text: "Each recorded call becomes a summary, decisions and action items with owners, matched to its client automatically.",
      reverse: true,
    },
    {
      kind: "ui",
      ui: "inbox",
      title: "Sales and WhatsApp in one inbox.",
      text: "The agency runs its sales on WhatsApp, so its number is a shared inbox for the sales team. A message from a new number becomes a lead on its own.",
    },
  ],
  outcomes: [
    { title: "$30,000 a year saved.", text: "One system replaced the software subscriptions the agency used to pay for." },
    { title: "Answers with sources.", text: "Every answer shows where each fact came from, and leaves out what that person can’t see." },
    { title: "AI that waits for a yes.", text: "Every change the assistant proposes sits on an Approve button first." },
    { title: "Meetings become tasks.", text: "Calls turn into decisions and action items with owners, without anyone typing notes." },
  ],
};
