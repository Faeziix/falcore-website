"use client";

import {
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { NavIcon } from "./nav-icons";
import type { NavItem, NavMenu } from "./site-nav-data";
import nav from "./site-nav.module.css";

type MenuKey = NavMenu["key"];
type Reason = "hover" | "click" | "key";
type MenuState = { active: MenuKey | null; morph: boolean };

const OPEN_DELAY = 80;
const CLOSE_DELAY = 150;
const SWITCH_DELAY = 110;

type Point = { x: number; y: number };

function sign(p: Point, a: Point, b: Point) {
  return (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y);
}

function inTriangle(p: Point, a: Point, b: Point, c: Point) {
  const d1 = sign(p, a, b);
  const d2 = sign(p, b, c);
  const d3 = sign(p, c, a);
  const neg = d1 < 0 || d2 < 0 || d3 < 0;
  const pos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(neg && pos);
}

export function isCurrentPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function menuCurrent(pathname: string, menu: NavMenu) {
  if (isCurrentPath(pathname, menu.href)) return true;
  const hrefs = menu.kind === "services" ? menu.services.map((s) => s.href) : menu.studies.map((s) => s.href);
  return hrefs.some((href) => isCurrentPath(pathname, href));
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeatureMock() {
  return (
    <span className={nav.mock} aria-hidden="true">
      <span className={nav.mockCard}>
        <span className={nav.mockHead}>
          <span className={nav.mockSpark}>
            <svg viewBox="0 0 16 16" width="10" height="10">
              <path d="M8 1.5c.4 3.1 1.9 5.1 5 5.6v.6c-3.1.5-4.6 2.5-5 5.8h-.6c-.4-3.3-1.9-5.3-5-5.8v-.6c3.1-.5 4.6-2.5 5-5.6z" fill="currentColor" />
            </svg>
          </span>
          Drafted by AI
        </span>
        <span className={nav.mockTitle}>Create task: Client kickoff</span>
        <span className={nav.mockMeta}>Assign to Sara · Due Friday</span>
        <span className={nav.mockActions}>
          <span className={nav.mockSwap}>
            <span className={nav.mockApprove}>Approve</span>
            <span className={nav.mockDone}>
              <svg viewBox="0 0 12 12" width="10" height="10">
                <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Approved
            </span>
          </span>
          <span className={nav.mockDeny}>Deny</span>
        </span>
      </span>
    </span>
  );
}

function ServicesPanel({
  menu,
  pathname,
  bookingUrl,
  onNavigate,
}: {
  menu: Extract<NavMenu, { kind: "services" }>;
  pathname: string;
  bookingUrl: string;
  onNavigate: () => void;
}) {
  return (
    <div className={nav.servicesPanel}>
      <ul className={nav.serviceGrid} data-grid>
        {menu.services.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className={nav.service}
              aria-current={isCurrentPath(pathname, service.href) ? "page" : undefined}
              onClick={onNavigate}
            >
              <NavIcon name={service.icon} />
              <span className={nav.serviceText}>
                <span className={nav.serviceTitle}>{service.title}</span>
                <span className={nav.serviceBlurb}>{service.blurb}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {menu.feature ? (
        <div className={nav.side}>
          <Link href={menu.feature.href} className={nav.feature} onClick={onNavigate}>
            <FeatureMock />
            <span className={nav.featureName}>{menu.feature.name}</span>
            <span className={nav.featureValue}>
              <strong>{menu.feature.value}</strong> {menu.feature.text}
            </span>
          </Link>
        </div>
      ) : null}
      <div className={nav.servicesFoot}>
        <Link href={menu.href} className={nav.footLink} onClick={onNavigate}>
          {menu.allLabel}
          <Arrow className={nav.allArrow} />
        </Link>
        <p className={nav.footNote}>
          <span>Not sure which one fits?</span>
          <a href={bookingUrl} className={nav.footLink} onClick={onNavigate}>
            Book a call
            <Arrow className={nav.allArrow} />
          </a>
        </p>
      </div>
    </div>
  );
}

function WorkPanel({ menu, pathname, onNavigate }: { menu: Extract<NavMenu, { kind: "work" }>; pathname: string; onNavigate: () => void }) {
  return (
    <div className={nav.workPanel}>
      <ul className={nav.workGrid} data-grid>
        {menu.studies.map((study) => (
          <li key={study.href}>
            <Link
              href={study.href}
              className={nav.study}
              aria-current={isCurrentPath(pathname, study.href) ? "page" : undefined}
              onClick={onNavigate}
            >
              <span className={nav.thumb}>
                <Image src={study.image.src} alt="" width={study.image.width} height={study.image.height} sizes="80px" />
              </span>
              <span className={nav.studyText}>
                <span className={nav.studyName}>{study.name}</span>
                <span className={nav.studyLine}>{study.line}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={nav.servicesFoot}>
        <Link href={menu.href} className={nav.footLink} onClick={onNavigate}>
          {menu.allLabel}
          <Arrow className={nav.allArrow} />
        </Link>
        <span className={nav.footNote}>Websites, apps and AI systems</span>
      </div>
    </div>
  );
}

function panelLinks(panel: HTMLElement | null) {
  return panel ? Array.from(panel.querySelectorAll<HTMLAnchorElement>("a[href]")) : [];
}

type MegaNavProps = {
  items: NavItem[];
  pathname: string;
  bookingUrl: string;
  containerRef: RefObject<HTMLDivElement | null>;
};

export function MegaNav({ items, pathname, bookingUrl, containerRef }: MegaNavProps) {
  const baseId = useId();
  const menus = items.filter((item): item is NavMenu => item.kind !== "link");
  const [menu, setMenu] = useState<MenuState>({ active: null, morph: false });
  const [seenPath, setSeenPath] = useState(pathname);
  const frameRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});
  const panelRefs = useRef<Partial<Record<MenuKey, HTMLDivElement | null>>>({});
  const timer = useRef<number | undefined>(undefined);
  const reason = useRef<Reason | null>(null);
  const pendingFocus = useRef<MenuKey | null>(null);
  const pendingSwitch = useRef<MenuKey | null>(null);
  const lastPoint = useRef<Point | null>(null);

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenu({ active: null, morph: false });
  }

  const active = menu.active;

  const clearTimer = () => {
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = undefined;
    pendingSwitch.current = null;
  };

  const open = (key: MenuKey, why: Reason) => {
    clearTimer();
    reason.current = why;
    setMenu((prev) => (prev.active === key ? prev : { active: key, morph: prev.active !== null }));
  };

  const close = () => {
    clearTimer();
    reason.current = null;
    setMenu((prev) => (prev.active === null ? prev : { active: null, morph: false }));
  };

  const measure = () => {
    const container = containerRef.current;
    if (!container) return;
    const box = container.getBoundingClientRect();
    const style = getComputedStyle(container);
    const inset = parseFloat(style.paddingLeft) * 0.5;
    for (const key of Object.keys(panelRefs.current) as MenuKey[]) {
      const panel = panelRefs.current[key];
      const trigger = triggerRefs.current[key];
      if (!panel || !trigger) continue;
      const width = panel.offsetWidth;
      const left = trigger.getBoundingClientRect().left - box.left - 12;
      const max = Math.max(inset, box.width - width - inset);
      const x = Math.round(Math.min(Math.max(left, inset), max));
      panel.style.setProperty("--px", `${x}px`);
      panel.dataset.x = String(x);
    }
  };

  const onResize = useEffectEvent(() => {
    measure();
    if (window.matchMedia("(max-width: 47.99rem)").matches) close();
  });

  const syncFrame = useEffectEvent((key: MenuKey) => {
    const frame = frameRef.current;
    const panel = panelRefs.current[key];
    if (!frame || !panel) return;
    measure();
    frame.style.setProperty("--mx", `${panel.dataset.x ?? 0}px`);
    frame.style.setProperty("--mw", `${panel.offsetWidth}px`);
    frame.style.setProperty("--mh", `${panel.offsetHeight}px`);
    if (pendingFocus.current === key) {
      pendingFocus.current = null;
      panelLinks(panel)[0]?.focus();
    }
  });

  const onDocumentKey = useEffectEvent((event: globalThis.KeyboardEvent) => {
    if (event.key !== "Escape" || !active) return;
    const trigger = triggerRefs.current[active];
    const refocus = trigger?.parentElement?.contains(document.activeElement) || reason.current !== "hover";
    close();
    if (refocus) trigger?.focus();
  });

  const onDocumentPointer = useEffectEvent((event: globalThis.PointerEvent) => {
    const container = containerRef.current;
    if (container && !container.contains(event.target as Node)) close();
  });

  useLayoutEffect(() => {
    onResize();
    const handler = () => onResize();
    window.addEventListener("resize", handler);
    document.fonts?.ready.then(handler).catch(() => undefined);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useLayoutEffect(() => {
    if (active) syncFrame(active);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: globalThis.KeyboardEvent) => onDocumentKey(event);
    const onPointer = (event: globalThis.PointerEvent) => onDocumentPointer(event);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [active]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const scheduleSwitch = (key: MenuKey) => {
    clearTimer();
    pendingSwitch.current = key;
    timer.current = window.setTimeout(() => open(key, "hover"), SWITCH_DELAY);
  };

  const aimingAtPanel = (from: Point, to: Point) => {
    const panel = active ? panelRefs.current[active] : null;
    if (!panel) return false;
    const box = panel.getBoundingClientRect();
    if (to.y <= from.y) return false;
    return inTriangle(to, from, { x: box.left - 8, y: box.top }, { x: box.right + 8, y: box.top });
  };

  const onItemEnter = (key: MenuKey) => (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== "mouse") return;
    clearTimer();
    if (active === key) return;
    if (active) {
      scheduleSwitch(key);
      return;
    }
    timer.current = window.setTimeout(() => open(key, "hover"), OPEN_DELAY);
  };

  const onItemMove = (key: MenuKey) => (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== "mouse" || !active || active === key) return;
    const from = lastPoint.current;
    const to = { x: event.clientX, y: event.clientY };
    if (pendingSwitch.current === key && from && aimingAtPanel(from, to)) scheduleSwitch(key);
  };

  const onNavMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") lastPoint.current = { x: event.clientX, y: event.clientY };
  };

  const onItemLeave = (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== "mouse") return;
    clearTimer();
    if (!active || reason.current === "key") return;
    timer.current = window.setTimeout(close, CLOSE_DELAY);
  };

  const onPlainEnter = (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== "mouse" || !active || reason.current === "key") return;
    clearTimer();
    timer.current = window.setTimeout(close, CLOSE_DELAY);
  };

  const onItemBlur = (key: MenuKey) => (event: FocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (!next || event.currentTarget.contains(next)) return;
    if (active === key) close();
  };

  const onTriggerClick = (key: MenuKey) => {
    if (active === key) {
      if (reason.current === "hover") {
        reason.current = "click";
        return;
      }
      close();
      return;
    }
    open(key, "click");
  };

  const moveAcross = (from: HTMLElement, step: number) => {
    const list = from.closest("ul");
    if (!list) return;
    const targets = Array.from(list.querySelectorAll<HTMLElement>(":scope > li > a, :scope > li > button"));
    const index = targets.indexOf(from);
    const next = targets[(index + step + targets.length) % targets.length];
    if (!next) return;
    next.focus();
    if (active && next instanceof HTMLButtonElement && next.getAttribute("aria-controls")) {
      const target = menus.find((entry) => triggerRefs.current[entry.key] === next);
      if (target) open(target.key, "key");
    } else if (active && !(next instanceof HTMLButtonElement)) {
      close();
    }
  };

  const onTriggerKey = (key: MenuKey) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveAcross(event.currentTarget, event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (active === key) {
        panelLinks(panelRefs.current[key] ?? null)[0]?.focus();
        return;
      }
      pendingFocus.current = key;
      open(key, "key");
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (active === key) close();
      else open(key, "key");
    }
  };

  const onPanelKey = (key: MenuKey) => (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const panel = panelRefs.current[key] ?? null;
    const links = panelLinks(panel);
    if (!links.length) return;
    event.preventDefault();
    const current = document.activeElement as HTMLAnchorElement;
    const index = links.indexOf(current);
    const grid = current?.closest<HTMLElement>("[data-grid]");
    const gridLinks = grid ? Array.from(grid.querySelectorAll<HTMLAnchorElement>("a[href]")) : [];
    const columns = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length : 1;
    const cell = gridLinks.indexOf(current);
    let next = 0;
    if (event.key === "ArrowRight") next = index < 0 ? 0 : Math.min(index + 1, links.length - 1);
    else if (event.key === "ArrowLeft") next = Math.max(index - 1, 0);
    else if (event.key === "ArrowDown") {
      if (index < 0) next = 0;
      else if (cell >= 0 && cell + columns < gridLinks.length) next = links.indexOf(gridLinks[cell + columns]);
      else if (cell >= 0) next = Math.min(links.indexOf(gridLinks[gridLinks.length - 1]) + 1, links.length - 1);
      else next = Math.min(index + 1, links.length - 1);
    } else if (event.key === "ArrowUp") {
      if (cell >= 0 && cell - columns >= 0) next = links.indexOf(gridLinks[cell - columns]);
      else if (cell >= 0 || index <= 0) {
        triggerRefs.current[key]?.focus();
        return;
      } else next = index - 1;
    } else if (event.key === "End") next = links.length - 1;
    links[next]?.focus();
  };

  const activeIndex = active ? menus.findIndex((entry) => entry.key === active) : -1;

  return (
    <nav className={nav.desktop} aria-label="Main" onPointerMove={onNavMove}>
      <ul className={nav.list}>
        {items.map((item) => {
          if (item.kind === "link") {
            return (
              <li key={item.key} className={nav.item} onPointerEnter={onPlainEnter}>
                <Link
                  href={item.href}
                  className={nav.trigger}
                  aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                    event.preventDefault();
                    moveAcross(event.currentTarget, event.key === "ArrowRight" ? 1 : -1);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          }
          const key = item.key;
          const isOpen = active === key;
          const index = menus.findIndex((entry) => entry.key === key);
          const state = isOpen ? "open" : activeIndex === -1 ? "closed" : index < activeIndex ? "before" : "after";
          const panelId = `${baseId}-${key}`;
          return (
            <li
              key={key}
              className={nav.item}
              onPointerEnter={onItemEnter(key)}
              onPointerMove={onItemMove(key)}
              onPointerLeave={onItemLeave}
              onBlur={onItemBlur(key)}
            >
              <button
                ref={(node) => {
                  triggerRefs.current[key] = node;
                }}
                type="button"
                className={nav.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-current={menuCurrent(pathname, item) ? "true" : undefined}
                onClick={() => onTriggerClick(key)}
                onKeyDown={onTriggerKey(key)}
              >
                {item.label}
                <Chevron className={nav.chevron} />
              </button>
              <div
                ref={(node) => {
                  panelRefs.current[key] = node;
                }}
                id={panelId}
                className={nav.panel}
                data-state={state}
                inert={!isOpen}
                onKeyDown={onPanelKey(key)}
              >
                {item.kind === "services" ? (
                  <ServicesPanel menu={item} pathname={pathname} bookingUrl={bookingUrl} onNavigate={close} />
                ) : (
                  <WorkPanel menu={item} pathname={pathname} onNavigate={close} />
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={frameRef}
        className={nav.frame}
        data-open={active ? "true" : "false"}
        data-morph={menu.morph ? "true" : "false"}
        aria-hidden="true"
      >
        <div className={nav.surface} />
      </div>
    </nav>
  );
}
