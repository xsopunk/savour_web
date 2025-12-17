
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/layout/HeroSection";
import { HeroPlatformWrapper } from "@/components/layout/HeroPlatformWrapper";
import { PlatformShowcase } from "@/components/sections/PlatformShowcase";
import { ScrollLayout } from "@/components/scroll-engine/ScrollLayout";

import { CommandCenterSection } from "@/components/sections/CommandCenterSection";
import { AIForecastingDemo } from "@/components/sections/AIForecastingDemo";
import { MetricsBentoGrid } from "@/components/sections/MetricsBentoGrid";
import { DeviceShowcase } from "@/components/sections/DeviceShowcase";
import { Footer } from "@/components/layout/Footer";
import { setRequestLocale } from 'next-intl/server';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-neutral-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Savoré',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Cloud',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            description: 'The all-in-one operating system for modern hospitality.',
            author: {
                '@type': 'Organization',
                name: 'icacorp.org'
            }
          }),
        }}
      />
      <Navbar />
      <HeroPlatformWrapper>
        <HeroSection />
        <PlatformShowcase />
      </HeroPlatformWrapper>
      <ScrollLayout />

      <AIForecastingDemo />
      <CommandCenterSection />
      <DeviceShowcase />
      <MetricsBentoGrid />
      <Footer />
    </main>
  );
}
