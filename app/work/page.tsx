import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, ClosingCta, Frame, PageHero, SiteShell, TwoTone, cx } from "@/components/site-light";
import { CASE_STUDIES, CASE_STUDY_INDEX_PATH, caseStudyPath } from "./_lib/case-study-index";
import { lightCaseStudy } from "./_light/registry";
import type { LightCaseStudy } from "./_light/types";
import { CaseUi } from "./_light/case-ui";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import { STATIC_PAGE_DATES } from "@/lib/data/page-dates";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { breadcrumbNode, collectionPageNode } from "@/lib/structured-data/page-nodes";
import styles from "./work.module.css";

const WORK_INDEX_TITLE = "Work: Websites, Apps & AI Systems I've Built";

const WORK_INDEX_DESCRIPTION =
  "Case studies of the websites, apps and AI systems I've built, including a company operating system that saves $30,000 a year in software subscriptions.";

export const metadata: Metadata = {
  title: WORK_INDEX_TITLE,
  description: WORK_INDEX_DESCRIPTION,
  alternates: { canonical: CASE_STUDY_INDEX_PATH },
  ...buildSocialShareMetadata({
    title: `${WORK_INDEX_TITLE} | Falcore`,
    description: WORK_INDEX_DESCRIPTION,
    path: CASE_STUDY_INDEX_PATH,
    image: generatedShareCard("work", "Falcore case studies: websites, apps and AI systems, and what they changed"),
  }),
};

const workIndexStructuredData = [
  collectionPageNode(
    {
      path: CASE_STUDY_INDEX_PATH,
      name: WORK_INDEX_TITLE,
      description: WORK_INDEX_DESCRIPTION,
      dates: STATIC_PAGE_DATES.work,
    },
    CASE_STUDIES.map((caseStudy) => ({ name: caseStudy.seoTitle, path: caseStudyPath(caseStudy.slug) }))
  ),
  breadcrumbNode(CASE_STUDY_INDEX_PATH, [{ name: "Work", path: CASE_STUDY_INDEX_PATH }]),
];

const FEATURED = "diamaria";
const PAIR = ["sanaa-ouahmane", "timeless-touch-ceramics"];
const TRIO = ["xma-agency", "convoflow", "corpofino"];
const SOFTWARE = "company-operating-system";

function studies(slugs: string[]) {
  return slugs.map(lightCaseStudy).filter((study): study is LightCaseStudy => Boolean(study));
}

function WorkCard({ study, sizes, large = false }: { study: LightCaseStudy; sizes: string; large?: boolean }) {
  return (
    <Link href={caseStudyPath(study.slug)} className={cx(styles.card, large && styles.cardLarge)}>
      <div className={styles.cardImage}>
        <Image src={study.card.src} alt="" width={study.card.width} height={study.card.height} sizes={sizes} />
      </div>
      <p className={styles.cardLine}>{study.line}</p>
      <h2 className={styles.cardTitle}>{study.name}</h2>
      <p className={styles.cardSoft}>{study.soft}</p>
    </Link>
  );
}

export default function WorkIndexPage() {
  const featured = lightCaseStudy(FEATURED);
  const software = lightCaseStudy(SOFTWARE);

  return (
    <SiteShell>
      <JsonLd nodes={workIndexStructuredData} />
      <PageHero
        title="Work."
        soft="Software, automations and websites for real businesses."
        actions={false}
      />

      {software ? (
        <Frame tone="dark" aria-labelledby="software-title">
          <div className={styles.software}>
            <div className={styles.softwareText}>
              <TwoTone id="software-title" soft="$30,000 a year saved in software subscriptions.">
                Launchpad, a company operating system.
              </TwoTone>
              <p className={styles.softwareBody}>{software.soft}</p>
              <ButtonLink href={caseStudyPath(software.slug)}>Read the case study</ButtonLink>
            </div>
            {software.heroUi ? <CaseUi name={software.heroUi} className={styles.softwareUi} dark /> : null}
          </div>
        </Frame>
      ) : null}

      {featured ? (
        <Frame aria-label={featured.name}>
          <Link href={caseStudyPath(featured.slug)} className={styles.feature}>
            <div className={styles.featureImage}>
              <Image
                src={featured.card.src}
                alt=""
                width={featured.card.width}
                height={featured.card.height}
                sizes="(min-width: 64rem) 42rem, 92vw"
                preload
              />
            </div>
            <div className={styles.featureText}>
              <p className={styles.featureLine}>{featured.line}</p>
              <h2 className={styles.featureName}>{featured.name}</h2>
              <p className={styles.featureSoft}>{featured.soft}</p>
              <span className={styles.featureCta}>Read the case study</span>
            </div>
          </Link>
        </Frame>
      ) : null}

      <Frame tone="soft" aria-label="More websites">
        <div className={styles.pair}>
          {studies(PAIR).map((study) => (
            <WorkCard key={study.slug} study={study} large sizes="(min-width: 64rem) 34rem, 92vw" />
          ))}
        </div>
      </Frame>

      <Frame aria-label="Even more websites">
        <div className={styles.trio}>
          {studies(TRIO).map((study, index) => (
            <WorkCard
              key={study.slug}
              study={study}
              large={index === 0}
              sizes={index === 0 ? "(min-width: 64rem) 38rem, 92vw" : "(min-width: 64rem) 26rem, (min-width: 40rem) 45vw, 92vw"}
            />
          ))}
        </div>
      </Frame>

      <ClosingCta title="Your business could be next." />
    </SiteShell>
  );
}
