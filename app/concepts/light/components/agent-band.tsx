"use client";

import { useRef, useState, type ReactNode } from "react";
import { BookOpen01Icon, File02Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import {
  AvatarStack,
  Icon,
  IconTile,
  Meter,
  MicroTag,
  Pill,
  Stage,
  ToolChip,
  UiButton,
  cx,
  ui,
  useInView,
  usePrefersReducedMotion,
  useSequence,
  PauseButton,
} from "@/components/product-ui";
import b from "./agent-band.module.css";

type Tool = { brand?: BrandName; icon?: IconSvgElement; verb: string; detail: string };

type Agent = {
  name: string;
  brand: BrandName;
  id: string;
  worked: string;
  tools: [Tool, Tool];
  result: ReactNode;
  age: string;
  summary: string;
};

const AGENTS: Agent[] = [
  {
    name: "Sales",
    brand: "hubspot",
    id: "SAL-AGENT",
    worked: "Worked for 6s",
    tools: [
      { brand: "sheets", verb: "Read price list", detail: "Sheets" },
      { brand: "hubspot", verb: "Created deal", detail: "HubSpot" },
    ],
    result: (
      <div className={b.object}>
        <span className={b.objectRow}>
          <span>Quote Q-2041</span>
          <span className={ui.mono}>$18,400.00</span>
        </span>
        <Pill family="violet">Ready to send</Pill>
      </div>
    ),
    age: "2 min ago",
    summary: "Sales: the agent read the price list and drafted quote Q-2041 for $18,400.00. It is ready to send once you approve it.",
  },
  {
    name: "Finance",
    brand: "quickbooks",
    id: "FIN-AGENT",
    worked: "Worked for 9s",
    tools: [
      { brand: "stripe", verb: "Pulled 44 payments", detail: "Stripe" },
      { brand: "quickbooks", verb: "Reconciled", detail: "QuickBooks" },
    ],
    result: (
      <div className={b.object}>
        <Meter label="Matched 42 of 44 payments" value={42} max={44} display="95%" family="green" />
        <Pill state="waiting">2 need review</Pill>
      </div>
    ),
    age: "14 min ago",
    summary: "Finance: the agent matched 42 of 44 payments to their invoices and flagged 2 for a person to review.",
  },
  {
    name: "Operations",
    brand: "gmail",
    id: "OPS-AGENT",
    worked: "Worked for 4s",
    tools: [
      { brand: "gmail", verb: "Read vendor invoice", detail: "Gmail" },
      { icon: BookOpen01Icon, verb: "Checked SOP", detail: "Handbook" },
    ],
    result: (
      <div className={b.chat}>
        <span className={b.question}>Does Rivera Supply’s invoice match PO-1187?</span>
        <span className={b.answer}>Yes. Same items and total. Per SOP OPS-04, it goes to Luis to approve.</span>
        <span className={b.source}>
          <Icon icon={BookOpen01Icon} size={12} />
          SOP OPS-04
        </span>
      </div>
    ),
    age: "Just now",
    summary: "Operations: the agent checked a vendor invoice against purchase order PO-1187 and routed it for approval per SOP OPS-04.",
  },
  {
    name: "Support",
    brand: "gmail",
    id: "SUP-AGENT",
    worked: "Worked for 12s",
    tools: [
      { brand: "gmail", verb: "Read 18 emails", detail: "Support inbox" },
      { icon: File02Icon, verb: "Drafted replies", detail: "Help docs" },
    ],
    result: (
      <div className={b.object}>
        <span className={b.objectRow}>
          <span>Replies drafted</span>
          <span className={ui.mono}>18</span>
        </span>
        <span className={b.docMeta}>
          <AvatarStack
            size={18}
            people={[
              { name: "Ana Ruiz", color: "teal" },
              { name: "Ben Hale", color: "indigo" },
            ]}
          />
          <Pill state="waiting">2 need review</Pill>
        </span>
      </div>
    ),
    age: "1 h ago",
    summary: "Support: the agent read 18 customer emails, drafted replies from the help docs and left 2 for a person to review.",
  },
];

const PHASES = [1300, 700, 3000] as const;
const DURATIONS = AGENTS.flatMap(() => PHASES);
const STILL = DURATIONS.length - 1;

type Integration = { icon: BrandName; label: string };

export function AgentBand({ integrations }: { integrations: Integration[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(rootRef, 0.3);
  const [paused, setPaused] = useState(false);
  const playing = !reduced && inView && !paused;
  const sequence = useSequence(DURATIONS, { playing, start: STILL });
  const animated = !reduced && sequence !== STILL;
  const focus = animated ? Math.floor(sequence / PHASES.length) : -1;
  const phase = sequence % PHASES.length;

  return (
    <div ref={rootRef} className={b.root}>
      <ul className={ui.srOnly}>
        {AGENTS.map((agent) => (
          <li key={agent.id}>{agent.summary}</li>
        ))}
      </ul>
      <Stage tone="dark" className={cx(b.stage, paused && ui.paused)}>
        <div className={b.grid} aria-hidden="true">
          {AGENTS.map((agent, index) => {
            const focused = index === focus;
            const step = focused ? phase : 2;
            return (
              <div key={agent.id} className={cx(b.card, focused && b.focused)}>
                <div className={b.head}>
                  <IconTile brand={agent.brand} size={20} className={b.tile} />
                  <span className={b.name}>{agent.name}</span>
                  <span className={b.headRight}>
                    <MicroTag className={b.tag}>Agent</MicroTag>
                    <span className={cx(ui.mono, b.id)}>{agent.id}</span>
                  </span>
                </div>
                <div className={b.trace}>
                  {step === 0 ? (
                    <Pill state="thinking" />
                  ) : (
                    <span key="worked" className={b.worked}>
                      {agent.worked}
                      <svg viewBox="0 0 8 8" width="8" height="8" aria-hidden="true" focusable="false">
                        <path d="M2.5 1.5 6 4 2.5 6.5z" fill="currentColor" />
                      </svg>
                    </span>
                  )}
                </div>
                <div className={b.tools}>
                  {step >= 1
                    ? agent.tools.map((tool, toolIndex) => (
                        <span
                          key={tool.verb}
                          className={cx(b.chipWrap, focused && b.rise)}
                          style={focused ? { animationDelay: `${toolIndex * 120}ms` } : undefined}
                        >
                          <ToolChip brand={tool.brand} icon={tool.icon} verb={tool.verb} detail={tool.detail} className={b.toolChip} />
                        </span>
                      ))
                    : null}
                </div>
                <div className={cx(b.result, step < 2 && b.pending, focused && step === 2 && b.rise)}>{agent.result}</div>
                <div className={b.foot}>
                  <span className={ui.mono}>{agent.age}</span>
                  <UiButton className={b.review}>Review</UiButton>
                </div>
              </div>
            );
          })}
        </div>
      </Stage>
      {reduced ? null : (
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} dark className={b.pause} />
      )}
      <div className={b.strip}>
        <p className={b.status}>
          <i />
          {integrations.length} tools connected <span>· 0 errors</span>
        </p>
        <ul className={b.tiles} aria-label="Tools I connect">
          {integrations.map((tool) => (
            <li key={tool.label} title={tool.label}>
              <BrandIcon name={tool.icon} size={18} />
              <span className={ui.srOnly}>{tool.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
