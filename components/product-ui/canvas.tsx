import type { CSSProperties, ReactNode } from "react";
import { PlayIcon } from "@hugeicons/core-free-icons";
import s from "./product-ui.module.css";
import { cx } from "./cx";
import { Icon } from "./atoms";

type StageProps = {
  tone?: "canvas" | "warm" | "accent" | "dark";
  dots?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function Stage({ tone = "canvas", dots = true, children, className, style }: StageProps) {
  return (
    <div
      className={cx(
        s.ui,
        s.stage,
        tone === "warm" && s.stageWarm,
        tone === "accent" && s.stageAccent,
        tone === "dark" && cx(s.stageDark, s.dark),
        dots && tone !== "accent" && s.stageDots,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

type StageMockProps = {
  top?: number | string;
  left?: number | string;
  width?: number | string;
  fade?: "bottom" | "right" | "none";
  fadeAt?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function StageMock({ top = 48, left = 48, width = "115%", fade = "bottom", fadeAt = "65%", children, className, style }: StageMockProps) {
  return (
    <div
      className={cx(fade === "bottom" && s.fadeBottom, fade === "right" && s.fadeRight, className)}
      style={{ position: "absolute", top, left, width, "--fade-at": fadeAt, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function fadeClass(direction: "bottom" | "right") {
  return direction === "bottom" ? s.fadeBottom : s.fadeRight;
}

export function Canvas({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx(s.canvas, className)} style={style}>
      {children}
    </div>
  );
}

type CanvasLayerProps = { width: number; height: number; x?: number; y?: number; children: ReactNode; className?: string };

export function CanvasLayer({ width, height, x = 0, y = 0, children, className }: CanvasLayerProps) {
  return (
    <div className={cx(s.canvasLayer, className)} style={{ width, height, transform: `translate3d(${-x}px, ${-y}px, 0)` }}>
      {children}
    </div>
  );
}

export type Point = readonly [number, number];

export function roundedPath(points: readonly Point[], radius = 16) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [cx0, cy0] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(cx0 - px, cy0 - py);
    const outLen = Math.hypot(nx - cx0, ny - cy0);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const ax = cx0 - ((cx0 - px) / inLen) * r;
    const ay = cy0 - ((cy0 - py) / inLen) * r;
    const bx = cx0 + ((nx - cx0) / outLen) * r;
    const by = cy0 + ((ny - cy0) / outLen) * r;
    d += ` L${ax} ${ay} Q${cx0} ${cy0} ${bx} ${by}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last[0]} ${last[1]}`;
}

export function elbow(from: Point, to: Point, bend = 0.5): Point[] {
  if (from[0] === to[0]) return [from, to];
  const midY = from[1] + (to[1] - from[1]) * bend;
  return [from, [from[0], midY], [to[0], midY], to];
}

function arrowHead(points: readonly Point[]) {
  const [x, y] = points[points.length - 1];
  const [px, py] = points[points.length - 2];
  const len = Math.hypot(x - px, y - py) || 1;
  const ux = (x - px) / len;
  const uy = (y - py) / len;
  const size = 5;
  const lx = x - ux * size - uy * size * 0.8;
  const ly = y - uy * size + ux * size * 0.8;
  const rx = x - ux * size + uy * size * 0.8;
  const ry = y - uy * size - ux * size * 0.8;
  return `M${lx} ${ly} L${x} ${y} L${rx} ${ry}`;
}

export type EdgeState = "idle" | "done" | "skipped";

export function Edge({ points, state = "idle", arrow = true, radius = 16 }: { points: readonly Point[]; state?: EdgeState; arrow?: boolean; radius?: number }) {
  const d = roundedPath(points, radius);
  return (
    <g className={state === "done" ? s.edgeDone : undefined}>
      <path d={d} className={cx(s.edgePath, state === "skipped" && s.edgeSkipped)} />
      {state !== "skipped" ? <path d={d} pathLength={1} className={s.edgeFlow} /> : null}
      {arrow ? <path d={arrowHead(points)} className={s.edgeArrow} /> : null}
    </g>
  );
}

export function Edges({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  return (
    <svg className={s.edges} width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function Port({ x, y, done }: { x: number; y: number; done?: boolean }) {
  return <span className={cx(s.port, done && s.portDone)} style={{ left: x, top: y }} />;
}

export type NodeState = "idle" | "running" | "waiting" | "done" | "failed" | "skipped";

const NODE_STATE: Record<NodeState, string | undefined> = {
  idle: undefined,
  running: s.nodeRunning,
  waiting: s.nodeWaiting,
  done: s.nodeDone,
  failed: s.nodeFailed,
  skipped: s.nodeSkipped,
};

type NodeProps = {
  x: number;
  y: number;
  width?: number;
  height?: number;
  tile: ReactNode;
  title: string;
  description?: string;
  state?: NodeState;
  pill?: ReactNode;
  trigger?: boolean;
  outputs?: readonly string[];
  ring?: boolean;
  className?: string;
};

export function Node({ x, y, width = 248, height, tile, title, description, state = "idle", pill, trigger, outputs, ring, className }: NodeProps) {
  return (
    <div
      className={cx(s.node, NODE_STATE[state], trigger && s.nodeTrigger, ring && s.nodeRing, className)}
      style={{ left: x, top: y, width, minHeight: height }}
    >
      {trigger ? (
        <span className={s.triggerTab}>
          <Icon icon={PlayIcon} size={12} />
          Trigger
        </span>
      ) : null}
      {pill ? <span className={s.nodePill}>{pill}</span> : null}
      <span className={s.nodeHead}>
        {tile}
        <span>{title}</span>
      </span>
      {description ? <span className={s.nodeDesc}>{description}</span> : null}
      {outputs ? (
        <span className={s.outputs}>
          {outputs.map((output) => (
            <span key={output}>{output}</span>
          ))}
        </span>
      ) : null}
    </div>
  );
}
