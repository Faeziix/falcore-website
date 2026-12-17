import type { CSSProperties, ReactNode } from "react";
import s from "./illustrations.module.css";
import { cx } from "./shared";

export type StageTone = "canvas" | "warm" | "accent" | "white" | "dark";
export type StageFade = "none" | "bottom" | "right" | "edges" | "radial";

type IllustrationStageProps = {
  tone?: StageTone;
  dots?: boolean;
  fade?: StageFade;
  fadeAt?: string;
  padding?: string;
  aspect?: string;
  align?: "center" | "end" | "start";
  bleed?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const TONE: Record<StageTone, string | undefined> = {
  canvas: undefined,
  warm: s.stageWarm,
  accent: s.stageAccent,
  white: s.stageWhite,
  dark: s.stageDark,
};

const FADE: Record<StageFade, string | undefined> = {
  none: undefined,
  bottom: s.fadeBottom,
  right: s.fadeRight,
  edges: s.fadeEdges,
  radial: s.fadeRadial,
};

export function IllustrationStage({
  tone = "canvas",
  dots = true,
  fade = "none",
  fadeAt,
  padding,
  aspect,
  align = "center",
  bleed = false,
  children,
  className,
  style,
}: IllustrationStageProps) {
  const vars = {
    ...(fadeAt ? { "--fade-at": fadeAt } : null),
    ...(padding ? { "--stage-pad": padding } : null),
    ...(aspect ? { aspectRatio: aspect } : null),
    ...style,
  } as CSSProperties;
  return (
    <div
      className={cx(s.stage, TONE[tone], dots && tone !== "accent" && s.stageDots, bleed && s.stageBleed, className)}
      data-align={align}
      style={vars}
    >
      <div className={cx(s.stageInner, FADE[fade])}>{children}</div>
    </div>
  );
}
