"use client";

import { useRef, useState } from "react";
import {
  ArrowDown01Icon,
  ArrowReloadHorizontalIcon,
  Calendar03Icon,
  Call02Icon,
  Clock01Icon,
  GitBranchIcon,
  InboxIcon,
  Invoice01Icon,
  PencilEdit02Icon,
  PlayIcon,
  Settings01Icon,
  UserGroupIcon,
  WorkflowSquare10Icon,
} from "@hugeicons/core-free-icons";
import {
  ApprovalCard,
  AvatarStack,
  Canvas,
  CanvasLayer,
  Cursor,
  Edge,
  Edges,
  Icon,
  IconTile,
  Label,
  LinkChip,
  Meter,
  Node,
  Panel,
  PanelTitle,
  Pill,
  Port,
  Rail,
  RollingNumber,
  RunRow,
  Stage,
  StageMock,
  StatTile,
  StatusGlyph,
  Toggle,
  UiButton,
  Window,
  WindowBar,
  WindowTabs,
  cx,
  elbow,
  useInView,
  usePrefersReducedMotion,
  useSequence,
  ui,
  type NodeState,
  type Point,
  type Status,
  PauseButton,
} from "@/components/product-ui";
import h from "./live-system.module.css";

type Frame = { ms: number; p: number; cursor?: "move" | "press"; reset?: boolean };

const FRAMES: readonly Frame[] = [
  { ms: 400, p: 0 },
  { ms: 650, p: 1 },
  { ms: 650, p: 2 },
  { ms: 650, p: 3 },
  { ms: 1100, p: 4 },
  { ms: 550, p: 4, cursor: "move" },
  { ms: 280, p: 4, cursor: "press" },
  { ms: 450, p: 5 },
  { ms: 550, p: 6 },
  { ms: 1400, p: 7 },
  { ms: 260, p: 7, reset: true },
];

const DURATIONS = FRAMES.map((frame) => frame.ms);
const STILL_FRAME = 4;

const ORDER = ["trigger", "agent", "hubspot", "branch", "whatsapp", "calendar"] as const;
type StepId = (typeof ORDER)[number];

function activeIndex(p: number) {
  if (p <= 4) return p;
  if (p === 5) return 4;
  if (p === 6) return 5;
  return ORDER.length;
}

function nodeState(id: StepId, p: number): NodeState {
  const index = ORDER.indexOf(id);
  const active = activeIndex(p);
  if (index < active) return "done";
  if (index === active) return p === 4 ? "waiting" : "running";
  return "idle";
}

const PILL_STATE: Record<NodeState, Status | null> = {
  idle: null,
  running: "running",
  waiting: "waiting",
  done: "completed",
  failed: "failed",
  skipped: "skipped",
};

function NodePill({ state, trigger }: { state: NodeState; trigger?: boolean }) {
  const status = PILL_STATE[state];
  if (!status) return null;
  return (
    <Pill state={status} flip>
      {trigger && status === "completed" ? "Triggered" : undefined}
    </Pill>
  );
}

const RUN_DURATION = ["0.2s", "0.6s", "1.1s", "1.9s", "", "2.1s", "2.3s", "2.4s"];
const CAMERA = [0, 0, 0, 160, 300, 300, 400, 400];

const W = 248;
const COL = 300;
const CX = COL + W / 2;
const GMAIL_X = 16;
const Y = { trigger: 56, agent: 176, hubspot: 296, branch: 416, split: 600, calendar: 720 } as const;
const NODE_H = 76;
const BRANCH_H = 112;
const NO_PORT_X = COL + 44;

const DESK_EDGES: Record<string, readonly Point[]> = {
  agent: [
    [CX, Y.trigger + NODE_H + 5],
    [CX, Y.agent - 1],
  ],
  hubspot: [
    [CX, Y.agent + NODE_H + 5],
    [CX, Y.hubspot - 1],
  ],
  branch: [
    [CX, Y.hubspot + NODE_H + 5],
    [CX, Y.branch - 1],
  ],
  whatsapp: [
    [CX, Y.branch + BRANCH_H + 5],
    [CX, Y.split - 1],
  ],
  gmail: elbow([NO_PORT_X, Y.branch + BRANCH_H + 5], [GMAIL_X + W / 2, Y.split - 1], 0.45),
  calendar: [
    [CX, Y.split + NODE_H + 5],
    [CX, Y.calendar - 1],
  ],
};

