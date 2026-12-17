import { useId, type CSSProperties, type ReactNode } from "react";
import s from "./illustrations.module.css";
import w from "./wireframe-page.module.css";
import { MotionGate } from "./motion-gate";
import {
  Comet,
  IllustrationChip,
  NodeSquare,
  cx,
  delay,
  isoProjector,
  n,
  pct,
  points,
  toneClass,
  type Point,
  type Tone,
} from "./shared";

type WireframePageProps = {
  variant?: "browser" | "stack";
  notes?: readonly string[];
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

export function WireframePage({ variant = "browser", ...rest }: WireframePageProps) {
  return variant === "stack" ? <PageStack {...rest} /> : <PageBrowser {...rest} />;
}

const BW = 640;
const BH = 440;

function Bar({ x, y, w, h = 5, className, style }: { x: number; y: number; w: number; h?: number; className?: string; style?: CSSProperties }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={className} style={style} />;
}

const CURSOR = "M0 0 L0 15.5 L4.2 11.6 L7.1 18 L9.6 16.9 L6.8 10.6 L12.4 10.6 Z";

const BRAND = ["#d9822b", "#2b2622", "#f1e6d2"] as const;

const CARDS = ["Design", "Build", "Install"] as const;

function PageBrowser({ notes = ["Your brand", "New inquiry"], tone = "light", className, style }: Omit<WireframePageProps, "variant">) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cards = [88, 248, 408];
  const click: Point = [164, 242];

  return (
    <MotionGate className={cx(s.root, toneClass(tone), s.wire, className)} style={{ "--brand": BRAND[0], ...style } as CSSProperties}>
      <svg viewBox={`0 0 ${BW} ${BH}`} className={s.svg} focusable="false">
        <defs>
          <linearGradient id={`${id}-gx`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.12" stopColor="#fff" />
            <stop offset="0.88" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-gy`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.1" stopColor="#fff" />
            <stop offset="0.9" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mx`}>
            <rect width={BW} height={BH} fill={`url(#${id}-gx)`} />
          </mask>
          <mask id={`${id}-my`}>
            <rect width={BW} height={BH} fill={`url(#${id}-gy)`} />
          </mask>
        </defs>

        <g className={s.fadeIn}>
          <g mask={`url(#${id}-my)`}>
            {[88, 316, 552].map((x) => (
              <line key={x} x1={x} y1={0} x2={x} y2={BH} className={cx(s.hair, s.strong, s.dashed)} />
            ))}
          </g>
          <g mask={`url(#${id}-mx)`}>
            {[128, 246].map((y) => (
              <line key={y} x1={0} y1={y} x2={BW} y2={y} className={cx(s.hair, s.strong, s.dashed)} />
            ))}
          </g>
        </g>

        <rect x={48} y={28} width={544} height={384} rx={12} className={cx(s.surfaceFill, s.fadeIn)} style={delay(0.1)} />
        <rect x={48} y={28} width={544} height={384} rx={12} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0)} />
        <line x1={48} y1={58} x2={592} y2={58} pathLength={1} className={cx(s.hair, s.draw)} style={delay(0.3)} />

        <g className={s.fadeIn} style={delay(0.35)}>
          {[66, 78, 90].map((x) => (
            <circle key={x} cx={x} cy={43} r={3.2} className={cx(s.hair, s.strong)} />
          ))}
          <rect x={238} y={36} width={164} height={14} rx={7} className={s.fill1} />
          <rect x={300} y={41.5} width={40} height={3} rx={1.5} className={s.fill3} />
          <rect x={88} y={74} width={13} height={13} rx={3.5} fill={BRAND[0]} />
          <text x={108} y={84.5} className={w.brandName}>
            Oak & Iron
          </text>
          <g className={w.navLinks}>
            {[
              [376, "Work"],
              [416, "About"],
              [460, "Reviews"],
            ].map(([x, label]) => (
              <text key={label} x={x} y={84.5} className={w.nav}>
                {label}
              </text>
            ))}
          </g>
          <rect x={500} y={72} width={52} height={17} rx={5} className={cx(s.hair, s.strong)} />
          <text x={526} y={83.5} textAnchor="middle" className={w.navStrong}>
            Book a call
          </text>
        </g>

        <g className={s.fadeIn} style={delay(0.45)}>
          <text x={86} y={142} className={w.headline}>
            Kitchens built
          </text>
          <text x={86} y={164} className={w.headline}>
            around you.
          </text>
          <text x={88} y={190} className={cx(w.copy, w.body)}>
            Designed and fitted by our crew.
          </text>
        </g>

        <g className={cx(s.pop, s.wireCta)} style={delay(0.9)}>
          <rect x={88} y={222} width={82} height={24} rx={6} className={s.brandFill} />
          <rect x={88.5} y={222.5} width={81} height={23} rx={5.5} className={s.brandLine} />
          <text x={129} y={237.5} textAnchor="middle" className={w.cta}>
            Book a call
          </text>
        </g>
        <g className={s.fadeIn} style={delay(0.95)}>
          <rect x={178} y={222} width={66} height={24} rx={6} className={cx(s.hair, s.strong)} />
          <text x={211} y={237.5} textAnchor="middle" className={w.ctaGhost}>
            See work
          </text>
          <line x1={76} y1={128} x2={76} y2={165} className={cx(s.hair, s.stronger)} />
          <line x1={72} y1={128} x2={80} y2={128} className={cx(s.hair, s.stronger)} />
          <line x1={72} y1={165} x2={80} y2={165} className={cx(s.hair, s.stronger)} />
        </g>

        <rect x={316} y={112} width={236} height={150} rx={8} className={cx(s.brandPaper, s.fadeIn)} style={delay(0.6)} />
        <rect x={316} y={112} width={236} height={150} rx={8} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0.5)} />
        <text x={340} y={214} className={cx(s.specimen, s.fadeIn)} style={delay(0.85)}>
          Aa
        </text>
        <line x1={340} y1={226} x2={528} y2={226} className={cx(s.hair, s.faint, s.fadeIn)} style={delay(0.85)} />
        {BRAND.map((color, i) => (
          <circle key={color} cx={348 + i * 20} cy={244} r={6.5} fill={color} className={cx(s.swatch, s.pop)} style={delay(1 + i * 0.1)} />
        ))}
        <g className={s.fadeIn} style={delay(0.7)}>
          {[
            [316, 112],
            [552, 112],
            [316, 262],
            [552, 262],
          ].map(([x, y]) => (
            <NodeSquare key={`${x}-${y}`} x={x} y={y} size={4} />
          ))}
        </g>

        {cards.map((x, i) => (
          <g key={x} className={s.pop} style={{ "--pop-from": "0 8px", ...delay(1 + i * 0.1) } as CSSProperties}>
            <rect x={x} y={300} width={144} height={92} rx={8} className={s.surfaceFill} />
            <rect x={x} y={300} width={144} height={92} rx={8} className={s.hair} />
            <rect x={x + 14} y={314} width={18} height={18} rx={5} className={i === 0 ? s.brandFill : cx(s.hair, s.strong)} />
            <text x={x + 14} y={354} className={w.cardTitle}>
              {CARDS[i]}
            </text>
            <Bar x={x + 14} y={366} w={86} h={5} className={s.fill2} />
            <Bar x={x + 14} y={376} w={58} h={5} className={s.fill2} />
          </g>
        ))}

        <g className={s.fadeIn} style={delay(0.2)}>
          {[
            [88, 28],
            [552, 28],
            [316, 28],
            [88, 412],
            [316, 412],
            [552, 412],
          ].map(([x, y]) => (
            <NodeSquare key={`g-${x}-${y}`} x={x} y={y} size={4} />
          ))}
        </g>

        {notes[1] ? <path d="M128 247 V278 H188" pathLength={1} className={cx(s.hair, s.stronger, s.draw)} style={delay(1.7)} /> : null}

        <g transform={`translate(${click[0]} ${click[1]})`}>
          <g className={s.wireClick}>
            <circle r={9} className={cx(s.ripple)} />
            <circle r={9} className={cx(s.ripple, s.rippleLate)} />
            <circle r={2.4} className={s.nodeAccent} />
          </g>
          <g className={s.cursorTravel}>
            <path d={CURSOR} transform="translate(2 2)" className={cx(s.cursor, s.cursorPress)} />
          </g>
        </g>
      </svg>
      {notes[0] ? (
        <IllustrationChip tint="amber" className={cx(s.placed, s.pop)} style={{ left: pct(482, BW), top: pct(138, BH), ...delay(1.25) }}>
          {notes[0]}
        </IllustrationChip>
      ) : null}
      {notes[1] ? (
        <IllustrationChip tint="green" className={cx(s.anchored, s.pop, s.wireInquiry)} style={{ left: pct(192, BW), top: pct(278, BH), ...delay(1.85) }}>
          {notes[1]}
        </IllustrationChip>
      ) : null}
    </MotionGate>
  );
}

