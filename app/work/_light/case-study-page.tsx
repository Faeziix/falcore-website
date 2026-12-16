import Image from "next/image";
import Link from "next/link";
import { ClosingCta, Frame, PageHero, SiteShell, TwoTone, cx, siteStyles } from "@/components/site-light";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { getServiceBySlug, type Service } from "@/lib/data/services";
import { CASE_STUDY_INDEX_PATH, caseStudyPath, findCaseStudy, findNextCaseStudy } from "../_lib/case-study-index";
import { caseStudyStructuredDataNodes } from "../_lib/case-study-structured-data";
import { lightCaseStudy } from "./registry";
import { CaseUi } from "./case-ui";
import { ShotView } from "./shot";
import styles from "./case-study.module.css";
import type { GalleryBlock, LightCaseStudy } from "./types";

const WIDE_SIZES = "(min-width: 72rem) 67rem, 92vw";
const SPLIT_SIZES = "(min-width: 64rem) 40rem, 92vw";

function servicesFor(slugs: string[]) {
  return slugs.map((slug) => getServiceBySlug(slug)).filter((service): service is Service => Boolean(service));
}

function hostOf(url?: string) {
  return url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") : undefined;
}

function BlockHead({ block, centered = false }: { block: GalleryBlock; centered?: boolean }) {
  return (
    <div className={cx(styles.blockHead, centered && styles.blockHeadCenter)}>
      <TwoTone soft={block.soft}>{block.title}</TwoTone>
      {block.text && block.kind !== "split" ? <p className={siteStyles.body}>{block.text}</p> : null}
    </div>
  );
}

function GallerySection({ block, host, centered }: { block: GalleryBlock; host?: string; centered: boolean }) {
  if (block.kind === "ui" && !block.wide) {
    return (
      <div className={cx(styles.split, block.reverse && styles.splitReverse)}>
        <div className={styles.splitText}>
          <TwoTone soft={block.soft}>{block.title}</TwoTone>
          <p className={siteStyles.body}>{block.text}</p>
        </div>
        <CaseUi name={block.ui} label={block.title} />
      </div>
    );
  }

  if (block.kind === "split") {
    return (
      <div className={cx(styles.split, block.reverse && styles.splitReverse)}>
        <div className={styles.splitText}>
          <TwoTone soft={block.soft}>{block.title}</TwoTone>
          <p className={siteStyles.body}>{block.text}</p>
        </div>
        <ShotView
          shot={{ host, ...block.shot }}
          sizes={block.shot.frame === "phone" ? "(min-width: 64rem) 20rem, 70vw" : SPLIT_SIZES}
          className={block.shot.frame === "phone" ? styles.splitPhone : undefined}
        />
      </div>
    );
  }

  return (
    <>
      <BlockHead block={block} centered={centered} />
      <div className={styles.blockBody}>
        {block.kind === "ui" ? <CaseUi name={block.ui} label={block.title} /> : null}
        {block.kind === "wide" ? (
          <>
            <ShotView shot={{ host, ...block.shot }} sizes={WIDE_SIZES} className={block.mobile ? styles.wideOnly : undefined} />
            {block.mobile ? (
              <ShotView
                shot={{ host, frame: "phone", ...block.mobile }}
                sizes="(min-width: 40rem) 1px, 72vw"
                className={cx(styles.narrowOnly, (block.mobile.frame ?? "phone") === "phone" && styles.narrowPhone)}
              />
            ) : null}
            {block.caption ? <p className={styles.caption}>{block.caption}</p> : null}
          </>
        ) : null}
        {block.kind === "pair" ? (
          <div className={styles.pair}>
            <ShotView shot={{ host, ...block.desktop }} sizes="(min-width: 64rem) 48rem, 92vw" />
            <ShotView shot={{ frame: "phone", ...block.phone }} sizes="(min-width: 64rem) 16rem, 60vw" className={styles.pairPhone} />
          </div>
        ) : null}
        {block.kind === "row" ? (
          <>
            <div
              className={cx(
                styles.row,
                block.shots.every((shot) => shot.frame === "phone") && styles.rowPhones,
                block.shots.length === 4 && styles.rowFour
              )}
              data-count={block.shots.length}
              {...(block.shots.length === 3 ? { tabIndex: 0, role: "region", "aria-label": block.title } : {})}
            >
              {block.shots.map((shot) => (
                <ShotView
                  key={shot.image.src}
                  shot={{ host, ...shot }}
                  ratio={block.ratio}
                  sizes={`(min-width: 64rem) ${Math.round(66 / block.shots.length)}rem, ${block.shots.length > 2 ? 46 : 92}vw`}
                />
              ))}
            </div>
            {block.caption ? <p className={styles.caption}>{block.caption}</p> : null}
          </>
        ) : null}
      </div>
    </>
  );
}

