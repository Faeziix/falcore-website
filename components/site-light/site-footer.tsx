import { FalconMark } from "./falcon-mark";
import Link from "next/link";
import styles from "./site.module.css";
import { CONTACT_LINKS, companyLinks, isExternalHref, serviceLinks, type SiteLink } from "./site-links";
import { Wordmark } from "./wordmark";

function FooterLink({ link }: { link: SiteLink }) {
  if (isExternalHref(link.href)) return <a href={link.href}>{link.label}</a>;
  return <Link href={link.href}>{link.label}</Link>;
}

function FooterColumn({ title, links }: { title: string; links: SiteLink[] }) {
  return (
    <div className={styles.footerColumn}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <FooterLink link={link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Link href={homeHref} className={styles.brand}>
              <span className={styles.brandMark}>
                <FalconMark size={26} />
              </span>
              <Wordmark height={19} />
            </Link>
            <p className={styles.footerTagline}>AI enablement, automations, websites and custom web apps for US businesses.</p>
          </div>
          <nav className={styles.footerColumns} aria-label="Footer">
            <FooterColumn title="Services" links={serviceLinks()} />
            <FooterColumn title="Company" links={companyLinks()} />
            <FooterColumn title="Get in touch" links={CONTACT_LINKS} />
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Falcore</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
