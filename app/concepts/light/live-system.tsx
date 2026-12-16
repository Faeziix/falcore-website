"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Globe02Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { SYSTEM_NODES, type SystemNodeId } from "@/app/_lib/operation-scenarios";
import { SCENARIOS } from "../_lib/concept-content";
import { BrandIcon } from "@/components/site-light/brand-icon";

const STEP_MS = 1300;
const HOLD_MS = 3600;

const NODE_LABEL = {
  ...Object.fromEntries(SYSTEM_NODES.map((node) => [node.id, node.label])),
  crm: "HubSpot",
} as Record<SystemNodeId, string>;

const shortLabel = (label: string) => {
  const trimmed = label.replace(/^(an?|the) /i, "");
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};

function NodeIcon({ id }: { id: SystemNodeId }) {
  switch (id) {
    case "whatsapp":
      return <BrandIcon name="whatsapp" size={13} />;
    case "calendar":
      return <BrandIcon name="calendar" size={13} />;
    case "crm":
      return <BrandIcon name="hubspot" size={13} />;
    case "invoices":
      return <BrandIcon name="stripe" size={13} />;
    case "phone":
      return <HugeiconsIcon icon={Call02Icon} size={13} strokeWidth={1.8} aria-hidden />;
    case "assistant":
      return <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.8} aria-hidden />;
    default:
      return <HugeiconsIcon icon={Globe02Icon} size={13} strokeWidth={1.8} aria-hidden />;
  }
}

const usEnglish = (text: string) => text.replace(/enquiry/g, "inquiry").replace(/Enquiry/g, "Inquiry");

const SIDEBAR = ["Inbox", "Leads", "Calendar", "Automations", "Invoices"];

const DETAILS: Record<string, { title: string; meta: string; rows: [string, string][] }> = {
  "new-lead": {
    title: "Website inquiry",
    meta: "Kitchen remodel",
    rows: [
      ["Source", "Website form"],
      ["First reply", "38 seconds"],
      ["Channel", "WhatsApp"],
      ["Site visit", "Thu, 10:00 AM"],
    ],
  },
  "after-hours-call": {
    title: "After-hours call",
    meta: "Phone line",
    rows: [
      ["Answered by", "AI assistant"],
      ["Summary", "Saved to HubSpot"],
      ["Follow-up", "Booking link sent"],
      ["Booked", "Tomorrow, 8:30 AM"],
    ],
  },
  "unpaid-invoice": {
    title: "Invoice #1042",
    meta: "7 days overdue",
    rows: [
      ["History", "First late payment"],
      ["Reminder", "WhatsApp"],
      ["Tone", "Friendly"],
      ["Paid", "2:32 PM"],
    ],
  },
};

