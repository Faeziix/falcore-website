import type { CSSProperties, ReactNode } from "react";
import {
  siCalendly,
  siGmail,
  siGooglecalendar,
  siGooglemeet,
  siGooglesheets,
  siHubspot,
  siQuickbooks,
  siStripe,
  siWhatsapp,
} from "simple-icons";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import { FalconMark } from "@/components/site-light/falcon-mark";
import s from "./illustrations.module.css";

export type Tone = "light" | "dark";
export type ChipTint = "green" | "amber" | "blue" | "violet" | "pink" | "cyan" | "neutral";
export type Point = readonly [number, number];

export const CHIP_TINTS: readonly ChipTint[] = ["green", "amber", "blue", "violet", "pink", "cyan"];

export const cx = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(" ");

export const toneClass = (tone: Tone) => (tone === "dark" ? s.dark : s.light);

export const n = (value: number) => Math.round(value * 100) / 100;

export const pct = (value: number, total: number) => `${n((value / total) * 100)}%`;

export const points = (list: readonly Point[]) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");

export function smoothPath(list: readonly Point[], tension = 1) {
  if (list.length < 2) return "";
  let d = `M${n(list[0][0])} ${n(list[0][1])}`;
  for (let i = 0; i < list.length - 1; i++) {
    const p0 = list[i - 1] ?? list[i];
    const p1 = list[i];
    const p2 = list[i + 1];
    const p3 = list[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension;
    d += ` C${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

const COS30 = Math.cos(Math.PI / 6);

export type IsoProject = (x: number, y: number, z: number) => Point;

export function isoProjector(unit: number, originX: number, originY: number): IsoProject {
  return (x, y, z) => [originX + (x - y) * unit * COS30, originY + (x + y) * unit * 0.5 - z * unit];
}

export const delay = (seconds: number) => ({ "--d": seconds }) as CSSProperties;

export function BrandMark({ mark, className }: { mark?: ReactNode; className?: string }) {
  if (mark) return <span className={cx(s.mark, className)}>{mark}</span>;
  return (
    <span className={cx(s.mark, s.markFalcon, className)}>
      <FalconMark tone="light" size="100%" className={s.falconLight} />
      <FalconMark tone="dark" size="100%" className={s.falconDark} />
    </span>
  );
}

type MarkTileProps = {
  mark?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function MarkTile({ mark, className, style }: MarkTileProps) {
  return (
    <span className={cx(s.markTile, className)} style={style}>
      <BrandMark mark={mark} />
    </span>
  );
}

const MONO: Partial<Record<BrandName, { path: string }>> = {
  gmail: siGmail,
  whatsapp: siWhatsapp,
  hubspot: siHubspot,
  stripe: siStripe,
  sheets: siGooglesheets,
  calendar: siGooglecalendar,
  meet: siGooglemeet,
  calendly: siCalendly,
  quickbooks: siQuickbooks,
};

const SMS_PATH =
  "M12 2.5C6.2 2.5 1.5 6.4 1.5 11.2c0 2.6 1.4 5 3.6 6.6l-.9 3.7 4.2-2.1c1.1.3 2.4.5 3.6.5 5.8 0 10.5-3.9 10.5-8.7S17.8 2.5 12 2.5zM7.6 9.85a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7zm4.4 0a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7zm4.4 0a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7z";

export function MonoBrandGlyph({ name, className, size }: { name: BrandName; className?: string; size?: number }) {
  const icon = MONO[name];
  const path = icon?.path ?? (name === "sms" ? SMS_PATH : undefined);
  if (!path) return <BrandIcon name={name} size={size} className={className} />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <path d={path} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function SparkGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cx(s.spark, className)} aria-hidden="true" focusable="false">
      <path d="M8 1.5c.4 3.1 1.9 5.1 5 5.6v.6c-3.1.5-4.6 2.5-5 5.8h-.6c-.4-3.3-1.9-5.3-5-5.8v-.6c3.1-.5 4.6-2.5 5-5.6z" fill="currentColor" />
    </svg>
  );
}

type ChipProps = {
  tint?: ChipTint;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function IllustrationChip({ tint = "neutral", children, className, style }: ChipProps) {
  return (
    <span className={cx(s.chip, s[`chip-${tint}`], className)} style={style}>
      {children}
    </span>
  );
}

type CometProps = {
  d: string;
  layers?: 2 | 5;
  duration?: number;
  delay?: number;
  rest?: number;
  width?: number;
  tail?: number;
  leg?: boolean;
  className?: string;
};

export function Comet({ d, layers: count = 5, duration = 6, delay = 0, rest = 0.5, width = 1.4, tail = 0.14, leg = false, className }: CometProps) {
  const style = {
    "--dur": `${duration}s`,
    "--delay": `${-delay}s`,
    "--rest": rest,
    "--tail": tail,
  } as CSSProperties;
  const layers: Array<{ length: number; w: number; o: number }> =
    count === 2
      ? [
          { length: tail, w: width, o: 0.35 },
          { length: 0, w: width * 2.2, o: 1 },
        ]
      : [
          { length: tail, w: width, o: 0.12 },
          { length: tail * 0.5, w: width, o: 0.3 },
          { length: tail * 0.2, w: width, o: 0.65 },
          { length: 0, w: width * 4.5, o: 0.3 },
          { length: 0, w: width * 1.9, o: 1 },
        ];
  return (
    <g className={cx(s.comet, leg && s.cometLeg, className)} style={style}>
      {layers.map((layer, index) => (
        <path
          key={index}
          d={d}
          pathLength={1}
          strokeWidth={layer.w}
          strokeOpacity={layer.o}
          strokeDasharray={`${layer.length} 4`}
          style={{ "--l": layer.length } as CSSProperties}
        />
      ))}
    </g>
  );
}

export function NodeSquare({ x, y, size = 4, className }: { x: number; y: number; size?: number; className?: string }) {
  return <rect x={n(x - size / 2)} y={n(y - size / 2)} width={size} height={size} className={cx(s.node, className)} />;
}
