import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import Link from "next/link";
import styles from "./site.module.css";
import { BOOKING_URL, EMAIL_HREF, isExternalHref } from "./site-links";

function cx(...names: (string | false | null | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

export type BandTone = "white" | "soft" | "dark";

type FrameProps<T extends ElementType> = {
  as?: T;
  tone?: BandTone;
  flush?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Frame<T extends ElementType = "section">({
  as,
  tone = "white",
  flush = false,
  className,
  children,
  ...rest
}: FrameProps<T>) {
  const Tag: ElementType = as ?? "section";
  const toneClass = tone === "soft" ? styles.soft : tone === "dark" ? styles.dark : styles.white;
  return (
    <Tag
      className={cx(styles.frame, toneClass, flush && styles.frameFlush, className)}
      data-nav-tone={tone === "dark" ? "dark" : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

type HeadingLevel = "h1" | "h2" | "h3" | "p";
export type TwoToneSize = "display" | "large" | "section" | "small";

type TwoToneProps = {
  as?: HeadingLevel;
  size?: TwoToneSize;
  soft?: ReactNode;
  id?: string;
  className?: string;
  children: ReactNode;
};

const TWO_TONE_SIZE: Record<TwoToneSize, string | undefined> = {
  display: styles.twoToneDisplay,
  large: styles.twoToneLarge,
  section: undefined,
  small: styles.twoToneSmall,
};

export function TwoTone({ as = "h2", size = "section", soft, id, className, children }: TwoToneProps) {
  const Tag = as;
  return (
    <Tag id={id} className={cx(styles.twoTone, TWO_TONE_SIZE[size], className)}>
      {children}
      {soft ? <> <span>{soft}</span></> : null}
    </Tag>
  );
}

type ButtonVariant = "solid" | "ghost" | "text";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  large?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

const BUTTON_CLASS: Record<ButtonVariant, string> = {
  solid: styles.buttonSolid,
  ghost: styles.buttonGhost,
  text: styles.textLink,
};

export function ButtonLink({ href, variant = "solid", large = false, className, children, ...rest }: ButtonLinkProps) {
  const classes = cx(BUTTON_CLASS[variant], large && variant !== "text" && styles.buttonLarge, className);
  if (isExternalHref(href)) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

export function ContactActions({
  bookLabel = "Book a call",
  emailLabel = "Email me",
  large = false,
  className,
}: {
  bookLabel?: string;
  emailLabel?: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <div className={cx(styles.actions, className)}>
      <ButtonLink href={BOOKING_URL} large={large}>
        {bookLabel}
      </ButtonLink>
      <ButtonLink href={EMAIL_HREF} variant="ghost" large={large}>
        {emailLabel}
      </ButtonLink>
    </div>
  );
}

type SectionHeadProps = {
  title: ReactNode;
  soft?: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "start" | "center";
  action?: ReactNode;
  className?: string;
};

export function SectionHead({ title, soft, lead, id, align = "start", action, className }: SectionHeadProps) {
  return (
    <div className={cx(styles.sectionHead, align === "center" && styles.sectionHeadCenter, className)}>
      <TwoTone id={id} soft={soft}>
        {title}
      </TwoTone>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {action}
    </div>
  );
}

type PageHeroProps = {
  title: ReactNode;
  soft?: ReactNode;
  lead?: ReactNode;
  crumb?: { href: string; label: string; current: string };
  actions?: ReactNode | false;
  align?: "start" | "center";
  visual?: ReactNode;
  className?: string;
};

export function PageHero({
  title,
  soft,
  lead,
  crumb,
  actions,
  align = "start",
  visual,
  className,
}: PageHeroProps) {
  return (
    <Frame flush className={className}>
      <div className={cx(styles.pageHero, align === "center" && styles.pageHeroCenter)}>
        {crumb ? (
          <nav aria-label="Breadcrumb" className={styles.crumb}>
            <Link href={crumb.href}>{crumb.label}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{crumb.current}</span>
          </nav>
        ) : null}
        <TwoTone as="h1" size="display" soft={soft}>
          {title}
        </TwoTone>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        {actions === false ? null : (actions ?? <ContactActions />)}
      </div>
      {visual ? <div className={styles.pageHeroVisual}>{visual}</div> : null}
    </Frame>
  );
}

type ClosingCtaProps = {
  title?: ReactNode;
  soft?: ReactNode;
  actions?: ReactNode;
};

export function ClosingCta({
  title = "Tell me what’s slowing your team down.",
  soft,
  actions,
}: ClosingCtaProps) {
  return (
    <Frame aria-label="Book a call">
      <div className={styles.closing}>
        <TwoTone size="large" soft={soft}>
          {title}
        </TwoTone>
        {actions ?? <ContactActions />}
      </div>
    </Frame>
  );
}

export { styles as siteStyles, cx };
