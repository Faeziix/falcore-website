import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./product-ui.module.css";
import { cx } from "./cx";
import { Sparkle, familyClass, type Family } from "./status";

export function Icon({ icon, size = 14, className }: { icon: IconSvgElement; size?: number; className?: string }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} className={className} aria-hidden />;
}

type IconTileProps = {
  tint?: Family;
  brand?: BrandName;
  icon?: IconSvgElement;
  sparkle?: boolean;
  solid?: boolean;
  size?: number;
  children?: ReactNode;
  className?: string;
};

export function IconTile({ tint, brand, icon, sparkle, solid, size = 24, children, className }: IconTileProps) {
  const glyph = size >= 24 ? 14 : 12;
  return (
    <span
      className={cx(s.tile, brand ? s.tileBrand : familyClass(tint), solid && s.tileSolid, size > 26 && s.tileLarge, className)}
      style={{ "--tile": `${size}px` } as CSSProperties}
      aria-hidden="true"
    >
      {brand ? (
        <BrandIcon name={brand} size={Math.round(size * 0.62)} />
      ) : icon ? (
        <Icon icon={icon} size={glyph} />
      ) : sparkle ? (
        <Sparkle size={glyph} />
      ) : (
        children
      )}
    </span>
  );
}

export const AVATAR_COLORS = {
  indigo: "#4F5BD5",
  amber: "#C27C00",
  red: "#D93F44",
  teal: "#0F8A7E",
} as const;

export type AvatarColor = keyof typeof AVATAR_COLORS;

export type AvatarProps = {
  name: string;
  src?: string;
  color?: AvatarColor;
  size?: number;
  ring?: boolean;
  agent?: boolean;
  className?: string;
};

export function Avatar({ name, src, color = "indigo", size = 18, ring, agent, className }: AvatarProps) {
  return (
    <span
      className={cx(s.avatar, ring && s.avatarRing, agent && s.avatarAgent, className)}
      style={{ "--av": `${size}px`, "--av-bg": AVATAR_COLORS[color] } as CSSProperties}
      aria-hidden="true"
    >
      {agent ? (
        <Sparkle size={Math.round(size * 0.62)} />
      ) : src ? (
        <Image src={src} alt="" width={size * 2} height={size * 2} />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </span>
  );
}

export function AvatarStack({ people, more, size = 20 }: { people: AvatarProps[]; more?: number; size?: number }) {
  return (
    <span className={s.stack} style={{ "--av": `${size}px` } as CSSProperties} aria-hidden="true">
      {people.map((person) => (
        <Avatar key={person.name} {...person} size={size} ring />
      ))}
      {more ? <span className={s.stackMore}>+{more}</span> : null}
    </span>
  );
}

type ChipProps = {
  icon?: IconSvgElement;
  brand?: BrandName;
  count?: number | string;
  active?: boolean;
  dashed?: boolean;
  children?: ReactNode;
  className?: string;
};

export function Chip({ icon, brand, count, active, dashed, children, className }: ChipProps) {
  return (
    <span className={cx(s.chip, active && s.chipActive, dashed && s.chipDashed, className)}>
      {brand ? <BrandIcon name={brand} size={14} /> : icon ? <Icon icon={icon} /> : null}
      {children}
      {count !== undefined ? <Count>{count}</Count> : null}
    </span>
  );
}

export function Count({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx(s.count, className)}>{children}</span>;
}

export function MicroTag({ children, sparkle, className }: { children: ReactNode; sparkle?: boolean; className?: string }) {
  return (
    <span className={cx(s.tag, className)}>
      {sparkle ? <Sparkle size={10} /> : null}
      {children}
    </span>
  );
}

type ButtonProps = {
  variant?: "primary" | "ghost" | "text";
  icon?: IconSvgElement;
  pressed?: boolean;
  children?: ReactNode;
  className?: string;
};

export function UiButton({ variant = "ghost", icon, pressed, children, className }: ButtonProps) {
  return (
    <span
      className={cx(
        s.button,
        variant === "primary" ? s.buttonPrimary : variant === "text" ? s.buttonText : s.buttonGhost,
        pressed && s.buttonPressed,
        className
      )}
    >
      {icon ? <Icon icon={icon} /> : null}
      {children}
    </span>
  );
}

export function Toggle({ on = true, children, className }: { on?: boolean; children?: ReactNode; className?: string }) {
  return (
    <span className={cx(s.toggle, on && s.toggleOn, className)}>
      <span className={s.toggleTrack} />
      {children}
    </span>
  );
}

type ToolChipProps = {
  brand?: BrandName;
  icon?: IconSvgElement;
  verb: string;
  detail?: string;
  className?: string;
};

export function ToolChip({ brand, icon, verb, detail, className }: ToolChipProps) {
  return (
    <span className={cx(s.toolChip, className)}>
      {brand ? <BrandIcon name={brand} size={14} /> : icon ? <Icon icon={icon} /> : <Sparkle size={12} />}
      <b>{verb}</b>
      {detail ? <span>{detail}</span> : null}
    </span>
  );
}
