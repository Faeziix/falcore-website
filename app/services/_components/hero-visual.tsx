import { AppPreview } from "@/app/concepts/light/components/app-preview";
import { AutomationOrbit } from "@/app/concepts/light/components/automation-orbit";
import { EnablementMap } from "@/app/concepts/light/components/enablement-map";
import { SitePreview } from "@/app/concepts/light/site-preview";
import { Stage, StageMock } from "@/components/product-ui";
import type { HeroVisualName } from "../_lib/service-content";
import stage from "./hero-visual.module.css";
import styles from "./service-light.module.css";

export function HeroVisual({ name }: { name: HeroVisualName }) {
  switch (name) {
    case "enablement":
      return (
        <div className={styles.heroVisual}>
          <EnablementMap initialDepartment={1} />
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
          <Stage tone="warm" className={stage.stage}>
            <StageMock top="clamp(20px, 6%, 48px)" left="clamp(20px, 6%, 48px)" width="calc(100% - clamp(20px, 6%, 48px) + 24px)" fadeAt="70%">
              <SitePreview
                src="/work/sanaa-ouahmane/book-hero-cover-desktop.webp"
                width={2880}
                height={1800}
                host="sanaaouahmane.com"
                preload
              />
            </StageMock>
          </Stage>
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
