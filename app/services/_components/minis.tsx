import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowUp02Icon,
  Calendar03Icon,
  ChartLineData01Icon,
  Clock01Icon,
  File01Icon,
  Folder01Icon,
  Invoice01Icon,
  Note01Icon,
  Search01Icon,
  SparklesIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light";
import type { MiniName } from "../_lib/service-content";
import styles from "./minis.module.css";

function SopMini() {
  const steps: [string, boolean][] = [
    ["Export the bank statement", false],
    ["Match payments to invoices", true],
    ["Chase missing receipts", true],
  ];
  return (
    <div className={styles.card}>
      <span className={styles.cardRow}>
        <span className={styles.iconTile}>
          <HugeiconsIcon icon={Note01Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>Month-end close</b>
          <i>Finance · 12 steps</i>
        </span>
        <span className={`${styles.pill} ${styles.pillGreen}`}>Mapped</span>
      </span>
      <ol className={styles.steps}>
        {steps.map(([text, ai], index) => (
          <li key={text}>
            <i>{index + 1}</i>
            {text}
            {ai ? (
              <b>
                <HugeiconsIcon icon={SparklesIcon} size={11} strokeWidth={2} />
                AI
              </b>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function PromptMini() {
  return (
    <div className={styles.prompt}>
      <span className={styles.promptText}>
        Draft this week’s client reports from the CRM
        <i className={styles.caret} />
      </span>
      <span className={styles.promptRow}>
        <span className={styles.tag}>
          <BrandIcon name="hubspot" size={12} />
          HubSpot
        </span>
        <span className={styles.send}>
          <HugeiconsIcon icon={ArrowUp02Icon} size={13} strokeWidth={2.2} />
        </span>
      </span>
    </div>
  );
}

function ApprovalMini() {
  return (
    <div className={styles.card}>
      <span className={styles.cardRow}>
        <span className={`${styles.iconTile} ${styles.iconBlue}`}>
          <HugeiconsIcon icon={SparklesIcon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>Renewal quote, Harbor Dental</b>
          <i>Drafted from your price list</i>
        </span>
      </span>
      <span className={styles.draftLines}>
        <u />
        <u />
      </span>
      <span className={styles.buttons}>
        <b>Approve and send</b>
        <i>Edit</i>
      </span>
    </div>
  );
}

function ReplyMini() {
  return (
    <div className={styles.stack}>
      <span className={styles.inbound}>
        <span className={styles.iconTile}>
          <BrandIcon name="form" size={15} />
        </span>
        <span className={styles.cardText}>
          <b>New inquiry</b>
          <i>Dental cleaning · 2:04 AM</i>
        </span>
      </span>
      <span className={styles.bubble}>
        <BrandIcon name="whatsapp" size={13} />
        Hi Maya, we have Thursday 9:00 AM open. Shall I book it?
      </span>
      <span className={`${styles.pill} ${styles.pillGreen} ${styles.alignEnd}`}>
        <HugeiconsIcon icon={Clock01Icon} size={11} strokeWidth={2.2} />
        Replied in 38s
      </span>
    </div>
  );
}

function FollowMini() {
  const rows: { icon: BrandName; day: string; text: string; done: boolean }[] = [
    { icon: "gmail", day: "Day 1", text: "Quote emailed", done: true },
    { icon: "whatsapp", day: "Day 3", text: "Friendly nudge", done: true },
    { icon: "hubspot", day: "Day 4", text: "Client replied", done: false },
  ];
  return (
    <div className={styles.timeline}>
      {rows.map((row) => (
        <span key={row.day} className={styles.timelineRow}>
          <span className={styles.timelineIcon}>
            <BrandIcon name={row.icon} size={13} />
          </span>
          <span className={styles.timelineDay}>{row.day}</span>
          <span className={styles.timelineText}>{row.text}</span>
          {row.done ? (
            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} className={styles.tick} />
          ) : (
            <span className={`${styles.pill} ${styles.pillBlue}`}>Hot lead</span>
          )}
        </span>
      ))}
    </div>
  );
}

function AlertMini() {
  return (
    <div className={styles.stack}>
      <span className={styles.inbound}>
        <span className={`${styles.iconTile} ${styles.iconAmber}`}>
          <HugeiconsIcon icon={Alert02Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>Payment didn’t reach HubSpot</b>
          <i>Stripe · Invoice #2291</i>
        </span>
      </span>
      <span className={styles.notice}>
        <span className={styles.avatar}>SK</span>
        <span>
          <b>Sam</b> was notified and retried it.
        </span>
      </span>
      <span className={`${styles.pill} ${styles.pillGreen} ${styles.alignEnd}`}>
        <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.4} />
        Synced
      </span>
    </div>
  );
}

function InquiryMini() {
  return (
    <div className={styles.card}>
      <span className={styles.cardRow}>
        <span className={`${styles.iconTile} ${styles.iconBlue}`}>
          <HugeiconsIcon icon={Calendar03Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>New booking request</b>
          <i>Facial · Sat, 11:00 AM</i>
        </span>
        <time className={styles.now}>now</time>
      </span>
      <span className={styles.buttons}>
        <b>Confirm</b>
        <i>Reply</i>
      </span>
    </div>
  );
}

function PhoneMini() {
  return (
    <div className={styles.phone}>
      <span className={styles.phoneNotch} />
      <span className={styles.phoneBar}>
        <span className={styles.phoneEdit}>Editing</span>
        <span className={styles.phoneSave}>Publish</span>
      </span>
      <span className={styles.phoneTitle}>
        <mark>Sculpt your life!</mark>
        <i className={styles.caret} />
      </span>
      <span className={styles.phoneLine} />
      <span className={styles.phoneLine} />
      <span className={styles.phoneButton}>Explore treatments</span>
    </div>
  );
}

function SearchMini() {
  return (
    <div className={styles.serp}>
      <span className={styles.serpQuery}>
        <HugeiconsIcon icon={Search01Icon} size={13} strokeWidth={2} />
        med spa near me
      </span>
      <span className={styles.serpResult}>
        <span className={styles.serpSite}>
          <span className={styles.serpFavicon}>C</span>
          <span>
            <b>Corpofino</b>
            <i>corpofino.com › treatments</i>
          </span>
        </span>
        <span className={styles.serpTitle}>Body Sculpting and Facials | Corpofino</span>
        <span className={styles.serpDesc}>Book a consultation online. Treatments, prices and opening hours.</span>
      </span>
    </div>
  );
}

function SidebarMini() {
  const rows = [
    { icon: Folder01Icon, label: "Projects", count: "12" },
    { icon: Calendar03Icon, label: "Meetings", count: "3" },
    { icon: ChartLineData01Icon, label: "Sales", count: "8" },
    { icon: UserGroupIcon, label: "Client portal", count: "24" },
  ];
  return (
    <div className={styles.sidebar}>
      <span className={styles.sidebarHead}>
        <b>R</b>
        Reed Renovations
      </span>
      {rows.map((row, index) => (
        <span key={row.label} className={`${styles.sidebarRow} ${index === 0 ? styles.sidebarActive : ""}`}>
          <HugeiconsIcon icon={row.icon} size={14} strokeWidth={1.8} />
          {row.label}
          <i>{row.count}</i>
        </span>
      ))}
    </div>
  );
}

function PortalMini() {
  return (
    <div className={styles.sheet}>
      <span className={styles.sheetHead}>
        <span className={styles.avatar}>DW</span>
        Dana’s portal
      </span>
      <span className={styles.sheetRow}>
        <span>
          <HugeiconsIcon icon={Folder01Icon} size={13} strokeWidth={1.8} />
          Kitchen remodel
        </span>
        <span className={`${styles.pill} ${styles.pillBlue}`}>In progress</span>
      </span>
      <span className={styles.sheetRow}>
        <span>
          <HugeiconsIcon icon={Invoice01Icon} size={13} strokeWidth={1.8} />
          Invoice #1042
        </span>
        <span className={`${styles.pill} ${styles.pillGreen}`}>Paid</span>
      </span>
      <span className={styles.sheetRow}>
        <span>
          <HugeiconsIcon icon={File01Icon} size={13} strokeWidth={1.8} />
          Drawings
        </span>
        <span className={styles.muted}>5 files</span>
      </span>
    </div>
  );
}

function BillMini() {
  return (
    <div className={styles.card}>
      <span className={styles.cardRow}>
        <span className={styles.iconTile}>
          <HugeiconsIcon icon={Invoice01Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>Platform bill</b>
          <i>Per month</i>
        </span>
        <span className={`${styles.pill} ${styles.pillGreen}`}>$30,000 a year saved</span>
      </span>
      <span className={styles.bars}>
        <span className={styles.barRow}>
          <i>Before</i>
          <span className={styles.bar}>
            <u style={{ width: "100%" }} />
          </span>
        </span>
        <span className={styles.barRow}>
          <i>After</i>
          <span className={styles.bar}>
            <u className={styles.barAfter} style={{ width: "30%" }} />
          </span>
        </span>
      </span>
    </div>
  );
}

const MINIS: Record<MiniName, () => React.ReactNode> = {
  sop: SopMini,
  prompt: PromptMini,
  approval: ApprovalMini,
  reply: ReplyMini,
  follow: FollowMini,
  alert: AlertMini,
  inquiry: InquiryMini,
  phone: PhoneMini,
  search: SearchMini,
  sidebar: SidebarMini,
  portal: PortalMini,
  bill: BillMini,
};

export function Mini({ name }: { name: MiniName }) {
  const Component = MINIS[name];
  return (
    <div className={styles.stage} aria-hidden>
      <Component />
    </div>
  );
}
