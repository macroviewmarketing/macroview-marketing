import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FunnelHero } from "@/components/funnel/FunnelHero";
import { LogoMarquee } from "@/components/funnel/LogoMarquee";
import { StatsSection } from "@/components/funnel/StatsSection";
import { EngineSection } from "@/components/funnel/EngineSection";
import { FounderSection } from "@/components/funnel/FounderSection";
import { OnSetAbroad } from "@/components/funnel/OnSetAbroad";
import { WorkSection } from "@/components/funnel/WorkSection";
import { TestimonialsSection } from "@/components/funnel/TestimonialsSection";
import { FaqSection } from "@/components/funnel/FaqSection";
import { ServicesSection } from "@/components/funnel/ServicesSection";
import type { ReactNode } from "react";
import { FinalCta } from "@/components/funnel/FinalCta";
import { useEffect } from "react";
import { useScrollDots, scrollToSection } from "@/hooks/useScrollDots";
import { ServiceChooser } from "@/components/funnel/ServiceChooser";

const Index = ({ pricingContent }: { pricingContent?: ReactNode }) => {
  const { scrolled } = useScrollDots();

  // Arriving from another page's "Book a call" (/#book): scroll to the calendar once it has rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(() => scrollToSection(id), 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar scrolled={scrolled} />
      <ServiceChooser />

      <main id="snap-root" className="funnel">
        <FunnelHero showPricing={Boolean(pricingContent)} />
        <WorkSection />
        <LogoMarquee />
        <StatsSection />
        <TestimonialsSection />
        <FounderSection />
        <OnSetAbroad />
        <EngineSection />
        <ServicesSection />
        {pricingContent}
        <FaqSection />
        <FinalCta />
        <Footer />
      </main>
    </>
  );
};

export default Index;
