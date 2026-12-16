"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";
import s from "./product-ui.module.css";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const query = window.matchMedia(REDUCE_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => true
  );
}

export function useInView(ref: RefObject<Element | null>, threshold = 0.25) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

export function useSequence(durations: readonly number[], { playing, start = 0 }: { playing: boolean; start?: number }) {
  const [step, setStep] = useState(start);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep((current) => (current + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(timer);
  }, [step, playing, durations]);
  return step;
}

export function RollingNumber({ value, format = (n: number) => n.toLocaleString("en-US") }: { value: number; format?: (n: number) => string }) {
  const text = format(value);
  return (
    <span className={s.roll}>
      <span className={s.srOnly}>{text}</span>
      <span aria-hidden="true" style={{ display: "inline-flex" }}>
        {text.split("").map((char, index) => {
          const digit = Number.parseInt(char, 10);
          if (Number.isNaN(digit)) return <span key={`${index}-${char}`}>{char}</span>;
          return (
            <span key={`${text.length - index}`} className={s.rollDigit}>
              <span className={s.rollSizer}>0</span>
              <span style={{ position: "absolute", top: 0, left: 0, transform: `translateY(${-digit * 10}%)` }}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

type TypeTextProps = { text: string; playing: boolean; speed?: number; caret?: boolean };

export function TypeText({ text, playing, speed = 32, caret = true }: TypeTextProps) {
  const [count, setCount] = useState(playing ? 0 : text.length);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setCount((current) => {
        if (current >= text.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, speed);
    return () => window.clearInterval(timer);
  }, [playing, speed, text.length]);
  const shown = playing ? count : text.length;
  return (
    <span>
      <span className={s.srOnly}>{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        {caret && playing && shown < text.length ? <span className={s.caret} /> : null}
      </span>
    </span>
  );
}
