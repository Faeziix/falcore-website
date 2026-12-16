import Image from "next/image";
import { Inter_Tight } from "next/font/google";
import styles from "./brand.module.css";
import { conceptMetadata, HEADLINE } from "../../_lib/concept-content";

const font = Inter_Tight({ subsets: ["latin"], display: "swap" });

export const metadata = conceptMetadata("Concept: Falcore brand sheet");

const BASE = "/concepts/brand";

const FINALISTS = [
  {
    n: 1,
    name: "Falcon Ring",
    idea: "One constant-weight ring whose upper end curls into a sharp raptor hook aimed at a solid core dot: core, cycle and falcon head in profile, with the dot as the eye.",
    lockupRatio: 1226 / 400,
  },
  {
    n: 2,
    name: "Stoop onto the core",
    idea: "A long folded wing plunges to a razor point while a shorter wing hangs back on the same diagonal, and a solid core dot sits in the notch: a falcon striking its core.",
    lockupRatio: 366.9 / 100,
  },
];

const SWATCHES = [
  { name: "White", hex: "#ffffff", dark: false },
  { name: "Panel", hex: "#fafafa", dark: false },
  { name: "Hairline", hex: "#ebebeb", dark: false },
  { name: "Soft grey", hex: "#6b6f78", dark: true },
  { name: "Ink", hex: "#17181a", dark: true },
  { name: "Glow", hex: "#aab6fa", dark: false },
  { name: "Focus", hex: "#4f5bd5", dark: true },
  { name: "Selection", hex: "#dfe4fd", dark: false },
];

const TINTS = [
  { name: "Periwinkle", bg: "#eef0ff", ink: "#3f46a8" },
  { name: "Green", bg: "#e6f6ee", ink: "#1e6b45" },
  { name: "Amber", bg: "#fdf1e3", ink: "#8a5316" },
  { name: "Rose", bg: "#fbe9f1", ink: "#9a2f5e" },
];

const SCALE = [
  { name: "Display", size: "64 / 64", cls: "sDisplay" },
  { name: "Heading", size: "40 / 44", cls: "sHeading" },
  { name: "Title", size: "24 / 30", cls: "sTitle" },
  { name: "Body", size: "17 / 28", cls: "sBody" },
  { name: "Small", size: "14 / 20", cls: "sSmall" },
] as const;

const VOICE = [
  "Plain words. If a sentence needs a glossary, it gets rewritten.",
  "Direct. Say what gets built, what it costs and when it ships.",
  "US English, written for owners and operators, not engineers.",
];

function Img({ src, w, h, alt, className }: { src: string; w: number; h: number; alt: string; className?: string }) {
  return <Image src={src} width={w} height={h} alt={alt} className={className} unoptimized />;
}

function Header({ n, dark }: { n: number; dark?: boolean }) {
  const lockup = dark ? "lockup-white.svg" : "lockup.svg";
  const ratio = FINALISTS[n - 1].lockupRatio;
  return (
    <div className={`${styles.hdr} ${dark ? styles.hdrDark : ""}`}>
      <Img src={`${BASE}/finalist-${n}/${lockup}`} w={Math.round(22 * ratio)} h={22} alt="Falcore" className={styles.hdrLogo} />
      <nav className={styles.hdrNav} aria-hidden>
        <span>Services</span>
        <span>Work</span>
        <span>About</span>
      </nav>
      <span className={styles.hdrCta}>Book a call</span>
    </div>
  );
}

