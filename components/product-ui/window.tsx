import { Fragment, type CSSProperties, type ReactNode } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";
import s from "./product-ui.module.css";
import { cx } from "./cx";
import { Count, Icon, IconTile } from "./atoms";

type WindowProps = {
  children: ReactNode;
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Window({ children, dark, className, style }: WindowProps) {
  return (
    <div className={cx(s.ui, dark && s.dark, s.window, className)} style={style}>
      {children}
    </div>
  );
}

type WindowBarProps = {
  crumbs: string[];
  icon?: IconSvgElement;
  brand?: ReactNode;
  star?: boolean;
  right?: ReactNode;
  className?: string;
};

export function WindowBar({ crumbs, icon, brand, star, right, className }: WindowBarProps) {
  return (
    <div className={cx(s.bar, className)}>
      {brand ?? (icon ? <IconTile icon={icon} size={20} solid /> : null)}
      <span className={s.crumbs}>
        {crumbs.map((crumb, index) => (
          <Fragment key={crumb}>
            {index > 0 ? <i>›</i> : null}
            <span>{crumb}</span>
          </Fragment>
        ))}
        {star ? <Icon icon={StarIcon} className={s.barText} /> : null}
      </span>
      {right ? <span className={s.barRight}>{right}</span> : null}
    </div>
  );
}

export type WindowTab = { label: string; icon?: IconSvgElement; count?: number | string };

export function WindowTabs({ tabs, active, right, className }: { tabs: WindowTab[]; active: string; right?: ReactNode; className?: string }) {
  return (
    <div className={cx(s.tabs, className)}>
      {tabs.map((tab) => (
        <span key={tab.label} className={cx(s.tab, tab.label === active && s.tabActive)}>
          {tab.icon ? <Icon icon={tab.icon} /> : null}
          {tab.label}
          {tab.count !== undefined ? <Count>{tab.count}</Count> : null}
        </span>
      ))}
      {right ? <span className={s.tabsRight}>{right}</span> : null}
    </div>
  );
}

export type RailItem = { label: string; icon: IconSvgElement; badge?: number };

export function Rail({ items, active, className }: { items: RailItem[]; active: string; className?: string }) {
  return (
    <div className={cx(s.rail, className)}>
      {items.map((item) => (
        <span key={item.label} className={cx(s.railItem, item.label === active && s.railActive)}>
          <Icon icon={item.icon} size={16} />
          {item.badge ? <span className={s.railBadge}>{item.badge}</span> : null}
        </span>
      ))}
    </div>
  );
}
