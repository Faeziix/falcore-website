"use client";

import { useRef, useState } from "react";
import {
  Add01Icon,
  ArrowUpDownIcon,
  Attachment01Icon,
  Calendar03Icon,
  DollarCircleIcon,
  Folder01Icon,
  Invoice01Icon,
  LayoutGridIcon,
  MoreHorizontalIcon,
  Table01Icon,
  Tick02Icon,
  UserGroupIcon,
  UserIcon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import {
  Avatar,
  AvatarStack,
  Chip,
  Count,
  Cursor,
  FloatingCard,
  Icon,
  IconTile,
  Pill,
  Rail,
  RollingNumber,
  UiButton,
  Window,
  WindowBar,
  cx,
  ui,
  useInView,
  usePrefersReducedMotion,
  useSequence,
  type AvatarColor,
  type Family,
  type RailItem,
  PauseButton,
} from "@/components/product-ui";
import a from "./app-preview.module.css";

type Next = { when: string; tone: "red" | "amber" | "grey"; task: string };

type Card = {
  id: string;
  client: string;
  color: AvatarColor;
  title: string;
  amount: number;
  due: string;
  files?: number;
  pill: { label: string; family: Family };
  next: Next;
};

const MITCHELL_BEFORE: Card = {
  id: "mitchell",
  client: "Mitchell family",
  color: "teal",
  title: "Kitchen remodel",
  amount: 18400,
  due: "Apr 2",
  files: 5,
  pill: { label: "Quote sent", family: "amber" },
  next: { when: "Today", tone: "amber", task: "Send deposit link" },
};

const MITCHELL_AFTER: Card = {
  ...MITCHELL_BEFORE,
  pill: { label: "Deposit paid", family: "green" },
  next: { when: "Next", tone: "grey", task: "Order cabinets" },
};

const CHEN: Card = {
  id: "chen",
  client: "Chen residence",
  color: "indigo",
  title: "Primary bath remodel",
  amount: 12900,
  due: "Mar 18",
  files: 3,
  pill: { label: "Quote sent", family: "amber" },
  next: { when: "Overdue", tone: "red", task: "Follow up on quote" },
};

const ORTEGA: Card = {
  id: "ortega",
  client: "Ortega family",
  color: "amber",
  title: "Deck rebuild",
  amount: 9600,
  due: "Mar 29",
  files: 2,
  pill: { label: "Framing", family: "violet" },
  next: { when: "Thu", tone: "grey", task: "Framing inspection" },
};

const DONE: Card[] = [
  {
    id: "keller",
    client: "Keller home",
    color: "red",
    title: "Laundry room",
    amount: 6200,
    due: "Feb 26",
    pill: { label: "Signed off", family: "green" },
    next: { when: "Done", tone: "grey", task: "Final invoice paid" },
  },
  {
    id: "brooks",
    client: "Brooks home",
    color: "indigo",
    title: "Garage shelving",
    amount: 3400,
    due: "Mar 4",
    pill: { label: "Signed off", family: "green" },
    next: { when: "Done", tone: "grey", task: "Review requested" },
  },
];

const RAIL: RailItem[] = [
  { label: "Projects", icon: Folder01Icon },
  { label: "Clients", icon: UserGroupIcon },
  { label: "Calendar", icon: Calendar03Icon },
  { label: "Invoices", icon: Invoice01Icon, badge: 2 },
  { label: "Team", icon: UserMultiple02Icon },
];

const DURATIONS = [2200, 900, 350, 700, 900, 4200, 450] as const;
const STILL_FRAME = 5;

const SUMMARY =
  "A project board for Reed Renovations, a renovation company. When the Mitchell family pays their $4,600.00 deposit in the client portal, their kitchen remodel moves from Quote sent to In progress on its own, the column totals update, and the next task becomes Order cabinets.";

const money = (value: number) => `$${value.toLocaleString("en-US")}`;

function CardView({ card, cursor }: { card: Card; cursor?: React.ReactNode }) {
  return (
    <div className={a.card}>
      <span className={a.cardClient}>
        <Avatar name={card.client} color={card.color} size={18} />
        <span>{card.client}</span>
        <span className={a.kebab}>
          <Icon icon={MoreHorizontalIcon} />
        </span>
      </span>
      <span className={a.cardTitle}>{card.title}</span>
      <span className={a.fields}>
        <span className={a.field}>
          <Icon icon={DollarCircleIcon} />
          <span className={ui.mono}>{money(card.amount)}</span>
        </span>
        <span className={a.field}>
          <Icon icon={Calendar03Icon} />
          {card.due}
        </span>
        {card.files ? (
          <span className={a.field}>
            <Icon icon={Attachment01Icon} />
            {card.files}
          </span>
        ) : null}
      </span>
      <span className={a.cardPill}>
        <Pill key={card.pill.label} family={card.pill.family} flip>
          {card.pill.label}
        </Pill>
      </span>
      <span className={a.next}>
        <i className={a[card.next.tone]} />
        <span className={a.nextWhen}>{card.next.when}</span>
        <span key={card.next.task} className={a.nextTask}>
          {card.next.task}
        </span>
      </span>
      {cursor}
    </div>
  );
}

function Column({
  title,
  dot,
  count,
  total,
  children,
  className,
}: {
  title: string;
  dot: string;
  count: number;
  total: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx(a.column, className)}>
      <div className={a.columnHead}>
        <i className={a.stageDot} style={{ background: dot }} />
        <span className={a.columnTitle}>{title}</span>
        <Count>{count}</Count>
        <span className={cx(ui.mono, a.columnTotal)}>
          <RollingNumber value={total} format={money} />
        </span>
      </div>
      <div className={a.stack}>{children}</div>
    </div>
  );
}

