import type { Metadata } from "next";
import { ButtonLink, Frame, SiteShell, TwoTone, siteStyles } from "@/components/site-light";
import { BOOKING_URL } from "@/lib/site-config";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <Frame flush aria-labelledby="not-found-title">
        <div className={styles.wrap}>
          <TwoTone as="h1" size="display" id="not-found-title" soft="Try the work, or book a call.">
            Page not found.
          </TwoTone>
          <p className={siteStyles.lead}>The link may be old, or the page may have moved.</p>
          <div className={siteStyles.actions}>
            <ButtonLink href="/work">See the work</ButtonLink>
            <ButtonLink href={BOOKING_URL} variant="ghost">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Frame>
    </SiteShell>
  );
}
