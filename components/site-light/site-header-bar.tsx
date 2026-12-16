"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import styles from "./site.module.css";
import type { SiteLink } from "./site-links";

type SiteHeaderBarProps = {
  links: SiteLink[];
  homeHref: string;
  bookingUrl: string;
  emailHref: string;
};

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function useNavTone(headerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = header.getBoundingClientRect().height / 2;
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
  }, [headerRef]);
}

export function SiteHeaderBar({ links, homeHref, bookingUrl, emailHref }: SiteHeaderBarProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState(pathname);

  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setOpen(false);
  }

  useNavTone(headerRef);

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
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={styles.header} data-tone="light" data-open={open ? "true" : "false"}>
      <div className={styles.headerInner}>
        <Link href={homeHref} className={styles.brand} aria-label="Falcore home" onClick={close}>
          falcore
        </Link>
        <nav className={styles.headerLinks} aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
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
      <div id={panelId} className={styles.menuPanel} hidden={!open}>
        <div className={styles.menuInner}>
          <nav className={styles.menuLinks} aria-label="Mobile">
            {[...links, { href: "/contact", label: "Contact" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                onClick={close}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className={styles.menuActions}>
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
