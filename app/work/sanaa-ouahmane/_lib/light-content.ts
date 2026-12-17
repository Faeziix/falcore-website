import type { LightCaseStudy } from "@/app/work/_light/types";
import {
  bookOrderPlateImage,
  bookPageHeroImage,
  bookPageHeroPhoneImage,
  manifestoPageImage,
  manifestoPagePhoneImage,
  portraitsAsShot,
} from "./case-study-images";

export const sanaaOuahmaneLight: LightCaseStudy = {
  slug: "sanaa-ouahmane",
  name: "Sanaa Ouahmane",
  line: "Author and speaker",
  navLine: "Book launch site for an author",
  soft: "An author site that sells her book, and that she edits herself.",
  hero: {
    src: "/showcase/sanaa-v2-desktop.jpg",
    alt: "Sanaa Ouahmane’s homepage: the headline The strongest armor is built within beside her portrait, with a Reserve a copy button",
    width: 2560,
    height: 1600,
  },
  card: { src: "/showcase/sanaa-v2-desktop.jpg", alt: "", width: 2560, height: 1600 },
  problem:
    "Her book, Inner Armor, was about to go on sale, and readers, event organizers and press had nowhere to land.",
  built:
    "A light, crimson-led site around her book, her record and her speaking, with an editor laid out page by page so she never guesses where text appears.",
  outcome: "Her pages send readers to Amazon to buy the book, and she changes any page without calling me.",
  gallery: [
    {
      kind: "wide",
      title: "The book, front and center.",
      text: "A white page, the title in her crimson and one button to order.",
      shot: { image: bookPageHeroImage },
      mobile: { image: bookPageHeroPhoneImage },
    },
    {
      kind: "row",
      title: "Her photographs, never tinted.",
      soft: "No filters on her portraits, only a scrim where type needs it.",
      ratio: "2 / 3",
      shots: portraitsAsShot.map((image) => ({ image, frame: "plain" as const })),
    },
    {
      kind: "split",
      title: "Launch day, one switch.",
      text: "The order panel shipped switched off. On launch day one change turned it on across the Book, About and Manifesto pages at once.",
      shot: { image: bookOrderPlateImage },
      reverse: true,
    },
    {
      kind: "pair",
      title: "Light pages for a dark brand.",
      text: "Her brand guide leaned dark. The pages stay light and save the dark panels for a few big moments.",
      desktop: { image: manifestoPageImage },
      phone: { image: manifestoPagePhoneImage },
    },
  ],
  outcomes: [
    { title: "Readers sent to Amazon.", text: "The Book, About and Manifesto pages all carry the order panel." },
    { title: "She runs every page.", text: "She edits, reorders or switches off sections, and changes are live in seconds." },
    { title: "Sign-ups in her customer list.", text: "Pre-launch sign-ups went straight in, tagged by source and never duplicated." },
    { title: "Inquiries arrive sorted.", text: "Speaking and advisory inquiries land by type, inside her editor." },
  ],
};
