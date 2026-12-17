import styles from "./site-nav.module.css";

export type NavIconName = "ai" | "automation" | "web" | "app";

function Glyph({ name }: { name: NavIconName }) {
  switch (name) {
    case "ai":
      return (
        <>
          <rect x="3" y="5.25" width="10" height="3" rx="1.5" className={styles.glyphSoft} />
          <rect x="3" y="10.5" width="13.5" height="3" rx="1.5" className={styles.glyphLine} />
          <rect x="3" y="15.75" width="8" height="3" rx="1.5" className={styles.glyphSoft} />
          <path
            className={`${styles.glyphAccent} ${styles.glyphSpark}`}
            d="M18.25 3.25c.32 1.9 1.1 2.68 3 3-1.9.32-2.68 1.1-3 3-.32-1.9-1.1-2.68-3-3 1.9-.32 2.68-1.1 3-3Z"
          />
          <circle className={`${styles.glyphAccent} ${styles.glyphSparkDot}`} cx="20.25" cy="13.5" r="1" />
        </>
      );
    case "automation":
      return (
        <>
          <rect x="2.75" y="3.25" width="7" height="7" rx="2" className={styles.glyphLine} />
          <rect x="14.25" y="13.75" width="7" height="7" rx="2" className={styles.glyphNode} />
          <path d="M9.75 6.75h5.5a2.5 2.5 0 0 1 2.5 2.5v4.5" className={styles.glyphPath} />
          <path d="M6.25 10.25v4.5a2.5 2.5 0 0 0 2.5 2.5h5.5" className={styles.glyphPathSoft} />
          <circle className={`${styles.glyphAccent} ${styles.glyphFlow}`} cx="17.75" cy="9.5" r="1.6" />
        </>
      );
    case "web":
      return (
        <>
          <rect x="2.5" y="3.75" width="19" height="16.5" rx="2.75" className={styles.glyphLine} />
          <path d="M2.5 8.25h19" className={styles.glyphPathSoft} />
          <circle cx="5.25" cy="6" r=".7" className={styles.glyphDot} />
          <circle cx="7.5" cy="6" r=".7" className={styles.glyphDot} />
          <rect
            x="5.5"
            y="11"
            width="7.5"
            height="2.25"
            rx="1.125"
            className={`${styles.glyphAccent} ${styles.glyphHero}`}
          />
          <rect x="5.5" y="15.25" width="4.5" height="2.25" rx="1.125" className={styles.glyphSoftFill} />
          <rect x="14.5" y="11" width="4" height="6.5" rx="1.25" className={styles.glyphSoft} />
        </>
      );
    default:
      return (
        <>
          <rect x="2.5" y="3.75" width="19" height="16.5" rx="2.75" className={styles.glyphLine} />
          <path d="M8 3.75v16.5" className={styles.glyphPathSoft} />
          <path d="M4.75 7.5h1M4.75 10h1" className={styles.glyphPathSoft} />
          <rect
            x="10.75"
            y="12.5"
            width="2.25"
            height="5"
            rx="1.125"
            className={`${styles.glyphAccent} ${styles.glyphBar}`}
          />
          <rect
            x="14.25"
            y="9.5"
            width="2.25"
            height="8"
            rx="1.125"
            className={`${styles.glyphAccent} ${styles.glyphBar}`}
          />
          <rect
            x="17.75"
            y="6.5"
            width="2.25"
            height="11"
            rx="1.125"
            className={`${styles.glyphAccent} ${styles.glyphBar}`}
          />
        </>
      );
  }
}

export function NavIcon({ name }: { name: NavIconName }) {
  return (
    <span className={styles.tile} data-icon={name} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <Glyph name={name} />
      </svg>
    </span>
  );
}
