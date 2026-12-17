import type { CSSProperties, ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  Calendar03Icon,
  CheckListIcon,
  File01Icon,
  Folder01Icon,
  Invoice03Icon,
  Moon02Icon,
  Notification03Icon,
  Search01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { BrandIcon, type BrandName } from "@/components/site-light/brand-icon";
import s from "./illustrations.module.css";
import p from "./spots.module.css";
import { MotionGate } from "./motion-gate";
import { Comet, MarkTile, SparkGlyph, cx, delay, pct, toneClass, type ChipTint, type Tone } from "./shared";

export type SpotName = "sop" | "approval" | "follow" | "alert" | "pages" | "search" | "portal" | "merge" | "plan" | "reply" | "edit";

const W = 320;
const H = 200;

type LayerProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  at?: number;
  from?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

function Layer({ x, y, w, h, at = 0, from, className, style, children }: LayerProps) {
  return (
    <div
      className={cx(p.layer, s.pop, className)}
      style={
        {
          left: pct(x, W),
          top: pct(y, H),
          width: w === undefined ? undefined : pct(w, W),
          height: h === undefined ? undefined : pct(h, H),
          "--pop-from": from,
          ...delay(at),
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

const AVATAR: Record<string, string> = {
  indigo: "#4f5bd5",
  amber: "#c27c00",
  teal: "#0f8a7e",
  rose: "#d93f44",
  slate: "#5b6472",
};

function Avatar({ name, color = "indigo", className }: { name: string; color?: keyof typeof AVATAR; className?: string }) {
  return (
    <span className={cx(p.av, className)} style={{ "--av": AVATAR[color] } as CSSProperties}>
      {name.charAt(0)}
    </span>
  );
}

function Agent({ className }: { className?: string }) {
  return (
    <span className={cx(p.av, p.agent, className)}>
      <SparkGlyph />
    </span>
  );
}

function Pill({ tint = "neutral", children, className }: { tint?: ChipTint | "red"; children: ReactNode; className?: string }) {
  return <span className={cx(p.pill, tint === "red" ? p.pillRed : s[`chip-${tint}`], className)}>{children}</span>;
}

function Glyph({ brand, icon, tint, className }: { brand?: BrandName; icon?: IconSvgElement; tint?: ChipTint; className?: string }) {
  return (
    <span className={cx(p.glyph, tint && p.glyphTint, tint && s[`chip-${tint}`], className)}>
      {brand ? (
        <BrandIcon name={brand} className={cx(p.glyphSvg, brand === "form" && p.inkGlyph)} />
      ) : icon ? (
        <HugeiconsIcon icon={icon} strokeWidth={1.6} className={p.glyphSvg} aria-hidden />
      ) : null}
    </span>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <span className={cx(p.check, className)}>
      <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.4} className={p.checkSvg} aria-hidden />
    </span>
  );
}

const CURSOR = "M0 0 L0 15.5 L4.2 11.6 L7.1 18 L9.6 16.9 L6.8 10.6 L12.4 10.6 Z";

function Cursor({ className }: { className?: string }) {
  return (
    <span className={cx(p.cursor, className)}>
      <svg viewBox="-1 -1 15 21" aria-hidden="true" focusable="false">
        <path d={CURSOR} />
      </svg>
    </span>
  );
}

function Sop() {
  const steps: Array<{ text: string; brand?: BrandName; owner: "ai" | "you" }> = [
    { text: "Form comes in", brand: "form", owner: "ai" },
    { text: "Qualify the lead", owner: "you" },
    { text: "Book the call", brand: "calendar", owner: "ai" },
    { text: "Send the proposal", brand: "gmail", owner: "you" },
  ];
  return (
    <>
      <Layer x={78} y={18} w={164} h={40} at={0.3} className={cx(p.card, p.ghost, p.ghost2)} />
      <Layer x={67} y={25} w={186} h={40} at={0.2} className={cx(p.card, p.ghost)} />
      <Layer x={56} y={32} w={208} at={0} className={cx(p.card, p.sopCard)}>
        <div className={p.head}>
          <Glyph icon={CheckListIcon} tint="violet" />
          <span className={p.title}>Lead intake</span>
          <span className={p.swap}>
            <Pill tint="amber" className={p.sopMapping}>
              Mapping
            </Pill>
            <Pill tint="green" className={p.sopMapped}>
              <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.2} className={p.pillIcon} aria-hidden />
              Mapped
            </Pill>
          </span>
        </div>
        <div className={p.steps}>
          <i className={p.sopScan} />
          {steps.map((step, i) => (
            <div key={step.text} className={p.step}>
              <span className={p.box}>
                <Check className={p[`sopCheck${i}`]} />
              </span>
              <span className={p.body}>{step.text}</span>
              {step.brand ? <BrandIcon name={step.brand} className={cx(p.inlineGlyph, step.brand === "form" && p.inkGlyph)} /> : null}
              <span className={p.owner}>{step.owner === "ai" ? <Agent /> : <Avatar name="Jo" color="amber" />}</span>
            </div>
          ))}
        </div>
      </Layer>
    </>
  );
}

function Approval() {
  return (
    <>
      <Layer x={22} y={16} w={204} at={0} className={p.card}>
        <div className={p.head}>
          <Agent />
          <span className={p.meta}>Drafted by AI</span>
          <span className={p.swap}>
            <Pill tint="amber" className={p.apWait}>
              Needs your OK
            </Pill>
            <Pill tint="green" className={p.apOk}>
              <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.2} className={p.pillIcon} aria-hidden />
              Approved
            </Pill>
          </span>
        </div>
        <div className={p.rule} />
        <div className={p.row}>
          <span className={p.meta}>To</span>
          <Avatar name="Maria" color="teal" />
          <span className={p.body}>Maria Lopez</span>
        </div>
        <div className={p.title}>Re: Kitchen quote</div>
        <div className={cx(p.body, p.para)}>Thanks for the photos. We can start on the 14th and finish in two weeks.</div>
        <div className={p.actions}>
          <span className={cx(p.btn, p.btnPrimary, p.apBtn)}>Approve and send</span>
          <span className={p.btn}>Edit</span>
        </div>
      </Layer>
      <Layer x={80} y={128} at={0.6} className={p.apCursorWrap}>
        <Cursor className={p.apCursor} />
      </Layer>
      <Layer x={206} y={118} w={104} at={0.5} className={cx(p.card, p.toast, p.apToast)}>
        <Glyph brand="gmail" />
        <span className={p.stack}>
          <span className={p.strong}>Sent</span>
          <span className={p.meta}>to Maria</span>
        </span>
      </Layer>
    </>
  );
}

function Reply() {
  return (
    <Layer x={44} y={10} w={232} at={0} className={cx(p.card, p.chat)}>
      <div className={p.head}>
        <Glyph brand="sms" />
        <span className={p.stack}>
          <span className={p.strong}>New lead</span>
          <span className={p.meta}>From your website</span>
        </span>
        <Pill className={p.night}>
          <HugeiconsIcon icon={Moon02Icon} strokeWidth={1.8} className={p.pillIcon} aria-hidden />
          2:04 AM
        </Pill>
      </div>
      <div className={p.thread}>
        <div className={cx(p.bubbleRow, p.rpIn)}>
          <Avatar name="Kim" color="rose" />
          <span className={cx(p.bubble, p.bubbleIn)}>Hi! Do you do weekend installs?</span>
        </div>
        <div className={cx(p.bubbleRow, p.bubbleRowOut)}>
          <span className={cx(p.bubble, p.bubbleOut, p.typing, p.rpTyping)}>
            <i />
            <i />
            <i />
          </span>
          <span className={cx(p.bubble, p.bubbleOut, p.rpOut)}>Yes, Saturdays too. Want me to book you in?</span>
        </div>
        <div className={cx(p.bubbleMeta, p.rpMeta)}>
          <SparkGlyph />
          Replied 2:05 AM · from your approved answers
        </div>
      </div>
    </Layer>
  );
}

function Follow() {
  const steps: Array<{ day: string; brand: BrandName; note: string }> = [
    { day: "Day 1", brand: "gmail", note: "Intro email" },
    { day: "Day 3", brand: "sms", note: "Text nudge" },
    { day: "Day 7", brand: "gmail", note: "Check-in" },
  ];
  const xs = [62, 160, 258];
  return (
    <>
      <Layer x={xs[0]} y={79} w={xs[2] - xs[0]} h={2} at={0.05} className={p.fwTrack}>
        <i className={p.fwFill} />
      </Layer>
      <Layer x={xs[2] + 8} y={79} w={38} h={2} at={0.2} className={p.fwTail} />
      {steps.map((step, i) => (
        <Layer key={`dot-${step.day}`} x={xs[i] - 5} y={75} w={10} h={10} at={0.1 + i * 0.08} className={p.fwDot}>
          <i className={cx(p.fwDotOn, p[`fwDot${i}`])} />
        </Layer>
      ))}
      {steps.map((step, i) => (
        <Layer key={step.day} x={xs[i] - 46} y={28} w={92} h={38} at={i * 0.08} className={cx(p.card, p.fwCard)}>
          <i className={cx(p.fwRing, p[`fwRing${i}`])} />
          <Glyph brand={step.brand} />
          <span className={p.stack}>
            <span className={p.strong}>{step.day}</span>
            <span className={p.meta}>{step.note}</span>
          </span>
        </Layer>
      ))}
      <Layer x={xs[2] - 0.75} y={85} w={1.5} h={19} at={0.3} className={p.fwDrop}>
        <i className={p.fwDropFill} />
      </Layer>
      <Layer x={108} y={104} w={196} at={0.3} className={cx(p.card, p.fwReply)}>
        <i className={p.fwReplyRing} />
        <div className={p.head}>
          <Avatar name="Jordan" color="indigo" />
          <span className={p.strong}>Jordan Reyes</span>
          <span className={p.swap}>
            <Pill tint="amber" className={p.fwWait}>
              No reply yet
            </Pill>
            <Pill tint="green" className={p.fwDone}>
              <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.6} className={p.pillIcon} aria-hidden />
              Replied
            </Pill>
          </span>
        </div>
        <div className={p.swapBlock}>
          <span className={cx(p.row, p.fwQueue)}>
            <SparkGlyph className={p.accentInk} />
            <span className={p.meta}>Next touch queued</span>
          </span>
          <span className={cx(p.bubble, p.bubbleIn, p.fwBubble)}>Tuesday works. Call me then?</span>
        </div>
      </Layer>
    </>
  );
}

function Alert() {
  const rows: Array<{
    brand: BrandName;
    text: string;
    state: "ok" | "fail" | "idle";
  }> = [
    { brand: "stripe", text: "Payment received", state: "ok" },
    { brand: "hubspot", text: "Deal updated", state: "ok" },
    { brand: "quickbooks", text: "Create invoice", state: "fail" },
    { brand: "gmail", text: "Send receipt", state: "idle" },
  ];
  return (
    <>
      <Layer x={16} y={18} w={186} at={0} className={p.card}>
        <div className={p.head}>
          <span className={p.title}>New order</span>
          <span className={p.swap}>
            <Pill tint="blue" className={p.alRun}>
              Running
            </Pill>
            <Pill tint="red" className={p.alFail}>
              Step failed
            </Pill>
          </span>
        </div>
        <div className={p.steps}>
          {rows.map((row, i) => (
            <div key={row.text} className={cx(p.step, row.state === "fail" && p.alRowFail, p[`alRow${i}`])}>
              <Glyph brand={row.brand} />
              <span className={p.body}>{row.text}</span>
              {row.state === "ok" ? <Check className={p[`alOk${i}`]} /> : null}
              {row.state === "fail" ? (
                <span className={cx(p.fail, p.alX)}>
                  <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} className={p.checkSvg} aria-hidden />
                </span>
              ) : null}
              {row.state === "idle" ? <span className={p.meta}>Paused</span> : null}
            </div>
          ))}
        </div>
      </Layer>
      <Layer x={190} y={66} w={122} at={0.5} className={cx(p.card, p.alToast)}>
        <div className={p.head}>
          <span className={cx(p.glyph, p.glyphTint, p.bellTile)}>
            <HugeiconsIcon icon={Notification03Icon} strokeWidth={1.7} className={cx(p.glyphSvg, p.bell)} aria-hidden />
          </span>
          <span className={p.stack}>
            <span className={p.strong}>Step failed</span>
            <span className={p.meta}>Create invoice</span>
          </span>
        </div>
        <div className={p.row}>
          <Avatar name="Dana" color="teal" />
          <span className={p.meta}>Dana alerted by text</span>
        </div>
      </Layer>
    </>
  );
}

