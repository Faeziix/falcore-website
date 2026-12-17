import { useId, type CSSProperties } from "react";
import s from "./illustrations.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, cx, delay, n, toneClass, type Point, type Tone } from "./shared";

type BackdropProps = {
  tone?: Tone;
  motion?: boolean;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
};

const W = 800;
const H = 480;
const CX = W / 2;
const TILT = 0.3;
const THROAT_Y = 304;
const THROAT_R = 56;
const DEPTH = 22;
const UPPER = Array.from({ length: 9 }, (_, i) => Math.acosh(1 + i * 0.95));

const radiusAt = (t: number) => THROAT_R * Math.cosh(t);
const centerAt = (t: number) => THROAT_Y - DEPTH * Math.sinh(t);

const ringPoint = (t: number, angle: number): Point => {
  const rad = (angle * Math.PI) / 180;
  const r = radiusAt(t);
  return [CX + r * Math.cos(rad), centerAt(t) + r * TILT * Math.sin(rad)];
};

const sweep = (from: number, to: number, angle: number, steps = 48) =>
  Array.from({ length: steps + 1 }, (_, i) => ringPoint(from + ((to - from) * i) / steps, angle));

const polyline = (list: readonly Point[]) => list.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join(" ");

const ellipse = (t: number) => ({ cx: CX, cy: n(centerAt(t)), rx: n(radiusAt(t)), ry: n(radiusAt(t) * TILT) });

export function Tunnel({ tone = "dark", motion = true, fill = false, className, style }: BackdropProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const meridians = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const top = UPPER[UPPER.length - 1];
  const meridianPath = (angle: number) => polyline(sweep(top, 0, angle, 48));
  const comets = [
    { angle: 202.5, duration: 3.5, delay: 0.25, rest: 0.62 },
    { angle: 337.5, duration: 4.2, delay: 1.6, rest: 0.48 },
    { angle: 112.5, duration: 4.5, delay: 2.7, rest: 0.3 },
    { angle: 22.5, duration: 3.9, delay: 0.9, rest: 0.74 },
  ];
  const arc = polyline(Array.from({ length: 25 }, (_, i) => ringPoint(UPPER[6], 150 + i * 5)));

  return (
    <MotionGate className={cx(s.root, toneClass(tone), s.backdrop, fill && s.fillParent, className)} style={style}>
      <svg viewBox={`0 0 ${W} ${H}`} className={cx(s.svg, s.clip)} preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <radialGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" cx={CX} cy={THROAT_Y - 40} r={430}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <g mask={`url(#${id}-mask)`}>
          {UPPER.map((t, i) => (
            <ellipse key={`u${t}`} {...ellipse(t)} className={cx(s.hair, i === 0 ? s.strong : undefined, s.fadeIn)} style={delay(0.08 * i)} />
          ))}
          {meridians.map((angle, i) => (
            <path key={angle} d={meridianPath(angle)} pathLength={1} className={cx(s.hair, angle % 45 === 0 ? undefined : s.faint, s.draw)} style={delay(0.3 + (i % 4) * 0.05)} />
          ))}
          <line x1={CX} y1={0} x2={CX} y2={THROAT_Y} className={cx(s.hair, s.faint)} />
        </g>
        {motion
          ? comets.map((comet) => (
              <Comet
                key={comet.angle}
                d={meridianPath(comet.angle)}
                layers={2}
                duration={comet.duration}
                delay={comet.delay}
                rest={comet.rest}
                tail={0.16}
                width={1.3}
              />
            ))
          : null}
        {motion ? <Comet d={arc} layers={2} duration={5.5} delay={1} rest={0.55} tail={0.22} width={1.2} /> : null}
      </svg>
    </MotionGate>
  );
}

const HR = 470;
const HCY = 214 + HR;

export function Horizon({ tone = "dark", fill = false, className, style }: Omit<BackdropProps, "motion">) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const rays: number[] = [];
  for (let x = 12; x < W; x += 7) rays.push(x);
  const arcY = (x: number) => {
    const dx = x - CX;
    return Math.abs(dx) >= HR ? H : HCY - Math.sqrt(HR * HR - dx * dx);
  };

  return (
    <div className={cx(s.root, toneClass(tone), s.backdrop, fill && s.fillParent, className)} style={style} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} className={cx(s.svg, s.clip)} preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          {tone === "light" ? (
            <linearGradient id={`${id}-spec`} gradientUnits="userSpaceOnUse" x1={CX - HR} x2={CX + HR} y1="0" y2="0">
              <stop offset="0" stopColor="#d4d4d8" />
              <stop offset="1" stopColor="#d4d4d8" />
            </linearGradient>
          ) : (
            <linearGradient id={`${id}-spec`} gradientUnits="userSpaceOnUse" x1={CX - HR} x2={CX + HR} y1="0" y2="0">
              <stop offset="0.04" stopColor="#f0a24a" />
              <stop offset="0.3" stopColor="#f8dcb4" />
              <stop offset="0.5" stopColor="#ffffff" />
              <stop offset="0.72" stopColor="#c3ccff" />
              <stop offset="0.96" stopColor="#6fd6ee" />
            </linearGradient>
          )}
          <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id={`${id}-blur-wide`} x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
          <linearGradient id={`${id}-rayfade`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="40" y2={H}>
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id={`${id}-raymask`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-rayfade)`} />
          </mask>
        </defs>

        <g mask={`url(#${id}-raymask)`} className={s.rays}>
          {rays.map((x) => {
            const y2 = arcY(x);
            const lift = Math.max(0, 120 - Math.abs(x - CX) * 0.08);
            return <line key={x} x1={x} x2={x} y1={n(Math.max(0, y2 - 150 - lift))} y2={n(y2)} stroke={`url(#${id}-spec)`} />;
          })}
        </g>

        {tone === "light" ? null : (
          <>
            <circle cx={CX} cy={HCY} r={HR} fill="none" stroke={`url(#${id}-spec)`} strokeWidth="44" opacity="0.22" filter={`url(#${id}-blur-wide)`} />
            <circle cx={CX} cy={HCY} r={HR} fill="none" stroke={`url(#${id}-spec)`} strokeWidth="10" opacity="0.5" filter={`url(#${id}-blur)`} />
          </>
        )}
        <circle cx={CX} cy={HCY} r={HR} className={tone === "light" ? s.surfaceFill : s.planeFill} />
        <circle cx={CX} cy={HCY} r={HR} fill="none" stroke={`url(#${id}-spec)`} strokeWidth="1.4" />
        <circle cx={CX} cy={HCY} r={HR - 42} className={cx(s.hair, s.faint, s.dashed)} />
      </svg>
    </div>
  );
}
