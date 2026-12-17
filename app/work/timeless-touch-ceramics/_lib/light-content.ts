import type { LightCaseStudy } from "@/app/work/_light/types";
import {
  eliteNeroCataloguePageImage,
  eliteNeroProductPageImage,
  eliteNeroProductPhoneImage,
  galleryRowsMobileImage,
  productListingImage,
  productListingPhoneImage,
  similarSurfacesImage,
  similarSurfacesPhoneImage,
} from "./timeless-touch-images";

export const timelessTouchLight: LightCaseStudy = {
  slug: "timeless-touch-ceramics",
  name: "Timeless Touch Ceramics",
  line: "Porcelain slab and tile maker",
  navLine: "Product catalog for a tile maker",
  soft: "PDF catalogs turned into an online showroom.",
  hero: {
    src: "/showcase/timeless-touch-v2-desktop.jpg",
    alt: "The Timeless Touch Ceramics homepage: a marble-floored hotel lobby under a gold ring chandelier, with the headline Grace Your Space With Top-Notch Products",
    width: 2560,
    height: 1600,
  },
  card: { src: "/showcase/timeless-touch-v2-desktop.jpg", alt: "", width: 2560, height: 1600 },
  problem:
    "The whole range lived in PDF catalogs, some too heavy to email. Buyers had no quick way to find a surface by look, finish or size.",
  built:
    "An online catalog with its own content studio, fast filters, and an AI-assisted import that turned catalog pages into product pages, checked by hand.",
  outcome: "Every surface has its own page, buyers filter to the right one and ask for a quote, and the team edits products themselves.",
  gallery: [
    {
      kind: "row",
      title: "From PDF page to product page.",
      soft: "The same tile, before and after.",
      ratio: "7 / 5",
      shots: [
        { image: eliteNeroCataloguePageImage, frame: "plain", label: "The PDF catalog" },
        { image: eliteNeroProductPageImage, frame: "plain", label: "The product page" },
      ],
    },
    {
      kind: "split",
      title: "The right surface, fast.",
      text: "Buyers choose by look, finish and size. Every filter option shows a live count, and any filtered view has a link you can share.",
      shot: { image: productListingImage },
    },
    {
      kind: "row",
      title: "A showroom in your pocket.",
      soft: "Filters, products and the photo gallery, rebuilt for phones.",
      ratio: "828 / 1120",
      shots: [
        { image: productListingPhoneImage, frame: "phone" },
        { image: eliteNeroProductPhoneImage, frame: "phone" },
        { image: galleryRowsMobileImage, frame: "phone" },
      ],
    },
    {
      kind: "wide",
      title: "Surfaces like this one.",
      text: "Product pages end in a quote request, not a price. Below it sit similar surfaces, matched by look first.",
      shot: { image: similarSurfacesImage },
      mobile: { image: similarSurfacesPhoneImage, frame: "plain" },
    },
  ],
  outcomes: [
    { title: "The whole range online.", text: "Every surface has its own page, filterable by look, finish, size and use." },
    { title: "Quote requests, not dead ends.", text: "Each product page ends in a quote request, with similar surfaces below it." },
    { title: "Catalogs in one place.", text: "Every PDF catalog sits on one page, ready to download." },
    { title: "The team edits products.", text: "A studio built into the site, with pages that refresh on their own." },
  ],
};
