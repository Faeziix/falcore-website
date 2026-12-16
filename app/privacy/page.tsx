import type { Metadata } from "next";
import { CONTACT_EMAIL, EMAIL_HREF, Frame, PageHero, SiteShell } from "@/components/site-light";
import { STATIC_PAGE_DATES } from "@/lib/data/page-dates";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { PolicySection } from "./_components/policy-section";
import styles from "./_components/privacy.module.css";

const PRIVACY_DESCRIPTION =
  "Falcore privacy policy: what I collect when you book a call or email me, how page views are counted without cookies, and how to have your data deleted.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: "/privacy" },
  ...buildSocialShareMetadata({
    title: "Privacy Policy | Falcore",
    description: PRIVACY_DESCRIPTION,
    path: "/privacy",
    image: generatedShareCard("privacy", "Falcore privacy policy: what I collect and how to have it deleted"),
  }),
};

const SECTIONS = [
  { id: "who-i-am", label: "Who I am" },
  { id: "information-you-give-me", label: "Information you give me" },
  { id: "site-visits", label: "When you visit this site" },
  { id: "cookies", label: "Cookies" },
  { id: "how-i-use-it", label: "How I use your information" },
  { id: "third-parties", label: "Third-party services" },
  { id: "your-choices", label: "Your choices" },
  { id: "retention", label: "Data retention" },
  { id: "contact", label: "Contact" },
] as const;

const SUMMARY = [
  { title: "No tracking cookies", body: "Page views are counted without cookies or identifying you." },
  { title: "Nothing sold or shared", body: "Your details are only used to reply to you and do the work." },
  { title: "Deleted on request", body: "Email me and I’ll remove what I hold about you." },
];

const updatedOn = STATIC_PAGE_DATES.privacy.updatedOn;
const updatedLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${updatedOn}T00:00:00Z`));

function sectionLabel(id: (typeof SECTIONS)[number]["id"]) {
  return SECTIONS.find((section) => section.id === id)?.label ?? id;
}

function ContactEmailLink() {
  return (
    <a href={EMAIL_HREF} className={styles.inlineLink}>
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero
        title="Privacy policy."
        soft="What I collect, why, and how to have it deleted."
        lead={
          <>
            Last updated <time dateTime={updatedOn}>{updatedLabel}</time>
          </>
        }
        actions={false}
      />

      <Frame tone="soft" aria-label="The short version">
        <ul className={styles.summary}>
          {SUMMARY.map((item) => (
            <li key={item.title} className={styles.summaryItem}>
              <span className={styles.summaryCheck} aria-hidden>
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className={styles.summaryTitle}>{item.title}</p>
              <p className={styles.summaryBody}>{item.body}</p>
            </li>
          ))}
        </ul>
      </Frame>

      <Frame aria-label="Policy">
        <div className={styles.layout}>
          <nav aria-label="On this page" className={styles.toc}>
            <p className={styles.tocHeading}>On this page</p>
            <ol className={styles.tocList}>
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.policy}>
            <PolicySection id="who-i-am" heading={sectionLabel("who-i-am")}>
              <p>
                Falcore is my freelance practice, run by me, Faez Ansari, from Dubai. I am responsible for the data
                described here. You can reach me at <ContactEmailLink />.
              </p>
            </PolicySection>

            <PolicySection id="information-you-give-me" heading={sectionLabel("information-you-give-me")}>
              <p>
                When you book a call through my scheduling tool (Calendly), I collect your name, email address and
                anything you add to the booking form. When you email me, I receive your email address and your message.
              </p>
            </PolicySection>

            <PolicySection id="site-visits" heading={sectionLabel("site-visits")}>
              <p>
                I use Vercel Web Analytics to count page views and see which pages are read, where visitors come from
                and what kind of device they use. It sets no cookies and does not identify you.
              </p>
            </PolicySection>

            <PolicySection id="cookies" heading={sectionLabel("cookies")}>
              <p>
                This website does not set tracking cookies. My hosting provider may use essential cookies for
                performance and security.
              </p>
            </PolicySection>

            <PolicySection id="how-i-use-it" heading={sectionLabel("how-i-use-it")}>
              <p>
                I use your information to reply to you, to understand how the website is used, and to deliver the work
                you hire me for. I do not sell, rent or share your personal information.
              </p>
            </PolicySection>

            <PolicySection id="third-parties" heading={sectionLabel("third-parties")}>
              <p>
                This website is hosted on Vercel, which also provides the page view counts. Scheduling is handled by
                Calendly. Each handles data under its own privacy policy.
              </p>
            </PolicySection>

            <PolicySection id="your-choices" heading={sectionLabel("your-choices")}>
              <p>
                You can email me at <ContactEmailLink /> to ask what I hold about you, to correct it, or to have it
                deleted.
              </p>
            </PolicySection>

            <PolicySection id="retention" heading={sectionLabel("retention")}>
              <p>
                I keep your contact information for as long as necessary to provide my services or as required by law,
                and delete it sooner if you ask.
              </p>
            </PolicySection>

            <PolicySection id="contact" heading={sectionLabel("contact")}>
              <p>
                If you have any questions about this privacy policy, email me at <ContactEmailLink />.
              </p>
            </PolicySection>
          </div>
        </div>
      </Frame>
    </SiteShell>
  );
}
