import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Source_Code_Pro } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { buildSocialShareMetadata, generatedShareCard } from "@/lib/social-share-metadata";
import {
  BUSINESS_NAME,
  FOUNDER_NAME,
  HOMEPAGE_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site-config";
import { JsonLd } from "@/lib/structured-data/json-ld";
import { founderNode, organizationNode } from "@/lib/structured-data/site-entities";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--cx-font",
  weight: "300 900",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOMEPAGE_TITLE,
    template: "%s | Falcore",
  },
  description: SITE_DESCRIPTION,
  applicationName: BUSINESS_NAME,
  authors: [{ name: FOUNDER_NAME, url: absoluteUrl("/about") }],
  creator: FOUNDER_NAME,
  publisher: BUSINESS_NAME,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...buildSocialShareMetadata({
    title: HOMEPAGE_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
    image: generatedShareCard("default", "Falcore: the technical arm your business is missing"),
  }),
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${satoshi.variable} ${sourceCodePro.variable} antialiased`}
    >
      <head>
        <JsonLd nodes={[organizationNode, founderNode]} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
