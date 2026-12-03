import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { site } from "@/data/site";
import { indexable, siteOrigin } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: site.name,
  ...(!indexable && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = { themeColor: "#f8f5ef" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Render HTML per request so Next.js can nonce its scripts under the CSP.
  await connection();
  return <html lang="en-ZA"><body><a className="skip-link" href="#main-content">Skip to content</a>{children}</body></html>;
}
