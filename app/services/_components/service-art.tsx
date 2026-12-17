import { HugeiconsIcon } from "@hugeicons/react";
import { FlowConnectionIcon, Login01Icon } from "@hugeicons/core-free-icons";
import {
  ConnectedTiles,
  FlowLines,
  IllustrationStage,
  IsoBlocks,
  Orbit,
  WireframePage,
  type ConnectedTile,
  type IsoBlock,
} from "@/components/illustrations";
import styles from "./service-light.module.css";

export const SYSTEM_TOOLS: readonly ConnectedTile[] = [
  { brand: "gmail" },
  { brand: "calendar" },
  { brand: "sms" },
  { brand: "hubspot" },
  { brand: "sheets" },
  { brand: "quickbooks" },
];

export const APP_MODULES: readonly IsoBlock[] = [
  { x: 0, y: 0, w: 8, d: 6, h: 0.45, hatch: "left" },
  { x: 0.6, y: 0.6, z: 0.45, w: 3.2, d: 2.4, h: 1.9, label: "Client portal", tint: "blue", side: "left" },
  { x: 0.6, y: 3.6, z: 0.45, w: 3.2, d: 1.8, h: 0.8, hatch: "top", label: "Dashboard", tint: "green", side: "left" },
  { x: 4.4, y: 0.6, z: 0.45, w: 3, d: 2.4, h: 1.1, lift: 2.4, label: "Booking", tint: "violet", side: "above" },
  { x: 4.4, y: 3.6, z: 0.45, w: 3, d: 1.8, h: 1.1 },
];

function cx(...names: Array<string | false | undefined>) {
  return names.filter(Boolean).join(" ");
}

type Placement = "card" | "hero";

export function ServiceArt({ slug, placement }: { slug: string; placement: Placement }) {
  const card = placement === "card";
  const base = card ? styles.serviceArt : styles.heroArt;
  switch (slug) {
    case "ai-enablement":
      return (
        <IllustrationStage tone="white" dots={!card} padding="0.75rem" className={base}>
          <Orbit centerLabel="Your AI layer" className={styles.artOrbit} />
        </IllustrationStage>
      );
    case "systems-automations":
      return (
        <IllustrationStage padding="1rem" className={cx(base, card && styles.panelTinted)}>
          <ConnectedTiles
            items={SYSTEM_TOOLS}
            mark={<HugeiconsIcon icon={FlowConnectionIcon} strokeWidth={1.5} />}
            hubLabel="Your workflow"
            className={styles.artTiles}
          />
        </IllustrationStage>
      );
    case "web-design":
      return (
        <IllustrationStage
          fade="bottom"
          fadeAt="80%"
          padding={card ? "2rem 2rem 0" : "clamp(1rem, 4vw, 2.5rem) clamp(1rem, 4vw, 2.5rem) 0"}
          align="end"
          className={cx(base, card && styles.panelTinted)}
        >
          <WireframePage notes={["Your brand", "New inquiry"]} className={styles.artWire} />
        </IllustrationStage>
      );
    default:
      return (
        <IllustrationStage tone="white" dots={!card} padding="0.75rem" className={base}>
          <IsoBlocks blocks={APP_MODULES} className={styles.artIso} />
        </IllustrationStage>
      );
  }
}

export function ServiceDarkArt({ slug }: { slug: string }) {
  switch (slug) {
    case "ai-enablement":
      return (
        <FlowLines
          tone="dark"
          inputs={["Emails", "Calls", "Invoices", "Forms"]}
          outputLabel="Your AI layer"
          outputTint="neutral"
          result={{ label: "Reply drafted", note: "Waits for your OK", tint: "amber" }}
        />
      );
    case "systems-automations":
      return (
        <FlowLines
          tone="dark"
          inputs={["New lead", "Booking", "Payment", "Missed call"]}
          output={<HugeiconsIcon icon={FlowConnectionIcon} strokeWidth={1.5} />}
          outputLabel="Your workflow"
          outputTint="neutral"
          result={{ label: "CRM updated", note: "Reply sent" }}
        />
      );
    case "web-design":
      return <WireframePage variant="stack" tone="dark" notes={["Offer", "Proof", "Contact"]} />;
    default:
      return (
        <Orbit
          tone="dark"
          chips={[{ label: "Projects" }, { label: "Invoices" }, { label: "Clients" }, { label: "Bookings" }]}
          mark={<HugeiconsIcon icon={Login01Icon} strokeWidth={1.5} />}
          centerLabel="One login"
        />
      );
  }
}
