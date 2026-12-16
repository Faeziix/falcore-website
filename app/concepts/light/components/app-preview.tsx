"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Attachment01Icon, Calendar03Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import styles from "./app-preview.module.css";

type Tone = "blue" | "violet" | "amber" | "green";

type Card = {
  id: string;
  title: string;
  client: string;
  initials: string;
  tag: string;
  tone: Tone;
  due: string;
  files?: number;
};

const INQUIRY: Card[] = [
  { id: "c1", title: "Primary bath remodel", client: "Sarah Mitchell", initials: "SM", tag: "Quote sent", tone: "amber", due: "Mar 18", files: 3 },
  { id: "c2", title: "Basement finish", client: "Jordan Pierce", initials: "JP", tag: "Site visit", tone: "blue", due: "Mar 21" },
];

const MOVER: Card = { id: "c3", title: "Kitchen remodel", client: "Dana Whitaker", initials: "DW", tag: "Deposit paid", tone: "green", due: "Apr 2", files: 5 };

const PROGRESS: Card[] = [
  { id: "c4", title: "Deck rebuild", client: "Luis Ortega", initials: "LO", tag: "Framing", tone: "violet", due: "Mar 29", files: 2 },
];

const DONE: Card[] = [
  { id: "c5", title: "Garage shelving", client: "Amy Chen", initials: "AC", tag: "Signed off", tone: "green", due: "Mar 4" },
  { id: "c6", title: "Laundry room", client: "Rob Keller", initials: "RK", tag: "Signed off", tone: "green", due: "Feb 26" },
];

function CardView({ card, className }: { card: Card; className?: string }) {
  return (
    <div className={`${styles.card} ${className ?? ""}`}>
      <span className={`${styles.tag} ${styles[card.tone]}`}>{card.tag}</span>
      <span className={styles.cardTitle}>{card.title}</span>
      <span className={styles.cardMeta}>
        <span className={styles.avatar}>{card.initials}</span>
        <span className={styles.client}>{card.client}</span>
        <span className={styles.metaRight}>
          {card.files ? (
            <span className={styles.metaItem}>
              <HugeiconsIcon icon={Attachment01Icon} size={11} strokeWidth={2} />
              {card.files}
            </span>
          ) : null}
          <span className={styles.metaItem}>
            <HugeiconsIcon icon={Calendar03Icon} size={11} strokeWidth={2} />
            {card.due}
          </span>
        </span>
      </span>
    </div>
  );
}

function Column({ title, count, children, className }: { title: string; count: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${styles.column} ${className ?? ""}`}>
      <div className={styles.columnHead}>
        <span className={styles.columnTitle}>{title}</span>
        <span className={styles.count}>{count}</span>
        <span className={styles.add}>
          <HugeiconsIcon icon={Add01Icon} size={12} strokeWidth={2} />
        </span>
      </div>
      <div className={styles.stack}>{children}</div>
    </div>
  );
}

export function AppPreview() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => {
        setSeen(true);
        setMoved(true);
      }, 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || moved) return;
    const t = window.setTimeout(() => setMoved(true), 1300);
    return () => window.clearTimeout(t);
  }, [seen, moved]);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${moved ? styles.moved : ""}`}
      role="img"
      aria-label="A project board for a renovation company with columns for inquiries, work in progress and finished jobs. When a deposit is paid, the kitchen remodel moves from Inquiry to In progress on its own."
    >
      <div className={styles.window} aria-hidden="true">
        <div className={styles.topbar}>
          <span className={styles.logo}>R</span>
          <span className={styles.appName}>Reed Renovations</span>
          <span className={styles.crumb}>Projects</span>
          <span className={styles.views}>
            <span className={styles.viewActive}>Board</span>
            <span>Calendar</span>
            <span className={styles.viewHide}>Invoices</span>
          </span>
        </div>
        <div className={styles.board}>
          <Column title="Inquiry" count={moved ? 2 : 3}>
            {INQUIRY.map((c) => (
              <CardView key={c.id} card={c} />
            ))}
            <CardView card={{ ...MOVER, tag: "Awaiting deposit", tone: "amber" }} className={styles.leaving} />
          </Column>
          <Column title="In progress" count={moved ? 2 : 1}>
            <CardView card={MOVER} className={styles.arriving} />
            {PROGRESS.map((c) => (
              <CardView key={c.id} card={c} />
            ))}
          </Column>
          <Column title="Done" count={DONE.length} className={styles.doneColumn}>
            {DONE.map((c) => (
              <CardView key={c.id} card={c} />
            ))}
          </Column>
        </div>
        <div className={styles.toast}>
          <span className={styles.toastIcon}>
            <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} />
          </span>
          Deposit paid, so Kitchen remodel moved to In progress
        </div>
      </div>
    </div>
  );
}
