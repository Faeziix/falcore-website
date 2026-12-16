"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  CheckListIcon,
  Clock01Icon,
  File01Icon,
  Link01Icon,
  WorkflowSquare10Icon,
} from "@hugeicons/core-free-icons";
import type { BrandName } from "@/components/site-light/brand-icon";
import {
  Avatar,
  Icon,
  IconTile,
  MicroTag,
  Pill,
  Spinner,
  Stage,
  StatusGlyph,
  Table,
  Td,
  Th,
  Tr,
  WindowBar,
  cx,
  ui,
  useInView,
  usePrefersReducedMotion,
  type AvatarColor,
  type Status,
  PauseButton,
} from "@/components/product-ui";
import styles from "./enablement-map.module.css";

type RowStatus = "rebuilt" | "build" | "mapped" | "review";

type Owner = { name: string; agent?: boolean; color?: AvatarColor };

type Sop = {
  id: string;
  name: string;
  steps: number;
  ai: number;
  owner: Owner;
  status: RowStatus;
};

type PlanStep = {
  label: string;
  brand?: BrandName;
  icon?: IconSvgElement;
  ai?: boolean;
  person?: Owner;
};

type Department = {
  name: string;
  short: string;
  count: number;
  rows: Sop[];
  plan: PlanStep[];
  summary: string;
};

const YOU: Owner = { name: "You", color: "indigo" };

