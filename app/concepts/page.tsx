import Image from "next/image";
import Link from "next/link";
import { Geist, Inter_Tight, Mona_Sans } from "next/font/google";
import styles from "./concepts.module.css";
import { conceptMetadata } from "./_lib/concept-content";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--cx-font-light", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--cx-font-dark", display: "swap" });
const monaSans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--cx-font-bold", display: "swap" });

export const metadata = conceptMetadata("Falcore rebrand concepts");

type Swatch = { name: string; hex: string };

type Sheet = {
  key: "light" | "dark" | "bold";
  name: string;
  route: string;
  mark: { src: string; width: number; height: number };
  font: string;
  description: string;
  palette: Swatch[];
};

const SHEETS: Sheet[] = [
  {
    key: "light",
    name: "Light",
    route: "/concepts/light",
    mark: { src: "/concepts/light-mark.png", width: 251, height: 256 },
    font: "Inter Tight",
    description:
      "A white, hairline-framed page with a tight two-line headline, two-tone grey headings and a periwinkle glow behind the live app window.",
    palette: [
      { name: "White", hex: "#ffffff" },
      { name: "Panel", hex: "#fafafa" },
      { name: "Ink", hex: "#17181a" },
      { name: "Soft grey", hex: "#80848d" },
      { name: "Hairline", hex: "#ebebeb" },
      { name: "Periwinkle glow", hex: "#aab6fa" },
    ],
  },
  {
    key: "dark",
    name: "Dark",
    route: "/concepts/dark",
    mark: { src: "/concepts/dark-mark.png", width: 252, height: 256 },
    font: "Geist",
    description:
      "A deep graphite page with hairline cells, off-white ink, grey second-tone headings and an indigo glow crowning the live app window.",
    palette: [
      { name: "Graphite", hex: "#14151a" },
      { name: "Panel", hex: "#1a1b21" },
      { name: "Hairline", hex: "#23242b" },
      { name: "Off-white ink", hex: "#ececf1" },
      { name: "Muted grey", hex: "#6f7280" },
      { name: "Indigo glow", hex: "#6864f5" },
    ],
  },
  {
    key: "bold",
    name: "Bold",
    route: "/concepts/bold",
    mark: { src: "/concepts/bold-mark.png", width: 251, height: 256 },
    font: "Mona Sans",
    description:
      "A white framed page with a huge, heavy, expanded headline, a warm red glow behind the live app window and a full-bleed red close.",
    palette: [
      { name: "Falcore red", hex: "#e53935" },
      { name: "Button red", hex: "#d32f2f" },
      { name: "Ink", hex: "#111112" },
      { name: "Soft grey", hex: "#9a9ca3" },
      { name: "Panel", hex: "#fafafa" },
      { name: "Hairline", hex: "#ebebeb" },
    ],
  },
];

export default function ConceptsIndexPage() {
  return (
    <main className={`${styles.page} ${interTight.variable} ${geist.variable} ${monaSans.variable}`}>
      <div className={styles.frame}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            Falcore, three directions. <span>One studio, three looks.</span>
          </h1>
          <p className={styles.intro}>
            Each sheet shows the mark, wordmark, palette and typeface, and opens the full homepage in that direction.
          </p>
        </header>
        <div className={styles.grid}>
          {SHEETS.map((sheet) => (
            <section key={sheet.key} className={`${styles.sheet} ${styles[sheet.key]}`} aria-labelledby={`sheet-${sheet.key}`}>
              <div className={styles.lockup}>
                <Image src={sheet.mark.src} width={sheet.mark.width} height={sheet.mark.height} alt="" className={styles.mark} />
                <span className={styles.wordmark}>Falcore</span>
              </div>
              <div className={styles.body}>
                <h2 id={`sheet-${sheet.key}`} className={styles.name}>
                  {sheet.name}
                </h2>
                <p className={styles.desc}>{sheet.description}</p>
              </div>
              <ul className={styles.swatches}>
                {sheet.palette.map((s) => (
                  <li key={s.hex} className={styles.swatch}>
                    <span className={styles.chip} style={{ background: s.hex }} aria-hidden="true" />
                    <span className={styles.swatchName}>{s.name}</span>
                    <span className={styles.hex}>{s.hex.toUpperCase()}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.typeRow}>
                <span className={styles.typeLabel}>Typeface</span>
                <span className={styles.typeName}>{sheet.font}</span>
              </div>
              <div className={styles.actions}>
                <Link href={sheet.route} className={styles.open}>
                  Open the {sheet.name.toLowerCase()} homepage
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
