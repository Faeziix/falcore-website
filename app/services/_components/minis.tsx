"use client";

import type { ReactNode } from "react";
import {
  CallMissed02Icon,
  Calendar03Icon,
  File01Icon,
  Folder01Icon,
  Globe02Icon,
  Image01Icon,
  Invoice01Icon,
  Link01Icon,
  Note01Icon,
  PlusSignIcon,
  Search01Icon,
  TextBoldIcon,
  TextItalicIcon,
  UserGroupIcon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import {
  ActivityEvent,
  ApprovalCard,
  Avatar,
  Chip,
  Count,
  Cursor,
  FloatingCard,
  Icon,
  IconTile,
  LinkChip,
  Meter,
  MicroTag,
  Panel,
  PanelTitle,
  Pill,
  RunRow,
  Sparkle,
  Stage,
  StageMock,
  StatusGlyph,
  StepCard,
  Table,
  Td,
  Th,
  Tr,
  TypeText,
  UiButton,
  Window,
  WindowBar,
  WindowTabs,
  cx,
  type Status,
} from "@/components/product-ui";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import type { MiniName } from "../_lib/service-content";
import { usePlayOnce } from "./use-play-once";
import s from "./minis.module.css";

type MiniProps = { step: number; playing: boolean };

const BLEED = "calc(100% - 48px)";

const SOP_STEPS: { text: string; ai?: boolean; who?: string; brand?: BrandName }[] = [
  { text: "Export the bank statement", who: "Dana" },
  { text: "Match payments to invoices", ai: true },
  { text: "Chase missing receipts", ai: true },
  { text: "Review the exceptions", who: "Dana" },
  { text: "Close the month in QuickBooks", brand: "quickbooks" },
];

const DEPARTMENTS: [string, number][] = [
  ["Sales", 6],
  ["Finance", 5],
  ["Operations", 7],
  ["Creative", 4],
];

function SopMini({ step }: MiniProps) {
  return (
    <StageMock top={28} left={24} width={BLEED} fadeAt="62%">
      <Window>
        <WindowBar
          icon={Note01Icon}
          crumbs={["SOPs", "Finance"]}
          right={<Pill family="neutral" icon={false}>22 mapped</Pill>}
        />
        <div className={s.deptRow}>
          {DEPARTMENTS.map(([name, count]) => (
            <Chip key={name} count={count} active={name === "Finance"}>
              {name}
            </Chip>
          ))}
        </div>
        <div className={s.docHead}>
          <IconTile icon={File01Icon} tint="blue" />
          <span className={s.docTitle}>
            <b>Month-end close</b>
            <span className={s.mono}>FIN-02 · mapped 2 days ago</span>
          </span>
        </div>
        <ol className={s.checklist}>
          {SOP_STEPS.map((item, index) => {
            const checked = index < Math.min(step, 3);
            return (
              <li key={item.text}>
                <span className={cx(s.check, checked && s.checkOn)} />
                <span className={s.checkText}>{item.text}</span>
                {item.ai ? <MicroTag sparkle>AI</MicroTag> : null}
                {item.who ? <Avatar name={item.who} color="teal" size={18} /> : null}
                {item.brand ? <BrandIcon name={item.brand} size={14} /> : null}
              </li>
            );
          })}
        </ol>
      </Window>
    </StageMock>
  );
}

const PROMPT = "Draft the Mitchell quote from our price list for my OK.";

const PLAN: { brand?: BrandName; text: string; state: Status }[] = [
  { brand: "gmail", text: "Read Dana Mitchell’s inquiry", state: "completed" },
  { brand: "sheets", text: "Priced 14 line items", state: "completed" },
  { text: "Draft ready · $18,400.00", state: "completed" },
  { text: "Waiting for your OK", state: "waiting" },
];

function PromptMini({ step, playing }: MiniProps) {
  const rows = playing ? Math.max(0, step - 1) : PLAN.length;
  return (
    <>
      <StageMock top={20} left={24} width="calc(100% - 48px)" fade="none">
        <div className={s.composer}>
          <p className={s.composerText}>
            {step === 0 && playing ? <span className={s.placeholder}>Ask the agent…</span> : <TypeText key={step > 0 ? "t" : "s"} text={PROMPT} playing={playing && step === 1} speed={14} />}
          </p>
          <span className={s.composerFoot}>
            <span className={s.plus}>
              <Icon icon={PlusSignIcon} />
            </span>
            <span className={s.sopChip}>
              <Icon icon={File01Icon} size={12} />
              SOP SAL-04
            </span>
            <span className={cx(s.model, s.wide)}>Falcore agent</span>
            <span className={s.send}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
                <path d="M8 13V3m0 0L3.5 7.5M8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </div>
      </StageMock>
      <StageMock top={124} left={36} width="min(300px, calc(100% - 60px))" fade="none">
        <Panel className={s.plan}>
          <span className={s.planHead}>
            <Sparkle size={12} className={s.violet} />
            Following SOP SAL-04, quote a new inquiry
          </span>
          <ul className={s.planList}>
            {PLAN.map((row, index) => (
              <li key={row.text} className={cx(index >= rows && s.hidden)}>
                <span className={s.planGlyph}>
                  {row.brand ? <BrandIcon name={row.brand} size={14} /> : <StatusGlyph state={row.state} size={14} />}
                </span>
                <span className={s.planText}>{row.text}</span>
                {row.state === "waiting" ? <Pill family="amber" icon={false}>You</Pill> : null}
              </li>
            ))}
          </ul>
        </Panel>
      </StageMock>
    </>
  );
}

function ApprovalMini({ step }: MiniProps) {
  const atButton = step >= 1;
  return (
    <>
      <StageMock top={24} left={24} width={BLEED} fade="none">
        <ApprovalCard
          className={s.staticFloat}
          eyebrow="Gmail · Needs your OK"
          brand="gmail"
          title="Payment reminder"
          rationale="14 days overdue · SOP FIN-03, step 4"
          to={{ name: "Priya Shah", detail: "Harbor Dental", color: "teal" }}
          body={
            <>
              Hi Priya, invoice #2291 for $1,240.00 is past due. <LinkChip>Pay invoice</LinkChip>
            </>
          }
          primary="Approve and send"
          secondary="Edit"
          tertiary="Skip"
          pressed={step === 2}
        />
      </StageMock>
      <Cursor x={atButton ? 112 : 230} y={atButton ? 240 : 300} shown={step >= 1} pressed={step === 2} />
    </>
  );
}

const REPLY_STEPS: { label: string; text: string; brand?: BrandName; tint?: "blue"; final: string }[] = [
  { label: "Missed call", text: "(512) 555-0182 · 2:04 am", tint: "blue", final: "(512) 555-0182 · 2:04 am" },
  { label: "Looked up caller", text: "Searching HubSpot…", brand: "hubspot", final: "New lead · Austin, TX" },
  { label: "SMS: Send text", text: "Preparing action…", brand: "sms", final: "Replied with two open slots" },
];

function ReplyMini({ step }: MiniProps) {
  const done = step >= 3;
  return (
    <StageMock top={28} left={24} width={BLEED} fadeAt="72%">
      <Panel className={s.thread}>
        <span className={s.threadHead}>
          <Avatar name="Agent" agent size={22} />
          <b>Lead reply agent</b>
          <Pill state={done ? "completed" : "running"} flip />
          <span className={cx(s.mono, s.timer, s.wide)}>{done ? "38s" : step >= 2 ? "21s" : "4s"}</span>
        </span>
        <div className={s.stepList}>
          {REPLY_STEPS.map((item, index) => {
            const state: Status = index < step ? "completed" : index === step ? "running" : "queued";
            return (
              <StepCard
                key={item.label}
                label={item.label}
                state={state}
                brand={item.brand}
                icon={item.brand ? undefined : CallMissed02Icon}
                tint={item.tint}
              >
                {index < step ? item.final : item.text}
              </StepCard>
            );
          })}
        </div>
      </Panel>
    </StageMock>
  );
}

const FOLLOW: { day: string; brand?: BrandName; verb: string; object: string; right?: ReactNode; skipped?: boolean }[] = [
  { day: "Day 0", brand: "gmail", verb: "Quote emailed,", object: "opened" },
  { day: "Day 2", brand: "sms", verb: "Follow-up sent,", object: "delivered" },
  { day: "Day 5", brand: "gmail", verb: "Reminder sent", object: "", right: <Pill family="green" icon={false}>Replied</Pill> },
  { day: "Day 6", brand: "calendar", verb: "Site visit booked", object: "Thu 9:00 am" },
  { day: "Day 9", verb: "Final nudge", object: "", skipped: true, right: <Pill state="skipped">Skipped</Pill> },
];

function FollowMini({ step }: MiniProps) {
  return (
    <StageMock top={28} left={24} width={BLEED} fadeAt="74%">
      <Window>
        <div className={s.contact}>
          <Avatar name="Jordan Pierce" color="indigo" size={28} />
          <span className={s.docTitle}>
            <b>Jordan Pierce</b>
            <span className={s.sub}>Quote sent 6 days ago</span>
          </span>
          <Pill family={step >= 3 ? "green" : "amber"} icon={false} flip>
            {step >= 3 ? "Booked" : "Following up"}
          </Pill>
        </div>
        <div className={s.timeline}>
          {FOLLOW.map((item, index) => (
            <ActivityEvent
              key={item.day}
              className={cx(index > step + 1 && s.hidden, item.skipped && s.muted)}
              glyph={item.brand ? <IconTile brand={item.brand} size={20} /> : <span className={s.eventGlyph}><StatusGlyph state="skipped" /></span>}
              actor={item.day}
              verb={item.verb}
              object={item.object || undefined}
              right={item.skipped ? <span className={s.skipNote}>lead replied</span> : item.right}
            />
          ))}
        </div>
      </Window>
    </StageMock>
  );
}

function AlertMini({ step }: MiniProps) {
  return (
    <>
      <StageMock top={28} left={24} width={BLEED} fadeAt="80%">
        <Window>
          <WindowBar brand={<IconTile brand="stripe" size={20} />} crumbs={["Automations", "Stripe to HubSpot"]} />
          <div className={s.runs}>
            <RunRow id={313} state={step >= 3 ? "completed" : "queued"} hint={step >= 3 ? "Retried by Sam" : "Waiting to retry"} duration={step >= 3 ? "1.8s" : undefined} age={step >= 3 ? "just now" : undefined} active={step >= 3} />
            <RunRow id={312} state="failed" hint="HubSpot timed out" age="9:14 am" active={step < 3} />
            <RunRow id={311} state="completed" hint="Invoice #2290" duration="1.2s" age="8:52 am" />
          </div>
        </Window>
      </StageMock>
      <FloatingCard shown={step >= 1} className={s.alert}>
        <span className={s.alertHead}>
          <BrandIcon name="sms" size={14} />
          Alert to Sam Kim
          <span className={cx(s.mono, s.push)}>9:14 am</span>
        </span>
        <p className={s.alertText}>Payment for invoice #2291 didn’t reach HubSpot.</p>
        <span className={s.alertFoot}>
          <UiButton variant="primary" pressed={step === 2}>
            Retry run
          </UiButton>
          <UiButton variant="text">Open</UiButton>
        </span>
      </FloatingCard>
    </>
  );
}

const INQUIRIES: { name: string; color: "indigo" | "teal" | "amber" | "red"; page: string; action: string; state: Status; family?: "green" | "blue" | "violet" }[] = [
  { name: "Maria L.", color: "teal", page: "/kitchens", action: "Call booked", state: "completed" },
  { name: "James C.", color: "indigo", page: "/baths", action: "Quote", state: "completed", family: "blue" },
  { name: "Priya S.", color: "amber", page: "/contact", action: "Called", state: "completed", family: "violet" },
  { name: "Tom H.", color: "indigo", page: "/decks", action: "Call booked", state: "completed" },
];

function InquiryMini({ step }: MiniProps) {
  return (
    <>
      <StageMock top={28} left={24} width={BLEED} fadeAt="70%">
        <Window>
          <WindowBar icon={Globe02Icon} crumbs={["Website", "Inquiries"]} right={<Count className={s.nowrap}>12 new</Count>} />
          <Table columns="minmax(0,1.1fr) minmax(0,0.9fr) minmax(0,1fr)">
            <Tr>
              <Th icon={UserGroupIcon}>Person</Th>
              <Th icon={File01Icon}>Page</Th>
              <Th>Action</Th>
            </Tr>
            {INQUIRIES.map((row, index) => (
              <Tr key={row.name} enter={step >= 1 && index === 0} selected={index === 0 && step >= 1}>
                <Td>
                  <Avatar name={row.name} color={row.color} />
                  <span>{row.name}</span>
                </Td>
                <Td>
                  <span className={s.mono}>{row.page}</span>
                </Td>
                <Td>
                  <Pill family={row.family ?? "green"} icon={false}>
                    {row.action}
                  </Pill>
                </Td>
              </Tr>
            ))}
          </Table>
        </Window>
      </StageMock>
    </>
  );
}

const HEADLINE = "Kitchens built around how you cook.";

function PhoneMini({ step, playing }: MiniProps) {
  const saved = !playing || step !== 1;
  return (
    <StageMock top={28} left="50%" width={236} fadeAt="74%" style={{ transform: "translateX(-50%)" }}>
      <div className={s.phone}>
        <div className={s.phoneScreen}>
          <span className={s.editBar}>
            <span className={s.saveState}>
              <StatusGlyph state={saved ? "completed" : "running"} size={12} />
              {saved ? "Saved · just now" : "Saving…"}
            </span>
            <UiButton variant="primary" className={s.publish}>
              Publish
            </UiButton>
          </span>
          <span className={s.siteNav}>
            <b>Reed Renovations</b>
            <span>Menu</span>
          </span>
          <span className={s.toolbar}>
            <Icon icon={TextBoldIcon} />
            <Icon icon={TextItalicIcon} />
            <Icon icon={Link01Icon} />
            <Icon icon={Image01Icon} />
          </span>
          <span className={s.editable}>
            {playing ? <TypeText key={step} text={HEADLINE} playing={step === 1} speed={26} /> : HEADLINE}
            <span className={s.youTag}>You</span>
          </span>
          <span className={s.siteBody}>Design, permits and build by one Austin crew.</span>
          <span className={s.siteButton}>Book a visit</span>
        </div>
      </div>
    </StageMock>
  );
}

function SearchMini() {
  return (
    <>
      <StageMock top={28} left={24} width={BLEED} fadeAt="70%">
        <Window>
          <div className={s.searchBar}>
            <Icon icon={Search01Icon} />
            kitchen remodel austin
          </div>
          <div className={s.result}>
            <span className={s.resultSite}>
              <IconTile solid size={22}>
                <span className={s.favicon}>R</span>
              </IconTile>
              <span className={s.docTitle}>
                <b>Reed Renovations</b>
                <span className={s.mono}>reedreno.com › kitchens</span>
              </span>
            </span>
            <span className={s.resultTitle}>Kitchen Remodeling in Austin, TX | Reed Renovations</span>
            <span className={s.sitelinks}>
              <Chip>Kitchens</Chip>
              <Chip>Bathrooms</Chip>
              <Chip>Book a visit</Chip>
            </span>
          </div>
        </Window>
      </StageMock>
      <FloatingCard className={s.checks}>
        <PanelTitle>Search checks</PanelTitle>
        <ul className={s.checkList}>
          <li>
            <StatusGlyph state="completed" />
            Structured data valid
          </li>
          <li>
            <StatusGlyph state="completed" />
            Mobile-friendly
          </li>
          <li>
            <StatusGlyph state="queued" />
            Re-crawl requested
          </li>
        </ul>
      </FloatingCard>
    </>
  );
}

const SIDEBAR: { icon: typeof Folder01Icon; label: string; count: number }[] = [
  { icon: Folder01Icon, label: "Projects", count: 12 },
  { icon: UserMultiple02Icon, label: "Clients", count: 48 },
  { icon: Calendar03Icon, label: "Schedule", count: 9 },
  { icon: Invoice01Icon, label: "Invoices", count: 3 },
  { icon: UserGroupIcon, label: "Team", count: 6 },
];

const PROJECTS: { client: string; color: "indigo" | "teal" | "amber" | "red"; stage: string; family: "violet" | "amber" | "green" | "red"; value: string }[] = [
  { client: "Mitchell", color: "teal", stage: "Framing", family: "violet", value: "$18,400" },
  { client: "Hayes", color: "indigo", stage: "Quoted", family: "amber", value: "$9,200" },
  { client: "Lopez", color: "amber", stage: "Paid", family: "green", value: "$6,800" },
  { client: "Carter", color: "red", stage: "Overdue", family: "red", value: "$22,150" },
];

function SidebarMini() {
  return (
    <StageMock top={28} left={24} width="calc(100% + 120px)" fadeAt="74%">
      <Window>
        <div className={s.app}>
          <div className={s.side}>
            <span className={s.workspace}>
              <IconTile solid size={20}>
                <span className={s.favicon}>R</span>
              </IconTile>
              Reed Reno
            </span>
            {SIDEBAR.map((item) => (
              <span key={item.label} className={cx(s.sideItem, item.label === "Projects" && s.sideActive)}>
                <Icon icon={item.icon} size={16} />
                {item.label}
                <span className={cx(s.sideCount, s.wide)}>{item.count}</span>
              </span>
            ))}
          </div>
          <div className={s.list}>
            <span className={s.listHead}>
              Projects <Count>12</Count>
            </span>
            {PROJECTS.map((row) => (
              <span key={row.client} className={s.listRow}>
                <Avatar name={row.client} color={row.color} />
                <span className={s.listName}>{row.client}</span>
                <Pill family={row.family} icon={false}>
                  {row.stage}
                </Pill>
                <span className={s.mono}>{row.value}</span>
              </span>
            ))}
          </div>
        </div>
      </Window>
    </StageMock>
  );
}

function PortalMini({ step }: MiniProps) {
  const approved = step >= 2;
  return (
    <StageMock top={28} left={24} width={BLEED} fadeAt="80%">
      <Window>
        <WindowBar
          brand={
            <IconTile solid size={20}>
              <span className={s.favicon}>R</span>
            </IconTile>
          }
          crumbs={["Portal", "Mitchell kitchen"]}
          right={<Avatar name="Dana Mitchell" color="teal" size={22} />}
        />
        <WindowTabs tabs={[{ label: "Progress" }, { label: "Files", count: 12 }, { label: "Invoices", count: 1 }]} active="Progress" />
        <div className={s.portalBody}>
          <Meter label="Framing" value={step >= 1 ? 4 : 3} max={9} display={step >= 1 ? "Week 4 of 9" : "Week 3 of 9"} />
          <div className={s.portalRow}>
            <IconTile icon={Invoice01Icon} tint="neutral" />
            <span className={s.docTitle}>
              <b>Invoice #1042 · $4,600.00</b>
              <span className={s.sub}>Due Mar 30</span>
            </span>
            <UiButton>Pay now</UiButton>
          </div>
          <div className={s.portalRow}>
            <IconTile icon={Note01Icon} tint="amber" />
            <span className={s.docTitle}>
              <b>Tile upgrade +$1,250.00</b>
              {approved ? <span className={s.okNote}>Approved · just now</span> : <span className={s.warnNote}>Change order · expires in 2 days</span>}
            </span>
            {approved ? <Pill state="completed" flip>Approved</Pill> : <UiButton variant="primary" pressed={step === 1}>Approve</UiButton>}
          </div>
        </div>
      </Window>
    </StageMock>
  );
}

const MOVED: { label: string; icon: typeof Folder01Icon }[] = [
  { label: "Project management", icon: Folder01Icon },
  { label: "Meeting notes", icon: Note01Icon },
  { label: "Sales inbox", icon: UserGroupIcon },
];

function BillMini() {
  return (
    <StageMock top={28} left={24} width={BLEED} fadeAt="80%">
      <Window>
        <WindowBar icon={Invoice01Icon} crumbs={["Operating system", "Software spend"]} />
        <div className={s.saved}>
          <span className={s.savedValue}>$30,000</span>
          <span className={s.savedLabel}>saved a year in software subscriptions</span>
        </div>
        <ul className={s.moved}>
          {MOVED.map((row) => (
            <li key={row.label}>
              <IconTile icon={row.icon} tint="neutral" />
              <span className={s.checkText}>{row.label}</span>
              <Pill family="green" icon={<StatusGlyph state="completed" size={12} />}>
                Replaced
              </Pill>
            </li>
          ))}
        </ul>
      </Window>
    </StageMock>
  );
}

type MiniSpec = { render: (props: MiniProps) => ReactNode; durations: readonly number[]; tone?: "canvas" | "warm" };

const NO_STEPS: readonly number[] = [];

const MINIS: Record<MiniName, MiniSpec> = {
  sop: { render: SopMini, durations: [320, 240, 240] },
  prompt: { render: PromptMini, durations: [260, 1300, 200, 200, 200, 200], tone: "warm" },
  approval: { render: ApprovalMini, durations: [420, 560, 260] },
  reply: { render: ReplyMini, durations: [380, 560, 680] },
  follow: { render: FollowMini, durations: [320, 260, 260, 260] },
  alert: { render: AlertMini, durations: [420, 680, 320] },
  inquiry: { render: InquiryMini, durations: [420] },
  phone: { render: PhoneMini, durations: [260, 1100, 320], tone: "warm" },
  search: { render: SearchMini, durations: NO_STEPS },
  sidebar: { render: SidebarMini, durations: NO_STEPS },
  portal: { render: PortalMini, durations: [420, 500, 260] },
  bill: { render: BillMini, durations: NO_STEPS, tone: "warm" },
};

function MiniPlayer({ spec }: { spec: MiniSpec }) {
  const { ref, step, playing } = usePlayOnce<HTMLDivElement>(spec.durations);
  return (
    <div ref={ref} className={s.root} aria-hidden="true">
      <Stage tone={spec.tone ?? "canvas"} className={s.stage}>
        {spec.render({ step, playing })}
      </Stage>
    </div>
  );
}

export function Mini({ name }: { name: MiniName }) {
  return <MiniPlayer spec={MINIS[name]} />;
}
