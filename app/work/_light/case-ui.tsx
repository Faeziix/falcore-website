import type { ReactNode } from "react";
import {
  DashboardSquare01Icon,
  Calendar03Icon,
  File01Icon,
  Folder01Icon,
  InboxIcon,
  Task01Icon,
  UserAdd01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import {
  Avatar,
  AvatarStack,
  Chip,
  Count,
  FloatingCard,
  Icon,
  IconTile,
  Label,
  MicroTag,
  Pill,
  Sparkle,
  Stage,
  StageMock,
  StatusGlyph,
  StepCard,
  Table,
  Td,
  Th,
  ToolChip,
  Tr,
  UiButton,
  Window,
  WindowBar,
  WindowTabs,
  cx,
  type AvatarColor,
  type Family,
} from "@/components/product-ui";
import { BrandIcon } from "@/components/site-light/brand-icon";
import styles from "./case-ui.module.css";

export type CaseUiName = "answer" | "approvals" | "views" | "meeting" | "inbox";

function WorkspaceMark({ dark }: { dark?: boolean }) {
  return <IconTile solid size={20} icon={DashboardSquare01Icon} className={dark ? styles.tileOnDark : undefined} />;
}

const TEAM = [
  { name: "Sam Kim", color: "indigo" as const },
  { name: "Lina Ruiz", color: "teal" as const },
];

const ANSWER: { text: string; n: number }[] = [
  { text: "They approved the warm, morning-light look for the spring campaign.", n: 1 },
  { text: "Three product stills and two 15-second reels are due before Mar 14.", n: 2 },
  { text: "Dana asked to keep the old logo off every frame.", n: 3 },
];

function AnswerUi({ dark }: { dark?: boolean }) {
  return (
    <>
      <StageMock top={40} left={40} width="max(68%, min(calc(100% - 24px), 560px))" fadeAt="58%">
        <Window dark={dark} className={styles.tall}>
          <WindowBar brand={<WorkspaceMark dark={dark} />} crumbs={["Workspace", "Ask"]} right={<AvatarStack people={TEAM} more={2} />} />
          <div className={styles.body}>
            <div className={styles.question}>
              <Avatar name="Sam Kim" color="indigo" size={22} />
              <span>What did Lumen Coffee approve for the spring campaign?</span>
            </div>
            <div className={styles.trace}>
              <span className={styles.traceHead}>
                <Sparkle size={12} className={styles.violet} />
                Searched 3 sources · worked for 4s
              </span>
              <span className={styles.chips}>
                <ToolChip brand="meet" verb="Kickoff call" detail="Mar 2" />
                <ToolChip icon={File01Icon} verb="Signed brief" detail="PDF" />
                <ToolChip brand="whatsapp" verb="Dana Mitchell" detail="Mar 4" />
              </span>
            </div>
            <ol className={styles.answer}>
              {ANSWER.map((item) => (
                <li key={item.n}>
                  <span>{item.text}</span>
                  <span className={styles.cite}>{item.n}</span>
                </li>
              ))}
            </ol>
            <span className={styles.suggest}>
              <Chip icon={Task01Icon}>Draft the shot list</Chip>
              <Chip icon={File01Icon}>Open the signed brief</Chip>
            </span>
          </div>
        </Window>
      </StageMock>
      <FloatingCard className={cx(styles.float, styles.floatSource)}>
        <span className={styles.floatHead}>
          <BrandIcon name="meet" size={14} />
          Source 1 · Kickoff call
          <span className={cx(styles.mono, styles.push)}>12:04</span>
        </span>
        <p className={styles.quote}>“Let’s go with the warm, morning light. No studio white.”</p>
        <span className={styles.byline}>
          <Avatar name="Dana Mitchell" color="teal" size={18} />
          Dana Mitchell, Lumen Coffee
        </span>
      </FloatingCard>
    </>
  );
}

const TASKS: { task: string; who: string; color: AvatarColor; due: string }[] = [
  { task: "Write the shot list", who: "Sam", color: "indigo", due: "Tue, Mar 10" },
  { task: "Book the studio", who: "Lina", color: "teal", due: "Wed, Mar 11" },
  { task: "Confirm logo files", who: "Dana", color: "amber", due: "Thu, Mar 12" },
];

function ApprovalsUi({ dark }: { dark?: boolean }) {
  return (
    <>
      <StageMock top={40} left={40} width="calc(100% - 24px)" fadeAt="74%">
        <Window dark={dark}>
          <WindowBar brand={<WorkspaceMark dark={dark} />} crumbs={["Workspace", "Assistant"]} right={<Pill family="violet" icon={<Sparkle size={12} />}>Agent</Pill>} />
          <div className={styles.body}>
            <div className={styles.question}>
              <Avatar name="Sam Kim" color="indigo" size={22} />
              <span>Set up the Lumen Coffee spring shoot.</span>
            </div>
            <span className={styles.traceHead}>
              <Sparkle size={12} className={styles.violet} />
              Worked for 6s · 1 change needs your OK
            </span>
            <StepCard label="Moved deal to Shoot booked" icon={Folder01Icon} tint="blue">
              Lumen Coffee · $8,400.00 · approved by Sam
            </StepCard>
          </div>
        </Window>
      </StageMock>
      <FloatingCard className={cx(styles.float, styles.floatApprove)}>
        <span className={styles.floatHead}>
          <StatusGlyph state="waiting" size={14} />
          Needs your OK
        </span>
        <p className={styles.floatTitle}>Create 3 tasks for the spring shoot</p>
        <ul className={styles.taskList}>
          {TASKS.map((item) => (
            <li key={item.task}>
              <span className={styles.box} />
              <span className={styles.grow}>{item.task}</span>
              <Avatar name={item.who} color={item.color} />
              <span className={styles.mono}>{item.due}</span>
            </li>
          ))}
        </ul>
        <span className={styles.floatFoot}>
          <UiButton variant="primary">Approve</UiButton>
          <UiButton>Deny</UiButton>
        </span>
      </FloatingCard>
    </>
  );
}

const WEEKS = ["Mar 2", "Mar 9", "Mar 16", "Mar 23"];

const GANTT: { label: string; start: number; span: number; family: Family; who: string; color: AvatarColor }[] = [
  { label: "Brief and moodboard", start: 0, span: 3, family: "green", who: "Dana", color: "amber" },
  { label: "Shoot day", start: 3, span: 2, family: "blue", who: "Sam", color: "indigo" },
  { label: "Menu stills", start: 2, span: 3, family: "blue", who: "Lina", color: "teal" },
  { label: "Edit and color", start: 5, span: 4, family: "violet", who: "Lina", color: "teal" },
  { label: "Social cutdowns", start: 5, span: 3, family: "violet", who: "Sam", color: "indigo" },
  { label: "Client review", start: 9, span: 2, family: "amber", who: "Dana", color: "amber" },
  { label: "Deliver reels", start: 10, span: 2, family: "neutral", who: "Sam", color: "indigo" },
];

const BOARD: { title: string; cards: { title: string; family: Family; tag: string }[] }[] = [
  { title: "To do", cards: [{ title: "Shot list", family: "neutral", tag: "Tue" }, { title: "Book studio", family: "neutral", tag: "Wed" }] },
  { title: "In progress", cards: [{ title: "Reel edit", family: "violet", tag: "Today" }] },
  { title: "Done", cards: [{ title: "Moodboard", family: "green", tag: "Done" }] },
];

function ViewsUi({ dark }: { dark?: boolean }) {
  return (
    <>
      <StageMock top={40} left={40} width="max(640px, calc(100% - 24px))" fadeAt="76%">
        <Window dark={dark} className={styles.tall}>
          <WindowBar brand={<WorkspaceMark dark={dark} />} crumbs={["Projects", "Lumen Coffee spring campaign"]} right={<AvatarStack people={TEAM} more={1} />} />
          <WindowTabs tabs={[{ label: "Timeline" }, { label: "Board" }, { label: "Files", count: 8 }]} active="Timeline" />
          <div className={styles.gantt}>
            <div className={styles.weeks}>
              {WEEKS.map((week) => (
                <span key={week}>{week}</span>
              ))}
            </div>
            <span className={styles.today} />
            {GANTT.map((row) => (
              <div key={row.label} className={styles.ganttRow}>
                <span className={cx(styles.bar, styles[`bar_${row.family}`])} style={{ gridColumn: `${row.start + 1} / span ${row.span}` }}>
                  <Avatar name={row.who} color={row.color} size={16} />
                  {row.label}
                </span>
              </div>
            ))}
          </div>
        </Window>
      </StageMock>
      <FloatingCard className={cx(styles.float, styles.floatBoard)}>
        <span className={styles.floatHead}>
          <Icon icon={Folder01Icon} />
          Board · today
        </span>
        <div className={styles.board}>
          {BOARD.map((column) => (
            <div key={column.title} className={styles.column}>
              <span className={styles.columnTitle}>
                {column.title}
                <Count>{column.cards.length}</Count>
              </span>
              {column.cards.map((card) => (
                <span key={card.title} className={styles.boardCard}>
                  <b>{card.title}</b>
                  <Pill family={card.family} icon={false}>
                    {card.tag}
                  </Pill>
                </span>
              ))}
            </div>
          ))}
        </div>
      </FloatingCard>
    </>
  );
}

const ACTIONS: { task: string; who: string; color: AvatarColor; due: string; approved: boolean }[] = [
  { task: "Send the logo files", who: "Dana", color: "amber", due: "Fri", approved: false },
  { task: "Send the revised shot list", who: "Sam", color: "indigo", due: "Tue", approved: true },
  { task: "Book the studio for the 12th", who: "Lina", color: "teal", due: "Wed", approved: true },
];

function MeetingUi({ dark }: { dark?: boolean }) {
  return (
    <>
      <StageMock top={40} left={40} width="calc(100% - 24px)" fadeAt="74%">
        <Window dark={dark}>
          <WindowBar brand={<IconTile brand="meet" size={20} />} crumbs={["Meetings", "Spring campaign kickoff"]} />
          <div className={styles.meta}>
            <Pill family="green" icon={<StatusGlyph state="completed" size={12} />}>
              Filed to Lumen Coffee
            </Pill>
            <MicroTag sparkle>AI</MicroTag>
            <span className={styles.mono}>Mon, Mar 2 · 10:00 AM · 32 min</span>
          </div>
          <div className={styles.body}>
            <Label>Decisions</Label>
            <ul className={styles.decisions}>
              <li>
                <StatusGlyph state="completed" />
                Warm morning light, no studio white
              </li>
              <li>
                <StatusGlyph state="completed" />
                Two reels instead of three
              </li>
            </ul>
            <Label>Action items</Label>
          </div>
          <Table columns="minmax(150px,1fr) auto auto auto" className={styles.table}>
            <Tr>
              <Th icon={Task01Icon}>Task</Th>
              <Th icon={UserGroupIcon}>Owner</Th>
              <Th icon={Calendar03Icon}>Due</Th>
              <Th ai>Status</Th>
            </Tr>
            {ACTIONS.map((item) => (
              <Tr key={item.task}>
                <Td>
                  <span>{item.task}</span>
                </Td>
                <Td>
                  <Avatar name={item.who} color={item.color} />
                  {item.who}
                </Td>
                <Td>
                  <span className={styles.mono}>{item.due}</span>
                </Td>
                <Td>{item.approved ? <Pill family="green" icon={false}>Approved</Pill> : <Pill family="violet" icon={<Sparkle size={12} />}>Suggested</Pill>}</Td>
              </Tr>
            ))}
          </Table>
        </Window>
      </StageMock>
      <FloatingCard className={cx(styles.float, styles.floatQuote)}>
        <span className={styles.floatHead}>
          <BrandIcon name="meet" size={14} />
          Transcript
          <span className={cx(styles.mono, styles.push)}>18:42</span>
        </span>
        <p className={styles.quote}>“Dana, can you send the logo files by Friday?”</p>
        <span className={styles.byline}>
          <Avatar name="Sam Kim" color="indigo" size={18} />
          Sam Kim
        </span>
      </FloatingCard>
    </>
  );
}

const THREADS: { name: string; color: AvatarColor; text: string; time: string; right: ReactNode; unread?: boolean }[] = [
  { name: "Jordan Reyes", color: "teal", text: "Hi, do you shoot menus for restaurants?", time: "9:41 AM", right: <Pill family="blue" icon={false}>New lead</Pill>, unread: true },
  { name: "Lumen Coffee", color: "amber", text: "Looks great, approved for Friday.", time: "9:12 AM", right: <Avatar name="Sam" color="indigo" /> },
  { name: "Northside Fitness", color: "indigo", text: "Can we move the call to 3 PM?", time: "Yesterday", right: <Avatar name="Lina" color="teal" /> },
  { name: "Avery Park", color: "red", text: "What would a monthly retainer cost?", time: "Yesterday", right: <Pill family="blue" icon={false}>New lead</Pill> },
];

function InboxUi({ dark }: { dark?: boolean }) {
  return (
    <>
      <StageMock top={40} left={40} width="calc(100% - 24px)" fadeAt="74%">
        <Window dark={dark}>
          <WindowBar brand={<IconTile brand="whatsapp" size={20} />} crumbs={["Inbox", "Sales WhatsApp"]} right={<AvatarStack people={TEAM} more={2} />} />
          <WindowTabs tabs={[{ label: "All", icon: InboxIcon, count: 24 }, { label: "Leads", count: 2 }, { label: "Mine" }]} active="All" />
          <ul className={styles.threads}>
            {THREADS.map((thread) => (
              <li key={thread.name} className={cx(thread.unread && styles.unread)}>
                <Avatar name={thread.name} color={thread.color} size={28} />
                <span className={styles.threadText}>
                  <b>{thread.name}</b>
                  <span>{thread.text}</span>
                </span>
                <span className={styles.threadMeta}>
                  <span className={styles.mono}>{thread.time}</span>
                  {thread.right}
                </span>
              </li>
            ))}
          </ul>
        </Window>
      </StageMock>
      <FloatingCard className={cx(styles.float, styles.floatLead)}>
        <span className={styles.floatHead}>
          <Icon icon={UserAdd01Icon} />
          Lead created from WhatsApp
          <span className={cx(styles.mono, styles.push)}>9:41 AM</span>
        </span>
        <span className={styles.leadRow}>
          <Avatar name="Jordan Reyes" color="teal" size={28} />
          <span className={styles.threadText}>
            <b>Jordan Reyes</b>
            <span className={styles.mono}>+1 (737) 555-0148</span>
          </span>
        </span>
        <span className={styles.floatFoot}>
          <Pill family="blue" icon={false}>Stage: New</Pill>
          <Pill family="neutral" icon={false}>Source: WhatsApp</Pill>
        </span>
      </FloatingCard>
    </>
  );
}

const UI: Record<CaseUiName, (props: { dark?: boolean }) => ReactNode> = {
  answer: AnswerUi,
  approvals: ApprovalsUi,
  views: ViewsUi,
  meeting: MeetingUi,
  inbox: InboxUi,
};

type CaseUiProps = { name: CaseUiName; label?: string; className?: string; dark?: boolean };

export function CaseUi({ name, label, className, dark }: CaseUiProps) {
  const Component = UI[name];
  return (
    <figure className={cx(styles.figure, className)} data-ui={name}>
      <Stage tone={dark ? "dark" : name === "views" || name === "answer" ? "accent" : "canvas"} className={styles.stage}>
        <div aria-hidden="true">
          <Component dark={dark} />
        </div>
      </Stage>
      {label ? <figcaption className={styles.srOnly}>{label}</figcaption> : null}
    </figure>
  );
}
