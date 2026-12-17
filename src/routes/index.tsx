import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/home/HomeHero";
import { TechTicker } from "@/components/TechTicker";
import { HomeWhatWeDo } from "@/components/home/HomeWhatWeDo";
import { HomeCoreCapabilities } from "@/components/home/HomeCoreCapabilities";
import { HomeCertifications } from "@/components/home/HomeCertifications";
import { HomeWhyUs } from "@/components/home/HomeWhyUs";
import { HomeHowWeWork } from "@/components/home/HomeHowWeWork";
import { HomeEvidence } from "@/components/home/HomeEvidence";
import { HomeCaseStudy } from "@/components/home/HomeCaseStudy";
import { HomeInsights } from "@/components/home/HomeInsights";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("/"),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <HomeHero />

      {/* 1.5 Client Logos Ticker */}
      <TechTicker title="TRUSTED BY CLIENTS ACROSS DIVERSE INDUSTRIES" />

      {/* 2. What We Do */}
      <HomeWhatWeDo />

      {/* 3. Our Core Capabilities (3 Cards) */}
      <HomeCoreCapabilities />

      {/* 4. Why ConfigUSA */}
      <HomeWhyUs />

      {/* 4.5 Official Certifications & Compliance */}
      <HomeCertifications />

      {/* 5. How We Work (5-Step Flow) */}
      <HomeHowWeWork />

      {/* 6. Evidence of Delivery (4 Stat Tiles) */}
      <HomeEvidence />

      {/* 7. Featured Case Study (3-Column Split Card) */}
      <HomeCaseStudy />

      {/* 8. Insights (3 Cards) */}
      <HomeInsights />

      {/* 9. Final CTA Strip */}
      <HomeFinalCTA />
    </div>
  );
}
