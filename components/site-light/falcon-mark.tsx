import { useId } from "react";

const PATH = "M3534 7579 c-392 -66 -727 -370 -851 -774 l-27 -90 -6 -523 c-3 -287 -3 -522 -1 -522 2 0 38 31 80 69 768 693 1632 955 2486 754 495 -116 881 -396 975 -708 11 -38 17 -42 101 -79 253 -109 468 -310 558 -522 66 -156 79 -374 31 -544 -28 -102 -118 -281 -179 -359 l-51 -65 0 55 c-2 298 -162 492 -473 574 -202 53 -494 78 -811 69 l-161 -5 75 29 c298 115 483 286 554 512 42 136 42 143 -13 195 -360 345 -1063 469 -1615 284 -587 -196 -1085 -682 -1449 -1414 -118 -239 -109 -186 -105 -616 l4 -374 27 -89 c126 -407 439 -694 845 -772 54 -10 160 -14 403 -14 l329 0 0 108 c0 401 126 860 322 1177 254 408 692 670 1158 692 l105 5 -65 -32 c-280 -136 -472 -357 -556 -637 -36 -121 -45 -363 -19 -510 46 -257 209 -575 388 -761 l42 -43 535 4 535 3 90 26 c346 101 615 348 735 676 63 174 61 92 58 1802 l-3 1555 -28 90 c-110 349 -348 605 -674 725 -173 63 -94 60 -1772 59 -839 -1 -1549 -5 -1577 -10z m1624 -1858 c74 -38 112 -102 112 -186 0 -234 -327 -290 -400 -69 -57 172 128 337 288 255z";

const TONES = {
  light: { tile: ["#3a3d45", "#0d0e11"], lines: ["#f4f5f7", "#dcdfe5"], sheen: true, ring: "rgba(255,255,255,.14)" },
  dark: { tile: ["#fafafb", "#d9dce2"], lines: ["#3a3d45", "#16171b"], sheen: false, ring: "rgba(0,0,0,.08)" },
} as const;

export function FalconMark({ tone = "light", size = 24, className }: { tone?: "light" | "dark"; size?: number | string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const v = TONES[tone];
  return (
    <svg viewBox="0 0 514 514" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.tile[0]} />
          <stop offset="1" stopColor={v.tile[1]} />
        </linearGradient>
        <linearGradient id={`l${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.lines[0]} />
          <stop offset="1" stopColor={v.lines[1]} />
        </linearGradient>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <rect x="12" y="12" width="490" height="489" rx="98" />
        </clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect x="12" y="12" width="490" height="489" rx="98" fill={`url(#l${id})`} />
        <path transform="matrix(0.1 0 0 -0.1 -254 769)" fill={`url(#t${id})`} d={PATH} />
        {v.sheen ? <rect x="12" y="12" width="490" height="489" rx="98" fill={`url(#h${id})`} /> : null}
        <circle cx="252" cy="215" r="21" fill="#f5b83d" />
      </g>
      <rect x="12" y="12" width="490" height="489" rx="98" fill="none" stroke={v.ring} strokeWidth="3" />
    </svg>
  );
}
