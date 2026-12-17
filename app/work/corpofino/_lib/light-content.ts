import type { LightCaseStudy } from "@/app/work/_light/types";
import {
  arabicHomeFrame,
  englishHomeFrame,
  priceMenuFrame,
  priceMenuPhoneFrame,
  skinCareDepartmentPhoneFrame,
  treatmentPagePhoneFrame,
} from "./case-study-images";

const TREATMENT_PICKS = [
  { file: "hair-spa", alt: "A stylist combing long, glossy dark hair in a warm cream salon" },
  { file: "nail-spa", alt: "A client in a robe resting her hands in cream mitts beside a pot of hand mask" },
  { file: "skin-care", alt: "A facial: a therapist’s gloved hands at a relaxed client’s cheekbones" },
  { file: "wellness", alt: "A copper bowl of steaming herbs on a marble hammam bench" },
];

export const corpofinoLight: LightCaseStudy = {
  slug: "corpofino",
  name: "Corpofino",
  line: "Women’s spa and slimming lounge",
  navLine: "Bilingual site for a women’s spa",
  soft: "A bilingual spa site built from the spa’s own documents.",
  host: "Corpofino",
  hero: englishHomeFrame,
  card: { src: "/work/corpofino/price-list-menu-slimming-en-desktop-band.webp", alt: "", width: 2880, height: 1652 },
  problem:
    "The old site was already gone. The spa had a price sheet and a folder of treatment documents in English and Arabic, and no treatment photos.",
  built:
    "A site in English and Arabic with mirrored right-to-left pages, a price list set like a spa menu and one consistent style of treatment imagery.",
  outcome: "Every treatment has its own page in both languages, no document was retyped, and staff edit both languages side by side.",
  gallery: [
    {
      kind: "wide",
      title: "Read right to left.",
      soft: "The Arabic pages mirror the layout, photograph included.",
      shot: { image: arabicHomeFrame },
    },
    {
      kind: "split",
      title: "The menu, not the price tag.",
      text: "The spa wanted prices off the treatment pages, so every price lives on one page, set like the menu you’re handed at a spa.",
      shot: { image: priceMenuFrame },
    },
    {
      kind: "row",
      title: "Pictures that didn’t exist.",
      text: "I wrote a shot note for every treatment and art-directed an image of each, in one warm style, until the spa’s own photos arrive.",
      ratio: "3 / 4",
      shots: TREATMENT_PICKS.map((pick) => ({
        image: { src: `/work/corpofino/imagery/picks/${pick.file}.webp`, alt: pick.alt, width: 270, height: 360 },
        frame: "plain" as const,
      })),
      caption: "AI art direction, not photographs of the spa.",
    },
    {
      kind: "row",
      title: "Booked from the phone.",
      soft: "Departments, treatments and prices, a thumb away from Call to book.",
      ratio: "828 / 1500",
      shots: [
        { image: skinCareDepartmentPhoneFrame, frame: "phone" },
        { image: treatmentPagePhoneFrame, frame: "phone" },
        { image: priceMenuPhoneFrame, frame: "phone" },
      ],
    },
  ],
  outcomes: [
    { title: "No document retyped.", text: "Treatment pages were built from the spa’s own files, through a mapping I checked by hand." },
    { title: "Two languages, one editor.", text: "Staff edit English and Arabic side by side, with a plain-language guide." },
    { title: "Offers that run themselves.", text: "A monthly offer appears and expires on its own dates." },
    { title: "Old links kept.", text: "Addresses from the deleted site point to their new pages, ready for the domain move." },
  ],
};