const WEEK = [38, 52, 46, 64, 58, 30, 24];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function LiveSystem({ styles }: { styles: Record<string, string> }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(SCENARIOS[0].steps.length);
  const [animate, setAnimate] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[scenarioIndex];
  const stepCount = scenario.steps.length;
  const halted = reducedMotion || paused || !onScreen;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (halted) return;
    const finished = visibleSteps >= stepCount;
    const timer = window.setTimeout(
      () => {
        setAnimate(true);
        if (finished) {
          setScenarioIndex((index) => (index + 1) % SCENARIOS.length);
          setVisibleSteps(0);
        } else {
          setVisibleSteps((count) => count + 1);
        }
      },
      finished ? HOLD_MS : visibleSteps === 0 ? 700 : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [visibleSteps, stepCount, halted]);

  const shownSteps = reducedMotion ? stepCount : visibleSteps;
  const running = shownSteps < stepCount;
  const detail = DETAILS[scenario.id] ?? { title: shortLabel(scenario.label), meta: "", rows: [] };

  function selectScenario(index: number) {
    setAnimate(true);
    setScenarioIndex(index);
    setVisibleSteps(reducedMotion ? SCENARIOS[index].steps.length : 0);
  }

  return (
    <div className={styles.appWindow} ref={rootRef}>
      <div className={styles.appChrome} aria-hidden>
        <span className={styles.appLights}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.appChromeTitle}>
          <b>Y</b>
          Your business
        </span>
        <span className={styles.appAvatars}>
          <i>FA</i>
          <i>JR</i>
          <i>+2</i>
        </span>
      </div>
      <div className={styles.appBody}>
        <aside className={styles.appSidebar} aria-hidden>
          <p className={styles.appWorkspace}>
            <b>Y</b>
            Your business
          </p>
          <ul>
            {SIDEBAR.map((item) => (
              <li key={item} className={item === "Automations" ? styles.appSidebarActive : undefined}>
                {item}
              </li>
            ))}
          </ul>
        </aside>
        <div className={styles.appMain}>
          <div className={styles.appHeader}>
            <p className={styles.appTitle}>Automations</p>
            <div className={styles.appControls}>
              <div className={styles.appTabs} role="group" aria-label="Example automations">
                {SCENARIOS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={index === scenarioIndex}
                    className={index === scenarioIndex ? styles.appTabActive : styles.appTab}
                    onClick={() => selectScenario(index)}
                  >
                    {shortLabel(item.label)}
                  </button>
                ))}
              </div>
              {!reducedMotion && (
                <button
                  type="button"
                  className={styles.appPause}
                  aria-label={paused ? "Resume" : "Pause"}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? "Resume" : "Pause"}
                </button>
              )}
            </div>
          </div>
          <p className={styles.srOnly}>
            {`${shortLabel(scenario.label)}: ${scenario.steps.map((step) => usEnglish(step.message)).join(", ")}.`}
          </p>
          <ol className={styles.appSteps} aria-hidden="true">
            {scenario.steps.map((step, index) => {
              const state = index < shownSteps ? "done" : index === shownSteps ? "running" : "queued";
              return (
                <li
                  key={`${scenario.id}-${index}`}
                  className={`${styles.appStep} ${state === "done" && animate ? styles.appStepIn : ""} ${
                    state === "running" ? styles.appStepRunning : ""
                  } ${state === "queued" ? styles.appStepQueued : ""}`}
                >
                  {state === "done" ? (
                    <span className={styles.appTick}>
                      <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                        <path d="M2.5 6.2 5 8.6 9.5 3.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : state === "running" ? (
                    <span className={styles.appSpinner} />
                  ) : (
                    <span className={styles.appQueuedDot} />
                  )}
                  <span className={styles.appNode}>
                    <NodeIcon id={step.nodeId} />
                    {NODE_LABEL[step.nodeId]}
                  </span>
                  <span className={styles.appMessage}>{usEnglish(step.message)}</span>
                  <time className={styles.appTime}>
                    {state === "done" ? step.time : state === "running" ? "Running" : "Queued"}
                  </time>
                </li>
              );
            })}
          </ol>
          <div className={styles.appWeek} aria-hidden>
            <span className={styles.appWeekLabel}>Runs this week</span>
            <span className={styles.appWeekBars}>
              {WEEK.map((value, index) => (
                <span key={index}>
                  <i style={{ height: `${value}%` }} className={index === 3 ? styles.appWeekToday : undefined} />
                  <b>{DAYS[index]}</b>
                </span>
              ))}
            </span>
          </div>
        </div>
        <aside className={styles.appDetail} aria-hidden>
          <div className={styles.appDetailHead}>
            <span className={styles.appDetailIcon}>
              <NodeIcon id={scenario.steps[0].nodeId} />
            </span>
            <span>
              <b>{detail.title}</b>
              <i>{detail.meta}</i>
            </span>
          </div>
          <span className={`${styles.appStatus} ${running ? styles.appStatusRunning : ""}`}>
            <i />
            {running ? `Step ${shownSteps + 1} of ${stepCount}` : "Completed"}
          </span>
          <dl className={styles.appFields}>
            {detail.rows.map(([label, value], index) => (
              <div key={label} className={running && index >= shownSteps - 1 && index > 0 ? styles.appFieldPending : undefined}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.appOwner}>
            <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.8} aria-hidden />
            Handled automatically
          </div>
        </aside>
      </div>
    </div>
  );
}
