"use client";

import { useEffect, useState } from "react";

type Item = { slug: string; title: string };

export function ServiceNav({ items, className }: { items: Item[]; className: string }) {
  const [active, setActive] = useState(items[0]?.slug);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.slug))
      .filter((el): el is HTMLElement => el !== null);
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best: string | undefined;
        let bestRatio = 0;
        for (const target of targets) {
          const ratio = ratios.get(target.id) ?? 0;
          if (ratio > bestRatio) {
            best = target.id;
            bestRatio = ratio;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 1] }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className={className} aria-label="Services">
      <ul>
        {items.map((item) => (
          <li key={item.slug}>
            <a href={`#${item.slug}`} aria-current={active === item.slug ? "true" : undefined}>
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
