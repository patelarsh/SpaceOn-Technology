import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { readCMSData } from "@/lib/cms";
import { isVerifyHost } from "@/lib/verifyHost";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export const dynamic = "force-dynamic";

const displayFont = Geist({
  variable: "--font-brand-display",
  subsets: ["latin"],
  display: "swap",
});

const sansFont = Inter({
  variable: "--font-brand-sans",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = Geist_Mono({
  variable: "--font-brand-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await readCMSData();
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  const onVerifySubdomain = isVerifyHost(host);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://spaceontechnology.com";
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: cms.settings.seoTitleSuffix,
      template: `%s | ${cms.settings.companyName}`,
    },
    description: cms.settings.seoDefaultDescription,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: cms.settings.companyName,
      title: cms.settings.seoTitleSuffix,
      description: cms.settings.seoDefaultDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: cms.settings.seoTitleSuffix,
      description: cms.settings.seoDefaultDescription,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await readCMSData();
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  const onVerifySubdomain = isVerifyHost(host);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cms.settings.companyName,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://spaceontechnology.com",
    email: cms.settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#050C09] text-[#F4F6F5]">
        <ScrollProgressBar />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar services={cms.services} isVerifySubdomain={onVerifySubdomain} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer
          settings={cms.settings}
          services={cms.services}
          industries={cms.industries}
          isVerifySubdomain={onVerifySubdomain}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