export default function BrandPage() {
  return (
    <main className={`${styles.page} ${font.className}`}>
      <div className={styles.frame}>
        <header className={styles.top}>
          <h1 className={styles.title}>
            Falcore brand sheet. <span>Two marks, one system.</span>
          </h1>
          <p className={styles.sub}>
            Both finalists are built from exact circles and straight cuts, so they hold at 16px. Pick one and the rest of the system stays the same.
          </p>
        </header>

        {FINALISTS.map((f) => (
          <section key={f.n} className={styles.finalist} aria-labelledby={`f${f.n}`}>
            <div className={styles.fHead}>
              <span className={styles.fNum}>Option {f.n}</span>
              <h2 id={`f${f.n}`} className={styles.fName}>
                {f.name}
              </h2>
              <p className={styles.fIdea}>{f.idea}</p>
            </div>

            <div className={styles.markRow}>
              <div className={styles.markCell}>
                <Img src={`${BASE}/finalist-${f.n}/mark.svg`} w={220} h={220} alt={`${f.name} mark on white`} className={styles.markBig} />
              </div>
              <div className={`${styles.markCell} ${styles.inkCell}`}>
                <Img src={`${BASE}/finalist-${f.n}/mark-white.svg`} w={220} h={220} alt={`${f.name} mark on ink`} className={styles.markBig} />
              </div>
            </div>

            <div className={styles.grid3}>
              <div className={styles.cell}>
                <span className={styles.cellLabel}>Nav lockup</span>
                <div className={styles.cellBody}>
                  <Img src={`${BASE}/finalist-${f.n}/lockup.svg`} w={Math.round(34 * f.lockupRatio)} h={34} alt="Lockup" />
                </div>
              </div>
              <div className={styles.cell}>
                <span className={styles.cellLabel}>Favicon, 16 / 32 / 64</span>
                <div className={`${styles.cellBody} ${styles.favRow}`}>
                  <Img src={`${BASE}/finalist-${f.n}/favicon.png`} w={16} h={16} alt="Favicon 16px" />
                  <Img src={`${BASE}/finalist-${f.n}/favicon.png`} w={32} h={32} alt="Favicon 32px" />
                  <Img src={`${BASE}/finalist-${f.n}/favicon.png`} w={64} h={64} alt="Favicon 64px" className={styles.favUp} />
                </div>
              </div>
              <div className={styles.cell}>
                <span className={styles.cellLabel}>App icon, 120 / 60</span>
                <div className={`${styles.cellBody} ${styles.favRow}`}>
                  <Img src={`${BASE}/finalist-${f.n}/app-icon.png`} w={120} h={120} alt="App icon 120px" className={styles.app} />
                  <Img src={`${BASE}/finalist-${f.n}/app-icon.png`} w={60} h={60} alt="App icon 60px" className={styles.app} />
                </div>
              </div>
            </div>

            <div className={styles.grid2}>
              <div className={styles.cell}>
                <span className={styles.cellLabel}>Header</span>
                <div className={styles.mockWrap}>
                  <Header n={f.n} />
                </div>
                <div className={styles.mockWrap}>
                  <Header n={f.n} dark />
                </div>
              </div>
              <div className={styles.cell}>
                <span className={styles.cellLabel}>Open Graph, 1200 x 630</span>
                <div className={styles.ogWrap}>
                  <Img src={`${BASE}/finalist-${f.n}/og.png`} w={1200} h={630} alt={`Open Graph image for option ${f.n}`} className={styles.og} />
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className={styles.system} aria-labelledby="system">
          <div className={styles.fHead}>
            <span className={styles.fNum}>Shared system</span>
            <h2 id="system" className={styles.fName}>
              Calm, white, one accent
            </h2>
            <p className={styles.fIdea}>The same palette, type and voice carry either mark.</p>
          </div>

          <div className={styles.swatches}>
            {SWATCHES.map((s) => (
              <div key={s.hex} className={styles.swatch}>
                <div className={styles.chip} style={{ background: s.hex }} />
                <div className={styles.swMeta}>
                  <span>{s.name}</span>
                  <code>{s.hex}</code>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.tints}>
            {TINTS.map((t) => (
              <span key={t.name} className={styles.tag} style={{ background: t.bg, color: t.ink }}>
                {t.name}
              </span>
            ))}
          </div>

          <div className={styles.grid2}>
            <div className={styles.cell}>
              <span className={styles.cellLabel}>Inter Tight</span>
              <div className={styles.scale}>
                {SCALE.map((s) => (
                  <div key={s.name} className={styles.scaleRow}>
                    <span className={styles.scaleMeta}>
                      {s.name} <code>{s.size}</code>
                    </span>
                    <span className={styles[s.cls]}>Systems that run on their own</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.cell}>
              <span className={styles.cellLabel}>Two-tone heading</span>
              <p className={styles.twoTone}>
                The technical arm <span>your business is missing.</span>
              </p>
              <span className={styles.cellLabel}>Buttons and tags</span>
              <div className={styles.btnRow}>
                <span className={styles.btnSolid}>Book a call</span>
                <span className={styles.btnGhost}>See the work</span>
                <span className={styles.btnFocus}>Focus state</span>
              </div>
              <div className={styles.btnRow}>
                <span className={styles.chipTag}>Websites</span>
                <span className={styles.chipTag}>Custom apps</span>
                <span className={styles.chipTag}>AI automations</span>
              </div>
              <p className={styles.selection}>
                Selected text looks <mark>like this</mark> in periwinkle.
              </p>
            </div>
          </div>

          <div className={styles.cell}>
            <span className={styles.cellLabel}>Voice</span>
            <ul className={styles.voice}>
              {VOICE.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <p className={styles.headline}>{HEADLINE}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
