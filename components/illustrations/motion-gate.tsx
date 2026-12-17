"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type MotionGateProps = {
  className?: string;
  style?: CSSProperties;
  hidden?: boolean;
  children: ReactNode;
};

export function MotionGate({ className, style, hidden = true, children }: MotionGateProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      node.dataset.in = "true";
      return;
    }
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.in = "true";
        enter.disconnect();
      },
      { threshold: 0.25 }
    );
    let visible = false;
    const sync = () => {
      if (visible && document.visibilityState === "visible") delete node.dataset.paused;
      else node.dataset.paused = "true";
    };
    const pause = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: [0, 0.25, 0.5] }
    );
    sync();
    enter.observe(node);
    pause.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      enter.disconnect();
      pause.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style} aria-hidden={hidden ? "true" : undefined}>
      {children}
    </div>
  );
}