const DEPARTMENTS: Department[] = [
  {
    name: "Sales",
    short: "Sales",
    count: 6,
    rows: [
      { id: "SAL-04", name: "Quote a new inquiry", steps: 5, ai: 3, owner: { name: "Quote agent", agent: true }, status: "build" },
      { id: "SAL-05", name: "Follow up on quotes", steps: 4, ai: 3, owner: { name: "Follow-up agent", agent: true }, status: "rebuilt" },
      { id: "SAL-07", name: "Hand off won deals", steps: 6, ai: 0, owner: { name: "Dana Whitaker", color: "indigo" }, status: "review" },
      { id: "SAL-02", name: "Qualify inbound leads", steps: 5, ai: 2, owner: { name: "Dana Whitaker", color: "indigo" }, status: "build" },
      { id: "SAL-06", name: "Book site visits", steps: 4, ai: 0, owner: { name: "Luis Ortega", color: "teal" }, status: "mapped" },
      { id: "SAL-01", name: "Update the pipeline", steps: 3, ai: 0, owner: { name: "Dana Whitaker", color: "indigo" }, status: "mapped" },
    ],
    plan: [
      { label: "Read the inquiry", brand: "gmail" },
      { label: "Look up the client", brand: "hubspot" },
      { label: "Draft the quote from your price list", brand: "sheets", ai: true },
      { label: "You approve and send", person: YOU },
    ],
    summary:
      "Sales: 6 SOPs mapped. Quote a new inquiry is rebuilt with AI. The quote agent reads the inquiry, looks up the client in HubSpot and drafts the quote from your price list, then waits for you to approve and send it.",
  },
  {
    name: "Finance",
    short: "Finance",
    count: 6,
    rows: [
      { id: "FIN-02", name: "Match payments to invoices", steps: 5, ai: 3, owner: { name: "Books agent", agent: true }, status: "build" },
      { id: "FIN-04", name: "Chase overdue invoices", steps: 4, ai: 3, owner: { name: "Billing agent", agent: true }, status: "rebuilt" },
      { id: "FIN-03", name: "Approve vendor bills", steps: 3, ai: 0, owner: { name: "Mark Ellis", color: "amber" }, status: "review" },
      { id: "FIN-01", name: "Collect receipts", steps: 4, ai: 2, owner: { name: "Priya Shah", color: "teal" }, status: "build" },
      { id: "FIN-05", name: "Monthly close report", steps: 6, ai: 0, owner: { name: "Priya Shah", color: "teal" }, status: "mapped" },
      { id: "FIN-06", name: "Run payroll checks", steps: 4, ai: 0, owner: { name: "Mark Ellis", color: "amber" }, status: "mapped" },
    ],
    plan: [
      { label: "Pull the bank feed", brand: "quickbooks" },
      { label: "Match each payment to an invoice", ai: true },
      { label: "Ask for missing receipts", brand: "gmail" },
      { label: "You review the exceptions", person: YOU },
    ],
    summary:
      "Finance: 6 SOPs mapped. Match payments to invoices is rebuilt with AI. The books agent pulls the bank feed, matches each payment to an invoice and asks for missing receipts, then you review the exceptions.",
  },
  {
    name: "Operations",
    short: "Ops",
    count: 6,
    rows: [
      { id: "OPS-07", name: "Answer staff questions", steps: 4, ai: 3, owner: { name: "Ops agent", agent: true }, status: "build" },
      { id: "OPS-02", name: "Sync jobs to the schedule", steps: 5, ai: 4, owner: { name: "Sync agent", agent: true }, status: "rebuilt" },
      { id: "OPS-05", name: "Log site incidents", steps: 3, ai: 0, owner: { name: "Luis Ortega", color: "teal" }, status: "review" },
      { id: "OPS-04", name: "Order materials", steps: 5, ai: 2, owner: { name: "Luis Ortega", color: "teal" }, status: "build" },
      { id: "OPS-01", name: "Onboard a new hire", steps: 6, ai: 0, owner: { name: "Mark Ellis", color: "amber" }, status: "mapped" },
      { id: "OPS-03", name: "Check vendor invoices", steps: 4, ai: 0, owner: { name: "Luis Ortega", color: "teal" }, status: "mapped" },
    ],
    plan: [
      { label: "Read the question", brand: "sms" },
      { label: "Search your SOPs", ai: true },
      { label: "Draft the answer with the source", ai: true },
      { label: "The manager signs off", person: { name: "Mark Ellis", color: "amber" } },
    ],
    summary:
      "Operations: 6 SOPs mapped. Answer staff questions is rebuilt with AI. The ops agent reads the question, searches your SOPs and drafts an answer with its source, then the manager signs off.",
  },
  {
    name: "Support",
    short: "Support",
    count: 6,
    rows: [
      { id: "SUP-01", name: "Answer customer emails", steps: 4, ai: 3, owner: { name: "Support agent", agent: true }, status: "build" },
      { id: "SUP-03", name: "Tag and route tickets", steps: 3, ai: 3, owner: { name: "Routing agent", agent: true }, status: "rebuilt" },
      { id: "SUP-04", name: "Approve refunds", steps: 4, ai: 0, owner: { name: "Ana Reyes", color: "red" }, status: "review" },
      { id: "SUP-02", name: "Update help articles", steps: 5, ai: 2, owner: { name: "Ana Reyes", color: "red" }, status: "build" },
      { id: "SUP-05", name: "Weekly ticket report", steps: 3, ai: 0, owner: { name: "Ana Reyes", color: "red" }, status: "mapped" },
      { id: "SUP-06", name: "Onboard new customers", steps: 5, ai: 0, owner: { name: "Ben Hale", color: "teal" }, status: "mapped" },
    ],
    plan: [
      { label: "Read the customer email", brand: "gmail" },
      { label: "Find the answer in your help docs", ai: true },
      { label: "Draft the reply", ai: true },
      { label: "Your team reviews and sends", person: { name: "Ana Reyes", color: "red" } },
    ],
    summary:
      "Support: 6 SOPs mapped. Answer customer emails is rebuilt with AI. The support agent reads the email, finds the answer in your help docs and drafts the reply, then your team reviews and sends it.",
  },
  {
    name: "Development",
    short: "Dev",
    count: 6,
    rows: [
      { id: "DEV-03", name: "Turn calls into tickets", steps: 4, ai: 3, owner: { name: "Ticket agent", agent: true }, status: "build" },
      { id: "DEV-05", name: "Write release notes", steps: 3, ai: 2, owner: { name: "Notes agent", agent: true }, status: "rebuilt" },
      { id: "DEV-04", name: "Set up a new project", steps: 6, ai: 0, owner: { name: "Sam Cole", color: "indigo" }, status: "review" },
      { id: "DEV-02", name: "Test before release", steps: 5, ai: 2, owner: { name: "Sam Cole", color: "indigo" }, status: "build" },
      { id: "DEV-01", name: "Triage bug reports", steps: 4, ai: 0, owner: { name: "Sam Cole", color: "indigo" }, status: "mapped" },
      { id: "DEV-06", name: "Review access requests", steps: 3, ai: 0, owner: { name: "Sam Cole", color: "indigo" }, status: "mapped" },
    ],
    plan: [
      { label: "Transcribe the call", brand: "meet" },
      { label: "Draft the tickets", ai: true },
      { label: "Link them to the project", icon: Link01Icon },
      { label: "An engineer reviews and ships", person: { name: "Sam Cole", color: "indigo" } },
    ],
    summary:
      "Development: 6 SOPs mapped. Turn calls into tickets is rebuilt with AI. The ticket agent transcribes the call, drafts the tickets and links them to the project, then an engineer reviews and ships.",
  },
];

