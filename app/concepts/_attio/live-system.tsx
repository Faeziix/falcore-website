"use client";

import { useEffect, useState } from "react";
import { SYSTEM_NODES, type SystemNodeId } from "@/app/_lib/operation-scenarios";
import { SCENARIOS } from "../_lib/concept-content";

const STEP_MS = 1400;
const HOLD_MS = 3200;

const NODE_LABEL = Object.fromEntries(SYSTEM_NODES.map((node) => [node.id, node.label])) as Record<SystemNodeId, string>;

const SIDEBAR = ["Inbox", "Leads", "Calendar", "Automations", "Invoices"];

export function LiveSystem({ styles }: { styles: Record<string, string> }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scenario = SCENARIOS[scenarioIndex];
  const stepCount = scenario.steps.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const finished = visibleSteps >= stepCount;
    const timer = window.setTimeout(
      () => {
        if (finished) {
          setScenarioIndex((index) => (index + 1) % SCENARIOS.length);
          setVisibleSteps(0);
        } else {
          setVisibleSteps((count) => count + 1);
        }
      },
      finished ? HOLD_MS : visibleSteps === 0 ? 600 : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [visibleSteps, stepCount, reducedMotion]);

  const shownSteps = reducedMotion ? stepCount : visibleSteps;
  const running = shownSteps < stepCount;

  function selectScenario(index: number) {
    setScenarioIndex(index);
    setVisibleSteps(reducedMotion ? SCENARIOS[index].steps.length : 0);
  }

  return (
    <div className={styles.appWindow}>
      <div className={styles.appChrome} aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className={styles.appBody}>
        <aside className={styles.appSidebar} aria-hidden>
          <p className={styles.appWorkspace}>Your business</p>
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
            <div className={styles.appTabs} role="tablist" aria-label="Example automations">
              {SCENARIOS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === scenarioIndex}
                  className={index === scenarioIndex ? styles.appTabActive : styles.appTab}
                  onClick={() => selectScenario(index)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <ol className={styles.appSteps} aria-live="polite">
            {scenario.steps.slice(0, shownSteps).map((step, index) => (
              <li key={`${scenario.id}-${index}`} className={styles.appStep}>
                <span className={styles.appTick} aria-hidden />
                <span className={styles.appNode}>{NODE_LABEL[step.nodeId]}</span>
                <span className={styles.appMessage}>{step.message}</span>
                <time className={styles.appTime}>{step.time.slice(0, 5)}</time>
              </li>
            ))}
            {running && (
              <li className={`${styles.appStep} ${styles.appStepPending}`} aria-hidden>
                <span className={styles.appSpinner} />
                <span className={styles.appNode}>{NODE_LABEL[scenario.steps[shownSteps].nodeId]}</span>
                <span className={styles.appMessage}>Working…</span>
              </li>
            )}
          </ol>
          <p className={styles.appStatus}>
            {running ? "Running on its own. Nobody on your team has touched it." : "Done. Nobody on your team touched it."}
          </p>
        </div>
      </div>
    </div>
  );
}
