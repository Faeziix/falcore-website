import type { CSSProperties, ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./illustrations.module.css";
import t from "./connected-tiles.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, IllustrationChip, MarkTile, NodeSquare, cx, delay, n, pct, toneClass, type Point, type Tone } from "./shared";

export type ConnectedTile = { brand: BrandName } | { icon: IconSvgElement } | { hub: true };

type ConnectedTilesProps = {
  items?: readonly ConnectedTile[];
  mark?: ReactNode;
  hubLabel?: string;
  tone?: Tone;
  pulse?: boolean;
  className?: string;
  style?: CSSProperties;
};

const W = 640;
const H = 360;
const HUB: Point = [320, 180];
const BUS_L = 244;
const BUS_R = 396;
const TILE_EDGE = 38;
const HUB_EDGE = 52;
const IN_END = 0.2;
const OUT_START = 0.24;
const OUT_END = 0.44;

const SLOTS: ReadonlyArray<{ at: Point; outer?: boolean; chip: "above" | "below" }> = [
  { at: [150, 84], chip: "above" },
  { at: [490, 84], chip: "above" },
  { at: [150, 276], chip: "below" },
  { at: [490, 276], chip: "below" },
  { at: [62, 180], outer: true, chip: "above" },
  { at: [578, 180], outer: true, chip: "above" },
];

const DEFAULT_ITEMS: readonly ConnectedTile[] = [
  { brand: "gmail" },
  { brand: "calendar" },
  { brand: "sms" },
  { brand: "hubspot" },
  { brand: "sheets" },
  { brand: "quickbooks" },
];

const EVENTS: Partial<Record<BrandName, string>> = {
  gmail: "Reply sent",
  calendar: "Call booked",
  sms: "Text sent",
  hubspot: "Contact created",
  sheets: "Row added",
  quickbooks: "Invoice sent",
  stripe: "Payment received",
  whatsapp: "Message sent",
  calendly: "Booking made",
  meet: "Link created",
  form: "Form received",
};

const bus = (x: number) => (x < HUB[0] ? BUS_L : BUS_R);

function spoke([x, y]: Point) {
  const b = bus(x);
  if (y === HUB[1]) return `M${HUB[0]} ${HUB[1]} H${x}`;
  return `M${HUB[0]} ${HUB[1]} H${b} V${y} H${x}`;
}

function inward([x, y]: Point) {
  const left = x < HUB[0];
  const sx = left ? x + TILE_EDGE : x - TILE_EDGE;
  const hx = left ? HUB[0] - HUB_EDGE : HUB[0] + HUB_EDGE;
  if (y === HUB[1]) return `M${sx} ${y} H${hx}`;
  return `M${sx} ${y} H${bus(x)} V${HUB[1]} H${hx}`;
}

function outward([x, y]: Point) {
  const left = x < HUB[0];
  const sx = left ? x + TILE_EDGE : x - TILE_EDGE;
  const hx = left ? HUB[0] - HUB_EDGE : HUB[0] + HUB_EDGE;
  if (y === HUB[1]) return `M${hx} ${y} H${sx}`;
  return `M${hx} ${HUB[1]} H${bus(x)} V${y} H${sx}`;
}

function Glyph({ item, className = s.tileGlyph }: { item: ConnectedTile; className?: string }) {
  if ("icon" in item) return <HugeiconsIcon icon={item.icon} strokeWidth={1.5} className={className} aria-hidden />;
  if ("hub" in item) return null;
  return <BrandIcon name={item.brand} className={className} />;
}

const eventFor = (item: ConnectedTile) => ("brand" in item ? EVENTS[item.brand] ?? "Updated" : "Updated");

export function ConnectedTiles({ items = DEFAULT_ITEMS, mark, hubLabel, tone = "light", pulse = true, className, style }: ConnectedTilesProps) {
  const tools = items.filter((item) => !("hub" in item)).slice(0, SLOTS.length);
  const count = tools.length;
  const period = Math.max(3, count * 0.7);
  const lag = count ? period / count : period;
  const shift = Math.max(1, Math.floor(count / 2));
  const back = period * 6;

  const placed = tools.map((item, index) => ({ item, index, ...SLOTS[index], start: index * lag }));
  const sourceOf = (index: number) => (count > 1 ? (index - shift + count * 2) % count : -1);
  const timed = placed.map((tile) => {
    const from = sourceOf(tile.index);
    const arrive = from >= 0 ? placed[from].start + period * OUT_END : -1;
    return { ...tile, from, arrive };
  });

  const bends = new Set<string>();
  for (const { at } of placed) {
    if (at[1] !== HUB[1]) bends.add(`${bus(at[0])},${at[1]}`);
  }
  const junctions = [BUS_L, BUS_R].filter((x) => placed.some(({ at }) => bus(at[0]) === x));

  return (
    <MotionGate
      className={cx(s.root, toneClass(tone), s.tiles, t.tiles, tone === "dark" && t.dark, className)}
      style={
        {
          "--period": `${n(period)}s`,
          "--hit-period": `${n(lag * 2)}s`,
          "--hit-at": `${n(period * IN_END - lag * 12)}s`,
          ...style,
        } as CSSProperties
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} focusable="false">
        {placed.map(({ at, outer }, index) => (
          <path
            key={index}
            d={spoke(at)}
            pathLength={1}
            className={cx(s.hair, s.strong, s.draw, outer && s.minor)}
            style={{ ...delay(0.5 + index * 0.06), "--dd": "0.4s" } as CSSProperties}
          />
        ))}
        <g className={s.fadeIn} style={delay(0.9)}>
          {[...bends].map((key) => {
            const [x, y] = key.split(",").map(Number);
            return <NodeSquare key={key} x={x} y={y} size={5} />;
          })}
          {junctions.map((x) => (
            <NodeSquare key={x} x={x} y={HUB[1]} size={5} />
          ))}
        </g>
        {pulse
          ? timed.map((tile) => (
              <g key={`p-${tile.index}`} className={cx(tile.outer && s.minor)}>
                <path d={spoke(tile.at)} className={t.lit} style={{ "--at": `${n(tile.start - back)}s` } as CSSProperties} />
                {tile.arrive >= 0 ? (
                  <path d={spoke(tile.at)} className={t.lit} style={{ "--at": `${n(tile.arrive - period * (OUT_END - OUT_START) - back)}s` } as CSSProperties} />
                ) : null}
                <Comet d={inward(tile.at)} duration={period} delay={back - tile.start} leg tail={0.4} width={2.4} className={t.inbound} />
                {tile.arrive >= 0 ? (
                  <Comet
                    d={outward(tile.at)}
                    duration={period}
                    delay={back - (tile.arrive - period * (OUT_END - OUT_START))}
                    leg
                    tail={0.4}
                    width={2.6}
                    className={t.outbound}
                  />
                ) : null}
              </g>
            ))
          : null}
      </svg>

      {timed.map(({ item, at, outer, index, start, arrive, chip }) => (
        <span key={index}>
          <span
            className={cx(s.tile, t.tile, s.pop, outer && s.minor, pulse && t.live)}
            style={
              {
                left: pct(at[0], W),
                top: pct(at[1], H),
                "--send": `${n(start - back)}s`,
                "--arrive": `${n(arrive - back)}s`,
                ...delay(0.05 + index * 0.07),
              } as CSSProperties
            }
          >
            <span className={t.color}>
              <Glyph item={item} />
            </span>
            <span className={t.colorFull}>
              <Glyph item={item} />
            </span>
            <i className={cx(t.port, at[0] < HUB[0] ? t.portRight : t.portLeft)} />
          </span>
          {pulse && arrive >= 0 ? (
            <span
              className={cx(
                t.event,
                chip === "below" ? t.eventBelow : t.eventAbove,
                outer && (at[0] < HUB[0] ? t.eventOuterL : t.eventOuterR),
                outer && s.minor,
                index === 0 && t.eventStill
              )}
              style={{ left: pct(at[0], W), top: pct(at[1], H), "--arrive": `${n(arrive - back)}s` } as CSSProperties}
            >
              <span className={t.eventInner}>
                <Glyph item={item} className={t.eventGlyph} />
                {eventFor(item)}
              </span>
            </span>
          ) : null}
        </span>
      ))}

      <span className={cx(s.tileHub, t.hub, s.pop)} style={{ left: pct(HUB[0], W), top: pct(HUB[1], H), ...delay(0) }}>
        <span className={t.hubSpin} />
        <span className={t.hubHit} />
        <MarkTile mark={mark} className={t.hubTile} />
      </span>

      {hubLabel ? (
        <IllustrationChip tint="neutral" className={cx(s.placed, s.pop, s.tilesHubLabel, t.hubLabel)} style={{ left: pct(HUB[0], W), top: pct(HUB[1] + 76, H), ...delay(1.1) }}>
          <i className={t.liveDot} />
          {hubLabel}
        </IllustrationChip>
      ) : null}
    </MotionGate>
  );
}