const PHASES = [700, 700, 700, 900, 1400, 1600] as const;
const STILL = 4;
const LAST = PHASES.length - 1;

function StatusPill({ status }: { status: RowStatus }) {
  switch (status) {
    case "rebuilt":
      return (
        <Pill family="green" icon={<StatusGlyph state="completed" size={12} />} flip>
          Rebuilt
        </Pill>
      );
    case "build":
      return (
        <Pill family="violet" icon={<Spinner size={12} />} flip>
          In build
        </Pill>
      );
    case "mapped":
      return (
        <Pill family="blue" icon={<Icon icon={CheckListIcon} size={12} />}>
          Mapped
        </Pill>
      );
    default:
      return (
        <Pill family="amber" icon={<Icon icon={Alert02Icon} size={12} />}>
          Needs review
        </Pill>
      );
  }
}

function StepBar({ steps, ai, animate }: { steps: number; ai: number; animate?: boolean }) {
  return (
    <span className={styles.stepBar}>
      {Array.from({ length: steps }, (_, index) => {
        const start = Math.max(0, steps - 1 - ai);
        const isAi = ai > 0 && index >= start && index < start + ai;
        return (
          <i
            key={index}
            className={cx(isAi && styles.segAi, isAi && animate && styles.segFill)}
            style={isAi && animate ? { animationDelay: `${450 + index * 120}ms` } : undefined}
          />
        );
      })}
    </span>
  );
}

function OwnerCell({ owner }: { owner: Owner }) {
  return (
    <>
      <Avatar name={owner.name} agent={owner.agent} color={owner.color} size={18} />
      <span>{owner.name}</span>
    </>
  );
}

function planState(index: number, total: number, phase: number): Status {
  if (index === total - 1) return phase >= 3 ? "waiting" : "queued";
  if (phase > index) return "completed";
  if (phase === index) return "running";
  return "queued";
}

function PlanItem({ step, state }: { step: PlanStep; state: Status }) {
  const tile = step.person ? (
    <Avatar name={step.person.name} color={step.person.color} size={20} />
  ) : step.brand ? (
    <IconTile brand={step.brand} size={20} />
  ) : step.icon ? (
    <IconTile tint="cyan" icon={step.icon} size={20} />
  ) : (
    <IconTile tint="violet" sparkle size={20} />
  );
  return (
    <li className={cx(styles.planItem, state === "queued" && styles.planQueued)}>
      <span className={styles.planTile}>{tile}</span>
      <span className={styles.planLabel}>
        {step.label}
        {step.ai ? <MicroTag sparkle>AI</MicroTag> : null}
      </span>
      {state === "waiting" ? (
        <Pill family="amber" icon={<Icon icon={Clock01Icon} size={12} />} flip>
          Waiting for you
        </Pill>
      ) : (
        <StatusGlyph key={state} state={state} size={16} className={styles.planGlyph} />
      )}
    </li>
  );
}

