"use client";

import { useEffect, useRef, useState } from "react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import styles from "./automation-orbit.module.css";

type Mark = BrandName;

function ToolMark({ mark, size }: { mark: Mark; size: number }) {
  return <BrandIcon name={mark} size={size} />;
}

const TOOLS: readonly { label: string; mark: Mark; angle: number; tag?: { text: string; tone: string } }[] = [
  { label: "Website form", mark: "form", angle: 30, tag: { text: "New lead", tone: "blue" } },
  { label: "HubSpot", mark: "hubspot", angle: 90, tag: { text: "Score 92", tone: "violet" } },
  { label: "WhatsApp", mark: "whatsapp", angle: 150 },
  { label: "Gmail", mark: "gmail", angle: 210 },
  { label: "Calendar", mark: "calendar", angle: 270 },
  { label: "Stripe", mark: "stripe", angle: 330, tag: { text: "Paid", tone: "green" } },
];

const SPARKS = [
  { ring: 1, angle: 70 },
  { ring: 1, angle: 250 },
  { ring: 2, angle: 0 },
  { ring: 2, angle: 180 },
] as const;

function ringRadius(ring: number) {
  return ring === 1 ? "var(--r1)" : "var(--r2)";
}

export function AutomationOrbit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${active ? styles.active : ""} ${seen ? styles.seen : ""}`}
      role="img"
      aria-label="Website form, HubSpot, WhatsApp, Gmail, Google Calendar and Stripe connected around Falcore, passing information between each other on their own."
    >
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.orbitWrap}>
          <div className={styles.orbit}>
            <span className={`${styles.ring} ${styles.ringOuter}`} />
            <span className={`${styles.ring} ${styles.ringTwo}`} />
            <span className={`${styles.ring} ${styles.ringOne}`} />

            {[1, 2].map((ring) => (
              <div
                key={ring}
                className={`${styles.carrier} ${ring === 2 ? styles.carrierReverse : ""}`}
              >
                {SPARKS.filter((s) => s.ring === ring).map((s) => (
                  <span
                    key={s.angle}
                    className={styles.spark}
                    style={{
                      ["--a" as string]: s.angle,
                      ["--r" as string]: ringRadius(ring),
                    }}
                  />
                ))}
                {(ring === 2 ? TOOLS : []).map(({ label, mark, angle, tag }) => (
                  <span
                    key={label}
                    className={styles.slot}
                    style={{
                      ["--a" as string]: angle,
                      ["--r" as string]: ringRadius(ring),
                    }}
                  >
                    <span className={styles.upright}>
                      <span className={styles.tool}>
                        <span className={styles.toolIcon}>
                          <ToolMark mark={mark} size={16} />
                        </span>
                        <span className={styles.toolLabel}>{label}</span>
                        {tag ? <span className={`${styles.toolTag} ${styles[tag.tone]}`}>{tag.text}</span> : null}
                      </span>
                    </span>
                  </span>
                ))}
              </div>
            ))}

            <div className={styles.core}>
              <span className={styles.coreWord}>falcore</span>
            </div>
          </div>
          <ul className={styles.legend}>
            {TOOLS.map(({ label, mark }) => (
              <li key={label}>
                <ToolMark mark={mark} size={14} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
