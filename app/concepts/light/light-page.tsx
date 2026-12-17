import Image from "next/image";
import Link from "next/link";
import {
  BOOKING_URL,
  CLIENT_LOGOS,
  CONTACT_EMAIL,
  HEADLINE,
  QUESTIONS,
  SERVICE_SUMMARIES,
  STEPS,
  WORK,
} from "../_lib/concept-content";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Calendar03Icon,
  CustomerSupportIcon,
  DashboardSquare01Icon,
  FlowConnectionIcon,
  Invoice01Icon,
  Login01Icon,
  PencilEdit02Icon,
  Tag01Icon,
  WorkflowSquare03Icon,
} from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/site-light";
import {
  ConnectedTiles,
  IllustrationStage,
  IsoBlocks,
  Spot,
  ToolArcs,
  type SpotName,
  type ToolLink,
} from "@/components/illustrations";
import { ProcessStrip } from "./components/process-strip";
import type { BrandName } from "@/components/site-light/brand-icon";
import { LiveSystem } from "./live-system";
import { ServiceNav } from "./service-nav";
import { SitePreview } from "./site-preview";
import { EnablementMap } from "./components/enablement-map";
import { APP_MODULES, SYSTEM_TOOLS } from "@/app/services/_components/service-art";
import { CaseUi } from "@/app/work/_light/case-ui";
import styles from "./light.module.css";

const LOGO_DISPLAY: Record<string, { label: string; height: number }> = {
  diamaria: { label: "Dia Maria", height: 1.25 },
  xma: { label: "XMA", height: 1.5 },
  convoflow: { label: "ConvoFlow", height: 1.875 },
  corpofino: { label: "Corpofino", height: 1.25 },
  "timeless-touch": { label: "Timeless Touch Ceramics", height: 2.125 },
  sanaa: { label: "Sanaa Ouahmane", height: 1.875 },
  "gulf-epco": { label: "Gulf EPCO", height: 1.75 },
  kingdomcapital: { label: "Kingdom Capital", height: 2.375 },
  rossovivo: { label: "Rossovivo", height: 2.375 },
  wyzrent: { label: "Wyzrent", height: 1.25 },
  floarea: { label: "Floarea", height: 1.75 },
};

type BeatCell = { title: string; soft: string; spot?: SpotName; icon?: IconSvgElement };

type Beat = {
  slug: string;
  soft: string;
  layout: "cells" | "split" | "strip";
  cells: BeatCell[];
};

const BEATS: Beat[] = [
  {
    slug: "ai-enablement",
    soft: "I map how every department works, then rebuild it with AI.",
    layout: "cells",
    cells: [
      { title: "Every process mapped first.", soft: "Your SOPs written down before anything changes.", spot: "sop" },
      { title: "AI takes the busywork.", soft: "Your team keeps the judgment calls.", spot: "approval" },
    ],
  },
  {
    slug: "systems-automations",
    soft: "Your tools connected, so information moves on its own.",
    layout: "cells",
    cells: [
      { title: "Every lead gets a reply in minutes.", soft: "Even at 2\u00a0AM, even on weekends.", spot: "reply" },
      { title: "No lead goes cold.", soft: "Follow-ups keep going until someone answers.", spot: "follow" },
    ],
  },
  {
    slug: "web-design",
    soft: "Websites designed around your brand, built to turn visits into inquiries.",
    layout: "split",
    cells: [
      { title: "Built to bring in inquiries.", soft: "Every page leads to a call or a booking.", icon: Calendar03Icon },
      { title: "Edit it yourself.", soft: "Change text and photos without calling a developer.", icon: PencilEdit02Icon },
    ],
  },
  {
    slug: "custom-web-applications",
    soft: "Portals, dashboards and booking systems built around how you run.",
    layout: "strip",
    cells: [
      { title: "One system instead of a dozen tools.", soft: "Launchpad replaced an agency’s rented software and saves $30,000 a year.", icon: DashboardSquare01Icon },
      { title: "Your clients log in too.", soft: "Projects, files and invoices in one portal.", icon: Login01Icon },
    ],
  },
];

