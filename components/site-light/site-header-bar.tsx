"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { NavIcon } from "./nav-icons";
import { Chevron, MegaNav, isCurrentPath } from "./site-mega-nav";
import type { NavItem, NavMenu } from "./site-nav-data";
import styles from "./site.module.css";
import nav from "./site-nav.module.css";
import { Wordmark } from "./wordmark";

type SiteHeaderBarProps = {
  items: NavItem[];
  homeHref: string;
  bookingUrl: string;
  emailHref: string;
  mark?: ReactNode;
};

function useNavTone(headerRef: React.RefObject<HTMLElement | null>, barRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = barRef.current ?? header;
      const line = bar.getBoundingClientRect().height / 2;
      const dark = document.querySelectorAll<HTMLElement>("[data-nav-tone='dark']");
      let over = false;
      for (const el of dark) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= line && rect.bottom >= line) {
          over = true;
          break;
        }
      }
      header.dataset.tone = over ? "dark" : "light";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headerRef, barRef]);
}

function MobileGroup({
  index,
  menu,
  pathname,
  expanded,
  onToggle,
  onNavigate,
}: {
  index: number;
  menu: NavMenu;
  pathname: string;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const regionId = useId();
  return (
    <div className={nav.mGroup} data-open={expanded ? "true" : "false"} style={{ "--i": index } as CSSProperties}>
      <button type="button" className={nav.mRow} aria-expanded={expanded} aria-controls={regionId} onClick={onToggle}>
        {menu.label}
        <Chevron className={nav.mChevron} />
      </button>
      <div id={regionId} className={nav.mRegion} inert={!expanded}>
        <div className={nav.mRegionClip}>
          {menu.kind === "services" ? (
            <ul className={nav.mList}>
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
          ) : (
            <ul className={nav.mRail}>
              {menu.studies.map((study) => (
                <li key={study.href}>
                  <Link
                    href={study.href}
                    className={nav.mStudy}
                    aria-current={isCurrentPath(pathname, study.href) ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <span className={nav.mShot}>
                      <Image
                        src={study.image.src}
                        alt=""
                        width={study.image.width}
                        height={study.image.height}
                        sizes="176px"
                      />
                    </span>
                    <span className={nav.mStudyName}>{study.name}</span>
                    <span className={nav.mStudyLine}>{study.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link href={menu.href} className={nav.mAll} onClick={onNavigate}>
            {menu.allLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SiteHeaderBar({ items, homeHref, bookingUrl, emailHref, mark }: SiteHeaderBarProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [openedOn, setOpenedOn] = useState(pathname);

  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setOpen(false);
    setExpanded(null);
  }

  useNavTone(headerRef, innerRef);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer")).filter(
      (node) => !headerRef.current?.contains(node)
    );
    behind.forEach((node) => node.setAttribute("inert", ""));
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      behind.forEach((node) => node.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={styles.header} data-tone="light" data-open={open ? "true" : "false"}>
      <div ref={innerRef} className={styles.headerInner}>
        <Link href={homeHref} className={styles.brand} aria-label="Falcore home" onClick={close}>
          {mark ? <span className={styles.brandMark}>{mark}</span> : null}
          <Wordmark height={19} />
        </Link>
        <MegaNav items={items} pathname={pathname} bookingUrl={bookingUrl} containerRef={innerRef} />
        <div className={styles.headerActions}>
          <a href={emailHref} className={styles.buttonGhost}>
            Email me
          </a>
          <a href={bookingUrl} className={styles.buttonSolid}>
            Book a call
          </a>
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={20} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <div id={panelId} className={styles.menuPanel} hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
        <div className={styles.menuInner}>
          <nav className={nav.mobile} aria-label="Mobile">
            {items.map((item, index) =>
              item.kind === "link" ? (
                <Link
                  key={item.key}
                  href={item.href}
                  className={nav.mRow}
                  style={{ "--i": index } as CSSProperties}
                  aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
              ) : (
                <MobileGroup
                  key={item.key}
                  index={index}
                  menu={item}
                  pathname={pathname}
                  expanded={expanded === item.key}
                  onToggle={() => setExpanded((value) => (value === item.key ? null : item.key))}
                  onNavigate={close}
                />
              )
            )}
          </nav>
          <div className={styles.menuActions} style={{ "--i": items.length } as CSSProperties}>
            <a href={emailHref} className={styles.buttonGhost}>
              Email me
            </a>
            <a href={bookingUrl} className={styles.buttonSolid}>
              Book a call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
