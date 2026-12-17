import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-light";
import {
  ConnectedTiles,
  FlowLines,
  GrowthCurve,
  Horizon,
  IllustrationStage,
  IsoBlocks,
  Orbit,
  Spot,
  ToolArcs,
  Tunnel,
  WireframePage,
  type StageFade,
  type Tone,
} from "@/components/illustrations";
import { conceptMetadata } from "../_lib/concept-content";
import styles from "./demo.module.css";

export const metadata = conceptMetadata("Concept: Illustrations");

type Entry = {
  id: string;
  name: string;
  idea: string;
  aspect: string;
  fade?: StageFade;
  fadeAt?: string;
  padding?: string;
  dots?: boolean;
  bleed?: boolean;
  align?: "center" | "end" | "start";
  render: (tone: Tone) => ReactNode;
};

const ENTRIES: Entry[] = [
  {
    id: "orbit",
    name: "Orbit",
    idea: "AI Enablement: each department reports what its AI just handled.",
    aspect: "4 / 3",
    render: (tone) => <Orbit tone={tone} centerLabel="Your AI layer" />,
  },
  {
    id: "tiles",
    name: "Connected tiles",
    idea: "Systems & Automations: the tools you already use, wired together.",
    aspect: "16 / 10",
    render: (tone) => <ConnectedTiles tone={tone} hubLabel="Your workflow" />,
  },
  {
    id: "iso",
    name: "Iso blocks",
    idea: "Custom Web Applications: a portal, dashboard and booking module snapping into one app.",
    aspect: "4 / 3",
    render: (tone) => <IsoBlocks tone={tone} />,
  },
  {
    id: "wire",
    name: "Wireframe page",
    idea: "Web Design: a visitor clicks Book a call and an inquiry lands.",
    aspect: "4 / 3",
    fade: "bottom",
    fadeAt: "78%",
    padding: "2rem 2rem 0",
    align: "end",
    render: (tone) => <WireframePage tone={tone} notes={["Your brand", "New inquiry"]} />,
  },
  {
    id: "stack",
    name: "Wireframe page, exploded",
    idea: "Web Design: the sections of a page pulled apart.",
    aspect: "4 / 3",
    render: (tone) => <WireframePage variant="stack" tone={tone} />,
  },
  {
    id: "tunnel",
    name: "Tunnel",
    idea: "Dark-band backdrop: everything drawn into one place.",
    aspect: "16 / 10",
    bleed: true,
    dots: false,
    render: (tone) => <Tunnel tone={tone} fill />,
  },
  {
    id: "horizon",
    name: "Horizon",
    idea: "One restrained glow for a closing band. The light version is monochrome.",
    aspect: "16 / 10",
    bleed: true,
    dots: false,
    render: (tone) => <Horizon tone={tone} fill />,
  },
  {
    id: "flow",
    name: "Flow lines",
    idea: "Leads, forms and email arrive, and one result goes out.",
    aspect: "16 / 10",
    render: (tone) => <FlowLines tone={tone} inputs={["Emails", "Calls", "Forms", "Invoices"]} outputLabel="Handled" />,
  },
  {
    id: "growth",
    name: "Growth curve",
    idea: "Proof and results moments, with no numbers on the axes.",
    aspect: "16 / 10",
    bleed: true,
    padding: "0",
    render: (tone) => <GrowthCurve tone={tone} label="Booked calls" />,
  },
  {
    id: "arcs",
    name: "Tool arcs",
    idea: "Your tools talking to each other, tool to tool.",
    aspect: "16 / 9",
    render: (tone) => <ToolArcs tone={tone} />,
  },
  ...(["sop", "approval", "follow", "alert", "pages", "search", "portal", "merge", "plan", "reply", "edit"] as const).map(
    (name): Entry => ({
      id: `spot-${name}`,
      name: `Spot: ${name}`,
      idea: "Live product moments for outcome cells.",
      aspect: "16 / 10",
      padding: "0",
      render: (tone) => <Spot name={name} tone={tone} />,
    })
  ),
];

export default function IllustrationsConceptPage() {
  return (
    <SiteShell>
      <div className={styles.page}>
        <header className={styles.intro}>
          <h1>Illustration kit</h1>
          <p>Live UI scenes for each service, light and dark.</p>
        </header>

        {ENTRIES.map((entry) => (
          <section key={entry.id} className={styles.item} id={entry.id}>
            <div className={styles.meta}>
              <h2>{entry.name}</h2>
              <p>{entry.idea}</p>
            </div>
            <div className={styles.pair}>
              {(["light", "dark"] as const).map((tone) => (
                <IllustrationStage
                  key={tone}
                  tone={tone === "dark" ? "dark" : "canvas"}
                  aspect={entry.aspect}
                  fade={entry.fade}
                  fadeAt={entry.fadeAt}
                  dots={entry.dots}
                  bleed={entry.bleed}
                  padding={entry.padding}
                  align={entry.align}
                >
                  {entry.render(tone)}
                </IllustrationStage>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
