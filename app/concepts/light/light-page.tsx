import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp02Icon,
  Calendar03Icon,
  ChartLineData01Icon,
  Clock01Icon,
  File01Icon,
  Folder01Icon,
  Invoice01Icon,
  LockIcon,
  Note01Icon,
  SparklesIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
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
import { ButtonLink } from "@/components/site-light";
import { EnablementMap } from "./components/enablement-map";
import { AppPreview } from "./components/app-preview";
import { AutomationOrbit } from "./components/automation-orbit";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import { LiveSystem } from "./live-system";
import { ServiceNav } from "./service-nav";
import { SitePreview } from "./site-preview";
import styles from "./light.module.css";

type Styles = Record<string, string>;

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
};

type Beat = {
  slug: string;
  soft: string;
  cells: { title: string; soft: string; mini: (styles: Styles) => ReactNode }[];
};

const BEATS: Beat[] = [
  {
    slug: "ai-enablement",
    soft: "I map how every department works, then rebuild it with AI.",
    cells: [
      { title: "Every process mapped first.", soft: "Your SOPs written down before anything changes.", mini: sopMini },
      { title: "AI takes the busywork.", soft: "Your team keeps the judgment calls.", mini: promptMini },
    ],
  },
  {
    slug: "systems-automations",
    soft: "Your tools connected, so information moves on its own.",
    cells: [
      { title: "Every lead gets a reply in minutes.", soft: "Even at 2 AM, even on weekends.", mini: replyMini },
      { title: "No lead goes cold.", soft: "Follow-ups keep going until someone answers.", mini: followMini },
    ],
  },
  {
    slug: "web-design",
    soft: "Websites designed around your brand, built to turn visits into inquiries.",
    cells: [
      { title: "Built to bring in inquiries.", soft: "Every page leads to a call or a booking.", mini: inquiryMini },
      { title: "Edit it yourself.", soft: "Change text and photos without calling a developer.", mini: phoneMini },
    ],
  },
  {
    slug: "custom-web-applications",
    soft: "Portals, dashboards and booking systems built around how you run.",
    cells: [
      { title: "One system instead of a dozen tools.", soft: "One system saved $30,000 a year in subscriptions.", mini: sidebarMini },
      { title: "Your clients log in too.", soft: "Projects, files and invoices in one portal.", mini: portalMini },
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

const WORK_ORDER = ["diamaria", "sanaa", "timeless-touch", "xma", "convoflow"];

const STEP_LINES = ["Free, 30 minutes.", "Scope and cost agreed.", "See it as it’s built.", "Your accounts, your code.", "Fixes as you grow."];

const INTEGRATIONS: { icon: BrandName; label: string }[] = [
  { icon: "gmail", label: "Gmail" },
  { icon: "whatsapp", label: "WhatsApp" },
  { icon: "hubspot", label: "HubSpot" },
  { icon: "stripe", label: "Stripe" },
  { icon: "calendar", label: "Google Calendar" },
  { icon: "sheets", label: "Google Sheets" },
  { icon: "meet", label: "Google Meet" },
  { icon: "calendly", label: "Calendly" },
  { icon: "quickbooks", label: "QuickBooks" },
];

function sopMini(styles: Styles) {
  return (
    <div className={styles.miniCard}>
      <span className={styles.miniCardRow}>
        <span className={styles.miniIconTile}>
          <HugeiconsIcon icon={Note01Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.miniCardText}>
          <b>Month-end close</b>
          <i>Finance · 12 steps</i>
        </span>
        <span className={`${styles.miniPill} ${styles.miniPillGreen}`}>Mapped</span>
      </span>
      <ol className={styles.miniSteps}>
        {[
          ["Export the bank statement", false],
          ["Match payments to invoices", true],
          ["Chase missing receipts", true],
        ].map(([text, ai], index) => (
          <li key={String(text)}>
            <i>{index + 1}</i>
            {text}
            {ai ? (
              <b>
                <HugeiconsIcon icon={SparklesIcon} size={11} strokeWidth={2} />
                AI
              </b>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function promptMini(styles: Styles) {
  return (
    <div className={styles.miniPrompt}>
      <span className={styles.miniPromptText}>
        Draft this week’s client reports from the CRM<i className={styles.miniCaret} />
      </span>
      <span className={styles.miniPromptRow}>
        <span className={styles.miniTag}>
          <BrandIcon name="hubspot" size={12} />
          HubSpot
        </span>
        <span className={styles.miniSend}>
          <HugeiconsIcon icon={ArrowUp02Icon} size={13} strokeWidth={2.2} />
        </span>
      </span>
    </div>
  );
}

function replyMini(styles: Styles) {
  return (
    <div className={styles.miniStack}>
      <span className={styles.miniInbound}>
        <span className={styles.miniIconTile}>
          <BrandIcon name="form" size={15} />
        </span>
        <span className={styles.miniCardText}>
          <b>New inquiry</b>
          <i>Dental cleaning · 2:04 AM</i>
        </span>
      </span>
      <span className={styles.miniBubble}>
        <BrandIcon name="whatsapp" size={13} />
        Hi Maya, we have Thursday 9:00 AM open. Shall I book it?
      </span>
      <span className={`${styles.miniPill} ${styles.miniPillGreen} ${styles.miniTimer}`}>
        <HugeiconsIcon icon={Clock01Icon} size={11} strokeWidth={2.2} />
        Replied in 38s
      </span>
    </div>
  );
}

function followMini(styles: Styles) {
  const rows: { icon: BrandName; day: string; text: string; done: boolean }[] = [
    { icon: "gmail", day: "Day 1", text: "Quote emailed", done: true },
    { icon: "whatsapp", day: "Day 3", text: "Friendly nudge", done: true },
    { icon: "hubspot", day: "Day 4", text: "Client replied", done: false },
  ];
  return (
    <div className={styles.miniTimeline}>
      {rows.map((row) => (
        <span key={row.day} className={styles.miniTimelineRow}>
          <span className={styles.miniTimelineIcon}>
            <BrandIcon name={row.icon} size={13} />
          </span>
          <span className={styles.miniTimelineDay}>{row.day}</span>
          <span className={styles.miniTimelineText}>{row.text}</span>
          {row.done ? (
            <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.4} className={styles.miniTimelineTick} />
          ) : (
            <span className={`${styles.miniPill} ${styles.miniPillBlue}`}>Hot lead</span>
          )}
        </span>
      ))}
    </div>
  );
}

function inquiryMini(styles: Styles) {
  return (
    <div className={styles.miniCard}>
      <span className={styles.miniCardRow}>
        <span className={`${styles.miniIconTile} ${styles.miniIconBlue}`}>
          <HugeiconsIcon icon={Calendar03Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.miniCardText}>
          <b>New booking request</b>
          <i>Facial · Sat, 11:00 AM</i>
        </span>
        <time className={styles.miniNow}>now</time>
      </span>
      <span className={styles.miniActions}>
        <b>Confirm</b>
        <i>Reply</i>
      </span>
    </div>
  );
}

function phoneMini(styles: Styles) {
  return (
    <div className={styles.miniPhone}>
      <span className={styles.miniPhoneNotch} />
      <span className={styles.miniPhoneBar}>
        <span className={styles.miniPhoneEdit}>Editing</span>
        <span className={styles.miniPhoneSave}>Publish</span>
      </span>
      <span className={styles.miniPhoneTitle}>
        <mark>Sculpt your life!</mark>
        <i className={styles.miniCaret} />
      </span>
      <span className={styles.miniPhoneLine} />
      <span className={styles.miniPhoneLine} />
      <span className={styles.miniPhoneButton}>Explore treatments</span>
    </div>
  );
}

function sidebarMini(styles: Styles) {
  const rows = [
    { icon: Folder01Icon, label: "Projects", count: "12" },
    { icon: Calendar03Icon, label: "Meetings", count: "3" },
    { icon: ChartLineData01Icon, label: "Sales", count: "8" },
    { icon: UserGroupIcon, label: "Client portal", count: "24" },
  ];
  return (
    <div className={styles.miniSidebar}>
      <span className={styles.miniSidebarHead}>
        <b>R</b>
        Reed Renovations
      </span>
      {rows.map((row, index) => (
        <span key={row.label} className={`${styles.miniSidebarRow} ${index === 0 ? styles.miniSidebarActive : ""}`}>
          <HugeiconsIcon icon={row.icon} size={14} strokeWidth={1.8} />
          {row.label}
          <i>{row.count}</i>
        </span>
      ))}
    </div>
  );
}

function portalMini(styles: Styles) {
  return (
    <div className={styles.miniSheet}>
      <span className={styles.miniSheetHead}>
        <span className={styles.miniAvatar}>DW</span>
        Dana’s portal
      </span>
      <span className={styles.miniSheetRow}>
        <span>
          <HugeiconsIcon icon={Folder01Icon} size={13} strokeWidth={1.8} />
          Kitchen remodel
        </span>
        <span className={`${styles.miniPill} ${styles.miniPillBlue}`}>In progress</span>
      </span>
      <span className={styles.miniSheetRow}>
        <span>
          <HugeiconsIcon icon={Invoice01Icon} size={13} strokeWidth={1.8} />
          Invoice #1042
        </span>
        <span className={`${styles.miniPill} ${styles.miniPillGreen}`}>Paid</span>
      </span>
      <span className={styles.miniSheetRow}>
        <span>
          <HugeiconsIcon icon={File01Icon} size={13} strokeWidth={1.8} />
          Drawings
        </span>
        <span className={styles.miniMuted}>5 files</span>
      </span>
    </div>
  );
}

function stepArtefact(index: number, styles: Styles) {
  switch (index) {
    case 0:
      return (
        <div className={styles.art}>
          <BrandIcon name="calendly" size={14} />
          <span className={styles.artText}>Tue, Mar 10</span>
          <b className={styles.artSlot}>10:00 AM</b>
        </div>
      );
    case 1:
      return (
        <div className={styles.art}>
          <HugeiconsIcon icon={Note01Icon} size={14} strokeWidth={1.8} />
          <span className={styles.artText}>Project plan</span>
          <span className={`${styles.miniPill} ${styles.miniPillGreen}`}>Agreed</span>
        </div>
      );
    case 2:
      return (
        <div className={`${styles.art} ${styles.artColumn}`}>
          <span className={styles.artRow}>
            <span className={styles.artText}>Build 14</span>
            <span className={styles.artReady}>
              <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} />
              Ready
            </span>
          </span>
          <span className={styles.artBuildBar}>
            <u />
          </span>
        </div>
      );
    case 3:
      return (
        <div className={styles.art}>
          <HugeiconsIcon icon={LockIcon} size={13} strokeWidth={2} className={styles.artLock} />
          <span className={styles.artText}>yoursite.com</span>
          <span className={styles.artLiveDot}>
            <i />
            Live
          </span>
        </div>
      );
    default:
      return (
        <div className={styles.art}>
          <span className={styles.miniAvatar}>SM</span>
          <span className={styles.artText}>Page update</span>
          <span className={`${styles.miniPill} ${styles.miniPillGreen}`}>Done</span>
        </div>
      );
  }
}

function beatVisual(slug: string) {
  switch (slug) {
    case "ai-enablement":
      return <EnablementMap />;
    case "systems-automations":
      return <AutomationOrbit />;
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
      return <AppPreview />;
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
          <LiveSystem styles={styles} />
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
            {services.map((beat) => (
              <article key={beat.slug} id={beat.slug} className={styles.beat}>
                <div className={styles.beatHead}>
                  <h3 className={styles.beatTitle}>
                    {beat.title}. <span>{beat.soft}</span>
                  </h3>
                  <ButtonLink href={`/services/${beat.slug}`} variant="text">
                    More on {beat.title}
                  </ButtonLink>
                </div>
                <div
                  className={`${styles.beatPanel} ${
                    beat.slug === "systems-automations" || beat.slug === "ai-enablement" ? styles.beatPanelDots : ""
                  }`}
                >
                  <div
                    className={`${styles.beatVisual} ${
                      beat.slug === "web-design" || beat.slug === "custom-web-applications" ? styles.beatVisualWide : ""
                    }`}
                  >
                    {beatVisual(beat.slug)}
                  </div>
                </div>
                <div className={styles.beatCells}>
                  {beat.cells.map((cell) => (
                    <div key={cell.title} className={styles.beatCell}>
                      <h4 className={styles.cellTitle}>
                        {cell.title} <span>{cell.soft}</span>
                      </h4>
                      <div className={styles.miniStage} aria-hidden>
                        {cell.mini(styles)}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.frame} ${styles.night}`} aria-labelledby="system-title" data-nav-tone="dark">
        <div className={styles.darkInner}>
          <h2 id="system-title" className={styles.statement}>
            Your tools stay. <span>Now they talk to each other.</span>
          </h2>
          <div className={styles.integrationsWrap}>
            <ul className={styles.integrations} aria-label="Tools I connect">
              {INTEGRATIONS.map((tool) => (
                <li key={tool.label} title={tool.label}>
                  <BrandIcon name={tool.icon} size={20} />
                  <span className={styles.srOnly}>{tool.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className={styles.frame}>
        <div className={`${styles.workHead} ${styles.headRow}`}>
          <h2 className={styles.twoTone}>
            Recent work. <span>Websites for real businesses.</span>
          </h2>
          <ButtonLink href="/work" variant="ghost">
            All work
          </ButtonLink>
        </div>
        <div className={styles.workGrid}>
          {work.map((site, index) => {
            const copy = WORK_COPY[site.id] ?? { title: site.title, line: site.summary };
            const large = index < 2;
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
              I learn how your whole business runs, then rebuild it.{" "}
              <span>Every department mapped, then AI, automations and software built in, by one partner instead of four agencies.</span>
            </h2>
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
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <div className={styles.stepArt} aria-hidden>
                  {stepArtefact(index, styles)}
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{STEP_LINES[index] ?? step.description}</p>
              </li>
            ))}
          </ol>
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
