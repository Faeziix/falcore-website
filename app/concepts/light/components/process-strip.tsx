"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrowserIcon, Globe02Icon, Note01Icon } from "@hugeicons/core-free-icons";
import {
  Avatar,
  Edge,
  Edges,
  IconTile,
  MicroTag,
  Pill,
  cx,
  ui,
  useInView,
  usePrefersReducedMotion,
  type Family,
} from "@/components/product-ui";
import p from "./process-strip.module.css";

type StepObject = {
  eyebrow: string;
  tile: ReactNode;
  content: ReactNode;
  pill: { label: string; family: Family; live?: boolean };
  signer?: boolean;
  progress?: number;
  when: string;
};

const OBJECTS: StepObject[] = [
  {
    eyebrow: "Calendly",
    tile: <IconTile brand="calendly" />,
    content: "Tue, 10:00 am",
    pill: { label: "Booked", family: "blue" },
    when: "Day 0",
  },
  {
    eyebrow: "Doc",
    tile: <IconTile tint="neutral" icon={Note01Icon} />,
    content: "Plan v2, fixed price",
    pill: { label: "Signed", family: "green" },
    signer: true,
    when: "Day 2",
  },
  {
    eyebrow: "Preview",
    tile: <IconTile tint="violet" icon={BrowserIcon} />,
    content: "Build 14 preview",
    pill: { label: "In review", family: "violet" },
    progress: 0.7,
    when: "Weeks 1 to 4",
  },
  {
    eyebrow: "Domain",
    tile: <IconTile tint="green" icon={Globe02Icon} />,
    content: (
      <>
        reedreno.com <MicroTag className={p.ssl}>SSL</MicroTag>
      </>
    ),
    pill: { label: "Live", family: "green", live: true },
    when: "Week 5",
  },
  {
    eyebrow: "Support",
    tile: <Avatar name="Dana Reed" color="indigo" size={24} />,
    content: "New gallery page",
    pill: { label: "Done", family: "green" },
    when: "Ongoing",
  },
];

const STEP_MS = 460;

export function ProcessStrip({ steps }: { steps: { title: string; text: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(listRef, 0.4);
  const [count, setCount] = useState(0);
  const total = OBJECTS.length;
  const lit = reduced ? total : count;

  useEffect(() => {
    if (reduced || !inView || count >= total) return;
    const timer = window.setTimeout(() => setCount((value) => value + 1), count === 0 ? 200 : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [reduced, inView, count, total]);

  return (
    <ol ref={listRef} className={p.steps}>
      {steps.map((step, index) => {
        const object = OBJECTS[index];
        const on = lit > index;
        return (
          <li key={step.title} className={p.step}>
            {object ? (
              <div className={p.art} aria-hidden="true">
                <div className={cx(ui.ui, p.card)}>
                  <span className={p.tile}>{object.tile}</span>
                  <span className={p.body}>
                    <span className={p.eyebrowRow}>
                      <span className={p.eyebrow}>{object.eyebrow}</span>
                      <span className={p.state}>
                        {on && object.signer ? <Avatar name="Mitchell" color="teal" size={16} /> : null}
                        {on ? (
                          <Pill
                            key="on"
                            family={object.pill.family}
                            flip
                            icon={object.pill.live ? <i className={p.liveDot} /> : undefined}
                          >
                            {object.pill.label}
                          </Pill>
                        ) : (
                          <Pill key="off" state="queued" />
                        )}
                      </span>
                    </span>
                    <span className={p.content}>{object.content}</span>
                  </span>
                  {object.progress ? (
                    <span className={p.progress}>
                      <span style={{ transform: `scaleX(${on ? object.progress : 0.06})` }} />
                    </span>
                  ) : null}
                </div>
                {index < steps.length - 1 ? (
                  <span className={cx(ui.ui, p.edge)}>
                    <Edges width={24} height={10}>
                      <Edge points={[[1, 5], [22, 5]]} state={lit > index + 1 ? "done" : "idle"} />
                    </Edges>
                  </span>
                ) : null}
              </div>
            ) : null}
            <span className={p.when}>{object?.when}</span>
            <h3 className={p.title}>{step.title}</h3>
            <p className={p.text}>{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
