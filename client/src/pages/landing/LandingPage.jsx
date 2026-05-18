import React from 'react';
import SEO from '../../components/SEO';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
import HowItWorksSection from './sections/HowItWorksSection';
import FeaturesSection from './sections/FeaturesSection';
import TestimonialsSection from './sections/TestimonialsSection';
import PricingSection from './sections/PricingSection';
import FAQSection from './sections/FAQSection';

/**
 * LandingPage — Prompt 3 → 9
 * Assembles all premium marketing sections with SEO metadata.
 * WebsiteLayout is applied at the route level in App.jsx.
 */
const LandingPage = () => (
  <>
    <SEO
      title="ClinicBook — Book Doctor Appointments Instantly in India"
      description="Find verified doctors near you. Book appointments in real-time, consult via HD video, manage health records, and get AI-powered health guidance — all on ClinicBook India."
      keywords={[
        'book doctor appointment online India',
        'doctor near me',
        'online doctor consultation',
        'video consultation India',
        'ClinicBook',
        'healthcare booking platform India',
        'find specialist doctor Mumbai',
        'WhatsApp doctor booking',
      ]}
      ogImage="https://res.cloudinary.com/clinicbook/image/upload/v1/og-home.png"
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How do I book a doctor appointment on ClinicBook?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can book via the website, app, or WhatsApp. Most bookings complete in under 90 seconds.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are doctors on ClinicBook verified?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, all doctors undergo a 5-step verification process including MCI registration and license checks.',
              },
            },
          ],
        },
      ]}
    />

    <div className="relative overflow-hidden">
      {/* 1. Hero — animated phone mockup, floating cards, social proof */}
      <HeroSection />

      {/* 2. Stats — counters + city marquee ticker */}
      <StatsSection />

      {/* 3. How It Works — 3-step cards + WhatsApp mockup */}
      <HowItWorksSection />

      {/* 4. Features — tabbed showcase with interactive visuals */}
      <FeaturesSection />

      {/* 5. Testimonials — dark section, paginated 3-col cards */}
      <TestimonialsSection />

      {/* 6. Pricing — toggle monthly/annual, 3 tiers */}
      <PricingSection />

      {/* 7. FAQ — sticky sidebar + accordion */}
      <FAQSection />
    </div>
  </>
);

export default LandingPage;
export { LandingPage };
