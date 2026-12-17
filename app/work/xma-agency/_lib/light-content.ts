import type { LightCaseStudy } from "@/app/work/_light/types";
import {
  bookingFormDesktop,
  familySiteCaptures,
  filmsByProductDesktop,
  filmsByProductPhone,
  marketPageDesktop,
  marketPagePhone,
  mediaHomeDesktop,
} from "./case-study-images";

export const xmaAgencyLight: LightCaseStudy = {
  slug: "xma-agency",
  name: "XMA Media",
  line: "AI video and ad production",
  navLine: "Group site for an AI ad studio",
  soft: "The agency’s main site, built around its films and a booking calendar.",
  hero: mediaHomeDesktop,
  card: { src: "/showcase/xma-v3-desktop.jpg", alt: "", width: 2560, height: 1600 },
  problem:
    "The agency had split into three companies, and its ad films had to win over owners in very different markets.",
  built:
    "A site that shows films by what the visitor sells, a page for each market, the process in plain sight and booking straight into the agency’s calendar.",
  outcome: "XMA Media is now the agency’s main site. Visitors see their own market first, and booked calls land in the calendar.",
  gallery: [
    {
      kind: "wide",
      title: "Films for products like yours.",
      text: "Owners want to see work for what they sell. Films are filtered by product and play right on the page.",
      shot: { image: filmsByProductDesktop },
      mobile: { image: filmsByProductPhone },
    },
    {
      kind: "pair",
      title: "A page for every market.",
      text: "Car dealers, property brokers and beauty brands each land on their own page, with a short form that asks what you’d ask on the phone.",
      desktop: { image: marketPageDesktop },
      phone: { image: marketPagePhone },
    },
    {
      kind: "row",
      title: "Three companies, one kit.",
      soft: "Same type, spacing and footer, each in its own color.",
      ratio: "16 / 10",
      shots: [
        { image: familySiteCaptures.media.desktop, host: "xmamedia.ai" },
        { image: familySiteCaptures.xma.desktop, host: "xma.ae" },
        { image: familySiteCaptures.boost.desktop, host: "xmaboost.com" },
      ],
    },
    {
      kind: "split",
      title: "Booked straight into the calendar.",
      text: "Three short steps end in picking a time, and the call goes into the agency’s own calendar.",
      shot: { image: bookingFormDesktop },
      reverse: true,
    },
  ],
  outcomes: [
    { title: "One main site for the ads.", text: "The group site and XMA Boost hand visitors to it from a shared strip on every page." },
    { title: "Every market has a page.", text: "Automotive, real estate, cosmetics, jewelry and perfume, each with its own short form." },
    { title: "Films sorted by what you sell.", text: "A new visitor finds their own market first." },
    { title: "A faster first screen.", text: "Heavy animation came off the opening screen, so the headline and film load first." },
  ],
};
