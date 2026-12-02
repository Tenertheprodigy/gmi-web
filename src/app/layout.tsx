import type { Metadata } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/libre-caslon-display/400.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/shared";
import { company, launchApproved, siteUrl } from "@/config/company";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GMI Agro Solutions Ltd | Agricultural Trading, Import & Export",
    template: "%s | GMI Agro Solutions Ltd",
  },
  description: company.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: company.name,
    title: "GMI Agro Solutions Ltd | Agricultural Trading, Import & Export",
    description: company.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: launchApproved, follow: launchApproved },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.name,
    identifier: company.registration,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description: company.description,
    ...(company.email ? { email: company.email } : {}),
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
