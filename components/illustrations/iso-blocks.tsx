import { useId, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { Calendar03Icon, DashboardSquare01Icon, Invoice03Icon, LockIcon, UserMultipleIcon } from "@hugeicons/core-free-icons";
import s from "./illustrations.module.css";
import b from "./iso-blocks.module.css";
import { MotionGate } from "./motion-gate";
import {
  Comet,
  IllustrationChip,
  NodeSquare,
  SparkGlyph,
  cx,
  delay,
  isoProjector,
  n,
  pct,
  points,
  toneClass,
  type ChipTint,
  type IsoProject,
  type Point,
  type Tone,
} from "./shared";

export type IsoBlock = {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  hatch?: "top" | "left" | "right";
  lift?: number;
  label?: string;
  tint?: ChipTint;
  side?: "above" | "left" | "right";
};

type IsoBlocksProps = {
  blocks?: readonly IsoBlock[];
  unit?: number;
  grid?: boolean;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

export const DEFAULT_ISO_BLOCKS: readonly IsoBlock[] = [
  { x: 0, y: 0, w: 8, d: 6, h: 0.45, hatch: "left" },
  { x: 0.6, y: 0.6, z: 0.45, w: 3.2, d: 2.4, h: 1.9, hatch: "right" },
  { x: 0.6, y: 3.6, z: 0.45, w: 3.2, d: 1.8, h: 0.8, hatch: "top" },
  { x: 4.4, y: 0.6, z: 0.45, w: 3, d: 2.4, h: 1.1, lift: 2.4, label: "New module", tint: "violet", side: "above" },
  { x: 4.4, y: 3.6, z: 0.45, w: 3, d: 1.8, h: 1.1 },
];

type Faces = { top: Point[]; left: Point[]; right: Point[] };

function faces(p: IsoProject, b: IsoBlock, z: number): Faces {
  const { x, y, w, d, h } = b;
  return {
    top: [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)],
    right: [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)],
    left: [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)],
  };
}

const LABEL_ICONS: Record<string, IconSvgElement> = {
  "client portal": LockIcon,
  portal: LockIcon,
  dashboard: DashboardSquare01Icon,
  booking: Calendar03Icon,
  bookings: Calendar03Icon,
  invoices: Invoice03Icon,
  clients: UserMultipleIcon,
};

type ScreenKind = "portal" | "dashboard" | "booking" | "generic";

function screenKind(label?: string): ScreenKind {
  const key = label?.toLowerCase() ?? "";
  if (key.includes("portal") || key.includes("client")) return "portal";
  if (key.includes("dashboard")) return "dashboard";
  if (key.includes("booking")) return "booking";
  return "generic";
}

const DASH_BARS = [0.45, 0.75, 0.55, 1, 0.7];
const SPARK = [0.7, 0.45, 0.6, 0.3, 0.4, 0.15];
const PILLS = ["ok", "warn", "info"] as const;