const RAIL = [
  { label: "Inbox", icon: InboxIcon, badge: 3 },
  { label: "Leads", icon: UserGroupIcon },
  { label: "Calendar", icon: Calendar03Icon },
  { label: "Automations", icon: WorkflowSquare10Icon },
  { label: "Invoices", icon: Invoice01Icon },
];

const TABS = [
  { label: "Editor", icon: PencilEdit02Icon },
  { label: "Runs", icon: Clock01Icon, count: 148 },
  { label: "Settings", icon: Settings01Icon },
];

const TEAM = [
  { name: "Dana Whitaker", color: "indigo" as const },
  { name: "Luis Ortega", color: "amber" as const },
];

const SUMMARY =
  "Example automation run. A missed call after 6 pm is answered by an AI receptionist, saved to HubSpot as a contact and a task, and checked for a quote request. The booking link text waits for your approval, then the visit is booked for Tuesday at 8:30 am and synced to Google Calendar.";

function runStatus(p: number): Status {
  if (p === 4) return "waiting";
  if (p >= 7) return "completed";
  return "running";
}

function Bar({ compact }: { compact?: boolean }) {
  return (
    <WindowBar
      icon={WorkflowSquare10Icon}
      className={compact ? h.barCompact : h.barBleed}
      crumbs={compact ? ["After-hours call"] : ["Automations", "After-hours call"]}
      star={!compact}
      right={
        compact ? (
          <Toggle>Live</Toggle>
        ) : (
          <>
            <AvatarStack people={TEAM} more={1} />
            <span className={h.toolbarSep} />
            <Toggle>Live</Toggle>
            <UiButton icon={PlayIcon}>Run test</UiButton>
          </>
        )
      }
    />
  );
}

function ApprovalLayer({ frame, shown }: { frame: Frame; shown: boolean }) {
  const moving = frame.cursor !== undefined;
  return (
    <ApprovalCard
      shown={shown}
      className={h.approval}
      eyebrow="Send text"
      brand="sms"
      title="Send booking link to Maria Lopez"
      rationale="Asked for a kitchen quote. First open slot is Tue 8:30 am."
      to={{ name: "Maria Lopez", detail: "+1 512 555 0182", color: "red" }}
      body={
        <>
          Hi Maria, thanks for calling Reed Renovations. Pick a time for your kitchen quote here:{" "}
          <LinkChip>reedreno.com/book</LinkChip>
        </>
      }
      primary="Approve and send"
      secondary="Edit"
      tertiary="Skip"
      pressed={frame.cursor === "press"}
    >
      <span className={h.cursorAnchor}>
        <Cursor x={moving ? 74 : 250} y={moving ? -34 : 40} shown={moving} pressed={frame.cursor === "press"} />
      </span>
    </ApprovalCard>
  );
}

