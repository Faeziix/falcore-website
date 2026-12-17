import type { CSSProperties } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { BrowserIcon, SparklesIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { ClosingCta, Frame, PageHero, TwoTone } from "@/components/site-light";
import { MotionGate } from "@/components/illustrations/motion-gate";
import { MonoBrandGlyph } from "@/components/illustrations";
import { SERVICES } from "@/lib/data/services";
import { serviceContent } from "../_lib/service-content";
import { servicePath } from "../_lib/service-structured-data";
import { ServiceArt } from "./service-art";
import styles from "./service-light.module.css";

function FlowNode({ slug }: { slug: string }) {
  switch (slug) {
    case "web-design":
      return (
        <span className={styles.flowCard}>
          <HugeiconsIcon icon={BrowserIcon} size={16} strokeWidth={1.8} className={styles.flowIcon} />
          <span>Inquiry from your website</span>
        </span>
      );
    case "systems-automations":
      return (
        <span className={styles.flowCard}>
          <span className={styles.flowIcons}>
            <MonoBrandGlyph name="hubspot" size={14} className={styles.flowIcon} />
            <MonoBrandGlyph name="sms" size={14} className={styles.flowIcon} />
          </span>
          <span>Logged, reply sent</span>
        </span>
      );
    case "ai-enablement":
      return (
        <span className={styles.flowCard}>
          <HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={1.8} className={styles.flowIcon} />
          <span>Quote drafted for your OK</span>
        </span>
      );
    default:
      return (
        <span className={styles.flowCard}>
          <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.2} className={styles.flowTick} />
          <span>Tracked in the client portal</span>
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
        lead="Each one starts from how your business already runs."
        align="center"
      />

      <Frame aria-label="Services">
        <ul className={styles.serviceGrid}>
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link href={servicePath(service)} className={styles.serviceCard} data-il-host>
                <div className={styles.servicePanel}>
                  <ServiceArt slug={service.slug} placement="card" />
                </div>
                <div className={styles.serviceBody}>
                  <h2 className={styles.serviceTitle}>
                    {service.title}. <span>{service.description}</span>
                  </h2>
                  <span className={styles.serviceMore}>More on {service.title}</span>
                </div>
              </Link>
            </li>
          ))}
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
          <MotionGate className={styles.flowGate} hidden={false}>
            <ol className={styles.flow}>
              {flow.map((service, index) => (
                <li key={service.slug} className={styles.flowStep} style={{ "--col": index + 1, "--i": index } as CSSProperties}>
                  <span className={styles.flowNode} aria-hidden />
                  <span className={styles.flowLabel}>{service.title}</span>
                  <FlowNode slug={service.slug} />
                </li>
              ))}
            </ol>
          </MotionGate>
        </div>
      </Frame>

      <ClosingCta />
    </div>
  );
}