function Pages() {
  const pages = ["Home", "Services", "Pricing"];
  const ys = [14, 70, 126];
  const slots = ["9:00", "10:30", "1:00", "3:30"];
  const target = [190, 100] as const;
  const curve = (y: number) => `M120 ${y + 44} C150 ${y + 44} 160 ${target[1]} ${target[0]} ${target[1]}`;
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} focusable="false">
        {ys.map((y, i) => (
          <path key={y} d={curve(y)} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0.4 + i * 0.08)} />
        ))}
        {ys.map((y, i) => (
          <Comet key={`c${y}`} d={curve(y)} duration={3.6} delay={7.2 - i * 0.45} leg tail={0.4} width={1.6} className={p.accentComet} />
        ))}
      </svg>
      {pages.map((page, i) => (
        <Layer key={page} x={16} y={ys[i]} w={104} at={i * 0.08} className={cx(p.card, p.page)}>
          <span className={p.strong}>{page}</span>
          <span className={p.lines}>
            <i />
            <i />
          </span>
          <span className={cx(p.btn, p.btnPrimary, p.btnTiny)}>Book a call</span>
        </Layer>
      ))}
      <Layer x={190} y={22} w={118} at={0.35} className={p.card}>
        <div className={p.head}>
          <Glyph icon={Calendar03Icon} tint="blue" />
          <span className={p.stack}>
            <span className={p.strong}>Book a call</span>
            <span className={p.meta}>Thursday</span>
          </span>
        </div>
        <div className={p.slots}>
          {slots.map((slot, i) => (
            <span key={slot} className={cx(p.slot, i === 1 && p.pgSlot)}>
              {slot}
            </span>
          ))}
        </div>
        <div className={p.pgDone}>
          <Avatar name="Sam" color="amber" />
          <Pill tint="green">Call booked</Pill>
        </div>
      </Layer>
    </>
  );
}

