import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  File01Icon,
  Search01Icon,
  SparklesIcon,
  Task01Icon,
  UserAdd01Icon,
} from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light";
import styles from "./case-ui.module.css";

export type CaseUiName = "answer" | "approvals" | "views" | "meeting" | "inbox";

type Source = { label: string; brand?: BrandName; tone: "blue" | "green" | "amber" | "red" };

const ANSWER: { text: string; source: Source }[] = [
  {
    text: "They approved the warm, morning-light look for the spring campaign.",
    source: { label: "Kickoff call", brand: "meet", tone: "blue" },
  },
  {
    text: "Three product stills and two 15-second reels are due before March 14.",
    source: { label: "Signed brief", tone: "amber" },
  },
  {
    text: "Dana asked on WhatsApp to keep the old logo off every frame.",
    source: { label: "WhatsApp", brand: "whatsapp", tone: "green" },
  },
];

function SourceChip({ source }: { source: Source }) {
  return (
    <span className={styles.chip} data-tone={source.tone}>
      {source.brand ? <BrandIcon name={source.brand} size={11} /> : <HugeiconsIcon icon={File01Icon} size={11} strokeWidth={2} />}
      {source.label}
    </span>
  );
}

function AnswerUi() {
  return (
    <div className={styles.window}>
      <div className={styles.search}>
        <HugeiconsIcon icon={Search01Icon} size={14} strokeWidth={2} />
        What did Lumen Coffee approve for the spring campaign?
      </div>
      <div className={styles.answerHead}>
        <span className={styles.spark}>
          <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={2} />
        </span>
        Answer from 3 sources
      </div>
      <ul className={styles.answerList}>
        {ANSWER.map((item) => (
          <li key={item.source.label}>
            <span>{item.text}</span>
            <SourceChip source={item.source} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ApprovalsUi() {
  return (
    <div className={styles.stack}>
      <div className={styles.card}>
        <div className={styles.cardHead}>
          <span className={styles.tile} data-tone="blue">
            <HugeiconsIcon icon={Task01Icon} size={15} strokeWidth={1.8} />
          </span>
          <span className={styles.cardText}>
            <b>Create 3 tasks for the spring shoot</b>
            <i>Lumen Coffee · due Thu, Mar 12</i>
          </span>
        </div>
        <div className={styles.buttons}>
          <b>Approve</b>
          <i>Deny</i>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.cardHead}>
          <span className={styles.tile}>
            <BrandIcon name="hubspot" size={14} />
          </span>
          <span className={styles.cardText}>
            <b>Move the deal to Proposal sent</b>
            <i>Northside Fitness · $8,400</i>
          </span>
        </div>
        <div className={styles.done}>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={2} />
          Approved by Sam
        </div>
      </div>
      <p className={styles.footnote}>The assistant asks before it changes anything.</p>
    </div>
  );
}

const TIMELINE: { label: string; start: number; span: number; tone: "blue" | "green" | "amber" }[] = [
  { label: "Brief and moodboard", start: 0, span: 2, tone: "green" },
  { label: "Shoot day", start: 2, span: 1, tone: "blue" },
  { label: "Edit and color", start: 3, span: 2, tone: "blue" },
  { label: "Client review", start: 5, span: 1, tone: "amber" },
];

const BOARD: { title: string; cards: string[] }[] = [
  { title: "To do", cards: ["Shot list", "Book studio"] },
  { title: "In progress", cards: ["Reel edit"] },
  { title: "Done", cards: ["Moodboard", "Brief"] },
];

function ViewsUi() {
  return (
    <div className={styles.views}>
      <div className={styles.window}>
        <div className={styles.windowBar}>
          <b>Timeline</b>
          <span>Spring campaign</span>
        </div>
        <div className={styles.weeks}>
          {["Mar 2", "Mar 9", "Mar 16"].map((week) => (
            <span key={week}>{week}</span>
          ))}
        </div>
        <ul className={styles.gantt}>
          {TIMELINE.map((row) => (
            <li key={row.label}>
              <span
                className={styles.bar}
                data-tone={row.tone}
                style={{ gridColumn: `${row.start + 1} / span ${row.span}` }}
              >
                {row.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.window}>
        <div className={styles.windowBar}>
          <b>Board</b>
          <span>Today</span>
        </div>
        <div className={styles.board}>
          {BOARD.map((column) => (
            <div key={column.title} className={styles.column}>
              <span className={styles.columnTitle}>
                {column.title}
                <i>{column.cards.length}</i>
              </span>
              {column.cards.map((card) => (
                <span key={card} className={styles.boardCard}>
                  {card}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ACTIONS: { initials: string; owner: string; task: string; due: string }[] = [
  { initials: "SK", owner: "Sam", task: "Send the revised shot list", due: "Tue" },
  { initials: "LR", owner: "Lina", task: "Book the studio for the 12th", due: "Wed" },
  { initials: "DM", owner: "Dana", task: "Confirm the logo files", due: "Fri" },
];

function MeetingUi() {
  return (
    <div className={styles.window}>
      <div className={styles.meetingHead}>
        <span className={styles.tile}>
          <BrandIcon name="meet" size={14} />
        </span>
        <span className={styles.cardText}>
          <b>Spring campaign kickoff</b>
          <i>Lumen Coffee · Mon, 10:00 AM · 32 min</i>
        </span>
        <span className={styles.pill} data-tone="green">
          Filed
        </span>
      </div>
      <div className={styles.meetingBody}>
        <span className={styles.label}>Decisions</span>
        <ul className={styles.decisions}>
          <li>Warm morning light, no studio white</li>
          <li>Two reels instead of three</li>
        </ul>
        <span className={styles.label}>Action items</span>
        <ul className={styles.actions}>
          {ACTIONS.map((action) => (
            <li key={action.task}>
              <span className={styles.avatar}>{action.initials}</span>
              <span className={styles.actionText}>{action.task}</span>
              <span className={styles.due}>
                <HugeiconsIcon icon={Calendar03Icon} size={11} strokeWidth={2} />
                {action.due}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const THREADS: { initials: string; name: string; text: string; time: string; lead?: boolean; owner?: string }[] = [
  { initials: "JR", name: "Jordan Reyes", text: "Hi, do you shoot menus for restaurants?", time: "9:41 AM", lead: true },
  { initials: "LC", name: "Lumen Coffee", text: "Looks great, approved for Friday.", time: "9:12 AM", owner: "Sam" },
  { initials: "NF", name: "Northside Fitness", text: "Can we move the call to 3 PM?", time: "Yesterday", owner: "Lina" },
  { initials: "AP", name: "Avery Park", text: "What would a monthly retainer cost?", time: "Yesterday", lead: true },
];

function InboxUi() {
  return (
    <div className={styles.window}>
      <div className={styles.windowBar}>
        <b>
          <BrandIcon name="whatsapp" size={13} />
          Sales inbox
        </b>
        <span>Shared with 4 people</span>
      </div>
      <ul className={styles.threads}>
        {THREADS.map((thread) => (
          <li key={thread.name}>
            <span className={styles.avatar}>{thread.initials}</span>
            <span className={styles.threadText}>
              <b>{thread.name}</b>
              <i>{thread.text}</i>
            </span>
            <span className={styles.threadMeta}>
              <time>{thread.time}</time>
              {thread.lead ? (
                <span className={styles.pill} data-tone="blue">
                  <HugeiconsIcon icon={UserAdd01Icon} size={11} strokeWidth={2} />
                  New lead
                </span>
              ) : (
                <span className={styles.ownerTag}>{thread.owner}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const UI: Record<CaseUiName, () => React.ReactNode> = {
  answer: AnswerUi,
  approvals: ApprovalsUi,
  views: ViewsUi,
  meeting: MeetingUi,
  inbox: InboxUi,
};

export function CaseUi({ name, label, className }: { name: CaseUiName; label?: string; className?: string }) {
  const Component = UI[name];
  return (
    <figure className={`${styles.stage} ${className ?? ""}`} data-ui={name}>
      <div aria-hidden>
        <Component />
      </div>
      {label ? <figcaption className={styles.srOnly}>{label}</figcaption> : null}
    </figure>
  );
}
