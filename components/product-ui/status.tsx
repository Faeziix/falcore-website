import type { ReactNode } from "react";
import s from "./product-ui.module.css";
import { cx } from "./cx";

export type Family = "green" | "blue" | "violet" | "amber" | "red" | "pink" | "cyan" | "neutral";

export type Status =
  | "queued"
  | "running"
  | "thinking"
  | "waiting"
  | "completed"
  | "failed"
  | "retried"
  | "paused"
  | "skipped";

export const STATUS_META: Record<Status, { label: string; family: Family }> = {
  queued: { label: "Queued", family: "neutral" },
  running: { label: "Running", family: "violet" },
  thinking: { label: "Thinking...", family: "violet" },
  waiting: { label: "Needs action", family: "red" },
  completed: { label: "Completed", family: "green" },
  failed: { label: "Failed", family: "red" },
  retried: { label: "Retried", family: "neutral" },
  paused: { label: "Paused", family: "neutral" },
  skipped: { label: "Skipped", family: "neutral" },
};

export const familyClass = (family?: Family) => (family ? s[family] : undefined);

export function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <path
        d="M8 1.5c.4 2.9 1.9 4.6 5 5.1-.1.4-.1.4 0 .8-3.1.5-4.6 2.2-5 5.1h-.1c-.4-2.9-1.9-4.6-5-5.1v-.8c3.1-.5 4.6-2.2 5-5.1z"
        fill="currentColor"
        transform="translate(0 1)"
      />
    </svg>
  );
}

export function Spinner({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={cx(s.spin, className)} aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="1.5" />
      <path d="M8 2a6 6 0 1 1-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const GLYPH_CLASS: Partial<Record<Status, string>> = {
  completed: s.glyphCompleted,
  failed: s.glyphFailed,
  waiting: s.glyphWaiting,
  running: s.glyphRunning,
  thinking: s.glyphThinking,
};

function GlyphShape({ state }: { state: Status }) {
  switch (state) {
    case "queued":
    case "skipped":
      return <circle cx="8" cy="8" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2.2 2.2" />;
    case "completed":
      return (
        <>
          <circle cx="8" cy="8" r="7" fill="currentColor" />
          <path d="m5 8.2 2 2 4-4.4" fill="none" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "failed":
      return (
        <>
          <circle cx="8" cy="8" r="7" fill="currentColor" />
          <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case "waiting":
      return (
        <>
          <circle cx="8" cy="8" r="7" fill="currentColor" fillOpacity=".16" />
          <circle cx="8" cy="8" r="3" fill="currentColor" />
        </>
      );
    case "retried":
      return (
        <path
          d="M12.6 6.4A5 5 0 1 0 13 9m-.4-2.6V3.6m0 2.8H9.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "paused":
      return (
        <>
          <circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M6.6 5.8v4.4m2.8-4.4v4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    default:
      return null;
  }
}

export function StatusGlyph({ state, size = 14, className }: { state: Status; size?: number; className?: string }) {
  return (
    <span className={cx(s.glyph, GLYPH_CLASS[state], className)} aria-hidden="true">
      {state === "running" ? (
        <Spinner size={size} />
      ) : state === "thinking" ? (
        <Sparkle size={size} />
      ) : (
        <svg viewBox="0 0 16 16" width={size} height={size} focusable="false">
          <GlyphShape state={state} />
        </svg>
      )}
    </span>
  );
}

type PillProps = {
  state?: Status;
  family?: Family;
  children?: ReactNode;
  icon?: ReactNode | false;
  plain?: boolean;
  flip?: boolean;
  className?: string;
};

export function Pill({ state, family, children, icon, plain, flip, className }: PillProps) {
  const meta = state ? STATUS_META[state] : undefined;
  const tone = family ?? meta?.family ?? "neutral";
  const glyph = icon === false ? null : icon ?? (state ? <StatusGlyph state={state} size={12} /> : null);
  return (
    <span
      key={flip ? state : undefined}
      className={cx(
        s.pill,
        s[tone],
        (state === "queued" || state === "skipped") && s.pillDashed,
        plain && s.pillPlain,
        flip && s.pillFlip,
        state === "thinking" && s.pillPlain,
        className
      )}
    >
      {glyph}
      {state === "thinking" ? <span className={s.shimmer}>{children ?? meta?.label}</span> : children ?? meta?.label}
    </span>
  );
}