function Search() {
  const results = [
    {
      site: "yoursite.com",
      path: "kitchens",
      title: "Kitchen Remodeling in Austin | Your Co.",
      text: "Custom kitchens, designed and built. Book a call.",
      mine: true,
    },
    {
      site: "directory.com",
      path: "austin",
      title: "Kitchen remodelers near you",
      text: "Compare local contractors and read reviews.",
    },
    {
      site: "reviews.com",
      path: "home",
      title: "Best kitchen remodel services",
      text: "Ratings, prices and photos from homeowners.",
    },
  ];
  return (
    <>
      <Layer x={22} y={12} w={276} at={0} className={cx(p.card, p.searchBar)}>
        <HugeiconsIcon icon={Search01Icon} strokeWidth={1.8} className={p.searchIcon} aria-hidden />
        <span className={p.typed}>
          <span className={cx(p.body, p.seType)}>kitchen remodel austin</span>
          <i className={p.caret} />
        </span>
      </Layer>
      <Layer x={22} y={52} w={276} at={0.2} className={cx(p.card, p.results, p.seCard)}>
        {results.map((result, i) => (
          <div key={result.site} className={cx(p.result, result.mine && p.mine, p[`seRes${i}`])}>
            <span className={p.resultHead}>
              <span className={cx(p.fav, result.mine && p.favMine)}>{result.site.charAt(0).toUpperCase()}</span>
              <span className={p.meta}>
                {result.site} › {result.path}
              </span>
              {result.mine ? <Pill tint="blue">Your site</Pill> : null}
            </span>
            <span className={cx(p.resultTitle, result.mine && p.resultTitleMine)}>{result.title}</span>
            {i === 0 ? <span className={p.meta}>{result.text}</span> : null}
          </div>
        ))}
      </Layer>
    </>
  );
}

