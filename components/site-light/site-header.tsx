import { FalconMark } from "./falcon-mark";
import styles from "./site.module.css";
import type { ReactNode } from "react";
import { SiteHeaderBar } from "./site-header-bar";
import { BOOKING_URL, EMAIL_HREF } from "./site-links";
import { siteNav } from "./site-nav-data";

export function SiteHeader({ homeHref = "/", mark }: { homeHref?: string; mark?: ReactNode }) {
  return (
    <SiteHeaderBar items={siteNav()} homeHref={homeHref} bookingUrl={BOOKING_URL} emailHref={EMAIL_HREF} mark={mark ?? <><FalconMark tone="light" size={26} className={styles.markLight} /><FalconMark tone="dark" size={26} className={styles.markDark} /></>} />
  );
}
