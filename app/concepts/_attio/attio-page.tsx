import Image from "next/image";
import Link from "next/link";
import {
  BOOKING_URL,
  CLIENT_LOGOS,
  CONTACT_EMAIL,
  HEADLINE,
  LEAD,
  PRINCIPLES,
  QUESTIONS,
  SERVICE_SUMMARIES,
  STEPS,
  WORK,
} from "../_lib/concept-content";
import { LiveSystem } from "./live-system";

export type ConceptVariant = "light" | "dark" | "bold";

type AttioPageProps = {
  variant: ConceptVariant;
  fontClassName: string;
  mark: { src: string; width: number; height: number };
  homePath: string;
  styles: Record<string, string>;
};

export function AttioPage({ variant, fontClassName, mark, homePath, styles }: AttioPageProps) {
  return (
    <div className={`${fontClassName} ${styles.page} ${styles[variant]}`}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href={homePath} className={styles.brand}>
            <Image src={mark.src} alt="" width={mark.width} height={mark.height} className={styles.brandMark} />
            <span>Falcore</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Main">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#questions">Questions</a>
          </nav>
          <div className={styles.navActions}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonGhost}>Email me</a>
            <a href={BOOKING_URL} className={styles.buttonSolid}>Book a call</a>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <a href="#about" className={styles.pill}>Based in Dubai, working with the UAE and US</a>
            <h1 className={styles.headline}>{HEADLINE}</h1>
            <p className={styles.lead}>{LEAD}</p>
            <div className={styles.heroActions}>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonGhost}>Email me</a>
              <a href={BOOKING_URL} className={styles.buttonSolid}>Book a free 30-minute call</a>
            </div>
          </div>
          <div className={styles.heroStage}>
            <div className={styles.glow} aria-hidden />
            <LiveSystem styles={styles} />
          </div>
        </section>

        <section className={styles.frame} aria-label="Clients">
          <ul className={styles.logoWall}>
            {CLIENT_LOGOS.map((logo) => (
              <li key={logo.name}>
                <Image
                  src={`/client-logos/on-dark/${logo.name}.png`}
                  alt={logo.name.replace(/-/g, " ")}
                  width={logo.width}
                  height={logo.height}
                  className={styles.clientLogo}
                />
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className={styles.frame}>
          <div className={styles.sectionIntro}>
            <h2 className={styles.twoTone}>
              Four things I build. <span>Each one starts from how your team works today, not from a feature wishlist.</span>
            </h2>
          </div>
          <div className={styles.servicesLayout}>
            <nav className={styles.stickyNav} aria-label="Services">
              <ul>
                {SERVICE_SUMMARIES.map((service) => (
                  <li key={service.slug}>
                    <a href={`#${service.slug}`}>{service.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={styles.serviceStack}>
              {SERVICE_SUMMARIES.map((service) => (
                <article key={service.slug} id={service.slug} className={styles.service}>
                  <h3 className={styles.twoToneSmall}>
                    {service.title}. <span>{service.description}</span>
                  </h3>
                  {service.visual && (
                    <div className={styles.serviceVisual}>
                      <Image
                        src={service.visual.src}
                        alt={service.visual.alt}
                        width={service.visual.width}
                        height={service.visual.height}
                        sizes="(min-width: 64rem) 52rem, 92vw"
                      />
                    </div>
                  )}
                  <div className={styles.exampleRow}>
                    {service.examples.map((example) => (
                      <div key={example.title} className={styles.exampleCell}>
                        <p className={styles.exampleTitle}>{example.title}</p>
                        <p className={styles.exampleText}>{example.description}</p>
                      </div>
                    ))}
                  </div>
                  <ul className={styles.tags}>
                    {service.inclusions.map((inclusion) => (
                      <li key={inclusion}>{inclusion}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className={styles.frame}>
          <div className={styles.sectionIntro}>
            <h2 className={styles.twoTone}>
              Recent websites. <span>Designed and built for businesses in Dubai, Abu Dhabi and beyond.</span>
            </h2>
          </div>
          <div className={styles.workGrid}>
            {WORK.map((site) => (
              <Link key={site.id} href={site.caseStudyPath} className={styles.workCell}>
                <div className={styles.workImage}>
                  <Image src={site.thumbnailUrl} alt="" width={site.width} height={site.height} sizes="(min-width: 64rem) 28rem, 92vw" />
                </div>
                <p className={styles.workTitle}>{site.title}</p>
                <p className={styles.workSummary}>{site.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.frame}>
          <div className={styles.sectionIntro}>
            <h2 className={styles.twoTone}>
              How a project runs. <span>You know the scope, the timeline and the cost before any work starts.</span>
            </h2>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <p className={styles.stepTitle}>{step.title}</p>
                <p className={styles.stepText}>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className={styles.frame}>
          <div className={styles.about}>
            <div className={styles.aboutPortrait}>
              <Image src="/founder-portrait.jpg" alt="Faez Ansari" width={1200} height={1490} sizes="(min-width: 64rem) 22rem, 60vw" />
            </div>
            <div className={styles.aboutBody}>
              <h2 className={styles.twoTone}>
                Faez Ansari. <span>Full-stack developer and AI automation engineer in Dubai, with six years building for agencies and clients.</span>
              </h2>
              <ul className={styles.principles}>
                {PRINCIPLES.map((principle) => (
                  <li key={principle.title}>
                    <p className={styles.principleTitle}>{principle.title}</p>
                    <p className={styles.principleText}>{principle.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="questions" className={styles.frame}>
          <div className={styles.faq}>
            <h2 className={styles.twoTone}>
              Questions. <span>The ones people ask on the first call.</span>
            </h2>
            <div>
              {QUESTIONS.map((item) => (
                <details key={item.question} className={styles.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.frame} ${styles.closing}`}>
          <div className={styles.glowClosing} aria-hidden />
          <h2 className={styles.closingTitle}>
            Tell me what’s slowing your team down. <span>The first call is 30 minutes and free.</span>
          </h2>
          <div className={styles.heroActions}>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonGhost}>Email me</a>
            <a href={BOOKING_URL} className={styles.buttonSolid}>Book a free 30-minute call</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href={homePath} className={styles.brand}>
            <Image src={mark.src} alt="" width={mark.width} height={mark.height} className={styles.brandMark} />
            <span>Falcore</span>
          </Link>
          <p>Websites, custom apps and AI automations. Dubai, for the UAE and US.</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}