function Portal() {
  const nav: Array<{ label: string; icon: IconSvgElement }> = [
    { label: "Projects", icon: Folder01Icon },
    { label: "Files", icon: File01Icon },
    { label: "Invoices", icon: Invoice03Icon },
  ];
  return (
    <Layer x={18} y={24} w={284} h={152} at={0} className={cx(p.card, p.window)}>
      <div className={p.side}>
        <div className={p.client}>
          <span className={cx(p.av, p.monogram)}>OI</span>
          <span className={p.strong}>Oak &amp; Iron</span>
        </div>
        <div className={p.nav}>
          <i className={p.ptActive} />
          {nav.map((item) => (
            <span key={item.label} className={p.navItem}>
              <HugeiconsIcon icon={item.icon} strokeWidth={1.7} className={p.navIcon} aria-hidden />
              {item.label}
            </span>
          ))}
        </div>
      </div>
      <div className={p.main}>
        <div className={cx(p.panel, p.ptPanel0)}>
          <span className={p.title}>Projects</span>
          <div className={p.item}>
            <span className={p.stack}>
              <span className={p.strong}>Kitchen remodel</span>
              <span className={p.bar}>
                <i className={p.ptBar} style={{ width: "72%" }} />
              </span>
            </span>
            <Pill tint="green">On track</Pill>
          </div>
          <div className={p.item}>
            <span className={p.stack}>
              <span className={p.strong}>Patio</span>
              <span className={p.bar}>
                <i style={{ width: "24%" }} />
              </span>
            </span>
            <Pill tint="blue">Planning</Pill>
          </div>
          <div className={p.item}>
            <span className={p.stack}>
              <span className={p.strong}>Bathroom</span>
              <span className={p.bar}>
                <i style={{ width: "100%" }} />
              </span>
            </span>
            <Pill>Done</Pill>
          </div>
        </div>
        <div className={cx(p.panel, p.ptPanel1)}>
          <span className={p.title}>Files</span>
          {["Floor plan.pdf", "Quote v2.pdf", "Tile options.jpg"].map((file, i) => (
            <div key={file} className={p.item}>
              <span className={p.fileTag}>{file.split(".")[1].toUpperCase()}</span>
              <span className={p.body}>{file}</span>
              {i === 0 ? <Pill tint="violet">New</Pill> : null}
            </div>
          ))}
        </div>
        <div className={cx(p.panel, p.ptPanel2)}>
          <span className={p.title}>Invoices</span>
          <div className={p.item}>
            <span className={p.body}>INV-1042</span>
            <Pill tint="green">Paid</Pill>
          </div>
          <div className={p.item}>
            <span className={p.body}>INV-1043</span>
            <Pill tint="amber">Due Friday</Pill>
          </div>
          <span className={cx(p.btn, p.btnPrimary, p.btnTiny)}>Pay now</span>
        </div>
      </div>
    </Layer>
  );
}

function AppGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {[
        [3, 3],
        [13, 3],
        [3, 13],
        [13, 13],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={8} height={8} rx={2} fill="none" stroke="currentColor" strokeWidth={1.6} />
      ))}
    </svg>
  );
}

function Merge({ mark }: { mark?: ReactNode }) {
  const tools: Array<{ brand?: BrandName; icon?: IconSvgElement; label: string }> = [
    { icon: CheckListIcon, label: "Tasks" },
    { brand: "calendly", label: "Booking" },
    { brand: "form", label: "Forms" },
    { icon: Folder01Icon, label: "Docs" },
    { icon: File01Icon, label: "Portal" },
  ];
  const ys = tools.map((_, i) => 12 + i * 36);
  const target = [214, 100] as const;
  const curve = (y: number) => `M112 ${y + 15} C152 ${y + 15} 160 ${target[1]} ${target[0] - 40} ${target[1]}`;
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} focusable="false">
        {ys.map((y, i) => (
          <path key={y} d={curve(y)} pathLength={1} className={cx(s.hair, s.strong, s.draw)} style={delay(0.3 + i * 0.06)} />
        ))}
        {ys.map((y, i) => (
          <Comet key={`c${y}`} d={curve(y)} duration={4} delay={8 - i * 0.3} leg tail={0.4} width={1.6} className={p.accentComet} />
        ))}
      </svg>
      {tools.map((tool, i) => (
        <Layer key={tool.label} x={8} y={ys[i]} w={104} at={i * 0.06} className={cx(p.card, p.seat, p[`mgSeat${i}`])}>
          <Glyph brand={tool.brand} icon={tool.icon} />
          <span className={p.strong}>{tool.label}</span>
          <span className={p.perSeat}>/seat</span>
        </Layer>
      ))}
      <Layer x={174} y={42} w={134} at={0.45} className={cx(p.card, p.system)}>
        <div className={p.head}>
          <span className={p.sysMark}>
            <MarkTile mark={mark ?? <AppGlyph />} />
          </span>
          <span className={p.stack}>
            <span className={p.strong}>Your system</span>
            <span className={p.meta}>One login</span>
          </span>
        </div>
        <div className={p.modules}>
          {tools.map((tool, i) => (
            <span key={tool.label} className={cx(p.module, p[`mgMod${i}`])}>
              {tool.label}
            </span>
          ))}
        </div>
      </Layer>
    </>
  );
}

const SIGN = "M2 14 c5 -10 8 -12 10 -4 s3 8 8 -2 s5 -9 8 0 s4 6 9 -4 c3 -5 6 -3 8 2 l14 -2";

