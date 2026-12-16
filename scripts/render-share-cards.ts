import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { CASE_STUDIES } from "../app/work/_lib/case-study-index";
import type { CaseStudySummary } from "../app/work/_lib/case-study-types";
import { lightCaseStudy } from "../app/work/_light/registry";

const SCRIPTS_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));
const SHARE_CARDS_PAGE = path.join(SCRIPTS_DIRECTORY, "share-cards", "share-cards.html");
const PUBLIC_DIRECTORY = path.join(SCRIPTS_DIRECTORY, "..", "public");
const OUTPUT_DIRECTORY = path.join(PUBLIC_DIRECTORY, "og");
const SHARE_CARD_SELECTOR = "[data-share-card]";
const SERVED_JPEG_QUALITY = 90;

type ShareCardInput = {
  name: string;
  eyebrow?: string;
  title: string;
  soft?: string;
  subtitle?: string;
  image?: string;
  layout?: "page" | "case-study" | "shot";
};

const requestedCardNames = new Set(process.argv.slice(2));

function isRequested(cardName: string) {
  return requestedCardNames.size === 0 || requestedCardNames.has(cardName);
}

function splitCaseStudyTitle(seoTitle: string) {
  const colonIndex = seoTitle.indexOf(": ");
  if (colonIndex !== -1) return { title: seoTitle.slice(0, colonIndex + 1), soft: seoTitle.slice(colonIndex + 2) };
  const withIndex = seoTitle.indexOf(" with ");
  if (withIndex !== -1) return { title: seoTitle.slice(0, withIndex), soft: seoTitle.slice(withIndex + 1) };
  return { title: seoTitle };
}

const CASE_STUDY_SHOTS: Record<string, string> = {
  "company-operating-system": path.join(SCRIPTS_DIRECTORY, "share-cards", "shots", "company-operating-system.png"),
};

function caseStudyOutcome(caseStudy: CaseStudySummary) {
  const study = lightCaseStudy(caseStudy.slug);
  if (study?.result) return `${study.result}.`;
  return study?.outcome.split(/(?<=[.!?])\s/)[0] ?? caseStudy.summary;
}

function caseStudyImage(caseStudy: CaseStudySummary) {
  const shot = CASE_STUDY_SHOTS[caseStudy.slug];
  return pathToFileURL(shot ?? path.join(PUBLIC_DIRECTORY, caseStudy.coverImage.src)).href;
}

function caseStudyShareCard(caseStudy: CaseStudySummary): ShareCardInput {
  return {
    name: `work/${caseStudy.slug}`,
    eyebrow: "Case study",
    ...splitCaseStudyTitle(caseStudy.seoTitle),
    subtitle: caseStudyOutcome(caseStudy),
    image: caseStudyImage(caseStudy),
    layout: "case-study",
  };
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1400, height: 900 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL(SHARE_CARDS_PAGE).href, { waitUntil: "networkidle" });
await page.evaluate((shareCards) => {
  (window as unknown as { addShareCards: (cards: ShareCardInput[]) => void }).addShareCards(shareCards);
}, CASE_STUDIES.map(caseStudyShareCard));
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() =>
  Promise.all(
    Array.from(document.images, (image) =>
      image.complete ? undefined : new Promise((resolve) => image.addEventListener("load", resolve)),
    ),
  ),
);
await mkdir(path.join(OUTPUT_DIRECTORY, "work"), { recursive: true });

const shareCards = await page.locator(SHARE_CARD_SELECTOR).all();
for (const shareCard of shareCards) {
  const cardName = await shareCard.getAttribute("data-share-card");
  if (!cardName) continue;
  if (!isRequested(cardName)) continue;
  await shareCard.screenshot({
    path: path.join(OUTPUT_DIRECTORY, `${cardName}.jpg`),
    type: "jpeg",
    quality: SERVED_JPEG_QUALITY,
  });
  await rm(path.join(OUTPUT_DIRECTORY, `${cardName}.png`), { force: true });
  console.log(`rendered public/og/${cardName}.jpg`);
}

await browser.close();