const WORK_COPY: Record<string, { title: string; line: string }> = {
  "timeless-touch": { title: "Timeless Touch Ceramics", line: "Porcelain surfaces maker" },
  sanaa: { title: "Sanaa Ouahmane", line: "Author site for Inner Armor" },
  xma: { title: "XMA Media", line: "AI video and ads" },
  convoflow: { title: "ConvoFlow", line: "AI lead booking" },
  diamaria: { title: "Dia Maria", line: "Diamond jewelry" },
};

const WORK_ORDER = ["diamaria", "sanaa", "timeless-touch", "convoflow"];

const STEP_LINES = ["30 minutes, on US hours.", "Scope and cost agreed.", "See it as it’s built.", "Live for your customers.", "Fixes as you grow."];

const DEPARTMENTS: { icon: IconSvgElement; title: string; line: string }[] = [
  { icon: Tag01Icon, title: "Sales", line: "Quotes drafted from your price list." },
  { icon: Invoice01Icon, title: "Finance", line: "Payments matched to their invoices." },
  { icon: WorkflowSquare03Icon, title: "Operations", line: "Vendor invoices checked against your SOPs." },
  { icon: CustomerSupportIcon, title: "Support", line: "Replies drafted from your help docs." },
];

const COMPACT_TOOLS: BrandName[] = ["gmail", "hubspot", "stripe", "calendar", "quickbooks"];

const COMPACT_LINKS: ToolLink[] = [
  [0, 1, true],
  [1, 2],
  [2, 4, true],
  [3, 1, true],
  [0, 4],
  [1, 3],
  [2, 0],
];

const INTEGRATIONS: { icon: BrandName; label: string; short: string }[] = [
  { icon: "gmail", label: "Gmail", short: "Gmail" },
  { icon: "sms", label: "SMS", short: "SMS" },
  { icon: "hubspot", label: "HubSpot", short: "HubSpot" },
  { icon: "stripe", label: "Stripe", short: "Stripe" },
  { icon: "calendar", label: "Google Calendar", short: "Calendar" },
  { icon: "sheets", label: "Google Sheets", short: "Sheets" },
  { icon: "meet", label: "Google Meet", short: "Meet" },
  { icon: "calendly", label: "Calendly", short: "Calendly" },
  { icon: "quickbooks", label: "QuickBooks", short: "QuickBooks" },
];

const COMPACT_LABELS = ["Gmail", "HubSpot", "Stripe", "Calendar", "QuickBooks"];

function beatVisual(slug: string) {
  switch (slug) {
    case "ai-enablement":
      return <EnablementMap />;
    case "systems-automations":
      return (
        <ConnectedTiles
          items={SYSTEM_TOOLS}
          mark={<HugeiconsIcon icon={FlowConnectionIcon} strokeWidth={1.5} />}
          hubLabel="Your workflow"
          className={styles.beatTiles}
        />
      );
    case "web-design":
      return (
        <SitePreview
          src="/work/corpofino/home-hero-en-desktop.webp"
          width={2880}
          height={1800}
          host="corpofino.com"
        />
      );
    default:
      return <IsoBlocks blocks={APP_MODULES} className={styles.beatIso} />;
  }
}

