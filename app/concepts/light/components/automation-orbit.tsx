"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Alert02Icon,
  Calendar03Icon,
  FilterIcon,
  TickDouble02Icon,
  WorkflowSquare10Icon,
} from "@hugeicons/core-free-icons";
import type { BrandName } from "@/components/site-light/brand-icon";
import {
  ActivityEvent,
  Chip,
  Icon,
  IconTile,
  Pill,
  RollingNumber,
  Sparkle,
  Spinner,
  Stage,
  StatusGlyph,
  Window,
  WindowBar,
  cx,
  ui,
  useInView,
  usePrefersReducedMotion,
  type Family,
  PauseButton,
} from "@/components/product-ui";
import styles from "./automation-orbit.module.css";

type CounterKey = "replied" | "chased" | "booked";

type FeedEvent = {
  tool: BrandName | "ai";
  actor: string;
  verb: string;
  object?: string;
  pill: string;
  family: Family;
  icon?: ReactNode | false;
  counts?: CounterKey;
  pending: string;
};

const DONE = <StatusGlyph state="completed" size={12} />;

const EVENTS: readonly FeedEvent[] = [
  { tool: "form", actor: "Website form", verb: "sent a new lead", object: "Maria Lopez", pill: "New", family: "blue", icon: false, pending: "receiving a lead" },
  { tool: "ai", actor: "AI agent", verb: "scored the lead", object: "92", pill: "Hot", family: "violet", icon: <Sparkle size={12} />, pending: "scoring the lead" },
  { tool: "hubspot", actor: "HubSpot", verb: "created contact", object: "Maria Lopez", pill: "Synced", family: "green", icon: DONE, pending: "creating the contact" },
  { tool: "sms", actor: "SMS", verb: "sent the booking link to", object: "Maria", pill: "Delivered", family: "green", icon: <Icon icon={TickDouble02Icon} size={12} />, counts: "replied", pending: "sending the booking link" },
  { tool: "calendar", actor: "Calendar", verb: "booked", object: "Tue 8:30 am", pill: "Booked", family: "green", icon: DONE, counts: "booked", pending: "booking the visit" },
  { tool: "stripe", actor: "Stripe", verb: "deposit paid", object: "$450.00", pill: "Paid", family: "green", icon: DONE, pending: "taking the deposit" },
  { tool: "gmail", actor: "Gmail", verb: "chased invoice", object: "#1042", pill: "Sent", family: "green", icon: DONE, counts: "chased", pending: "sending follow-up" },
  { tool: "quickbooks", actor: "QuickBooks", verb: "flagged a short payment", object: "$1,250.00", pill: "Needs review", family: "amber", icon: <Icon icon={Alert02Icon} size={12} />, pending: "matching a payment" },
  { tool: "form", actor: "Website form", verb: "sent a new lead", object: "James Carter", pill: "New", family: "blue", icon: false, pending: "receiving a lead" },
  { tool: "ai", actor: "AI agent", verb: "scored the lead", object: "64", pill: "Warm", family: "amber", icon: <Sparkle size={12} />, pending: "scoring the lead" },
  { tool: "hubspot", actor: "HubSpot", verb: "created contact", object: "James Carter", pill: "Synced", family: "green", icon: DONE, pending: "creating the contact" },
  { tool: "sms", actor: "SMS", verb: "sent the booking link to", object: "James", pill: "Delivered", family: "green", icon: <Icon icon={TickDouble02Icon} size={12} />, counts: "replied", pending: "sending the booking link" },
  { tool: "gmail", actor: "Gmail", verb: "chased invoice", object: "#1047", pill: "Sent", family: "green", icon: DONE, counts: "chased", pending: "sending follow-up" },
  { tool: "calendar", actor: "Calendar", verb: "booked", object: "Thu 2:00 pm", pill: "Booked", family: "green", icon: DONE, counts: "booked", pending: "booking the visit" },
];

const VISIBLE = 6;
const STEP_MS = 1800;
const START = 7;
const AGES = ["just now", "4s ago", "11s ago", "19s ago", "32s ago", "48s ago"];
const BASE: Record<CounterKey, number> = { replied: 21, chased: 7, booked: 5 };

