import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Video01Icon } from "@hugeicons/core-free-icons";
import {
  BOOKING_URL,
  BrandIcon,
  ButtonLink,
  CONTACT_EMAIL,
  EMAIL_HREF,
  Frame,
  SectionHead,
  TwoTone,
  cx,
  siteStyles,
} from "@/components/site-light";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { PROCESS_STEPS } from "@/lib/data/process-steps";
import { CONTACT_DETAILS, CONTACT_LEAD } from "../_lib/contact-content";
import styles from "./contact.module.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const SLOTS = ["9:00 AM", "10:00 AM", "1:30 PM", "3:00 PM"];

const SHORT_FAQ = [2, 1, 0, 3]
  .map((index) => FAQ_ITEMS[index])
  .filter((item): item is (typeof FAQ_ITEMS)[number] => item !== undefined);

function BookingCard() {
  return (
    <div className={styles.booking}>
      <div className={styles.bookingHead}>
        <span className={styles.bookingIcon}>
          <BrandIcon name="calendly" size={16} />
        </span>
        <span className={styles.bookingTitle}>
          <b>Consultation call</b>
          <span className={styles.bookingMeta}>
            <span>
              <HugeiconsIcon icon={Clock01Icon} size={12} strokeWidth={2} />
              30 min
            </span>
            <span>
              <HugeiconsIcon icon={Video01Icon} size={12} strokeWidth={2} />
              Online
            </span>
          </span>
        </span>
        <span className={styles.free}>Free</span>
      </div>
      <a href={BOOKING_URL} className={styles.picker} tabIndex={-1} aria-hidden>
        <span className={styles.zone}>Times shown in Eastern Time (ET)</span>
        <div className={styles.days}>
          {DAYS.map((day) => (
            <span key={day} className={cx(styles.day, day === "Thu" && styles.daySelected)}>
              {day}
            </span>
          ))}
        </div>
        <div className={styles.slots}>
          {SLOTS.map((slot) => (
            <span key={slot} className={cx(styles.slot, slot === "10:00 AM" && styles.slotSelected)}>
              {slot}
            </span>
          ))}
        </div>
      </a>
      <div className={styles.bookingFoot}>
        <ButtonLink href={BOOKING_URL} large className={styles.bookingButton}>
          Book a call
        </ButtonLink>
        <p>Pick any open time. You get a calendar invite right away.</p>
      </div>
    </div>
  );
}

export function ContactHero() {
  return (
    <Frame flush className={styles.hero}>
      <div className={styles.heroText}>
        <TwoTone as="h1" size="display" soft="Tell me what’s slowing your team down.">
          Let’s talk about your project.
        </TwoTone>
        <p className={siteStyles.lead}>{CONTACT_LEAD}</p>
        <dl className={styles.details}>
          {CONTACT_DETAILS.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>
                {detail.href ? (
                  <a href={detail.href} className={styles.detailLink}>
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.heroStage}>
        <BookingCard />
      </div>
    </Frame>
  );
}

export function ContactNextSteps() {
  return (
    <Frame tone="soft" aria-labelledby="next-title">
      <SectionHead id="next-title" title="What happens next." soft="Cost agreed before any work starts." />
      <ol className={styles.timeline}>
        {PROCESS_STEPS.map((step, index) => (
          <li key={step.title}>
            <span className={styles.stepNumber}>{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export function ContactQuestions() {
  return (
    <Frame aria-labelledby="questions-title">
      <div className={styles.faq}>
        <div className={styles.faqIntro}>
          <TwoTone id="questions-title" soft="Or ask me on the call.">
            Questions.
          </TwoTone>
          <ButtonLink href={EMAIL_HREF} variant="text">
            {CONTACT_EMAIL}
          </ButtonLink>
        </div>
        <div className={styles.faqList}>
          {SHORT_FAQ.map((item) => (
            <details key={item.question} className={styles.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Frame>
  );
}