function Screen({ p, block, z, lifted, order }: { p: IsoProject; block: IsoBlock; z: number; lifted: boolean; order: number }) {
  const { x, y, w, d } = block;
  if (w < 1.6 || d < 1.2) return null;
  const at = (u: number, v: number) => p(x + u, y + v, z);
  const rect = (u0: number, v0: number, u1: number, v1: number) => points([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]);
  const kind = screenKind(block.label);
  const head = rect(0.9, 0.5, Math.min(w - 0.5, 2.1), 0.64);
  let body: ReactNode;
  if (kind === "dashboard") {
    const base = d - 0.3;
    const span = Math.max(0.3, d - 1.25);
    const step = (w - 0.9) / DASH_BARS.length;
    const line = SPARK.map((value, i) => at(0.45 + ((w - 0.9) * i) / (SPARK.length - 1), 0.82 + value * 0.22));
    body = (
      <g>
        <polyline points={points(line)} className={b.spark} />
        {DASH_BARS.map((value, i) => (
          <polygon
            key={i}
            points={rect(0.45 + i * step + step * 0.18, base - span * value, 0.45 + (i + 1) * step - step * 0.18, base)}
            className={i === 3 ? b.barAccent : b.chartBar}
          />
        ))}
      </g>
    );
  } else if (kind === "booking") {
    const cols = 3;
    const rows = 2;
    const u0 = 0.45;
    const v0 = 0.95;
    const cw = (w - 0.9 - 0.12 * (cols - 1)) / cols;
    const rh = Math.min(0.5, (d - 1.25 - 0.14 * (rows - 1)) / rows);
    body = (
      <g>
        {Array.from({ length: rows * cols }, (_, k) => {
          const c = k % cols;
          const r = Math.floor(k / cols);
          const a = u0 + c * (cw + 0.12);
          const v = v0 + r * (rh + 0.14);
          return <polygon key={k} points={rect(a, v, a + cw, v + rh)} className={k === 1 ? b.slotOn : b.slot} />;
        })}
      </g>
    );
  } else if (kind === "portal") {
    const count = Math.max(1, Math.min(3, Math.floor((d - 0.95) / 0.45)));
    body = (
      <g>
        {Array.from({ length: count }, (_, i) => {
          const v = 0.95 + i * 0.45;
          return (
            <g key={i}>
              <polygon points={rect(0.45, v, w - 0.45, v + 0.32)} className={b.row} />
              <polygon points={rect(0.58, v + 0.07, 0.78, v + 0.25)} className={b.avatar} />
              <polygon points={rect(0.92, v + 0.11, 0.92 + (w - 2.3) * (0.85 - i * 0.18), v + 0.21)} className={b.rowText} />
              <polygon points={rect(w - 1.05, v + 0.08, w - 0.6, v + 0.24)} className={b[`pill-${PILLS[i]}`]} />
            </g>
          );
        })}
      </g>
    );
  } else {
    const rows = Math.max(0, Math.min(3, Math.floor((d - 1) / 0.45)));
    body = (
      <g>
        {Array.from({ length: rows }, (_, i) => {
          const v = 1 + i * 0.42;
          return (
            <g key={i}>
              <polygon points={rect(0.45, v, w - 0.45, v + 0.28)} className={b.row} />
              <polygon points={rect(0.6, v + 0.09, 0.6 + (w - 1.4) * (0.7 - i * 0.15), v + 0.19)} className={b.rowText} />
            </g>
          );
        })}
      </g>
    );
  }
  return (
    <g className={b.screen}>
      <polygon points={rect(0.25, 0.25, w - 0.25, d - 0.25)} className={b.screenFace} />
      <polygon points={rect(0.45, 0.42, 0.75, 0.72)} className={lifted ? b.dotAccent : b.dot} />
      <polygon points={head} className={lifted ? b.barAccent : b.barHead} />
      <polygon points={head} className={b.flash} style={{ "--i": order } as CSSProperties} />
      {body}
    </g>
  );
}

const HATCH_ANGLE = { top: -60, left: -60, right: 60 } as const;

