import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { activeCampaign, campaigns } from "@/data/campaign";
import { SITE_SHORT_NAME, SITE_URL } from "@/data/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "../index.css";

/* next/font downloads these at build time and serves them from our own domain,
   so the browser asks no third party for a font (see the Privacy Policy). */
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: campaigns[activeCampaign].homeTitle, template: `%s | ${SITE_SHORT_NAME}` },
  description: campaigns[activeCampaign].homeDescription,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { url: "/favicon/ps-favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/ps-favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/ps-favicon-1024.png", sizes: "1024x1024", type: "image/png" },
    ],
    apple: [
      { url: "/favicon/ps-favicon-192.png", sizes: "192x192" },
      { url: "/favicon/ps-favicon-512.png", sizes: "512x512" },
    ],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        {children}
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
      </body>
    </html>
  );
}
