import {
  siCalendly,
  siGooglecalendar,
  siGooglemeet,
  siGooglesheets,
  siHubspot,
  siQuickbooks,
  siStripe,
  siWhatsapp,
} from "simple-icons";

const MONO = {
  whatsapp: siWhatsapp,
  hubspot: siHubspot,
  stripe: siStripe,
  sheets: siGooglesheets,
  calendar: siGooglecalendar,
  meet: siGooglemeet,
  calendly: siCalendly,
  quickbooks: siQuickbooks,
} as const;

export type BrandName = keyof typeof MONO | "gmail" | "form";

type BrandIconProps = {
  name: BrandName;
  size?: number;
  className?: string;
};

function Glyph({ name }: { name: BrandName }) {
  switch (name) {
    case "gmail":
      return (
        <>
          <path fill="#4285F4" d="M1.636 20.727h3.819V11.46L0 7.37v11.727c0 .903.733 1.636 1.636 1.636z" />
          <path fill="#34A853" d="M18.545 20.727h3.819c.903 0 1.636-.733 1.636-1.636V7.37l-5.455 4.09z" />
          <path fill="#FBBC04" d="M18.545 4.91v6.55L24 7.37V5.728c0-2.02-2.307-3.173-3.927-1.96z" />
          <path fill="#EA4335" d="M5.455 11.46V4.91L12 9.82l6.545-4.91v6.55L12 16.37z" />
          <path fill="#C5221F" d="M0 5.728V7.37l5.455 4.09V4.91L3.927 3.768C2.307 2.555 0 3.708 0 5.728z" />
        </>
      );
    case "form":
      return (
        <>
          <rect x="3" y="3.5" width="18" height="17" rx="3" fill="none" stroke="#17181A" strokeWidth="1.7" />
          <rect x="6.5" y="7.5" width="11" height="2.6" rx="1.3" fill="#17181A" opacity=".28" />
          <rect x="6.5" y="11.5" width="7" height="2.6" rx="1.3" fill="#17181A" opacity=".28" />
          <rect x="6.5" y="15.4" width="6.5" height="2.6" rx="1.3" fill="#6E7EF0" />
        </>
      );
    default: {
      const icon = MONO[name];
      return <path fill={`#${icon.hex}`} d={icon.path} />;
    }
  }
}

export function BrandIcon({ name, size = 16, className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Glyph name={name} />
    </svg>
  );
}
