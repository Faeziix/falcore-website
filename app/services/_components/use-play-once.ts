"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, usePrefersReducedMotion } from "@/components/product-ui";

export function usePlayOnce<T extends Element>(durations: readonly number[]) {
  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, 0.45);
  const played = useRef(false);
  const [step, setStep] = useState(0);
  const final = durations.length;

  useEffect(() => {
    if (reduced || !inView || played.current) return;
    const timers: number[] = [window.setTimeout(() => setStep(0), 0)];
    let at = 0;
    durations.forEach((duration, index) => {
      at += duration;
      timers.push(
        window.setTimeout(() => {
          setStep(index + 1);
          if (index + 1 === durations.length) played.current = true;
        }, at)
      );
    });
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduced, inView, durations]);

  return { ref, step: reduced ? final : step, playing: !reduced && step < final, final };
}
