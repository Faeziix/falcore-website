import type { ReactNode } from "react";
import styles from "./site.module.css";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type SiteShellProps = {
  children: ReactNode;
  homeHref?: string;
  className?: string;
};

export function SiteShell({ children, homeHref = "/", className }: SiteShellProps) {
  return (
    <div className={className ? `${styles.root} ${className}` : styles.root}>
      <a href="#content" className={styles.skip}>
        Skip to content
      </a>
      <SiteHeader homeHref={homeHref} />
      <main id="content" className={styles.main}>
        {children}
      </main>
      <SiteFooter homeHref={homeHref} />
    </div>
  );
}
