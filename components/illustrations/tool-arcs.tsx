import { useId, type CSSProperties } from "react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./illustrations.module.css";
import a from "./tool-arcs.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, NodeSquare, cx, delay, n, pct, toneClass, type Tone } from "./shared";

export type ToolLink = readonly [from: number, to: number, talk?: boolean];

type ToolArcsProps = {
  items?: readonly BrandName[];
  links?: readonly ToolLink[];
  labels?: readonly string[];
  variant?: "tiles" | "nodes";
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

const GAP = 104;
const MARGIN = 60;
const H = 300;
const ROW = 236;
const TILE = 64;
const LIFT = 22;
const NODE = 12;
const STEM = 34;
const SPREAD = 10;
const RISE = 0.56;

const DEFAULT_ITEMS: readonly BrandName[] = ["gmail", "sms", "hubspot", "stripe", "calendar", "sheets", "meet", "calendly", "quickbooks"];

const DEFAULT_LINKS: readonly ToolLink[] = [
  [0, 2, true],
  [1, 4],
  [3, 8, true],
  [7, 4, true],
  [2, 5],
  [5, 8],
  [4, 6],
  [2, 0],
  [4, 1],
  [8, 3],
  [6, 7],
];

const EVENTS: Partial<Record<BrandName, string>> = {
  gmail: "Email sent",
  sms: "Text sent",
  hubspot: "Deal updated",
  stripe: "Payment logged",
  calendar: "Event booked",
  sheets: "Row added",
  meet: "Link created",
  calendly: "Booking made",
  quickbooks: "Invoice sent",
  whatsapp: "Message sent",
  form: "Form received",
};

export function ToolArcs({ items = DEFAULT_ITEMS, links = DEFAULT_LINKS, labels, variant = "tiles", tone = "dark", className, style }: ToolArcsProps) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const nodes = variant === "nodes";
  const HH = labels && !nodes ? H + 28 : H;
  const count = items.length;
  const W = MARGIN * 2 + GAP * (count - 1);
  const xs = items.map((_, i) => MARGIN + GAP * i);
  const top = nodes ? ROW - STEM : ROW - TILE / 2 - LIFT;
  const valid = links.filter(([a, b]) => xs[a] !== undefined && xs[b] !== undefined && a !== b);

  const ends = new Map<number, Array<{ link: number; other: number }>>();
  valid.forEach(([a, b], link) => {
    ends.set(a, [...(ends.get(a) ?? []), { link, other: xs[b] }]);
    ends.set(b, [...(ends.get(b) ?? []), { link, other: xs[a] }]);
  });
  const port = new Map<string, number>();
  const ports: Array<{ item: number; x: number }> = [];
  ends.forEach((list, item) => {
    const sorted = [...list].sort((p, q) => p.other - q.other);
    sorted.forEach(({ link }, k) => {
      const x = xs[item] + (k - (sorted.length - 1) / 2) * SPREAD;
      port.set(`${link}:${item}`, x);
      ports.push({ item, x });
    });
  });

  const arcs = valid
    .map(([a, b, talk], link) => {
      const pa = port.get(`${link}:${a}`) ?? xs[a];
      const pb = port.get(`${link}:${b}`) ?? xs[b];
      const x1 = Math.min(pa, pb);
      const x2 = Math.max(pa, pb);
      const rx = (x2 - x1) / 2;
      const ry = Math.min(rx * RISE, top - 14);
      const d = `M${n(x1)} ${top} A${n(rx)} ${n(ry)} 0 0 1 ${n(x2)} ${top}`;
      const travel = pa < pb ? d : `M${n(x2)} ${top} A${n(rx)} ${n(ry)} 0 0 0 ${n(x1)} ${top}`;
      return { d, travel, talk: Boolean(talk), from: a, to: b, span: x2 - x1 };
    })
    .sort((p, q) => q.span - p.span);

  const period = Math.max(2.4, arcs.length * 0.5);
  const lag = arcs.length ? period / arcs.length : period;
  const back = period * 6;
  const order = [...arcs].sort((p, q) => p.from - q.from || p.to - q.to);
  const timed = order.map((arc, i) => ({ ...arc, start: i * lag }));
  const arrivals = new Map<number, number[]>();
  const departures = new Map<number, number>();
  timed.forEach((arc) => {
    arrivals.set(arc.to, [...(arrivals.get(arc.to) ?? []), arc.start + period * 0.2]);
    if (!departures.has(arc.from)) departures.set(arc.from, arc.start);
  });
  const firstArrival = timed.length ? timed[0].to : -1;
  const stemEnd = nodes ? ROW - NODE / 2 : ROW - TILE / 2;

  return (
    <MotionGate
      className={cx(s.root, toneClass(tone), s.arcs, nodes && s.arcsNodes, className)}
      style={
        {
          aspectRatio: `${W} / ${HH}`,
          "--period": `${n(period)}s`,
          "--arc-tile": pct(TILE, W),
          "--arc-node": pct(NODE, W),
          ...style,
        } as CSSProperties
      }
    >
      <svg viewBox={`0 0 ${W} ${HH}`} className={s.svg} focusable="false">
        <defs>
          <linearGradient id={`${gid}-arc`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" className={a.stopEdge} />
            <stop offset="0.5" className={a.stopMid} />
            <stop offset="1" className={a.stopEdge} />
          </linearGradient>
        </defs>
        <g className={s.fadeIn} style={delay(0.1)}>
          {xs.map((x) => (
            <path key={x} d={`M${x} 18 V${top - 6}`} className={cx(s.hair, s.faint, s.dashed)} />
          ))}
          <path d={`M0 ${ROW} H${W}`} className={cx(s.hair, s.faint, s.dashed)} />
        </g>

        {arcs.map((arc, i) => (
          <path
            key={arc.d}
            d={arc.d}
            pathLength={1}
            className={cx(s.hair, s.draw, a.arc, arc.talk && a.talk)}
            style={{ ...delay(0.3 + i * 0.06), "--dd": "0.5s", stroke: `url(#${gid}-arc)` } as CSSProperties}
          />
        ))}

        {timed.map((arc) => (
          <path key={`lit-${arc.travel}`} d={arc.d} className={a.lit} style={{ "--at": `${n(arc.start - back)}s` } as CSSProperties} />
        ))}

        <g className={s.fadeIn} style={delay(0.8)}>
          {ports.map(({ item, x }) => (
            <g key={`${item}-${x}`}>
              <path d={`M${n(x)} ${top} L${xs[item]} ${stemEnd}`} className={cx(s.hair, s.strong)} />
              <NodeSquare x={x} y={top} size={5} />
            </g>
          ))}
        </g>

        {timed.map((arc) => (
          <Comet key={arc.travel} d={arc.travel} duration={period} delay={back - arc.start} leg rest={0.5} tail={0.3} width={nodes ? 2 : 2.4} className={a.packet} />
        ))}
      </svg>

      {items.map((brand, i) => {
        const placement = {
          left: pct(xs[i], W),
          top: pct(ROW, HH),
          "--arrive": `${n((arrivals.get(i)?.[0] ?? 0) - back)}s`,
          "--send": `${n((departures.get(i) ?? 0) - back)}s`,
          ...delay(0.05 + i * 0.07),
        } as CSSProperties;
        if (nodes) {
          return (
            <span key={`${brand}-${i}`}>
              <span className={cx(s.arcNode, s.pop, arrivals.has(i) && a.hit)} style={placement}>
                {(arrivals.get(i) ?? []).slice(1).map((at) => (
                  <i key={at} className={a.extraHit} style={{ "--arrive": `${n(at - back)}s` } as CSSProperties} />
                ))}
              </span>
              {labels?.[i] ? (
                <span className={cx(s.arcLabel, s.fadeIn)} style={{ left: pct(xs[i], W), top: pct(ROW + 22, HH), ...delay(0.4 + i * 0.05) }}>
                  {labels[i]}
                </span>
              ) : null}
            </span>
          );
        }
        return (
          <span key={`${brand}-${i}`}>
            <span className={cx(s.tile, s.arcTile, a.tile, s.pop, departures.has(i) && a.send)} style={placement}>
              <span className={a.color}>
                <BrandIcon name={brand} className={s.tileGlyph} />
              </span>
              {(arrivals.get(i) ?? []).map((at) => (
                <i key={at} className={a.boost} style={{ "--arrive": `${n(at - back)}s` } as CSSProperties} />
              ))}
            </span>
            {(arrivals.get(i) ?? []).map((at, k) => (
              <span
                key={`e-${at}`}
                className={cx(a.event, i === firstArrival && k === 0 && a.eventStill)}
                style={{ left: pct(xs[i], W), top: pct(top - 14, HH), "--arrive": `${n(at - back)}s` } as CSSProperties}
              >
                <span className={a.eventInner}>
                  <i className={a.eventDot} />
                  {EVENTS[brand] ?? "Updated"}
                </span>
              </span>
            ))}
            {labels?.[i] ? (
              <span className={cx(s.arcLabel, s.fadeIn)} style={{ left: pct(xs[i], W), top: pct(ROW + TILE / 2 + 16, HH), ...delay(0.4 + i * 0.05) }}>
                {labels[i]}
              </span>
            ) : null}
          </span>
        );
      })}
    </MotionGate>
  );
}
