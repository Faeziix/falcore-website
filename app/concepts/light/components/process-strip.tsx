import type { CSSProperties } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { BrowserIcon, Call02Icon, ContractsIcon, Globe02Icon, Wrench01Icon } from "@hugeicons/core-free-icons";
import { IllustrationChip, type ChipTint } from "@/components/illustrations";
import { MotionGate } from "@/components/illustrations/motion-gate";
import { toneClass } from "@/components/illustrations/shared";
import p from "./process-strip.module.css";

type Mark = { icon: IconSvgElement; when: string; chip?: { label: string; tint: ChipTint } };

const MARKS: Mark[] = [
  { icon: Call02Icon, when: "Day 0", chip: { label: "Booked", tint: "blue" } },
  { icon: ContractsIcon, when: "Day 2", chip: { label: "Signed", tint: "green" } },
  { icon: BrowserIcon, when: "Weeks 1 to 4" },
  { icon: Globe02Icon, when: "Week 5", chip: { label: "Live", tint: "green" } },
  { icon: Wrench01Icon, when: "Ongoing" },
];

export function ProcessStrip({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <MotionGate hidden={false} className={p.root} style={{ "--count": steps.length } as CSSProperties}>
      <span className={p.track} aria-hidden="true">
        <span className={p.progress} />
        <span className={p.rail}>
          <span className={p.comet} />
        </span>
      </span>
      <ol className={p.steps}>
        {steps.map((step, index) => {
          const mark = MARKS[index];
          return (
            <li key={step.title} className={p.step} style={{ "--i": index } as CSSProperties}>
              <span className={p.mark} aria-hidden="true">
                <span className={p.tile}>
                  {mark ? <HugeiconsIcon icon={mark.icon} size={22} strokeWidth={1.5} className={p.glyph} /> : null}
                </span>
                <span className={p.drop} />
                <span className={p.node} />
              </span>
              <span className={p.when}>
                {mark?.when}
                {mark?.chip ? (
                  <span className={`${p.chipSlot} ${toneClass("light")}`} aria-hidden="true">
                    <IllustrationChip tint={mark.chip.tint} className={p.chip}>
                      {mark.chip.label}
                    </IllustrationChip>
                  </span>
                ) : null}
              </span>
              <h3 className={p.title}>{step.title}</h3>
              <p className={p.text}>{step.text}</p>
            </li>
          );
        })}
      </ol>
    </MotionGate>
  );
}
