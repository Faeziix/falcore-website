import Image from "next/image";
import { IllustrationStage, Orbit, Spot, type SpotName } from "@/components/illustrations";
import { ButtonLink, ContactActions, Frame, SectionHead, TwoTone, siteStyles } from "@/components/site-light";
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
        <IllustrationStage tone="white" aspect="16 / 10" padding="1rem" className={styles.storyArt}>
          <Orbit
            chips={[{ label: "Sales", ai: true }, { label: "Operations" }, { label: "Finance", ai: true }, { label: "Support" }, { label: "Marketing" }]}
            centerLabel="Your AI layer"
            className={styles.storyOrbit}
          />
        </IllustrationStage>
      </div>
    </Frame>
  );
}

const VALUE_SPOTS: Partial<Record<WorkingPrincipleIconName, SpotName>> = {
  writtenPlan: "plan",
  yourProcess: "sop",
  ownership: "merge",
};

export function AboutValues() {
  const values = WORKING_PRINCIPLES.filter((principle) => VALUE_SPOTS[principle.icon]);
  return (
    <Frame tone="soft" aria-labelledby="values-title">
      <SectionHead id="values-title" title="How I work." soft="The same on every project." align="center" />
      <ul className={styles.values}>
        {values.map((value) => {
          const spot = VALUE_SPOTS[value.icon];
          return (
            <li key={value.icon} className={styles.value}>
              <div className={styles.valueStage}>{spot ? <Spot name={spot} /> : null}</div>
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