export function LightPage() {
  const services = BEATS.map((beat) => ({
    ...beat,
    title: SERVICE_SUMMARIES.find((service) => service.slug === beat.slug)?.title ?? beat.slug,
  }));
  const work = WORK_ORDER.map((id) => WORK.find((site) => site.id === id)).filter(
    (site): site is (typeof WORK)[number] => site !== undefined
  );

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <a href="#ai-enablement" className={styles.heroPill}>
            <i />
            New: AI Enablement for whole teams
          </a>
          <h1 className={styles.headline}>{HEADLINE}</h1>
          <p className={styles.lead}>
            I map how your business runs, then rebuild it with AI, automations, custom software and websites.
          </p>
          <div className={styles.heroActions}>
            <a href={BOOKING_URL} className={styles.buttonSolid}>Book a call</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonGhost}>Email me</a>
          </div>
        </div>
        <div className={styles.heroBand}>
          <LiveSystem />
        </div>
      </section>

      <section className={`${styles.frame} ${styles.soft}`} aria-label="Clients">
        <p className={styles.wallLabel}>Trusted by businesses I have built for</p>
        <ul className={styles.logoWall}>
          {CLIENT_LOGOS.map((logo) => {
            const display = LOGO_DISPLAY[logo.name] ?? { label: logo.name, height: 1.75 };
            return (
              <li key={logo.name}>
                <Image
                  src={`/client-logos/on-dark/${logo.name}.png`}
                  alt={display.label}
                  width={logo.width}
                  height={logo.height}
                  className={styles.clientLogo}
                  style={{ height: `${display.height}rem` }}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <section id="services" className={styles.frame}>
        <div className={`${styles.sectionHead} ${styles.headRow}`}>
          <h2 className={styles.twoTone}>
            Four things I build. <span>Pick one, or combine them into one system.</span>
          </h2>
          <ButtonLink href="/services" variant="ghost">
            All services
          </ButtonLink>
        </div>
        <div className={styles.platform}>
          <aside className={styles.indexCol}>
            <ServiceNav items={services.map((s) => ({ slug: s.slug, title: s.title }))} className={styles.serviceIndex} />
          </aside>
          <div className={styles.beats}>
            {services.map((beat) => {
              const panel = (
                <div
                  className={`${styles.beatPanel} ${
                    beat.slug === "systems-automations" || beat.slug === "ai-enablement" ? styles.beatPanelDots : ""
                  }`}
                  data-il-host
                >
                  <div className={`${styles.beatVisual} ${beat.layout === "strip" ? styles.beatVisualWide : ""}`}>
                    {beatVisual(beat.slug)}
                  </div>
                </div>
              );
              const list = (
                <ul className={styles.beatList}>
                  {beat.cells.map((cell) => (
                    <li key={cell.title} className={styles.beatItem}>
                      {cell.icon ? (
                        <HugeiconsIcon icon={cell.icon} size={20} strokeWidth={1.5} className={styles.beatItemIcon} aria-hidden />
                      ) : null}
                      <h4 className={styles.cellTitle}>
                        {cell.title} <span>{cell.soft}</span>
                      </h4>
                    </li>
                  ))}
                </ul>
              );
              return (
                <article key={beat.slug} id={beat.slug} className={styles.beat}>
                  <div className={styles.beatHead}>
                    <h3 className={styles.beatTitle}>
                      {beat.title}. <span>{beat.soft}</span>
                    </h3>
                    <ButtonLink href={`/services/${beat.slug}`} variant="text">
                      More on {beat.title}
                    </ButtonLink>
                  </div>
                  {beat.layout === "split" ? (
                    <div className={styles.beatSplit}>
                      {panel}
                      {list}
                    </div>
                  ) : (
                    <>
                      {panel}
                      {beat.layout === "strip" ? (
                        list
                      ) : (
                        <div className={styles.beatCells}>
                          {beat.cells.map((cell) => (
                            <div key={cell.title} className={styles.beatCell} data-il-host>
                              <IllustrationStage tone="white" dots={false} padding="1.5rem 2rem" className={styles.spotStage}>
                                {cell.spot ? <Spot name={cell.spot} /> : null}
                              </IllustrationStage>
                              <h4 className={`${styles.cellTitle} ${styles.cellBody}`}>
                                {cell.title} <span>{cell.soft}</span>
                              </h4>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.night}`} aria-labelledby="system-title" data-nav-tone="dark">
        <div className={styles.darkInner}>
          <h2 id="system-title" className={styles.statement}>
            Your tools stay. <span>Now they talk to each other.</span>
          </h2>
          <div className={styles.arcs}>
            <ToolArcs
              items={INTEGRATIONS.map((tool) => tool.icon)}
              labels={INTEGRATIONS.map((tool) => tool.short)}
              className={styles.arcsWide}
            />
            <ToolArcs items={COMPACT_TOOLS} labels={COMPACT_LABELS} links={COMPACT_LINKS} className={styles.arcsCompact} />
            <p className={styles.srOnly}>
              Works with the tools you already use: {INTEGRATIONS.map((tool) => tool.label).join(", ")}.
            </p>
          </div>
          <ul className={styles.departments}>
            {DEPARTMENTS.map((item) => (
              <li key={item.title} className={styles.department}>
                <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.5} className={styles.departmentIcon} aria-hidden />
                <h3 className={styles.departmentTitle}>{item.title}</h3>
                <p className={styles.departmentLine}>{item.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className={styles.frame}>
        <div className={`${styles.workHead} ${styles.headRow}`}>
          <h2 className={styles.twoTone}>
            Recent work. <span>Software, automations and websites for real businesses.</span>
          </h2>
          <ButtonLink href="/work" variant="ghost">
            All work
          </ButtonLink>
        </div>
        <div className={styles.workGrid}>
          <Link href="/work/company-operating-system" className={`${styles.workCell} ${styles.workCellLarge}`}>
            <div className={styles.workImage}>
              <CaseUi name="answer" className={styles.workUi} />
            </div>
            <p className={styles.workTitle}>
              Launchpad <span>$30,000 a year saved in software subscriptions</span>
            </p>
          </Link>
          {work.map((site, index) => {
            const copy = WORK_COPY[site.id] ?? { title: site.title, line: site.summary };
            const large = index < 1;
            return (
              <Link
                key={site.id}
                href={site.caseStudyPath}
                className={`${styles.workCell} ${large ? styles.workCellLarge : ""}`}
              >
                <div className={styles.workImage}>
                  <Image
                    src={site.thumbnailUrl}
                    alt=""
                    width={site.width}
                    height={site.height}
                    sizes={large ? "(min-width: 64rem) 34rem, 92vw" : "(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 92vw"}
                  />
                </div>
                <p className={styles.workTitle}>
                  {copy.title} <span>{copy.line}</span>
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="about" className={styles.frame} aria-labelledby="about-title">
        <div className={styles.about}>
          <div className={styles.aboutPortrait}>
            <div className={styles.aboutPhoto}>
              <Image
                src="/concepts/portrait-founder-v3.jpg"
                alt="Faez Ansari, founder of Falcore"
                fill
                sizes="(min-width: 64rem) 33rem, 100vw"
                className={styles.aboutImage}
              />
            </div>
          </div>
          <div className={styles.aboutText}>
            <h2 id="about-title" className={styles.aboutStatement}>
              I learn how your whole business runs. <span>Then I rebuild it.</span>
            </h2>
            <p className={styles.aboutBody}>
              Every department mapped, then AI, automations and software built in, by one partner instead of four agencies.
            </p>
            <p className={styles.aboutMeta}>
              <b>Faez Ansari</b>
              <span aria-hidden> · </span>
              Works US hours, ET to PT
            </p>
            <div>
              <ButtonLink href="/about" variant="ghost">
                More about me
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.soft}`} aria-labelledby="process-title">
        <div className={styles.process}>
          <h2 id="process-title" className={`${styles.twoTone} ${styles.processTitle}`}>
            How a project runs. <span>Cost agreed first.</span>
          </h2>
          <ProcessStrip
            steps={STEPS.map((step, index) => ({ title: step.title, text: STEP_LINES[index] ?? step.description }))}
          />
        </div>
      </section>

      <section id="questions" className={styles.frame}>
        <div className={styles.faq}>
          <div className={styles.faqIntro}>
            <h2 className={styles.twoTone}>
              Questions. <span>The ones people ask on the first call.</span>
            </h2>
          </div>
          <div className={styles.faqList}>
            {QUESTIONS.map((item) => (
              <details key={item.question} className={styles.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.frame}>
        <div className={styles.closing}>
          <h2 className={styles.closingTitle}>
            Tell me what’s slowing your team down.
          </h2>
          <div className={styles.heroActions}>
            <a href={BOOKING_URL} className={styles.buttonSolid}>Book a call</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.buttonGhost}>Email me</a>
          </div>
        </div>
      </section>
    </div>
  );
}
