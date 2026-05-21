import React from 'react';
import WebsiteLayout from '../../layouts/WebsiteLayout';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
import HowItWorksSection from './sections/HowItWorksSection';
import FeaturesSection from './sections/FeaturesSection';
import TestimonialsSection from './sections/TestimonialsSection';
import PricingSection from './sections/PricingSection';
import FAQSection from './sections/FAQSection';

/**
 * Main Public Landing Page.
 * Assembles alternating marketing sections inside the premium WebsiteLayout frame.
 */
const LandingPage = () => {
  return (
    <WebsiteLayout>
      <div className="relative overflow-hidden">
        
        {/* 1. Hero Block with visual animations */}
        <HeroSection />

        {/* 2. Stats and City tickers */}
        <StatsSection />

        {/* 3. Step timeline descriptions */}
        <HowItWorksSection />

        {/* 4. Tabbed features modules */}
        <FeaturesSection />

        {/* 5. Star review carousels */}
        <TestimonialsSection />

        {/* 6. Multi-tier pricing structures */}
        <PricingSection />

        {/* 7. Accordion FAQs panels */}
        <FAQSection />

      </div>
    </WebsiteLayout>
  );
};

export default LandingPage;
export { LandingPage };