export function AppPreview() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(rootRef, 0.35);
  const [paused, setPaused] = useState(false);
  const playing = !reduced && inView && !paused;
  const sequence = useSequence(DURATIONS, { playing, start: STILL_FRAME });
  const step = reduced ? STILL_FRAME : sequence;

  const moved = step >= 4;
  const lifted = step === 2 || step === 3;
  const dragged = step === 3;
  const cursorShown = step >= 1 && step <= 3;
  const toastShown = step === 4 || step === 5;
  const portalShown = step === 5;
  const resetting = step === 6;

  const cursor = (
    <Cursor x={cursorShown ? 132 : 190} y={cursorShown ? 34 : 150} shown={cursorShown} pressed={lifted} className={a.cursor} />
  );

  const mover = (
    <div className={cx(a.mover, step === 1 && a.hover, lifted && a.lifted, dragged && a.dragged)}>
      <CardView card={moved ? MITCHELL_AFTER : MITCHELL_BEFORE} cursor={moved ? null : cursor} />
    </div>
  );

  return (
    <div ref={rootRef} className={cx(ui.ui, a.root)}>
      <p className={ui.srOnly}>{SUMMARY}</p>
      <div className={cx(a.scene, paused && ui.paused)} aria-hidden="true">
        <Window className={a.window}>
          <WindowBar
            className={a.bar}
            brand={
              <IconTile solid size={20} className={a.brand}>
                R
              </IconTile>
            }
            crumbs={["Reed Renovations", "Projects"]}
            right={
              <>
                <span className={a.people}>
                  <AvatarStack
                    people={[
                      { name: "Dana Reed", color: "indigo" },
                      { name: "Luis Ortiz", color: "teal" },
                    ]}
                    more={3}
                  />
                </span>
                <UiButton variant="primary" icon={Add01Icon}>
                  <span className={a.newLabel}>New project</span>
                </UiButton>
              </>
            }
          />
          <div className={a.toolbar}>
            <span className={a.views}>
              <Chip icon={LayoutGridIcon} active>
                Board
              </Chip>
              <Chip icon={Table01Icon}>Table</Chip>
              <Chip icon={Calendar03Icon} className={a.hideSm}>
                Calendar
              </Chip>
            </span>
            <span className={a.filters}>
              <Chip icon={ArrowUpDownIcon}>Sorted by Due date</Chip>
              <Chip icon={UserIcon}>Owner: Anyone</Chip>
              <Chip icon={Add01Icon} dashed />
            </span>
          </div>
          <div className={a.body}>
            <Rail items={RAIL} active="Projects" className={a.rail} />
            <div className={cx(a.board, resetting && a.resetting)}>
              <Column title="Quote sent" dot="#F5A300" count={moved ? 1 : 2} total={moved ? 12900 : 31300}>
                {moved ? null : mover}
                <CardView card={CHEN} />
              </Column>
              <Column title="In progress" dot="#8B5CF6" count={moved ? 2 : 1} total={moved ? 28000 : 9600}>
                {moved ? mover : null}
                <CardView card={ORTEGA} />
              </Column>
              <Column title="Done" dot="#19B77A" count={DONE.length} total={9600} className={a.doneColumn}>
                {DONE.map((card) => (
                  <CardView key={card.id} card={card} />
                ))}
              </Column>
              <span className={cx(a.toast, !toastShown && a.toastHidden)}>
                <span className={a.toastCheck}>
                  <Icon icon={Tick02Icon} size={12} />
                </span>
                Deposit paid, moved to In progress
              </span>
            </div>
          </div>
        </Window>
        <FloatingCard shown={portalShown} className={a.portal}>
          <span className={a.portalHead}>
            <Avatar name="Mitchell family" color="teal" size={20} />
            <span>
              Client portal <i>·</i> Mitchell
            </span>
          </span>
          <span className={a.portalRow}>
            <IconTile brand="stripe" size={24} />
            <span>Invoice #1042 paid</span>
          </span>
          <span className={a.portalAmount}>
            <b className={ui.num}>$4,600.00</b>
            <Pill state="completed">Paid</Pill>
          </span>
          <span className={a.portalAge}>Kitchen remodel deposit · just now</span>
        </FloatingCard>
      </div>
      {reduced ? null : (
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} />
      )}
    </div>
  );
}