export function EnablementMap({ initialDepartment = 0 }: { initialDepartment?: number } = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const switcherRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const reduced = usePrefersReducedMotion();
  const inView = useInView(rootRef, 0.3);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const [dept, setDept] = useState(initialDepartment);
  const [phaseState, setPhase] = useState(STILL);
  const playing = !reduced && inView && !paused;
  const phase = reduced ? STILL : phaseState;

  useEffect(() => {
    if (!playing) return;
    if (phase === LAST && manual) return;
    const timer = window.setTimeout(() => {
      if (phase === LAST) {
        setDept((current) => (current + 1) % DEPARTMENTS.length);
        setPhase(0);
      } else {
        setPhase(phase + 1);
      }
    }, PHASES[phase]);
    return () => window.clearTimeout(timer);
  }, [playing, phase, manual]);

  useEffect(() => {
    const list = switcherRef.current;
    const tab = tabRefs.current[dept];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 10, behavior: reduced ? "auto" : "smooth" });
  }, [dept, reduced]);

  const select = (index: number) => {
    setDept(index);
    setPhase(playing ? 0 : STILL);
    setManual(true);
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === "ArrowRight") next = (index + 1) % DEPARTMENTS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + DEPARTMENTS.length) % DEPARTMENTS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = DEPARTMENTS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const current = DEPARTMENTS[dept];
  const [selected, ...others] = current.rows;
  const rebuilt = phase >= 4;
  const panelId = `${baseId}-panel`;

  return (
    <div ref={rootRef} className={cx(ui.ui, styles.root)}>
      <Stage tone="canvas" className={cx(styles.stage, paused && ui.paused)}>
        <div className={styles.mock}>
          <div className={cx(ui.window, styles.window)}>
            <div aria-hidden="true">
              <WindowBar
                className={styles.bar}
                icon={WorkflowSquare10Icon}
                crumbs={["Process map", current.name]}
                right={
                  <>
                    <span className={styles.countPill}>
                      <Pill family="neutral" icon={<Icon icon={File01Icon} size={12} />}>
                        {current.count} SOPs mapped
                      </Pill>
                    </span>
                    <span className={styles.mappedBy}>
                      <Avatar name="Falcore" agent size={20} />
                      <span>Falcore</span>
                      <MicroTag>Agent</MicroTag>
                    </span>
                  </>
                }
              />
            </div>
            <div ref={switcherRef} className={styles.switcher} role="tablist" aria-label="Departments">
              {DEPARTMENTS.map((d, index) => (
                <button
                  key={d.name}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={index === dept}
                  aria-controls={panelId}
                  tabIndex={index === dept ? 0 : -1}
                  className={cx(ui.chip, styles.tab, index === dept && ui.chipActive)}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  <span aria-hidden="true">{d.short}</span>
                  <span className={ui.srOnly}>{d.name}</span>
                  <span className={ui.count} aria-hidden="true">
                    {d.count}
                  </span>
                </button>
              ))}
            </div>
            <div role="tabpanel" id={panelId} aria-labelledby={`${baseId}-tab-${dept}`}>
              <p className={ui.srOnly}>{current.summary}</p>
              <div aria-hidden="true">
                <Table columns="var(--sop-cols)" className={styles.table}>
                  <Tr>
                    <Th icon={File01Icon}>SOP</Th>
                    <Th className={styles.colSteps}>Steps</Th>
                    <Th>Status</Th>
                    <Th className={styles.colOwner} ai>
                      Owner
                    </Th>
                  </Tr>
                  <Tr key={`${dept}-${selected.id}`} selected enter={!reduced}>
                    <Td className={styles.sop}>
                      <Icon icon={File01Icon} className={styles.docGlyph} />
                      <span>{selected.name}</span>
                      <span className={cx(ui.mono, styles.sopId)}>{selected.id}</span>
                    </Td>
                    <Td className={styles.colSteps}>
                      <StepBar steps={selected.steps} ai={selected.ai} animate={!reduced} />
                    </Td>
                    <Td>
                      <StatusPill key={rebuilt ? "done" : "build"} status={rebuilt ? "rebuilt" : "build"} />
                    </Td>
                    <Td className={styles.colOwner}>
                      <OwnerCell owner={selected.owner} />
                    </Td>
                  </Tr>
                  {others.map((row, index) => (
                    <Tr key={`${dept}-${row.id}`} enter={!reduced} delay={(index + 1) * 60}>
                      <Td className={styles.sop}>
                        <Icon icon={File01Icon} className={styles.docGlyph} />
                        <span>{row.name}</span>
                        <span className={cx(ui.mono, styles.sopId)}>{row.id}</span>
                      </Td>
                      <Td className={styles.colSteps}>
                        <StepBar steps={row.steps} ai={row.ai} />
                      </Td>
                      <Td>
                        <StatusPill status={row.status} />
                      </Td>
                      <Td className={styles.colOwner}>
                        <OwnerCell owner={row.owner} />
                      </Td>
                    </Tr>
                  ))}
                </Table>
              </div>
            </div>
          </div>
        </div>

        <aside key={dept} className={cx(ui.float, styles.drawer, !reduced && ui.enter)} aria-hidden="true">
          <div className={styles.drawerHead}>
            <span className={styles.drawerTitle}>
              {selected.name}
              <span className={ui.mono}>{selected.id}</span>
            </span>
            <span className={styles.drawerSub}>Rebuilt workflow · {current.plan.length} steps</span>
          </div>
          <ol className={styles.plan}>
            {current.plan.map((step, index) => (
              <PlanItem key={step.label} step={step} state={planState(index, current.plan.length, phase)} />
            ))}
          </ol>
          <div className={styles.drawerFoot}>
            {rebuilt ? (
              <span key="saves" className={cx(styles.saves, !reduced && ui.enter)}>
                <StatusGlyph state="completed" size={14} />
                Live · you approve each run
              </span>
            ) : (
              <span className={styles.testing}>
                <Spinner size={12} />
                Test run in progress
              </span>
            )}
          </div>
        </aside>
      </Stage>
      {reduced ? null : (
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
      )}
    </div>
  );
}

