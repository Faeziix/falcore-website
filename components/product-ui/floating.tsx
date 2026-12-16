import type { CSSProperties, ReactNode } from "react";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./product-ui.module.css";
import { cx } from "./cx";
import { Avatar, UiButton, type AvatarColor } from "./atoms";

type FloatingCardProps = {
  children: ReactNode;
  shown?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function FloatingCard({ children, shown = true, className, style }: FloatingCardProps) {
  return (
    <div className={cx(s.float, !shown && s.floatHidden, className)} style={style}>
      {children}
    </div>
  );
}

type ApprovalCardProps = {
  eyebrow: string;
  brand?: BrandName;
  title: string;
  rationale?: string;
  to: { name: string; detail?: string; color?: AvatarColor };
  body: ReactNode;
  primary: string;
  secondary?: string;
  tertiary?: string;
  pressed?: boolean;
  shown?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function ApprovalCard({
  eyebrow,
  brand,
  title,
  rationale,
  to,
  body,
  primary,
  secondary,
  tertiary,
  pressed,
  shown = true,
  children,
  className,
  style,
}: ApprovalCardProps) {
  return (
    <FloatingCard shown={shown} className={cx(s.approval, className)} style={style}>
      <span className={s.approvalEyebrow}>
        {brand ? <BrandIcon name={brand} size={14} /> : null}
        {eyebrow}
      </span>
      <p className={s.approvalTitle}>{title}</p>
      {rationale ? <p className={s.approvalWhy}>{rationale}</p> : null}
      <div className={s.approvalForm}>
        <div className={s.approvalTo}>
          <span>To</span>
          <Avatar name={to.name} color={to.color ?? "red"} size={16} />
          <b>{to.name}</b>
          {to.detail ? <span className={s.mono}>{to.detail}</span> : null}
        </div>
        <div className={s.approvalBody}>{body}</div>
      </div>
      <div className={s.approvalFoot}>
        <UiButton variant="primary" pressed={pressed}>
          {primary}
        </UiButton>
        {secondary ? <UiButton>{secondary}</UiButton> : null}
        {tertiary ? <UiButton variant="text">{tertiary}</UiButton> : null}
      </div>
      {children}
    </FloatingCard>
  );
}

export function LinkChip({ children }: { children: ReactNode }) {
  return <span className={s.linkChip}>{children}</span>;
}

type CursorProps = { x: number; y: number; shown?: boolean; pressed?: boolean; className?: string };

export function Cursor({ x, y, shown = true, pressed, className }: CursorProps) {
  return (
    <span
      className={cx(s.cursor, !shown && s.cursorHidden, pressed && s.cursorPressed, className)}
      style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 18 18" width="18" height="18" focusable="false">
        <path
          d="M3 2.2v12.3c0 .5.6.7.9.3l3-3.3 2.2 4.8c.2.4.6.5 1 .4l1.5-.7c.4-.2.5-.6.3-1L9.7 10.3h4.4c.5 0 .7-.6.4-.9L4 1.9c-.4-.3-1 0-1 .3z"
          fill="#1C1D1F"
          stroke="#fff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