type Layer = { z: number; label?: string; draw: (rect: (u0: number, v0: number, u1: number, v1: number) => string) => ReactNode };

function PageStack({ notes = ["Offer", "Proof", "Contact"], tone = "light", className, style }: Omit<WireframePageProps, "variant">) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const unit = 21;
  const W = 10;
  const D = 5.4;
  const T = 0.14;
  const project = isoProjector(unit, 0, 0);

  const layers: Layer[] = [
    {
      z: 0,
      label: notes[2],
      draw: (rect) => (
        <>
          <polygon points={rect(0.7, 2.7, 1.3, 3.3)} className={cx(s.hair, s.stronger)} />
          <polygon points={rect(0.7, 3.75, 3.6, 3.9)} className={s.fill2} />
          <polygon points={rect(0.7, 4.15, 2.8, 4.3)} className={s.fill2} />
          {[5.0, 7.3].map((u) => (
            <g key={u}>
              <polygon points={rect(u, 2.8, u + 1.2, 2.97)} className={s.fill3} />
              <polygon points={rect(u, 3.3, u + 1.7, 3.45)} className={s.fill2} />
              <polygon points={rect(u, 3.72, u + 1.4, 3.87)} className={s.fill2} />
              <polygon points={rect(u, 4.14, u + 1.0, 4.29)} className={s.fill2} />
            </g>
          ))}
        </>
      ),
    },
    {
      z: 3,
      label: notes[1],
      draw: (rect) => (
        <>
          <polygon points={rect(0.7, 0.6, 4.6, 0.95)} className={s.fillHead} />
          {[0.7, 3.65, 6.6].map((u) => (
            <g key={u}>
              <polygon points={rect(u, 1.5, u + 2.7, 4.8)} className={cx(s.hair, s.strong, s.surfaceFill)} />
              <polygon points={rect(u + 0.3, 1.8, u + 0.9, 2.4)} className={cx(s.hair, s.strong)} />
              <polygon points={rect(u + 0.3, 3.2, u + 2.2, 3.35)} className={s.fill3} />
              <polygon points={rect(u + 0.3, 3.62, u + 1.8, 3.77)} className={s.fill2} />
              <polygon points={rect(u + 0.3, 4.04, u + 2.0, 4.19)} className={s.fill2} />
            </g>
          ))}
        </>
      ),
    },
    {
      z: 6,
      label: notes[0],
      draw: (rect) => (
        <>
          <polygon points={rect(0.7, 0.5, 1.2, 1.0)} className={cx(s.hair, s.stronger)} />
          {[6.4, 7.4, 8.4].map((u) => (
            <polygon key={u} points={rect(u, 0.68, u + 0.75, 0.82)} className={s.fill2} />
          ))}
          <polygon points={rect(0.7, 1.6, 5.4, 2.05)} className={s.fillHead} />
          <polygon points={rect(0.7, 2.3, 4.2, 2.75)} className={s.fillHead} />
          <polygon points={rect(0.7, 3.15, 5.0, 3.3)} className={s.fill3} />
          <polygon points={rect(0.7, 3.55, 4.4, 3.7)} className={s.fill3} />
          <polygon points={rect(0.7, 4.15, 2.5, 4.7)} className={cx(s.accentSoftFill, s.hair, s.accentStroke)} />
          <polygon points={rect(6.0, 1.5, 9.3, 4.8)} fill={`url(#${id}-hatch)`} />
          <polygon points={rect(6.0, 1.5, 9.3, 4.8)} className={cx(s.hair, s.strong)} />
        </>
      ),
    },
  ];

  const all: Point[] = [];
  for (const layer of layers) {
    for (const [u, v] of [
      [0, 0],
      [W, 0],
      [W, D],
      [0, D],
    ]) {
      all.push(project(u, v, layer.z + T), project(u, v, layer.z));
    }
  }
  const pad = 20;
  const vx = Math.min(...all.map((q) => q[0])) - pad;
  const vy = Math.min(...all.map((q) => q[1])) - pad;
  const vw = Math.max(...all.map((q) => q[0])) + pad - vx + 90;
  const vh = Math.max(...all.map((q) => q[1])) + pad - vy;

  const top = layers[layers.length - 1].z;
  const posts: Array<[number, number]> = [
    [0, 0],
    [W, 0],
    [W, D],
    [0, D],
  ];

  return (
    <MotionGate className={cx(s.root, toneClass(tone), className)} style={style}>
      <svg viewBox={`${n(vx)} ${n(vy)} ${n(vw)} ${n(vh)}`} className={s.svg} focusable="false">
        <defs>
          <pattern id={`${id}-hatch`} width="4" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-60)">
            <line x1="0.5" y1="-1" x2="0.5" y2="13" className={s.hatchLine} />
          </pattern>
        </defs>

        {posts.map(([u, v]) => {
          const a = project(u, v, 0);
          const b = project(u, v, top + T);
          return <line key={`${u}-${v}`} x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} className={cx(s.hair, s.stronger, s.dashedFine, s.fadeIn)} />;
        })}

        {layers.map((layer, index) => {
          const z = layer.z;
          const rect = (u0: number, v0: number, u1: number, v1: number) =>
            points([project(u0, v0, z + T), project(u1, v0, z + T), project(u1, v1, z + T), project(u0, v1, z + T)]);
          const topFace = [project(0, 0, z + T), project(W, 0, z + T), project(W, D, z + T), project(0, D, z + T)];
          const front = [project(0, D, z), project(W, D, z), project(W, D, z + T), project(0, D, z + T)];
          const side = [project(W, 0, z), project(W, D, z), project(W, D, z + T), project(W, 0, z + T)];
          return (
            <g key={index} className={s.stackLayer} style={{ "--pop-from": "0 -14px", ...delay(0.15 + index * 0.22) } as CSSProperties}>
              <polygon points={points(front)} className={cx(s.isoFace, s.hair, s.stronger)} />
              <polygon points={points(side)} className={cx(s.isoFace, s.hair, s.stronger)} />
              <polygon points={points(topFace)} className={cx(s.surfaceFill)} />
              <polygon points={points(topFace)} className={cx(s.hair, s.stronger, s.isoEdge)} />
              {layer.draw(rect)}
              {topFace.map(([x, y], i) => (
                <NodeSquare key={i} x={x} y={y} size={3.4} />
              ))}
              {layer.label ? (
                <line
                  x1={n(project(W, 0, z + T / 2)[0] + 6)}
                  y1={n(project(W, 0, z + T / 2)[1])}
                  x2={n(project(W, 0, z + T / 2)[0] + 26)}
                  y2={n(project(W, 0, z + T / 2)[1])}
                  className={cx(s.hair, s.stronger, s.dashedFine)}
                />
              ) : null}
            </g>
          );
        })}

        <Comet d={`M${points([project(W, D, top + T)])} L${points([project(W, D, 0)])}`.replace(/,/g, " ")} layers={2} duration={2.5} delay={0.5} rest={0.42} tail={0.3} width={1.2} />
      </svg>
      {layers.map((layer, index) =>
        layer.label ? (
          <IllustrationChip
            key={layer.label}
            tint={(["blue", "green", "amber"] as const)[index % 3]}
            className={cx(s.anchored, s.pop)}
            style={{
              left: pct(project(W, 0, layer.z)[0] + 30 - vx, vw),
              top: pct(project(W, 0, layer.z + T / 2)[1] - vy, vh),
              "--pop-from": "-6px 0",
              ...delay(0.7 + index * 0.22),
            } as CSSProperties}
          >
            {layer.label}
          </IllustrationChip>
        ) : null
      )}
    </MotionGate>
  );
}
