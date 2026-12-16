"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon } from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import styles from "./ai-answer.module.css";

const QUESTION = "Where are we with the Mitchell kitchen remodel quote, and what did they ask for?";

type Bullet = {
  text: string;
  source: string;
  tone: "red" | "blue" | "green" | "amber";
  brand?: BrandName;
};

const BULLETS: readonly Bullet[] = [
  { text: "The quote went out by email and is waiting on a reply from Sarah Mitchell.", source: "Email", tone: "red", brand: "gmail" },
  { text: "On the site visit she asked to swap the quartz counters for butcher block and add an island.", source: "Meeting", tone: "blue", brand: "meet" },
  { text: "Sarah confirmed on WhatsApp that the start date can move to April.", source: "WhatsApp", tone: "green", brand: "whatsapp" },
  { text: "Butcher block is priced per linear foot, so the quote needs a revision before it goes back.", source: "Price list", tone: "amber", brand: "sheets" },
];

const DRAFT =
  "Hi Sarah, the counters are now butcher block and the island is in. The revised quote reaches you tomorrow, and April works for the start.";

function SourceMark({ bullet }: { bullet: Bullet }) {
  return bullet.brand ? <BrandIcon name={bullet.brand} size={12} /> : null;
}

const STEP_MS = 22;
const CHARS_PER_STEP = 2;

export function AiAnswer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => BULLETS.map(() => 0));
  const [approval, setApproval] = useState(false);
  const [decision, setDecision] = useState<"idle" | "approved">("idle");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(DRAFT);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = window.setTimeout(() => setReduced(media.matches), 0);
    const node = rootRef.current;
    if (!node) return () => window.clearTimeout(sync);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => {
      window.clearTimeout(sync);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    if (reduced) {
      const t = window.setTimeout(() => {
        setCounts(BULLETS.map((bullet) => bullet.text.length));
        setApproval(true);
      }, 0);
      return () => window.clearTimeout(t);
    }
    let cancelled = false;
    const timers: number[] = [];
    let line = 0;
    const typeLine = () => {
      if (cancelled) return;
      if (line >= BULLETS.length) {
        timers.push(window.setTimeout(() => !cancelled && setApproval(true), 450));
        return;
      }
      const index = line;
      const total = BULLETS[index].text.length;
      let shown = 0;
      const tick = window.setInterval(() => {
        shown = Math.min(total, shown + CHARS_PER_STEP);
        setCounts((prev) => prev.map((value, i) => (i === index ? shown : value)));
        if (shown >= total) {
          window.clearInterval(tick);
          line += 1;
          timers.push(window.setTimeout(typeLine, 260));
        }
      }, STEP_MS);
      timers.push(tick);
    };
    timers.push(window.setTimeout(typeLine, 900));
    return () => {
      cancelled = true;
      timers.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
    };
  }, [started, reduced]);

  const activeLine = counts.findIndex((value, i) => value < BULLETS[i].text.length);
  const thinking = started && counts[0] === 0;

  return (
    <div ref={rootRef} className={styles.root} data-started={started}>
      <div className={styles.column}>
        <div className={styles.question}>
          <span className={styles.questionText}>{QUESTION}</span>
        </div>

        <div className={styles.answer}>
          <div className={styles.answerHead}>
            <span className={styles.spark} aria-hidden="true" data-busy={thinking || activeLine !== -1}>
              <HugeiconsIcon icon={SparklesIcon} size={14} strokeWidth={2} />
            </span>
            <span className={styles.answerLabel}>
              {thinking ? "Reading 4 sources" : "Answer from your business data"}
            </span>
          </div>
          <ul className={styles.list}>
            {BULLETS.map((bullet, i) => {
              const done = counts[i] >= bullet.text.length;
              return (
                <li key={bullet.source} className={styles.item} data-visible={counts[i] > 0}>
                  <span className={styles.srOnly}>{bullet.text}</span>
                  <span className={styles.itemText} aria-hidden="true">
                    {bullet.text.slice(0, counts[i])}
                    {activeLine === i && counts[i] > 0 ? <span className={styles.caret} /> : null}
                  </span>
                  <span className={styles.chip} data-tone={bullet.tone} data-visible={done}>
                    <SourceMark bullet={bullet} />
                    {bullet.source}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className={styles.approval}
          data-visible={approval}
          data-state={decision}
          inert={!approval}
          aria-hidden={!approval}
        >
          <div className={styles.approvalHead}>
            <span className={styles.approvalTitle}>Needs your approval</span>
            <span className={styles.channel}>
              <BrandIcon name="whatsapp" size={12} />
              WhatsApp to Sarah Mitchell
            </span>
          </div>
          {editing ? (
            <textarea
              className={styles.draftEdit}
              value={draft}
              rows={3}
              aria-label="Edit the drafted reply"
              onChange={(event) => setDraft(event.target.value)}
            />
          ) : (
            <p className={styles.draft}>{draft}</p>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.approve}
              onClick={() => {
                setEditing(false);
                setDecision("approved");
              }}
              disabled={decision === "approved"}
            >
              {decision === "approved" ? "Approved" : "Approve"}
            </button>
            {decision === "idle" ? (
              <button type="button" className={styles.edit} onClick={() => setEditing((value) => !value)}>
                {editing ? "Done" : "Edit"}
              </button>
            ) : null}
            <span className={styles.note} data-visible={decision === "approved"} role="status">
              {decision === "approved" ? "Sent on WhatsApp" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