export function LiveSystem() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(rootRef, 0.3);
  const [paused, setPaused] = useState(false);
  const playing = !reduced && inView && !paused;
  const step = useSequence(DURATIONS, { playing, start: STILL_FRAME });
  const frame = reduced ? FRAMES[STILL_FRAME] : FRAMES[step];
  const p = frame.p;

  const state = (id: StepId) => nodeState(id, p);
  const decided = p >= 4;
  const approvalShown = p === 4 && !frame.reset;
  const status = runStatus(p);
  const completed = p >= 7 ? 150 : 149;
  const running = p >= 7 ? 0 : 1;
  const minutes = p >= 7 ? 214 : 212;

  const tile = {
    trigger: <IconTile tint="blue" icon={Call02Icon} size={26} />,
    agent: <IconTile tint="violet" sparkle size={26} />,
    hubspot: <IconTile brand="hubspot" size={26} />,
    branch: <IconTile tint="cyan" icon={GitBranchIcon} size={26} />,
    whatsapp: <IconTile brand="sms" size={26} />,
    gmail: <IconTile brand="gmail" size={26} />,
    calendar: <IconTile brand="calendar" size={26} />,
  };

  const latest = (
    <RunRow
      id={148}
      state={status}
      hint="Maria Lopez"
      active={p < 7}
      pill={status === "waiting"}
      duration={status === "waiting" ? undefined : RUN_DURATION[p]}
      age={p >= 7 ? "just now" : status === "running" ? "Running" : undefined}
    />
  );

  return (
    <div className={cx(ui.ui, h.root)} ref={rootRef} data-hero-run>
      <p className={ui.srOnly}>{SUMMARY}</p>
      <Stage tone="accent" className={h.stage}>
        <div className={cx((paused || !inView) && ui.paused)} aria-hidden="true">
          <div className={h.desk}>
            <StageMock top={48} left={48} width="calc(100% - 24px)" fadeAt="78%">
              <Window className={h.window}>
                <Bar />
                <WindowTabs tabs={TABS} active="Runs" />
                <div className={h.body}>
                  <Rail items={RAIL} active="Automations" />
                  <Canvas className={h.canvas}>
                    <div className={h.toolbar}>
                      <b>Run #148</b>
                      <span className={h.toolbarSep} />
                      <span className={h.toolbarMeta}>
                        <StatusGlyph state={status} />
                        Attempt 1
                        <Icon icon={ArrowDown01Icon} size={12} />
                      </span>
                      <span className={h.toolbarSep} />
                      <UiButton variant="text" icon={ArrowReloadHorizontalIcon}>
                        Re-run
                      </UiButton>
                    </div>
                    <CanvasLayer width={600} height={840} y={CAMERA[p]} className={cx(h.layer, frame.reset && h.resetting)}>
                      <Edges width={600} height={840}>
                        <Edge points={DESK_EDGES.agent} state={state("agent") === "idle" ? "idle" : "done"} />
                        <Edge points={DESK_EDGES.hubspot} state={state("hubspot") === "idle" ? "idle" : "done"} />
                        <Edge points={DESK_EDGES.branch} state={state("branch") === "idle" ? "idle" : "done"} />
                        <Edge points={DESK_EDGES.whatsapp} state={decided ? "done" : "idle"} />
                        <Edge points={DESK_EDGES.gmail} state={decided ? "skipped" : "idle"} />
                        <Edge points={DESK_EDGES.calendar} state={state("calendar") === "idle" ? "idle" : "done"} />
                      </Edges>
                      <Node
                        x={COL}
                        y={Y.trigger}
                        trigger
                        ring={p === 0}
                        tile={tile.trigger}
                        title="Missed call after 6 pm"
                        description="Phone line · (512) 555-0182"
                        state={state("trigger")}
                        pill={<NodePill state={state("trigger")} trigger />}
                      />
                      <Port x={CX} y={Y.trigger + NODE_H} done={state("agent") !== "idle"} />
                      <Node
                        x={COL}
                        y={Y.agent}
                        tile={tile.agent}
                        title="AI receptionist"
                        description="Answers, takes name, job and address"
                        state={state("agent")}
                        pill={<NodePill state={state("agent")} />}
                      />
                      <Port x={CX} y={Y.agent + NODE_H} done={state("hubspot") !== "idle"} />
                      <Node
                        x={COL}
                        y={Y.hubspot}
                        tile={tile.hubspot}
                        title="Create contact and task"
                        description="Owner: Dana Whitaker"
                        state={state("hubspot")}
                        pill={<NodePill state={state("hubspot")} />}
                      />
                      <Port x={CX} y={Y.hubspot + NODE_H} done={state("branch") !== "idle"} />
                      <Node
                        x={COL}
                        y={Y.branch}
                        height={BRANCH_H}
                        tile={tile.branch}
                        title="If: wants a quote"
                        description="Caller asked for a price"
                        state={state("branch")}
                        pill={<NodePill state={state("branch")} />}
                      />
                      <span className={h.branchLabel} style={{ left: NO_PORT_X - 22, top: Y.branch + BRANCH_H - 22 }}>
                        No
                      </span>
                      <span className={h.branchLabel} style={{ left: CX + 10, top: Y.branch + BRANCH_H - 22 }}>
                        Yes
                      </span>
                      <Port x={NO_PORT_X} y={Y.branch + BRANCH_H} />
                      <Port x={CX} y={Y.branch + BRANCH_H} done={decided} />
                      <Node
                        x={GMAIL_X}
                        y={Y.split}
                        tile={tile.gmail}
                        title="Send service guide"
                        description="Gmail · price sheet PDF"
                        state={decided ? "skipped" : "idle"}
                        pill={decided ? <Pill state="skipped" flip /> : null}
                      />
                      <Node
                        x={COL}
                        y={Y.split}
                        tile={tile.whatsapp}
                        title="Send booking link"
                        description={p >= 5 ? "SMS · approved by Dana" : "SMS · needs your OK"}
                        state={state("whatsapp")}
                        pill={<NodePill state={state("whatsapp")} />}
                      />
                      <Port x={CX} y={Y.split + NODE_H} done={state("calendar") !== "idle"} />
                      <Node
                        x={COL}
                        y={Y.calendar}
                        tile={tile.calendar}
                        title="Booked: Tue 8:30 am"
                        description="Synced to Google Calendar"
                        state={state("calendar")}
                        pill={<NodePill state={state("calendar")} />}
                      />
                    </CanvasLayer>
                    <Panel className={h.panel}>
                      <PanelTitle>Run history</PanelTitle>
                      <div className={h.runs}>
                        {latest}
                        <RunRow id={147} state="completed" hint="Dan Price" duration="2.4s" age="14 min ago" />
                        <RunRow id={146} state="waiting" pill age="1 h ago" />
                        <RunRow id={145} state="completed" hint="Priya Shah" duration="3.1s" age="yesterday" />
                      </div>
                      <div className={h.overview}>
                        <Label>Overview</Label>
                        <div className={h.stats}>
                          <StatTile family="green" glyph="completed" value={<RollingNumber value={completed} />} label="Completed" />
                          <StatTile family="red" glyph="failed" value="2" label="Failed" />
                          <StatTile glyph={running ? "running" : "paused"} value={<RollingNumber value={running} />} label="In progress" />
                          <StatTile value="2.6" unit="sec" label="Avg. run time" />
                        </div>
                        <Meter
                          className={h.meter}
                          label="AI receptionist minutes"
                          value={minutes}
                          max={500}
                          display={
                            <>
                              <RollingNumber value={minutes} /> / 500
                            </>
                          }
                        />
                      </div>
                    </Panel>
                  </Canvas>
                </div>
              </Window>
            </StageMock>
          </div>
          <div className={h.mob}>
            <StageMock top={16} left={16} width="calc(100% - 24px)" fadeAt="84%">
              <Window className={h.window}>
                <Bar compact />
                <WindowTabs tabs={TABS} active="Runs" />
                <Canvas style={{ height: 408 }}>
                  <CanvasLayer width={300} height={408} className={cx(frame.reset && h.resetting)}>
                    <Edges width={300} height={408}>
                      <Edge
                        points={[
                          [140, 129],
                          [140, 171],
                        ]}
                        state={state("agent") === "idle" ? "idle" : "done"}
                      />
                      <Edge
                        points={[
                          [140, 253],
                          [140, 311],
                        ]}
                        state={decided ? "done" : "idle"}
                      />
                    </Edges>
                    <Node
                      x={16}
                      y={48}
                      trigger
                      ring={p === 0}
                      tile={tile.trigger}
                      title="Missed call after 6 pm"
                      description="(512) 555-0182"
                      state={state("trigger")}
                      pill={<NodePill state={state("trigger")} trigger />}
                    />
                    <Port x={140} y={124} done={state("agent") !== "idle"} />
                    <Node
                      x={16}
                      y={172}
                      tile={tile.agent}
                      title="AI receptionist"
                      description="Takes name, job and address"
                      state={state("agent")}
                      pill={<NodePill state={state("agent")} />}
                    />
                    <Port x={140} y={248} done={decided} />
                    <span className={h.stepsChip} style={{ left: 140, top: 282 }}>
                      <StatusGlyph state={p >= 4 ? "completed" : p >= 2 ? "running" : "queued"} size={12} />2 steps
                    </span>
                    <Node
                      x={16}
                      y={312}
                      tile={tile.whatsapp}
                      title="Send booking link"
                      description={p >= 5 ? "SMS · approved by Dana" : "SMS · needs your OK"}
                      state={state("whatsapp")}
                      pill={<NodePill state={state("whatsapp")} />}
                    />
                  </CanvasLayer>
                </Canvas>
                <div className={h.mobRuns}>
                  <PanelTitle>Run history</PanelTitle>
                  {latest}
                  <RunRow id={147} state="completed" hint="Dan Price" duration="2.4s" age="14 min ago" />
                  <RunRow id={146} state="waiting" hint="Kevin Moss" age="1 h ago" />
                </div>
              </Window>
            </StageMock>
          </div>
          <ApprovalLayer frame={frame} shown={approvalShown} />
        </div>
      </Stage>
      {!reduced ? (
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
      ) : null}
    </div>
  );
}
