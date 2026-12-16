import type { CSSProperties, ReactNode } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import type { BrandName } from "@/components/site-light/brand-icon";
import s from "./product-ui.module.css";
import { cx } from "./cx";
import { Icon, IconTile, MicroTag } from "./atoms";
import { Pill, StatusGlyph, familyClass, type Family, type Status } from "./status";

export function Table({ columns, children, className }: { columns: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.table, className)} style={{ gridTemplateColumns: columns }}>
      {children}
    </div>
  );
}

type TrProps = { children: ReactNode; selected?: boolean; enter?: boolean; delay?: number; className?: string };

export function Tr({ children, selected, enter, delay = 0, className }: TrProps) {
  return (
    <div
      className={cx(s.tr, selected && s.trSelected, enter && s.trEnter, className)}
      style={enter ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function Th({ children, icon, ai, className }: { children?: ReactNode; icon?: IconSvgElement; ai?: boolean; className?: string }) {
  return (
    <span className={cx(s.th, className)}>
      {icon ? <Icon icon={icon} /> : null}
      {children}
      {ai ? <MicroTag sparkle>AI</MicroTag> : null}
    </span>
  );
}

export function Td({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={cx(s.td, className)} style={style}>
      {children}
    </span>
  );
}

export function Panel({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(s.panel, className)} style={style}>
      {children}
    </div>
  );
}

export function PanelTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(s.panelTitle, className)}>{children}</p>;
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(s.label, className)}>{children}</p>;
}

type RunRowProps = {
  id: number | string;
  state: Status;
  hint?: string;
  duration?: ReactNode;
  age?: ReactNode;
  active?: boolean;
  pill?: boolean;
  className?: string;
};

export function RunRow({ id, state, hint, duration, age, active, pill, className }: RunRowProps) {
  return (
    <div className={cx(s.runRow, active && s.runRowActive, className)}>
      <StatusGlyph state={state} />
      <span className={s.runId}>Run #{id}</span>
      {hint ? <span className={s.runHint}>{hint}</span> : null}
      <span className={s.runMeta}>
        {pill ? <Pill state={state} flip /> : null}
        {duration !== undefined ? <span className={s.mono}>{duration}</span> : null}
        {age !== undefined ? <span>{age}</span> : null}
      </span>
    </div>
  );
}

type StatTileProps = {
  value: ReactNode;
  unit?: string;
  label: string;
  family?: Family;
  glyph?: Status;
  className?: string;
};

export function StatTile({ value, unit, label, family, glyph, className }: StatTileProps) {
  return (
    <div className={cx(s.stat, familyClass(family), className)}>
      <span className={s.statValue}>
        {value}
        {unit ? <small>{unit}</small> : null}
      </span>
      <span className={s.statLabel}>{label}</span>
      {glyph ? <StatusGlyph state={glyph} size={14} /> : null}
    </div>
  );
}

type MeterProps = {
  label: ReactNode;
  value: number;
  max: number;
  display?: ReactNode;
  family?: Family;
  className?: string;
};

export function Meter({ label, value, max, display, family, className }: MeterProps) {
  const ratio = Math.max(0, Math.min(1, value / max));
  return (
    <div className={cx(s.meter, familyClass(family), className)}>
      <span className={s.meterHead}>
        <span className={s.label}>{label}</span>
        <span className={s.mono}>{display ?? `${value} / ${max}`}</span>
      </span>
      <span className={s.meterTrack}>
        <span className={s.meterFill} style={{ display: "block", transform: `scaleX(${ratio})` }} />
      </span>
    </div>
  );
}

type StepCardProps = {
  label: string;
  children: ReactNode;
  state?: Status;
  brand?: BrandName;
  icon?: IconSvgElement;
  tint?: Family;
  className?: string;
};

export function StepCard({ label, children, state = "completed", brand, icon, tint, className }: StepCardProps) {
  return (
    <div className={cx(s.stepCard, className)}>
      {brand || icon ? <IconTile brand={brand} icon={icon} tint={tint} /> : null}
      <span className={s.stepBody}>
        <span>{label}</span>
        <span>{children}</span>
      </span>
      <StatusGlyph state={state} size={20} />
    </div>
  );
}

type ActivityEventProps = {
  glyph: ReactNode;
  actor: string;
  verb: string;
  object?: string;
  age?: string;
  right?: ReactNode;
  className?: string;
};

export function ActivityEvent({ glyph, actor, verb, object, age, right, className }: ActivityEventProps) {
  return (
    <div className={cx(s.event, className)}>
      {glyph}
      <span className={s.eventText}>
        <b>{actor}</b> {verb} {object ? <b>{object}</b> : null}
        {age ? ` · ${age}` : null}
      </span>
      {right ? <span className={s.runMeta}>{right}</span> : null}
    </div>
  );
}
