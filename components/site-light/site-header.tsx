import { SiteHeaderBar } from "./site-header-bar";
import { BOOKING_URL, EMAIL_HREF, primaryLinks } from "./site-links";

export function SiteHeader({ homeHref = "/" }: { homeHref?: string }) {
  return <SiteHeaderBar links={primaryLinks()} homeHref={homeHref} bookingUrl={BOOKING_URL} emailHref={EMAIL_HREF} />;
}
