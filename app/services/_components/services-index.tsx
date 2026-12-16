import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { BrandIcon, ClosingCta, Frame, PageHero, TwoTone } from "@/components/site-light";
import { SERVICES } from "@/lib/data/services";
import { serviceContent } from "../_lib/service-content";
import { servicePath } from "../_lib/service-structured-data";
import { Mini } from "./minis";
import styles from "./service-light.module.css";

function FlowNode({ slug }: { slug: string }) {
  switch (slug) {
    case "web-design":
      return (
        <span className={styles.flowCard}>
          <BrandIcon name="form" size={16} />
          <span>Inquiry from your website</span>
        </span>
      );
    case "systems-automations":
      return (
        <span className={styles.flowCard}>
          <span className={styles.flowIcons}>
            <BrandIcon name="hubspot" size={14} />
            <BrandIcon name="whatsapp" size={14} />
          </span>
          <span>Logged in HubSpot, reply sent</span>
        </span>
      );
    case "ai-enablement":
      return (
        <span className={styles.flowCard}>
          <HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={1.8} className={styles.flowSpark} />
          <span>Quote drafted for your OK</span>
        </span>
      );
    default:
      return (
        <span className={styles.flowCard}>
          <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.2} className={styles.flowTick} />
          <span>Job tracked in the client portal</span>
        </span>
      );
  }
}

const FLOW_ORDER = ["web-design", "systems-automations", "ai-enablement", "custom-web-applications"];

export function ServicesIndex() {
  const flow = FLOW_ORDER.map((slug) => SERVICES.find((service) => service.slug === slug)).filter(
    (service): service is (typeof SERVICES)[number] => service !== undefined
  );

  return (
    <div className={styles.page}>
      <PageHero
        title="Four things I build."
        soft="Pick one, or combine them into one system."
        lead="Each one starts from how your business already runs, and you own everything I build."
        align="center"
      />

      <Frame aria-label="Services">
        <ul className={styles.serviceGrid}>
          {SERVICES.map((service) => {
            const content = serviceContent(service.slug);
            return (
              <li key={service.slug}>
                <Link href={servicePath(service)} className={styles.serviceCard}>
                  <div className={styles.servicePanel}>
                    <Mini name={content.cardMini} />
                  </div>
                  <div className={styles.serviceBody}>
                    <h2 className={styles.serviceTitle}>
                      {service.title}. <span>{service.description}</span>
                    </h2>
                    <span className={styles.serviceMore}>More on {service.title}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Frame>

      <Frame tone="soft" aria-labelledby="which-title">
        <div className={styles.split}>
          <div className={styles.splitIntro}>
            <TwoTone id="which-title" soft="Start from the problem.">
              Not sure which one you need?
            </TwoTone>
            <p className={styles.note}>Or tell me on a call, and I’ll point you to the right one.</p>
          </div>
          <ul className={styles.which}>
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={servicePath(service)} className={styles.whichRow}>
                  <span className={styles.whichProblem}>{serviceContent(service.slug).problem}</span>
                  <span className={styles.whichService}>{service.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Frame>

      <Frame tone="dark" aria-labelledby="together-title">
        <div className={styles.darkInner}>
          <TwoTone id="together-title" size="large" soft="One inquiry, start to finish." className={styles.statement}>
            Better together.
          </TwoTone>
          <ol className={styles.flow}>
            {flow.map((service) => (
              <li key={service.slug} className={styles.flowStep}>
                <span className={styles.flowLabel}>{service.title}</span>
                <FlowNode slug={service.slug} />
              </li>
            ))}
          </ol>
        </div>
      </Frame>

      <ClosingCta />
    </div>
  );
}
