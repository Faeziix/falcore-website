import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  CustomerSupportIcon,
  Key01Icon,
  Link01Icon,
  LockIcon,
  PencilEdit02Icon,
  Search01Icon,
  SmartPhone01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { ButtonLink, ClosingCta, Frame, PageHero, TwoTone } from "@/components/site-light";
import { IllustrationStage, MonoBrandGlyph, Spot } from "@/components/illustrations";
import { SERVICES, type Service } from "@/lib/data/services";
import { CASE_STUDIES, caseStudyPath } from "@/app/work/_lib/case-study-index";
import { serviceContent, type GuardIconName } from "../_lib/service-content";
import { servicePath } from "../_lib/service-structured-data";
import { Mini } from "./minis";
import { ServiceArt, ServiceDarkArt } from "./service-art";
import { CaseUi, type CaseUiName } from "@/app/work/_light/case-ui";
import { lightCaseStudy } from "@/app/work/_light/registry";
import styles from "./service-light.module.css";

const GUARD_ICONS: Record<GuardIconName, IconSvgElement> = {
  approve: CheckmarkCircle02Icon,
  source: Link01Icon,
  lock: LockIcon,
  alert: Alert02Icon,
  key: Key01Icon,
  edit: PencilEdit02Icon,
  phone: SmartPhone01Icon,
  search: Search01Icon,
  code: SourceCodeIcon,
  link: Link01Icon,
  support: CustomerSupportIcon,
};

const US_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

type CaseCard = {
  slug: string;
  client: string;
  title: string;
  description: string;
  image?: { src: string; width: number; height: number };
  ui?: CaseUiName;
};

function caseCards(service: Service): CaseCard[] {
  const seen = new Set<string>();
  const cards: CaseCard[] = [];
  for (const example of service.examples) {
    const slug = example.caseStudySlug;
    if (!slug || seen.has(slug)) continue;
    const study = CASE_STUDIES.find((entry) => entry.slug === slug);
    if (!study) continue;
    seen.add(slug);
    cards.push({
      slug,
      client: slug === "company-operating-system" ? "Company operating system" : study.clientName,
      title: example.title,
      description: example.description,
      image: slug === "company-operating-system" ? undefined : (lightCaseStudy(slug)?.card ?? study.coverImage),
      ui: slug === "company-operating-system" ? (service.slug === "systems-automations" ? "meeting" : "answer") : undefined,
    });
  }
  return cards;
}

