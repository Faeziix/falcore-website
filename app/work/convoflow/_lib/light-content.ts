import type { LightCaseStudy } from "@/app/work/_light/types";
import { convoFlowImages } from "./convoflow-images";

export const convoFlowLight: LightCaseStudy = {
  slug: "convoflow",
  name: "ConvoFlow",
  line: "AI lead follow-up service",
  navLine: "Site and demo for a lead service",
  soft: "A site that explains a hard-to-picture service to cold ad traffic.",
  host: "ConvoFlow",
  hero: convoFlowImages.heroDesktop,
  card: { src: "/showcase/convoflow-v1-desktop.jpg", alt: "", width: 2560, height: 1600 },
  problem:
    "Most visitors came from a short social ad and knew nothing about the service. Every form had to reach the CRM without anyone copying it over.",
  built:
    "A first screen that says what it does, a demo visitors can try and an editor the owner uses himself.",
  outcome: "Every booking, contact and demo form feeds the CRM, and the owner changes the wording himself.",
  gallery: [
    {
      kind: "split",
      title: "Five seconds to get it.",
      text: "The first screen says what the service does. The next draws the whole system as one picture, upright on a phone.",
      shot: { image: convoFlowImages.phoneLeadFlow, frame: "phone" },
    },
    {
      kind: "pair",
      title: "A demo you can try.",
      text: "Visitors watch a sample conversation, then leave a name and number. That number goes straight to ConvoFlow’s own AI caller.",
      desktop: { image: convoFlowImages.demoBookingDesktop },
      phone: { image: convoFlowImages.phoneFirstScreen },
    },
    {
      kind: "split",
      title: "Words the owner can change.",
      text: "Section copy, process steps, client logos and calculator labels live in a content editor, with a preview he can click into.",
      shot: { image: convoFlowImages.processEditableCopy },
      reverse: true,
    },
  ],
  outcomes: [
    { title: "Every form feeds the CRM.", text: "The booking popup, contact form and demo send each inquiry straight into the lead system." },
    { title: "The owner edits the site.", text: "He changes wording while looking at the page, without a developer." },
    { title: "Clean phone numbers.", text: "Each form checks a number against its country, so bad numbers never reach sales." },
    { title: "Back for a second version.", text: "After the first site, the client came back for this full rebuild." },
  ],
};
