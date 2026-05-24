import React from 'react';
import { Helmet } from 'react-helmet-async';
import WebsiteLayout from '../../layouts/WebsiteLayout';
import PricingSection from '../landing/sections/PricingSection';
import FAQSection from '../landing/sections/FAQSection';

/**
 * Dedicated Public Standalone Pricing Page.
 * Renders full tier details alongside frequently asked questions for high conversion context.
 */
const PricingPage = () => {
  return (
    <WebsiteLayout>
      <Helmet>
        <title>Pricing & Plans | ClinicBook Enterprise</title>
        <meta 
          name="description" 
          content="Simple, transparent plans tailored for Indian patients seeking priority healthcare queue skips, and clinic practitioners optimizing their daily medical workflow channels." 
        />
      </Helmet>
      
      <div className="bg-slate-50 dark:bg-slate-950">
        
        {/* Visual Hero Accent Top Banner */}
        <div className="relative pt-16 pb-2 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.06),transparent_50%)] pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Flexible Plans Built for <span className="bg-gradient-to-r from-teal-500 to-emerald-400 bg-clip-text text-transparent">Every Need</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-4 max-w-lg mx-auto font-medium">
              Join thousands of users across India using ClinicBook to access smart clinical workflows and instant queue skipped priority bookings.
            </p>
          </div>
        </div>

        {/* 1. Core Pricing Grid */}
        <PricingSection />

        {/* 2. Contextual FAQs Segment */}
        <FAQSection />

      </div>
    </WebsiteLayout>
  );
};

export default PricingPage;
export { PricingPage };
