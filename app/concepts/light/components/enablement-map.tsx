"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon, UserIcon } from "@hugeicons/core-free-icons";
import styles from "./enablement-map.module.css";

type Department = {
  name: string;
  today: string[];
  withAi: { text: string; ai: boolean }[];
};

const DEPARTMENTS: Department[] = [
  {
    name: "Sales",
    today: ["Read the inquiry", "Look up the client", "Write the quote", "Chase by hand"],
    withAi: [
      { text: "Quote drafted from your price list", ai: true },
      { text: "Follow-ups sent on schedule", ai: true },
      { text: "You approve and close", ai: false },
    ],
  },
  {
    name: "Finance",
    today: ["Export the statement", "Match each payment", "Chase missing receipts", "Build the report"],
    withAi: [
      { text: "Payments matched to invoices", ai: true },
      { text: "Receipts requested", ai: true },
      { text: "You review the report", ai: false },
    ],
  },
  {
    name: "Creative",
    today: ["Brief from an email thread", "First drafts", "Resize for every channel", "Export each format"],
    withAi: [
      { text: "Brief written from the thread", ai: true },
      { text: "Sizes and formats made", ai: true },
      { text: "Your team does the craft", ai: false },
    ],
  },
  {
    name: "Development",
    today: ["Turn calls into tickets", "Write boilerplate", "Test by hand", "Write release notes"],
    withAi: [
      { text: "Tickets drafted from calls", ai: true },
      { text: "Tests and notes written", ai: true },
      { text: "Engineers review and ship", ai: false },
    ],
  },
  {
    name: "Operations",
    today: ["Copy data between tools", "Update the schedule", "Answer the same questions", "Fix the mismatches"],
    withAi: [
      { text: "Tools kept in sync", ai: true },
      { text: "Staff answered from your SOPs", ai: true },
      { text: "Managers handle exceptions", ai: false },
    ],
  },
];

const CYCLE_MS = 6000;

export function EnablementMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lanesRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || stopped) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % DEPARTMENTS.length), CYCLE_MS);
    return () => window.clearInterval(t);
  }, [running, stopped]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = lanesRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate(
      [
        { opacity: 0.55, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
    );
  }, [active]);

  const dept = DEPARTMENTS[active];
  const cycling = running && !stopped;

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.card}>
        <div className={styles.tabsWrap}>
          <div className={styles.tabs} role="tablist" aria-label="Departments">
            {DEPARTMENTS.map((d, i) => (
              <button
                key={d.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
                onClick={() => {
                  setActive(i);
                  setStopped(true);
                }}
              >
                {d.name}
                {i === active && cycling ? <span key={active} className={styles.progress} aria-hidden /> : null}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.lanes} ref={lanesRef}>
          <div className={styles.lane}>
            <span className={styles.laneLabel}>
              Today
              <i>{dept.today.length} manual steps</i>
            </span>
            <ol className={styles.rows}>
              {dept.today.map((step, i) => (
                <li key={i} className={`${styles.row} ${styles.manual}`}>
                  <HugeiconsIcon icon={UserIcon} size={14} strokeWidth={1.8} aria-hidden />
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.lane}>
            <span className={`${styles.laneLabel} ${styles.laneAi}`}>
              With AI
              <i>{dept.withAi.filter((s) => s.ai).length} handled by AI</i>
            </span>
            <ol className={styles.rows}>
              {dept.withAi.map((step, i) => (
                <li key={i} className={`${styles.row} ${step.ai ? styles.ai : styles.human}`}>
                  <HugeiconsIcon icon={step.ai ? SparklesIcon : UserIcon} size={14} strokeWidth={1.8} aria-hidden />
                  {step.text}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.foot}>
          <span className={styles.footDot} aria-hidden />
          {dept.name} process mapped, then rebuilt with AI
        </div>
      </div>
    </div>
  );
}