export function LightCaseStudyPage({ study }: { study: LightCaseStudy }) {
  const summary = findCaseStudy(study.slug);
  const nextSummary = findNextCaseStudy(study.slug);
  const next = lightCaseStudy(nextSummary.slug);
  const services = summary ? servicesFor(summary.serviceSlugs) : [];
  const host = study.host ?? hostOf(summary?.liveUrl);
  const isHeaded = (block: GalleryBlock) => !(block.kind === "split" || (block.kind === "ui" && !block.wide));
  const centeredHeads = study.gallery.map(
    (block, index) => isHeaded(block) && study.gallery.slice(0, index + 1).filter(isHeaded).length % 2 === 0
  );

  return (
    <SiteShell>
      {summary ? <JsonLd nodes={caseStudyStructuredDataNodes(summary)} /> : null}
      <PageHero
        crumb={{ href: CASE_STUDY_INDEX_PATH, label: "Work", current: study.name }}
        title={`${study.name}.`}
        soft={study.soft}
        className={styles.hero}
        actions={
          <dl className={styles.meta}>
            <div>
              <dt>Client</dt>
              <dd>{study.line}</dd>
            </div>
            {services.length ? (
              <div>
                <dt>Services</dt>
                <dd>
                  {services.map((service, index) => (
                    <span key={service.slug}>
                      {index > 0 ? ", " : null}
                      <Link href={`/services/${service.slug}`} className={styles.metaLink}>
                        {service.title}
                      </Link>
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
            {study.result ? (
              <div>
                <dt>Result</dt>
                <dd>{study.result}</dd>
              </div>
            ) : null}
            {summary ? (
              <div>
                <dt>Year</dt>
                <dd>{summary.year}</dd>
              </div>
            ) : null}
            {summary?.liveUrl ? (
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={summary.liveUrl} className={styles.metaLink} target="_blank" rel="noopener">
                    Visit the live site
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        }
        visual={
          study.heroUi ? (
            <CaseUi name={study.heroUi} label={study.hero.alt} className={styles.heroUi} />
          ) : (
          <ShotView
            shot={{ image: study.hero, frame: "browser", host }}
            sizes="(min-width: 72rem) 67rem, 94vw"
            preload
            className={styles.heroShot}
          />
          )
        }
      />

      <Frame aria-label="Project overview">
        <div className={styles.overview}>
          <div className={styles.overviewCell}>
            <h2>Before</h2>
            <p>{study.problem}</p>
          </div>
          <div className={cx(styles.overviewCell, styles.overviewBuilt)}>
            <h2>What I built</h2>
            <p>{study.built}</p>
          </div>
        </div>
      </Frame>

      {study.gallery.map((block, index) => (
        <Frame key={block.title} tone={index % 2 === 0 ? "soft" : "white"} aria-label={block.title}>
          <GallerySection block={block} host={host} centered={centeredHeads[index]} />
        </Frame>
      ))}

      <Frame tone="dark" aria-labelledby="what-changed">
        <div className={styles.results}>
          <TwoTone id="what-changed" soft={study.outcome}>
            What changed.
          </TwoTone>
          <ul className={styles.resultsGrid}>
            {study.outcomes.map((outcome) => (
              <li key={outcome.title}>
                <h3>{outcome.title}</h3>
                <p>{outcome.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Frame>

      {next ? (
        <Frame aria-label="Next project">
          <div className={styles.next}>
            <Link href={caseStudyPath(next.slug)} className={styles.nextCard}>
              <div className={styles.nextText}>
                <p className={styles.nextLabel}>Next project</p>
                <p className={styles.nextName}>{next.name}</p>
                <p className={styles.nextLine}>{next.soft}</p>
              </div>
              <div className={styles.nextImage}>
                {next.heroUi ? (
                  <CaseUi name={next.heroUi} className={styles.nextUi} />
                ) : (
                  <Image src={next.card.src} alt="" width={next.card.width} height={next.card.height} sizes="(min-width: 64rem) 36rem, 92vw" />
                )}
              </div>
            </Link>
          </div>
        </Frame>
      ) : null}

      <ClosingCta title="Have a project like this?" />
    </SiteShell>
  );
}