export function IsoBlocks({ blocks = DEFAULT_ISO_BLOCKS, unit = 26, grid = true, tone = "light", className, style }: IsoBlocksProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const project = isoProjector(unit, 0, 0);

  const minX = Math.min(...blocks.map((b) => b.x)) - 2;
  const minY = Math.min(...blocks.map((b) => b.y)) - 2;
  const maxX = Math.max(...blocks.map((b) => b.x + b.w)) + 2;
  const maxY = Math.max(...blocks.map((b) => b.y + b.d)) + 2;

  const all: Point[] = [];
  for (const b of blocks) {
    const z = (b.z ?? 0) + (b.lift ?? 0);
    const f = faces(project, b, z);
    all.push(...f.top, ...f.left, ...f.right);
  }
  const labels = blocks
    .filter((b) => b.label)
    .map((b) => {
      const z = (b.z ?? 0) + (b.lift ?? 0) + b.h;
      const side = b.side ?? "above";
      const anchor = side === "left" ? project(b.x, b.y + b.d, z) : side === "right" ? project(b.x + b.w, b.y, z) : project(b.x, b.y, z);
      const reach = unit * 1.3;
      const at: Point = side === "left" ? [anchor[0] - reach, anchor[1]] : side === "right" ? [anchor[0] + reach, anchor[1]] : [anchor[0], anchor[1] - reach];
      const lead: [Point, Point] =
        side === "above"
          ? [
              [anchor[0], anchor[1] - 5],
              [at[0], at[1] + unit * 0.45],
            ]
          : [
              [anchor[0] + (side === "left" ? -5 : 5), anchor[1]],
              [at[0] + (side === "left" ? 4 : -4), at[1]],
            ];
      return { text: b.label as string, tint: b.tint ?? ("violet" as ChipTint), side, at, lead, lifted: Boolean(b.lift), lift: (b.lift ?? 0) * unit * 0.32 };
    });

  const pad = unit * 1.4;
  const extraL = labels.some((l) => l.side === "left") ? unit * 4.6 : 0;
  const extraR = labels.some((l) => l.side === "right") ? unit * 4.6 : 0;
  const extraT = labels.some((l) => l.side === "above") ? unit * 0.9 : 0;
  const vx = Math.min(...all.map((q) => q[0])) - pad - extraL;
  const vy = Math.min(...all.map((q) => q[1])) - pad - extraT;
  const vw = Math.max(...all.map((q) => q[0])) + pad + extraR - vx;
  const vh = Math.max(...all.map((q) => q[1])) + pad - vy;

  const gridLines: Array<[Point, Point]> = [];
  if (grid) {
    for (let gx = Math.ceil(minX); gx <= maxX; gx++) gridLines.push([project(gx, minY, 0), project(gx, maxY, 0)]);
    for (let gy = Math.ceil(minY); gy <= maxY; gy++) gridLines.push([project(minX, gy, 0), project(maxX, gy, 0)]);
  }
  const center = project((minX + maxX) / 2, (minY + maxY) / 2, 0);

  const ordered = [...blocks].sort((a, b) => a.x + a.y + (a.z ?? 0) - (b.x + b.y + (b.z ?? 0)));
  const step = 0.12;
  const screens = ordered.filter((block) => block.hatch !== "top" && (block.z ?? 0) > 0 && block.w >= 1.6 && block.d >= 1.2);

  return (
    <MotionGate className={cx(s.root, toneClass(tone), className)} style={style}>
      <svg viewBox={`${n(vx)} ${n(vy)} ${n(vw)} ${n(vh)}`} className={s.svg} focusable="false">
        <defs>
          {(["top", "left", "right"] as const).map((face) => (
            <pattern
              key={face}
              id={`${id}-${face}`}
              width="4.2"
              height="12"
              patternUnits="userSpaceOnUse"
              patternTransform={`rotate(${HATCH_ANGLE[face]})`}
            >
              <line x1="0.5" y1="-1" x2="0.5" y2="13" className={s.hatchLine} />
            </pattern>
          ))}
          <radialGradient id={`${id}-gfade`} gradientUnits="userSpaceOnUse" cx={n(center[0])} cy={n(center[1])} r={n(vw * 0.52)}>
            <stop offset="0.35" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-gmask`} maskUnits="userSpaceOnUse" x={n(vx)} y={n(vy)} width={n(vw)} height={n(vh)}>
            <rect x={n(vx)} y={n(vy)} width={n(vw)} height={n(vh)} fill={`url(#${id}-gfade)`} />
          </mask>
        </defs>

        {grid ? (
          <g mask={`url(#${id}-gmask)`} className={s.fadeIn}>
            {gridLines.map(([a, b], index) => (
              <line key={index} x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} className={cx(s.hair, s.dashed)} />
            ))}
          </g>
        ) : null}

        {ordered.map((block, index) => {
          const { x, y, w, d } = block;
          const baseZ = block.z ?? 0;
          const lift = block.lift ?? 0;
          const f = faces(project, block, baseZ + lift);
          const ghost = lift ? [project(x, y, baseZ), project(x + w, y, baseZ), project(x + w, y + d, baseZ), project(x, y + d, baseZ)] : null;
          const corners: Point[] = [...f.top, project(x + w, y + d, baseZ + lift), project(x + w, y, baseZ + lift), project(x, y + d, baseZ + lift)];
          const label = labels.find((l) => l.text === block.label);
          const wait = 0.1 + index * step;
          return (
            <g key={index}>
              {ghost ? (
                <g className={s.fadeIn} style={delay(wait + 0.5)}>
                  <polygon points={points(ghost)} className={b.shadow} />
                </g>
              ) : null}
              {ghost ? (
                <g className={s.fadeIn} style={delay(wait + 0.5)}>
                  <polygon points={points(ghost)} className={cx(s.hair, s.stronger, s.dashedFine)} />
                  {[
                    [x, y + d],
                    [x + w, y + d],
                    [x + w, y],
                  ].map(([gx, gy]) => {
                    const a = project(gx, gy, baseZ);
                    const b = project(gx, gy, baseZ + lift);
                    return <line key={`${gx}-${gy}`} x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} className={cx(s.hair, s.stronger, s.dashedFine)} />;
                  })}
                  {[
                    [x, y + d, 0],
                    [x + w, y + d, 0.6],
                    [x + w, y, 1.2],
                  ].map(([gx, gy, at]) => {
                    const top = project(gx, gy, baseZ + lift);
                    const foot = project(gx, gy, baseZ);
                    return (
                      <Comet
                        key={`p-${gx}-${gy}`}
                        d={`M${n(top[0])} ${n(top[1])} L${n(foot[0])} ${n(foot[1])}`}
                        layers={2}
                        duration={1.8}
                        delay={at}
                        rest={0.35}
                        tail={0.5}
                        width={2}
                        leg
                        className={b.packet}
                      />
                    );
                  })}
                </g>
              ) : null}
              <g className={cx(s.isoSnap, lift ? s.isoSnapLifted : undefined)} style={delay(wait)}>
                <g className={lift ? s.isoLift : undefined} style={lift ? ({ "--lift": `${n(lift * unit * 0.32)}px` } as CSSProperties) : undefined}>
                  {(["left", "right", "top"] as const).map((face) => (
                    <g key={face}>
                      <polygon points={points(f[face])} className={cx(s.isoFace, face === "top" && s.isoTop)} />
                      {block.hatch === face ? <polygon points={points(f[face])} fill={`url(#${id}-${face})`} className={s.isoHatch} /> : null}
                      <polygon points={points(f[face])} className={cx(s.hair, lift ? s.accentStroke : s.stronger, s.isoEdge)} />
                    </g>
                  ))}
                  {block.hatch !== "top" && (block.z ?? 0) > 0 ? (
                    <Screen p={project} block={block} z={baseZ + lift + block.h} lifted={Boolean(lift)} order={Math.max(0, screens.indexOf(block))} />
                  ) : null}
                  {corners.map(([cx0, cy0], i) => (
                    <NodeSquare key={i} x={cx0} y={cy0} size={3.6} className={lift ? s.nodeAccent : undefined} />
                  ))}
                  {label ? (
                    <line
                      x1={n(label.lead[0][0])}
                      y1={n(label.lead[0][1])}
                      x2={n(label.lead[1][0])}
                      y2={n(label.lead[1][1])}
                      className={cx(s.hair, lift ? s.accentStroke : s.stronger, s.dashedFine, s.fadeIn)}
                      style={delay(0.9 + index * 0.1)}
                    />
                  ) : null}
                </g>
              </g>
            </g>
          );
        })}
      </svg>
      {labels.map((label, index) => (
        <span
          key={label.text}
          className={cx(s.isoLabel, label.lifted && s.isoLiftChip)}
          style={{ left: pct(label.at[0] - vx, vw), top: pct(label.at[1] - vy, vh), "--lift": `${n((label.lift * 100) / vw)}cqw` } as CSSProperties}
        >
          <IllustrationChip
            tint={label.tint}
            className={cx(s.pop, s[`isoLabel-${label.side}`])}
            style={delay(1 + index * 0.12)}
          >
            {label.lifted ? <SparkGlyph /> : LABEL_ICONS[label.text.toLowerCase()] ? <HugeiconsIcon icon={LABEL_ICONS[label.text.toLowerCase()]} strokeWidth={1.8} className={b.labelIcon} aria-hidden /> : null}
            {label.text}
            {label.lifted ? <i className={b.building} /> : null}
          </IllustrationChip>
        </span>
      ))}
    </MotionGate>
  );
}