function Plan() {
  return (
    <Layer x={50} y={8} w={220} at={0} className={cx(p.card, p.doc)}>
      <div className={p.head}>
        <Glyph icon={File01Icon} tint="blue" />
        <span className={p.title}>Project plan</span>
        <Pill>Written</Pill>
      </div>
      <div className={p.section}>
        <span className={p.secHead}>
          <Check className={p.plCheck0} />
          <span className={p.strong}>Scope</span>
        </span>
        <span className={p.tags}>
          {["Client portal", "Booking", "Invoices"].map((tag) => (
            <span key={tag} className={p.tag}>
              {tag}
            </span>
          ))}
        </span>
      </div>
      <div className={p.section}>
        <span className={p.secHead}>
          <Check className={p.plCheck1} />
          <span className={p.strong}>Timeline</span>
        </span>
        <span className={p.gantt}>
          <i className={p.plBar0} style={{ left: "0%", width: "38%" }} />
          <i className={p.plBar1} style={{ left: "30%", width: "44%" }} />
          <i className={p.plBar2} style={{ left: "66%", width: "34%" }} />
        </span>
      </div>
      <div className={p.section}>
        <span className={p.secHead}>
          <Check className={p.plCheck2} />
          <span className={p.strong}>Price</span>
        </span>
        <span className={p.meta}>Agreed in writing up front</span>
      </div>
      <div className={p.sign}>
        <svg viewBox="0 0 64 20" className={p.signSvg} aria-hidden="true" focusable="false">
          <path d={SIGN} pathLength={1} className={p.plSign} />
        </svg>
        <Pill tint="green" className={p.plSigned}>
          Signed
        </Pill>
      </div>
    </Layer>
  );
}

function Edit() {
  return (
    <>
      <Layer x={14} y={10} w={292} h={180} at={0} className={cx(p.card, p.window, p.editor)}>
        <div className={p.bar0}>
          <span className={p.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={p.meta}>Editing · Home</span>
          <span className={cx(p.btn, p.btnPrimary, p.btnTiny, p.edPublish)}>Publish</span>
        </div>
        <div className={p.editBody}>
          <div className={p.preview}>
            <span className={p.swapText}>
              <span className={cx(p.heading, p.edOld)}>Kitchens built to last</span>
              <span className={cx(p.heading, p.edNew)}>New spring finishes</span>
            </span>
            <span className={p.photo}>
              <i className={p.photoA} />
              <i className={p.photoB} />
            </span>
            <span className={cx(p.btn, p.btnPrimary, p.btnTiny)}>Book a visit</span>
          </div>
          <div className={p.fields}>
            <span className={p.meta}>Heading</span>
            <span className={cx(p.input, p.inputFocus)}>
              <span className={cx(p.swapText, p.inputText)}>
                <span className={cx(p.body, p.edOld)}>Kitchens built to last</span>
                <span className={cx(p.body, p.edNew)}>New spring finishes</span>
              </span>
            </span>
            <span className={p.meta}>Photo</span>
            <span className={p.thumbs}>
              <i className={cx(p.photoA, p.thumbA)} />
              <i className={cx(p.photoB, p.thumbB)} />
            </span>
          </div>
        </div>
      </Layer>
      <Layer x={268} y={30} at={0.6} className={p.edCursorWrap}>
        <Cursor className={p.edCursor} />
      </Layer>
      <Layer x={196} y={156} w={104} at={0.5} className={cx(p.card, p.toast, p.edToast)}>
        <span className={cx(p.check, p.checkSolid)}>
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.4} className={p.checkSvg} aria-hidden />
        </span>
        <span className={p.strong}>Published</span>
      </Layer>
    </>
  );
}

type SpotProps = {
  name: SpotName;
  mark?: ReactNode;
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
};

const ZOOM: Partial<Record<SpotName, number>> = {
  sop: 1.28,
  approval: 1.06,
  pages: 1.08,
  plan: 1.06,
};

export function Spot({ name, mark, tone = "light", className, style }: SpotProps) {
  return (
    <MotionGate
      className={cx(s.root, toneClass(tone), s.spot, p.scene, tone === "dark" && p.dark, className)}
      style={{ "--zoom": ZOOM[name] ?? 1, ...style } as CSSProperties}
    >
      <div className={p.zoom}>
        {name === "sop" ? <Sop /> : null}
        {name === "approval" ? <Approval /> : null}
        {name === "follow" ? <Follow /> : null}
        {name === "alert" ? <Alert /> : null}
        {name === "pages" ? <Pages /> : null}
        {name === "search" ? <Search /> : null}
        {name === "portal" ? <Portal /> : null}
        {name === "merge" ? <Merge mark={mark} /> : null}
        {name === "plan" ? <Plan /> : null}
        {name === "reply" ? <Reply /> : null}
        {name === "edit" ? <Edit /> : null}
      </div>
    </MotionGate>
  );
}
