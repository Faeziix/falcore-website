import { useId, type CSSProperties } from "react";
import s from "./illustrations.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, IllustrationChip, cx, delay, n, pct, toneClass, type ChipTint, type Point, type Tone } from "./shared";

type GrowthCurveProps = {
  label?: string;
  labelTint?: ChipTint;
  curvature?: number;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

const W = 640;
const H = 320;
const BASE = 300;
const START = 0;
const END = 612;
const RISE = 266;

export function GrowthCurve({ label, labelTint = "blue", curvature = 2.5, tone = "light", className, style }: GrowthCurveProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const yAt = (x: number) => {
    const t = (x - START) / (END - START);
    return BASE - 6 - RISE * (0.035 * t + 0.965 * Math.pow(t, curvature));
  };
  const samples: Point[] = Array.from({ length: 97 }, (_, i) => {
    const x = START + ((END - START) * i) / 96;
    return [x, yAt(x)];
  });
  const line = samples.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join(" ");
  const area = `${line} L${END} ${BASE} L${START} ${BASE} Z`;
  const hatch: number[] = [];
  for (let x = START + 4; x < END; x += 7) hatch.push(x);
  const endY = yAt(END);

  return (
    <MotionGate className={cx(s.root, toneClass(tone), s.growth, className)} style={style}>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} focusable="false">
        <defs>
          <linearGradient id={`${id}-area`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={BASE - RISE} y2={BASE}>
            <stop offset="0" className={s.glowStop} stopOpacity="0.14" />
            <stop offset="1" className={s.glowStop} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-hx`} gradientUnits="userSpaceOnUse" x1={START} x2={END} y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id={`${id}-hmask`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-hx)`} />
          </mask>
        </defs>

        {[BASE - RISE * 0.33, BASE - RISE * 0.66, BASE - RISE].map((y) => (
          <line key={y} x1={0} y1={n(y)} x2={W} y2={n(y)} className={cx(s.hair, s.faint, s.dashed)} />
        ))}

        <path d={area} fill={`url(#${id}-area)`} className={s.fadeIn} style={delay(0.9)} />
        <g mask={`url(#${id}-hmask)`} className={s.fadeIn} style={delay(0.7)}>
          {hatch.map((x) => (
            <line key={x} x1={x} y1={BASE} x2={x} y2={n(yAt(x) + 1.5)} className={s.growthHatch} />
          ))}
        </g>

        <line x1={0} y1={BASE} x2={W} y2={BASE} className={cx(s.hair, s.strong)} />
        <path d={line} pathLength={1} className={cx(s.growthLine, s.draw)} style={{ "--dd": "0.8s" } as CSSProperties} />
        <Comet d={line} layers={2} duration={3.5} delay={1} rest={0.62} tail={0.12} width={1.4} />

        <g className={s.pop} style={delay(1.5)}>
          <circle cx={END} cy={n(endY)} r={11} className={s.growthHalo} />
          <circle cx={END} cy={n(endY)} r={11} className={cx(s.growthHalo, s.growthPing)} />
          <circle cx={END} cy={n(endY)} r={3.4} className={s.growthDot} />
        </g>
      </svg>
      {label ? (
        <IllustrationChip tint={labelTint} className={cx(s.growthLabel, s.pop)} style={{ left: pct(END - 18, W), top: pct(endY, H), ...delay(1.7) }}>
          {label}
        </IllustrationChip>
      ) : null}
    </MotionGate>
  );
}
