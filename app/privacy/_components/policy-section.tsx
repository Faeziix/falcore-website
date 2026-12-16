import type { ReactNode } from "react";
import styles from "./privacy.module.css";

export function PolicySection({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={styles.section}>
      <h2 id={`${id}-heading`} className={styles.sectionHeading}>
        {heading}
      </h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}