const COUNTERS: { key: CounterKey; label: string }[] = [
  { key: "replied", label: "Replied today" },
  { key: "chased", label: "Chased today" },
  { key: "booked", label: "Booked today" },
];

const SUMMARY =
  "Example activity feed. Website form leads are scored by an AI agent, saved to HubSpot, texted a booking link and booked into Google Calendar. Stripe deposits, Gmail invoice reminders and QuickBooks payment checks run in the same feed, with counts for today of leads replied, invoices chased and visits booked.";

const at = (n: number) => EVENTS[((n % EVENTS.length) + EVENTS.length) % EVENTS.length];

function countUpTo(n: number, key: CounterKey) {
  let total = BASE[key];
  for (let i = 0; i <= n; i += 1) if (at(i).counts === key) total += 1;
  return total;
}

function ToolTile({ tool }: { tool: FeedEvent["tool"] }) {
  return tool === "ai" ? <IconTile tint="violet" sparkle size={20} /> : <IconTile brand={tool} size={20} />;
}

export function AutomationOrbit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(rootRef, 0.3);
  const [paused, setPaused] = useState(false);
  const [headState, setHead] = useState(START);
  const playing = !reduced && inView && !paused;
  const head = reduced ? START : headState;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setHead((value) => value + 1), STEP_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  const listRef = useRef<HTMLDivElement>(null);
  const lastHead = useRef(head);

  useEffect(() => {
    if (lastHead.current === head) return;
    lastHead.current = head;
    listRef.current?.animate([{ transform: "translateY(-36px)" }, { transform: "none" }], {
      duration: 240,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    });
  }, [head]);

  const next = at(head + 1);
  const rows = Array.from({ length: VISIBLE }, (_, index) => head - index);

  return (
    <div ref={rootRef} className={cx(ui.ui, styles.root)}>
      <p className={ui.srOnly}>{SUMMARY}</p>
      <Stage tone="canvas" className={cx(styles.stage, paused && ui.paused)}>
        <div className={styles.mock} aria-hidden="true">
          <Window className={styles.window}>
            <WindowBar
              icon={WorkflowSquare10Icon}
              crumbs={["Automations", "Activity"]}
              right={
                <span className={styles.live}>
                  <i />
                  Live
                </span>
              }
            />
            <div className={styles.filters}>
              <Chip icon={FilterIcon} active>
                All tools
              </Chip>
              <Chip icon={Calendar03Icon}>Last 24 h</Chip>
              <Chip count={0} className={styles.errors}>
                Errors
              </Chip>
            </div>
            <div className={styles.counters}>
              {COUNTERS.map((counter) => (
                <div key={counter.key} className={styles.counter}>
                  <span className={styles.counterLabel}>{counter.label}</span>
                  <span className={styles.counterValue}>
                    <RollingNumber value={countUpTo(head, counter.key)} />
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.feed}>
              <div className={styles.delivering}>
                <span className={styles.pendingGlyph}>
                  <Spinner size={14} />
                </span>
                <span className={styles.pendingText}>
                  <b>{next.actor}</b> · {next.pending}
                </span>
                <span className={styles.pendingMeta}>delivering</span>
              </div>
              <div ref={listRef}>
              {rows.map((n, index) => {
                const event = at(n);
                return (
                  <ActivityEvent
                    key={n}
                    className={cx(styles.event, index === 0 && !reduced && ui.enter)}
                    glyph={<ToolTile tool={event.tool} />}
                    actor={event.actor}
                    verb={event.verb}
                    object={event.object}
                    right={
                      <>
                        <span className={cx(ui.mono, styles.age)}>{AGES[index]}</span>
                        <Pill family={event.family} icon={event.icon}>
                          {event.pill}
                        </Pill>
                      </>
                    }
                  />
                );
              })}
              </div>
            </div>
          </Window>
        </div>
      </Stage>
      {reduced ? null : (
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
      )}
    </div>
  );
}