export function ServiceDetail({ service }: { service: Service }) {
  const content = serviceContent(service.slug);
  const cases = caseCards(service);
  const others = SERVICES.filter((entry) => entry.slug !== service.slug);
  const caseCount = cases.length + (content.extraCase ? 1 : 0);

  return (
    <div className={styles.page}>
      <PageHero
        crumb={{ href: "/services", label: "Services", current: service.title }}
        title={`${service.title}.`}
        soft={content.heroSoft}
        lead={service.lead}
        align="center"
        visual={
          <div className={styles.heroVisual}>
            <ServiceArt slug={service.slug} placement="hero" />
          </div>
        }
      />

      <Frame aria-labelledby="outcomes-title">
        <div className={styles.head}>
          <TwoTone id="outcomes-title" soft={content.outcomesSoft}>
            {content.outcomesTitle}
          </TwoTone>
        </div>
        <ul className={styles.outcomes}>
          {content.outcomes.map((outcome) => (
            <li key={outcome.title} className={styles.outcome}>
              <h3 className={styles.cellTitle}>
                {outcome.title} <span>{outcome.soft}</span>
              </h3>
              {outcome.spot ? (
                <IllustrationStage className={styles.spotStage} padding="0">
                  <Spot name={outcome.spot} />
                </IllustrationStage>
              ) : (
                <Mini name={outcome.mini} />
              )}
            </li>
          ))}
        </ul>
      </Frame>

      <Frame tone="soft" aria-labelledby="steps-title">
        <div className={styles.split}>
          <div className={styles.splitIntro}>
            <TwoTone id="steps-title" soft={content.stepsSoft}>
              {content.stepsTitle}
            </TwoTone>
            <p className={styles.note}>Scope, timeline and cost agreed in writing before any work starts.</p>
          </div>
          <ol className={styles.steps}>
            {content.steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden>
                  {index + 1}
                </span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Frame>

      <Frame tone="dark" aria-labelledby="statement-title">
        <div className={styles.darkInner}>
          <TwoTone id="statement-title" size="large" soft={content.statementSoft} className={styles.statement}>
            {content.statement}
          </TwoTone>
          <div className={styles.darkArt}>
            <ServiceDarkArt slug={service.slug} />
          </div>
          <ul className={styles.guards}>
            {content.guards.map((guard) => (
              <li key={guard.title} className={styles.guard}>
                <span className={styles.guardIcon}>
                  <HugeiconsIcon icon={GUARD_ICONS[guard.icon]} size={18} strokeWidth={1.7} />
                </span>
                <h3 className={styles.guardTitle}>{guard.title}</h3>
                <p className={styles.guardText}>{guard.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.tools}>
            <p className={styles.toolsLabel}>Works with the tools you already use</p>
            <ul className={styles.toolList}>
              {content.tools.map((tool) => (
                <li key={tool.label} title={tool.label}>
                  <MonoBrandGlyph name={tool.icon} size={20} />
                  <span className={styles.srOnly}>{tool.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Frame>

      {caseCount > 0 ? (
        <Frame aria-labelledby="cases-title">
          <div className={`${styles.head} ${styles.headRow}`}>
            <TwoTone id="cases-title" soft={content.casesSoft}>
              {content.casesTitle}
            </TwoTone>
            <ButtonLink href="/work" variant="ghost">
              All work
            </ButtonLink>
          </div>
          <ul className={`${styles.cases} ${caseCount >= 3 ? styles.casesThree : ""}`}>
            {cases.map((card) => (
              <li key={card.slug}>
                <Link href={caseStudyPath(card.slug)} className={styles.case}>
                  <div className={`${styles.caseMedia} ${card.image ? "" : styles.caseMediaPanel}`}>
                    {card.image ? (
                      <Image
                        src={card.image.src}
                        alt=""
                        width={card.image.width}
                        height={card.image.height}
                        sizes={caseCount >= 3 ? "(min-width: 64rem) 23rem, (min-width: 40rem) 45vw, 92vw" : "(min-width: 64rem) 35rem, (min-width: 40rem) 45vw, 92vw"}
                      />
                    ) : card.ui ? (
                      <CaseUi name={card.ui} className={styles.caseUi} />
                    ) : null}
                  </div>
                  <p className={styles.caseClient}>{card.client}</p>
                  <h3 className={styles.caseTitle}>
                    {card.title}. <span>{card.description}</span>
                  </h3>
                </Link>
              </li>
            ))}
            {content.extraCase ? (
              <li>
                <Link href="/work/company-operating-system" className={styles.case}>
                  <div className={`${styles.caseMedia} ${styles.caseMediaPanel} ${styles.caseStat}`}>
                    <span className={styles.caseValue}>{content.extraCase.value}</span>
                    <span className={styles.caseValueLabel}>saved a year in software subscriptions</span>
                  </div>
                  <p className={styles.caseClient}>Creative and growth agency</p>
                  <h3 className={styles.caseTitle}>
                    {content.extraCase.title}. <span>{content.extraCase.text}</span>
                  </h3>
                </Link>
              </li>
            ) : null}
          </ul>
        </Frame>
      ) : null}

      <Frame aria-labelledby="faq-title">
        <div className={styles.faq}>
          <div className={styles.faqIntro}>
            <TwoTone id="faq-title" soft={`About ${service.title}.`}>
              Questions.
            </TwoTone>
          </div>
          <div className={styles.faqList}>
            {service.faqs.map((item) => (
              <details key={item.question} className={styles.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
            <p className={styles.updated}>
              Updated <time dateTime={service.dates.updatedOn}>{US_DATE.format(new Date(`${service.dates.updatedOn}T12:00:00Z`))}</time>
            </p>
          </div>
        </div>
      </Frame>

      <Frame tone="soft" aria-label="Other services">
        <nav className={styles.others} aria-label="Other services">
          <p className={styles.othersLabel}>Other services</p>
          <ul className={styles.othersList}>
            {others.map((entry) => (
              <li key={entry.slug}>
                <Link href={servicePath(entry)} className={styles.otherLink}>
                  <b>{entry.title}</b>
                  <span>{entry.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Frame>

      <ClosingCta />
    </div>
  );
}
