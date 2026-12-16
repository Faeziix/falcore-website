import type { ReactNode } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon,
  CustomerSupportIcon,
  Megaphone01Icon,
  Money03Icon,
  Note01Icon,
  Settings02Icon,
  SparklesIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { ButtonLink, ContactActions, Frame, SectionHead, TwoTone, cx, siteStyles } from "@/components/site-light";
import { CLIENT_LOGOS } from "@/lib/data/client-logos";
import { FOUNDER_NAME } from "@/lib/site-config";
import { ABOUT_LEAD, WORKING_PRINCIPLES, type WorkingPrincipleIconName } from "../_lib/about-content";
import styles from "./about.module.css";

const LOGO_HEIGHT_REM: Record<string, number> = {
  diamaria: 1.125,
  xma: 1.375,
  convoflow: 1.625,
  "timeless-touch": 1.75,
  sanaa: 1.625,
  corpofino: 1.125,
  "gulf-epco": 1.5,
  "dream-drives": 2.5,
  kingdomcapital: 2,
  floarea: 1.5,
  rossovivo: 2,
  licorne: 1.5,
  nailoring: 1.25,
  "roote-bloom": 2,
  dxtreme: 1.5,
  "4matic-car-rental": 1.625,
  "mega-care": 1.75,
  wyzrent: 1,
};

const ROSTER = [
  { icon: Briefcase01Icon, role: "Sales", sops: 6, state: "Rebuilt with AI", done: true },
  { icon: Money03Icon, role: "Finance", sops: 5, state: "Rebuilt with AI", done: true },
  { icon: Settings02Icon, role: "Operations", sops: 7, state: "In progress", done: false },
  { icon: CustomerSupportIcon, role: "Support", sops: 4, state: "Mapped", done: false },
  { icon: Megaphone01Icon, role: "Marketing", sops: 3, state: "Mapped", done: false },
];

export function AboutHero() {
  return (
    <Frame flush className={styles.hero}>
      <div className={styles.heroText}>
        <TwoTone as="h1" size="display" soft="I build the systems your business runs on.">
          {`${FOUNDER_NAME}.`}
        </TwoTone>
        <p className={siteStyles.lead}>{ABOUT_LEAD}</p>
        <ContactActions className={styles.heroActions} />
      </div>
      <div className={styles.heroPortrait}>
        <div className={styles.photo}>
          <Image
            src="/concepts/portrait-founder-v3.jpg"
            alt={`${FOUNDER_NAME}, founder of Falcore`}
            fill
            preload
            sizes="(min-width: 64rem) 30rem, (min-width: 48rem) 45vw, 100vw"
            className={styles.photoImage}
          />
        </div>
        <p className={styles.caption}>
          <b>{FOUNDER_NAME}</b>
          <span>Founder, developer and AI automation engineer</span>
        </p>
      </div>
    </Frame>
  );
}

export function AboutStory() {
  return (
    <Frame aria-labelledby="story-title">
      <div className={styles.story}>
        <div className={styles.storyText}>
          <TwoTone id="story-title" size="large" soft="Then I rebuild it.">
            I learn how your whole business runs.
          </TwoTone>
          <p className={siteStyles.lead}>
            Every department mapped, then AI, automations and software built in, by one partner instead of four agencies.
          </p>
        </div>
        <div className={styles.rosterStage} aria-hidden>
          <div className={styles.roster}>
            <div className={styles.rosterHead}>
              <b>Departments</b>
              <span className={styles.pill}>25 SOPs mapped</span>
            </div>
            <ul>
              {ROSTER.map((row) => (
                <li key={row.role}>
                  <span className={styles.rosterIcon}>
                    <HugeiconsIcon icon={row.icon} size={15} strokeWidth={1.8} />
                  </span>
                  <span className={styles.rosterRole}>
                    {row.role}
                    <i className={styles.rosterMeta}>{row.sops} SOPs</i>
                  </span>
                  <span className={cx(styles.pill, row.done && styles.pillGreen)}>{row.state}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function planMini() {
  return (
    <div className={styles.card}>
      <div className={styles.cardRow}>
        <span className={styles.iconTile}>
          <HugeiconsIcon icon={Note01Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>Project plan</b>
          <i>Signed off before work starts</i>
        </span>
      </div>
      <ul className={styles.checks}>
        {["Scope", "Timeline", "Cost"].map((item) => (
          <li key={item}>
            {item}
            <span className={cx(styles.pill, styles.pillGreen)}>
              <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.4} />
              Agreed
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function processMini() {
  const steps: [string, boolean][] = [
    ["Site visit", false],
    ["Measure and price the job", true],
    ["Send the quote", true],
  ];
  return (
    <div className={styles.card}>
      <div className={styles.cardRow}>
        <span className={cx(styles.iconTile, styles.iconTileBlue)}>
          <HugeiconsIcon icon={Settings02Icon} size={15} strokeWidth={1.8} />
        </span>
        <span className={styles.cardText}>
          <b>How you quote a job</b>
          <i>Mapped from your team</i>
        </span>
      </div>
      <ol className={styles.steps}>
        {steps.map(([text, ai], index) => (
          <li key={text}>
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

function spendMini() {
  const rows = [
    { icon: Briefcase01Icon, name: "Project management" },
    { icon: Note01Icon, name: "Meeting notes" },
    { icon: CustomerSupportIcon, name: "Sales inbox" },
  ];
  return (
    <div className={styles.card}>
      <div className={styles.cardRow}>
        <span className={styles.cardText}>
          <b>$30,000 a year</b>
          <i>Saved in software subscriptions</i>
        </span>
      </div>
      <ul className={styles.accounts}>
        {rows.map((row) => (
          <li key={row.name}>
            <span className={styles.iconTile}>
              <HugeiconsIcon icon={row.icon} size={14} strokeWidth={1.8} />
            </span>
            <span className={styles.accountName}>{row.name}</span>
            <span className={cx(styles.pill, styles.pillGreen)}>In Launchpad</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const VALUE_MINIS: Partial<Record<WorkingPrincipleIconName, () => ReactNode>> = {
  writtenPlan: planMini,
  yourProcess: processMini,
  ownership: spendMini,
};

export function AboutValues() {
  const values = WORKING_PRINCIPLES.filter((principle) => VALUE_MINIS[principle.icon]);
  return (
    <Frame tone="soft" aria-labelledby="values-title">
      <SectionHead id="values-title" title="How I work." soft="The same on every project." align="center" />
      <ul className={styles.values}>
        {values.map((value) => {
          const mini = VALUE_MINIS[value.icon];
          return (
            <li key={value.icon} className={styles.value}>
              <div className={styles.valueStage} aria-hidden>
                {mini ? mini() : null}
              </div>
              <h3 className={styles.valueTitle}>
                {value.title}. <span>{value.description}</span>
              </h3>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

export function AboutClients() {
  return (
    <Frame tone="dark" aria-labelledby="clients-title">
      <div className={styles.clients}>
        <div className={styles.clientsHead}>
          <TwoTone id="clients-title" soft="From jewelry brands to car rental companies.">
            Businesses I’ve built for.
          </TwoTone>
          <ButtonLink href="/work" variant="ghost">
            See the work
          </ButtonLink>
        </div>
        <ul className={styles.logoWall}>
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.slug}>
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                sizes="10rem"
                className={styles.logo}
                style={{ height: `${LOGO_HEIGHT_REM[logo.slug] ?? 1.5}rem` }}
              />
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
