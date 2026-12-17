import type { CSSProperties, ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Calendar03Icon,
  ChartUpIcon,
  CustomerSupportIcon,
  DeliveryTruck01Icon,
  Folder01Icon,
  Invoice01Icon,
  Invoice03Icon,
  Layers01Icon,
  Megaphone01Icon,
  UserMultipleIcon,
  WorkflowSquare03Icon,
} from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./illustrations.module.css";
import o from "./orbit.module.css";
import { MotionGate } from "./motion-gate";
import { BrandMark, CHIP_TINTS, Comet, IllustrationChip, SparkGlyph, cx, delay, n, pct, toneClass, type ChipTint, type Tone } from "./shared";

export type OrbitChip = {
  label: string;
  tint?: ChipTint;
  angle?: number;
  ai?: boolean;
  status?: string;
  event?: string;
  icon?: IconSvgElement;
};

type OrbitProps = {
  chips?: readonly (string | OrbitChip)[];
  tools?: readonly BrandName[];
  mark?: ReactNode;
  centerLabel?: string;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

const W = 480;
const H = 340;
const CX = W / 2;
const CY = H / 2;
const OUTER = 152;
const TICKS = 112;
const INNER = 70;
const CORE = 92;
const RX = 176;
const RY = 124;
const DOCK = 58;
const EDGE_X = 50;
const EDGE_Y = 18.5;
const PERIOD = 3.4;

const ANGLES: Record<number, readonly number[]> = {
  1: [215],
  2: [215, 35],
  3: [215, 325, 90],
  4: [215, 325, 145, 35],
  5: [270, 200, 340, 145, 35],
  6: [270, 205, 335, 150, 30, 90],
};

const KNOWN: Record<string, { icon: IconSvgElement; status: string; event: string }> = {
  sales: { icon: ChartUpIcon, status: "Leads answered", event: "Replied 2:04 AM" },
  operations: { icon: WorkflowSquare03Icon, status: "SOPs mapped", event: "Vendor bill checked" },
  ops: { icon: WorkflowSquare03Icon, status: "SOPs mapped", event: "Vendor bill checked" },
  finance: { icon: Invoice01Icon, status: "Invoices chased", event: "INV-1043 chased" },
  support: { icon: CustomerSupportIcon, status: "Inbox triaged", event: "Reply drafted" },
  marketing: { icon: Megaphone01Icon, status: "Posts drafted", event: "Post scheduled" },
  projects: { icon: Folder01Icon, status: "Status synced", event: "Update sent" },
  invoices: { icon: Invoice03Icon, status: "Sent and tracked", event: "INV-1043 sent" },
  clients: { icon: UserMultipleIcon, status: "Portal access", event: "Client signed in" },
  bookings: { icon: Calendar03Icon, status: "Calendar synced", event: "Booked Tue 9 AM" },
  delivery: { icon: DeliveryTruck01Icon, status: "Jobs scheduled", event: "Crew assigned" },
};

const DEFAULT_CHIPS: readonly OrbitChip[] = [
  { label: "Sales", ai: true },
  { label: "Operations", ai: true },
  { label: "Finance", ai: true },
  { label: "Support", ai: true },
];

const DEFAULT_TOOLS: readonly BrandName[] = ["gmail", "hubspot", "quickbooks", "sms", "sheets"];

const rad = (angle: number) => (angle * Math.PI) / 180;
const onEllipse = (angle: number) => [CX + RX * Math.cos(rad(angle)), CY + RY * Math.sin(rad(angle))] as const;
const onCircle = (radius: number, angle: number) => [CX + radius * Math.cos(rad(angle)), CY + radius * Math.sin(rad(angle))] as const;

function placeRiders(angles: readonly number[], brands: readonly BrandName[]) {
  const sorted = angles.map((angle) => ((angle % 360) + 360) % 360).sort((a, b) => a - b);
  if (!sorted.length) return brands.map((brand, index) => ({ brand, angle: (360 / brands.length) * index - 90 }));
  const gaps = sorted.map((from, index) => {
    const to = index === sorted.length - 1 ? sorted[0] + 360 : sorted[index + 1];
    return { mid: (from + to) / 2, span: to - from };
  });
  const slots = gaps
    .flatMap((gap) => {
      const room = Math.max(1, Math.min(2, Math.floor((gap.span - 50) / 25)));
      return Array.from({ length: room }, (_, j) => ({ angle: gap.mid + (j - (room - 1) / 2) * 32, span: gap.span - j * 0.1 }));
    })
    .sort((a, b) => b.span - a.span);
  return brands.slice(0, slots.length).map((brand, index) => ({ brand, angle: slots[index].angle }));
}

export function Orbit({ chips = DEFAULT_CHIPS, tools = DEFAULT_TOOLS, mark, centerLabel, tone = "light", className, style }: OrbitProps) {
  const list = chips.slice(0, 6).map((chip) => (typeof chip === "string" ? { label: chip } : chip));
  const angles = ANGLES[list.length] ?? ANGLES[4];
  const count = list.length;
  const lag = count ? PERIOD / count : PERIOD;

  const nodes = list.map((spec, index) => {
    const angle = spec.angle ?? angles[index] ?? 0;
    const [x, y] = onEllipse(angle);
    const toward = Math.atan2(y - CY, x - CX);
    const ux = Math.cos(toward);
    const uy = Math.sin(toward);
    const exit = Math.min(EDGE_X / Math.max(Math.abs(ux), 0.01), EDGE_Y / Math.max(Math.abs(uy), 0.01));
    const sx = x - ux * exit;
    const sy = y - uy * exit;
    const ex = CX + DOCK * ux;
    const ey = CY + DOCK * uy;
    const known = KNOWN[spec.label.toLowerCase()];
    const start = index * lag;
    return {
      ...spec,
      tint: spec.tint ?? CHIP_TINTS[index % CHIP_TINTS.length],
      icon: spec.icon ?? known?.icon ?? Layers01Icon,
      status: spec.status ?? known?.status ?? "Connected",
      event: spec.event ?? known?.event,
      sx,
      sy,
      x,
      y,
      inbound: `M${n(sx)} ${n(sy)} L${n(ex)} ${n(ey)}`,
      outbound: `M${n(ex)} ${n(ey)} L${n(sx)} ${n(sy)}`,
      start,
      hit: start + PERIOD * 0.48,
      fx: ((CX - x) / W) * 100 * 0.35,
      fy: ((CY - y) / W) * 100 * 0.35,
    };
  });

  const riders = placeRiders(
    nodes.map((node) => (Math.atan2(node.y - CY, node.x - CX) * 180) / Math.PI),
    tools.slice(0, 6)
  );
  const ticks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <MotionGate
      className={cx(s.root, toneClass(tone), o.orbit, tone === "dark" && o.dark, className)}
      style={
        {
          "--period": `${PERIOD}s`,
          "--hit-period": `${n(lag * 2)}s`,
          "--hit-at": `${n(PERIOD * 0.48 - lag * 8)}s`,
          ...style,
        } as CSSProperties
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className={o.svg} focusable="false">
        <circle cx={CX} cy={CY} r={OUTER} pathLength={1} className={cx(s.hair, s.faint, s.draw, s.fromTop)} style={delay(0)} />
        <circle cx={CX} cy={CY} r={OUTER + 10} className={cx(s.hair, s.faint, s.dashedFine, s.fadeIn)} style={delay(0.4)} />
        <circle cx={CX} cy={CY} r={TICKS} pathLength={1} className={cx(s.hair, s.ring, s.draw, s.fromTop)} style={delay(0.1)} />
        <circle cx={CX} cy={CY} r={INNER} className={cx(s.hair, s.dashed, s.fadeIn)} style={delay(0.3)} />

        <g className={s.fadeIn} style={delay(0.5)}>
          <g className={o.ticks}>
            {ticks.map((angle) => {
              const [ax, ay] = onCircle(TICKS - 3, angle);
              const [bx, by] = onCircle(TICKS + 3, angle);
              return <line key={angle} x1={n(ax)} y1={n(ay)} x2={n(bx)} y2={n(by)} className={cx(s.hair, s.stronger)} />;
            })}
          </g>
          {[45, 135, 225, 315].map((angle) => {
            const [x, y] = onCircle(OUTER, angle);
            return <rect key={angle} x={n(x - 2)} y={n(y - 2)} width={4} height={4} className={s.node} />;
          })}
        </g>

        {nodes.map((node, index) => (
          <path key={node.label} d={node.inbound} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0.35 + index * 0.06)} />
        ))}

        <g className={cx(o.ports, s.fadeIn)} style={delay(0.6)}>
          {nodes.map((node) => (
            <circle key={`p-${node.label}`} cx={n(node.sx)} cy={n(node.sy)} r={2.6} className={o.port} />
          ))}
        </g>

        {nodes.map((node) => (
          <g key={`c-${node.label}`} className={o.flow}>
            <path d={node.inbound} className={o.spokeLit} style={{ "--send": `${n(node.start - PERIOD * 4)}s` } as CSSProperties} />
            <Comet d={node.inbound} duration={PERIOD} delay={PERIOD * 4 - node.start} leg tail={0.55} width={2.8} className={o.inbound} />
            <Comet d={node.outbound} duration={PERIOD} delay={PERIOD * 4 - node.start - PERIOD * 0.28} leg tail={0.55} width={3} className={o.outbound} />
          </g>
        ))}
      </svg>

      <span className={cx(o.ride, s.fadeIn)} style={{ width: pct(TICKS * 2, W), ...delay(0.7) }}>
        {riders.map((rider, index) => (
          <span
            key={rider.brand}
            className={o.arm}
            style={{ "--a": `${n(rider.angle + 90)}deg`, "--sway-dur": `${n(2.4 + (index % 3) * 0.45)}s`, "--sway-at": `${n(-index * 0.7)}s` } as CSSProperties}
          >
            <span className={o.rider}>
              <span className={o.riderTile}>
                <BrandIcon name={rider.brand} className={o.riderGlyph} />
              </span>
            </span>
          </span>
        ))}
      </span>

      <span className={cx(o.core, s.pop)} style={{ width: pct(CORE, W), ...delay(0.15) }}>
        <span className={o.coreGlow} />
        <span className={o.coreSpin} />
        <span className={o.coreHit} />
        <span className={o.corePlate}>
          <BrandMark mark={mark} className={o.coreMark} />
        </span>
        <span className={o.coreBadge}>
          <SparkGlyph />
          AI
        </span>
      </span>

      {centerLabel ? (
        <IllustrationChip tint="neutral" className={cx(s.placed, s.pop, o.centerLabel, list.length >= 5 && o.crowded)} style={{ left: "50%", top: pct(CY + CORE / 2 + 24, H), ...delay(0.6) }}>
          <i className={o.live} />
          {centerLabel}
        </IllustrationChip>
      ) : null}

      {nodes.map((node, index) => (
        <span
          key={node.label}
          className={cx(o.node, s.pop)}
          data-q={index}
          style={
            {
              "--x": pct(node.x, W),
              "--y": pct(node.y, H),
              "--pop-from": `${n(node.fx)}cqw ${n(node.fy)}cqw`,
              "--hit": `${n(node.hit - PERIOD * 4)}s`,
              "--send": `${n(node.start - PERIOD * 4)}s`,
              ...delay(0.45 + index * 0.1),
            } as CSSProperties
          }
        >
          <span className={o.card}>
            <span className={cx(o.icon, s[`chip-${node.tint}`])}>
              <HugeiconsIcon icon={node.icon} strokeWidth={1.6} className={o.iconSvg} aria-hidden />
            </span>
            <span className={o.text}>
              <span className={o.label}>{node.label}</span>
              <span className={o.status}>
                <i className={o.statusDot} />
                <span className={o.statusSwap}>
                  <span className={cx(o.statusText, node.event && o.statusBase)}>{node.status}</span>
                  {node.event ? <span className={cx(o.statusText, o.statusEvent)}>{node.event}</span> : null}
                </span>
                {node.ai ? (
                  <span className={o.aiPill}>
                    <SparkGlyph />
                    AI
                  </span>
                ) : null}
              </span>
            </span>
          </span>
        </span>
      ))}
    </MotionGate>
  );
}
