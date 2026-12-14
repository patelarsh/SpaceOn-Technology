import React from "react";
import { readCMSData } from "@/lib/cms";
import { HeroSection } from "@/components/HeroSection";
import { TrustedCompaniesMarquee } from "@/components/home/TrustedCompaniesMarquee";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { AISolutionsSection } from "@/components/home/AISolutionsSection";
import { FeaturedWorkSection } from "@/components/home/FeaturedWorkSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhySpaceonSection } from "@/components/home/WhySpaceonSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechStackSection } from "@/components/home/TechStackSection";
import { AboutAndTrustSection } from "@/components/home/AboutAndTrustSection";
import { InsightsPreviewSection } from "@/components/home/InsightsPreviewSection";
import { ContactConversionSection } from "@/components/home/ContactConversionSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await readCMSData();

  return (
    <>
      <HeroSection
        eyebrow={cms.settings.heroEyebrow}
        headline={cms.settings.heroHeadline}
        description={cms.settings.heroDescription}
        industries={cms.industries}
      />
      <TrustedCompaniesMarquee />
      <ServicesShowcase services={cms.services} />
      <FeaturedWorkSection projects={cms.projects} />
      <AISolutionsSection solutions={cms.aiSolutions} />
      <ProcessSection />
      <WhySpaceonSection />
      <InsightsPreviewSection articles={cms.articles} />
      <IndustriesSection industries={cms.industries} />
      <TechStackSection />
      <AboutAndTrustSection
        settings={cms.settings}
        testimonials={cms.testimonials}
      />
      <ContactConversionSection settings={cms.settings} />
    </>
  );
}
