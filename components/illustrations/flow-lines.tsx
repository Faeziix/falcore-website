import type { CSSProperties, ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CallIcon, Calendar03Icon, File01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./illustrations.module.css";
import f from "./flow-lines.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, IllustrationChip, MarkTile, NodeSquare, cx, delay, n, pct, toneClass, type ChipTint, type Tone } from "./shared";

export type FlowResult = { label: string; note?: string; icon?: ReactNode; tint?: ChipTint };

type FlowLinesProps = {
  inputs?: readonly string[];
  output?: ReactNode;
  outputLabel?: string;
  outputTint?: ChipTint;
  result?: FlowResult;
  mark?: ReactNode;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

const W = 640;
const H = 360;
const X0 = 134;
const JX = 292;
const JY = 180;
const OUT = 80;
const OUT_X = JX + OUT / 2 + 14;
const RES_X = 444;

const DEFAULT_RESULT: FlowResult = { label: "Handled", note: "Logged and followed up" };

const DEFAULT_INPUTS = ["Emails", "Calls", "Forms", "Invoices", "Spreadsheets", "Chats"];

const SOURCES: Record<string, BrandName | "call" | "booking" | "file"> = {
  emails: "gmail",
  email: "gmail",
  calls: "call",
  "missed call": "call",
  forms: "form",
  "new lead": "form",
  invoices: "quickbooks",
  payment: "stripe",
  payments: "stripe",
  spreadsheets: "sheets",
  chats: "whatsapp",
  texts: "sms",
  booking: "booking",
  bookings: "booking",
};

function Source({ label }: { label: string }) {
  const kind = SOURCES[label.toLowerCase()] ?? "file";
  if (kind === "call") return <HugeiconsIcon icon={CallIcon} strokeWidth={1.7} className={f.src} aria-hidden />;
  if (kind === "booking") return <HugeiconsIcon icon={Calendar03Icon} strokeWidth={1.7} className={f.src} aria-hidden />;
  if (kind === "file") return <HugeiconsIcon icon={File01Icon} strokeWidth={1.7} className={f.src} aria-hidden />;
  return <BrandIcon name={kind} className={cx(f.src, kind === "form" && f.ink)} />;
}

const curve = (y: number, x = X0) => `M${n(x)} ${n(y)} C${n(x + 110)} ${n(y)} ${n(JX - 90)} ${JY} ${JX} ${JY}`;

export function FlowLines({
  inputs = DEFAULT_INPUTS,
  output,
  outputLabel,
  outputTint = "green",
  result = DEFAULT_RESULT,
  mark,
  tone = "light",
  className,
  style,
}: FlowLinesProps) {
  const count = inputs.length;
  const top = count > 4 ? 44 : 70;
  const bottom = H - top;
  const ys = inputs.map((_, i) => (count === 1 ? JY : top + ((bottom - top) * i) / (count - 1)));
  const outStart = OUT_X + OUT / 2 + 2;
  const period = Math.max(2.8, count * 0.6);
  const lag = count ? period / count : period;
  const back = period * 6;
  const beat = lag * 2;
  const sendAt = lag * 20 - period * 0.22;
  const landAt = n(sendAt + beat * 0.7 - beat * 30);

  return (
    <MotionGate
      className={cx(s.root, toneClass(tone), s.flow, f.flow, tone === "dark" && f.dark, className)}
      style={{ "--period": `${n(period)}s`, "--lag": `${n(beat)}s`, "--hit-at": `${n(period * 0.2 - lag * 20)}s`, "--land": `${landAt}s`, ...style } as CSSProperties}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} focusable="false">
        {ys.map((y, i) => (
          <path key={y} d={curve(y)} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0.15 + i * 0.08)} />
        ))}

        <path d={`M${outStart} ${JY} H${RES_X}`} pathLength={1} className={cx(s.hair, s.stronger, s.draw)} style={delay(1.05)} />

        <circle cx={OUT_X} cy={JY} r={OUT / 2 + 14} className={cx(s.hair, s.dashedFine, s.fadeIn)} style={delay(0.9)} />

        {ys.map((y, i) => (
          <path key={`l${y}`} d={curve(y)} className={f.lit} style={{ "--at": `${n(i * lag - back)}s` } as CSSProperties} />
        ))}
        {ys.map((y, i) => (
          <Comet key={`c${y}`} d={curve(y)} duration={period} delay={back - i * lag} leg tail={0.32} width={1.5} className={cx(s.lateComet, f.inbound)} />
        ))}
        <Comet d={`M${outStart} ${JY} L${RES_X} ${JY}`} duration={beat} delay={sendAt} tail={0.45} width={2.4} className={cx(s.lateComet, f.outbound)} />

        <g className={s.fadeIn} style={delay(0.35)}>
          {ys.map((y) => (
            <NodeSquare key={`n${y}`} x={X0} y={y} size={4} />
          ))}
        </g>
        <circle cx={JX} cy={JY} r={2.6} className={cx(s.nodeAccent, s.fadeIn)} style={delay(0.9)} />
      </svg>

      {inputs.map((label, i) =>
        label ? (
          <span
            key={label}
            className={cx(f.input, s.pop)}
            style={{ left: pct(X0 - 12, W), top: pct(ys[i], H), "--pop-from": "-1.5cqw 0", "--send": `${n(i * lag - back)}s`, ...delay(0.05 + i * 0.08) } as CSSProperties}
          >
            <IllustrationChip className={f.chip}>
              <Source label={label} />
              {label}
            </IllustrationChip>
          </span>
        ) : null
      )}

      <span className={cx(s.flowOut, s.pop)} style={{ left: pct(OUT_X, W), top: pct(JY, H), width: pct(OUT, W), ...delay(0.85) }}>
        <span className={f.spin} />
        <span className={f.hit} />
        <MarkTile mark={output ?? mark} className={f.tile} />
      </span>

      <span className={cx(f.result, s.pop, s[`chip-${result.tint ?? "green"}`])} style={{ left: pct(RES_X, W), top: pct(JY, H), "--pop-from": "1.5cqw 0", ...delay(1.2) } as CSSProperties}>
        <span className={f.resultFlash} />
        <span className={f.resultIcon}>{result.icon ?? <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.2} aria-hidden />}</span>
        <span className={f.resultText}>
          <span className={f.resultLabel}>{result.label}</span>
          {result.note ? <span className={f.resultNote}>{result.note}</span> : null}
        </span>
      </span>

      {outputLabel ? (
        <IllustrationChip
          tint={outputTint}
          className={cx(s.placed, s.pop, f.outLabel)}
          style={{ left: pct(OUT_X, W), top: pct(JY + OUT / 2 + 40, H), ...delay(1.25) }}
        >
          <i className={f.live} />
          {outputLabel}
        </IllustrationChip>
      ) : null}
    </MotionGate>
  );
}
