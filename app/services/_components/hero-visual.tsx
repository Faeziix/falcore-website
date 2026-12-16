import { AppPreview } from "@/app/concepts/light/components/app-preview";
import { AutomationOrbit } from "@/app/concepts/light/components/automation-orbit";
import { EnablementMap } from "@/app/concepts/light/components/enablement-map";
import { SitePreview } from "@/app/concepts/light/site-preview";
import type { HeroVisualName } from "../_lib/service-content";
import styles from "./service-light.module.css";

export function HeroVisual({ name }: { name: HeroVisualName }) {
  switch (name) {
    case "enablement":
      return (
        <div className={styles.heroVisual}>
          <EnablementMap />
        </div>
      );
    case "orbit":
      return (
        <div className={styles.heroVisual}>
          <AutomationOrbit />
        </div>
      );
    case "site":
      return (
        <div className={`${styles.heroVisual} ${styles.heroVisualWide}`}>
          <SitePreview
            src="/work/sanaa-ouahmane/book-hero-cover-desktop.webp"
            width={2880}
            height={1800}
            host="sanaaouahmane.com"
            preload
          />
        </div>
      );
    default:
      return (
        <div className={`${styles.heroVisual} ${styles.heroVisualWide}`}>
          <AppPreview />
        </div>
      );
  }
}
