import type { LightCaseStudy } from "@/app/work/_light/types";
import {
  bespokeDrawingScene,
  blueHeartWorn,
  matchedPackshots,
  olympicCollectionPieces,
  olympicCollectionPiecesOnPhone,
  olympicColourScene,
  pinkRadiantProductPageDesktop,
  pinkRadiantRawShoot,
} from "./diamaria-images";

const pinkRadiantPackshot = matchedPackshots[1];

export const diaMariaLight: LightCaseStudy = {
  slug: "diamaria",
  name: "Dia Maria",
  line: "High jewelry house",
  navLine: "Catalog site for a jewelry house",
  soft: "A jewelry catalog with images that finally match the pieces.",
  hero: { src: "/showcase/diamaria-v1-desktop.jpg", alt: "The Dia Maria homepage: a black-and-white portrait of a woman wearing a diamond ring, beside the headline Bespoke High Jewellery and a Book an appointment button", width: 2560, height: 1600 },
  card: { src: "/showcase/diamaria-v1-desktop.jpg", alt: "", width: 2560, height: 1600 },
  problem:
    "An old WordPress site and one raw studio shoot, each piece small and soft on a gray backdrop. Little of it could go online as it was.",
  built:
    "A quiet catalog the founder runs herself, plus matched packshots and worn images made from the house’s own shoot.",
  outcome: "The site is live, every piece reads as one shoot, and private inquiries land where she works.",
  gallery: [
    {
      kind: "row",
      title: "One raw shoot.",
      soft: "Turned into packshots on pure white.",
      text: "The frame as it came from the studio, and the finished packshot of the same ring.",
      ratio: "4 / 3",
      shots: [
        { image: pinkRadiantRawShoot, frame: "plain", label: "As shot" },
        { image: pinkRadiantPackshot, frame: "plain", label: "Finished" },
      ],
    },
    {
      kind: "split",
      title: "A catalog she runs herself.",
      text: "The founder adds pieces, reorders collections and composes pages on her own. Inquiries arrive in the same place.",
      shot: { image: pinkRadiantProductPageDesktop },
    },
    {
      kind: "row",
      title: "One look, piece after piece.",
      soft: "Same ground, same angles, one faint shadow.",
      ratio: "1 / 1",
      shots: matchedPackshots.map((image) => ({ image, frame: "plain" as const })),
    },
    {
      kind: "wide",
      title: "Collections that read as one.",
      text: "Every collection page sits on the same white ground, so the pieces do the talking.",
      shot: { image: olympicCollectionPieces },
      mobile: { image: olympicCollectionPiecesOnPhone },
    },
    {
      kind: "row",
      title: "Worn, not pasted.",
      soft: "Each scene is built around a real Dia Maria piece.",
      ratio: "4 / 5",
      shots: [
        { image: blueHeartWorn, frame: "plain" },
        { image: bespokeDrawingScene, frame: "plain" },
        { image: olympicColourScene, frame: "plain" },
      ],
    },
  ],
  outcomes: [
    { title: "Live, replacing the old site.", text: "A catalog made for high jewelry, designed, built and imaged by me." },
    { title: "Images that match each other.", text: "Packshots and worn frames made from the house’s own shoot and phone photos." },
    { title: "Run by the founder.", text: "Pieces, collection order and page layouts all live in one studio she edits herself." },
    { title: "Inquiries in one place.", text: "Private inquiries arrive in the same studio as the catalog." },
  ],
};
