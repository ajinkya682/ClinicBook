import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ShieldAlert, BadgeInfo } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PricingSection = () => {
  const navigate = useNavigate();
  const [roleMode, setRoleMode] = useState('patient'); // 'patient' | 'clinic'
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  const patientPlans = [
    {
      name: 'Bronze (Free)',
      desc: 'Perfect for occasional clinic visits and simple healthcare tracking.',
      priceMonthly: 0,
      priceAnnual: 0,
      features: [
        'Book 3 slots per month',
        'Standard waiting times',
        'Store up to 5 health documents',
        'Standard clinic consultation fees',
        'Basic customer support',
      ],
      notIncluded: [
        'Priority queue skip',
        'Unlimited secure digital vault',
        'AI Symptom Smart Scanner',
        'Zero-commission billing consults',
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Gold (Premium Patient)',
      desc: 'Engineered for individuals wanting priority booking and medical archive locks.',
      priceMonthly: 199,
      priceAnnual: 149, // Billed annually at 149/mo
      features: [
        'Unlimited direct booking slots',
        'Priority queue skip (Zero waiting room time)',
        'Unlimited secure digital vault space',
        'Free integrated AI Symptom Scanner queries',
        'Zero commission platform charges',
        '24/7 Priority support hotline',
      ],
      notIncluded: [],
      cta: 'Upgrade to Gold Plan',
      popular: true,
    },
  ];

  const clinicPlans = [
    {
      name: 'Single Practitioner',
      desc: 'Ideal for independent doctor clinics organizing active schedules.',
      priceMonthly: 1499,
      priceAnnual: 1125, // Billed annually
      features: [
        '1 Doctor login account',
        'Real-time live calendar scheduler',
        'Integrated WhatsApp automated bot alerts',
        'Digital clinical records dashboard',
        'Up to 1,000 active patient bookings',
        'Payment gateway integration ready',
      ],
      notIncluded: [
        'Multi-specialist dashboard hubs',
        'Hospital-wide administrative controls',
      ],
      cta: 'Start Clinic Trial',
      popular: false,
    },
    {
      name: 'Multi-Specialty Center',
      desc: 'Designed for corporate hospital setups and larger polyclinics.',
      priceMonthly: 3999,
      priceAnnual: 2999, // Billed annually
      features: [
        'Unlimited doctor login accounts',
        'Polyclinic centralized schedule hub',
        'Priority WhatsApp bot automation',
        'Enterprise digital records timeline',
        'Unlimited active patient bookings',
        'Custom hospital portal themes branding',
        'Dedicated account manager assistance',
      ],
      notIncluded: [],
      cta: 'Register Hospital',
      popular: true,
    },
  ];

  const currentPlans = roleMode === 'patient' ? patientPlans : clinicPlans;

  return (
    <section id="pricing" className="relative bg-slate-50 dark:bg-slate-950 py-24 overflow-hidden border-b border-slate-100 dark:border-slate-900">
      
      {/* Decorative BG Blurs */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] bg-teal-100/30 dark:bg-teal-900/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-[300px] h-[300px] bg-emerald-100/30 dark:bg-emerald-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
            Fair Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Transparent Pricing Models for Everyone
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Choose the subscription model that aligns perfectly with your medical care or clinic management requirements.
          </p>
        </div>

        {/* 1. Toggle Selector: Patients vs Clinics */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-200/60 dark:bg-slate-900 border border-slate-300/40 dark:border-slate-800 p-1.5 rounded-2xl flex gap-1 shadow-inner">
            <button
              onClick={() => setRoleMode('patient')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all ${
                roleMode === 'patient'
                  ? 'bg-white dark:bg-slate-950 text-teal-600 dark:text-teal-400 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              For Patients
            </button>
            <button
              onClick={() => setRoleMode('clinic')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all ${
                roleMode === 'clinic'
                  ? 'bg-white dark:bg-slate-950 text-teal-600 dark:text-teal-400 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              For Clinic Owners
            </button>
          </div>
        </div>

        {/* 2. Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3.5 mb-16">
          <span className={`text-sm font-semibold ${billingCycle === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className="w-12 h-6.5 bg-teal-600 rounded-full p-1 transition-colors duration-200 relative focus:outline-none"
            aria-label="Toggle billing cycle"
          >
            <div
              className={`h-4.5 w-4.5 rounded-full bg-white transition-all shadow-md ${
                billingCycle === 'annual' ? 'translate-x-5.5' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm font-semibold flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
            Annual Billing
            <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
              Save 25%
            </span>
          </span>
        </div>

        {/* 3. Tiers Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20 items-stretch">
          {currentPlans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`bg-white dark:bg-slate-900 border rounded-3xl p-8 flex flex-col justify-between relative shadow-xl text-left h-full ${
                plan.popular
                  ? 'border-2 border-teal-500 dark:border-teal-500 scale-[1.01] shadow-teal-500/5'
                  : 'border-slate-150 dark:border-slate-800'
              }`}
            >
              {/* Popular Shimmer Ribbon overlay */}
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-teal-500 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{plan.desc}</p>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-950 dark:text-white tracking-tight">
                    ₹{billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">/month</span>
                  {billingCycle === 'annual' && plan.priceMonthly > 0 && (
                    <span className="text-xs font-bold text-emerald-500 ml-2">
                      (Billed ₹{plan.priceAnnual * 12}/year)
                    </span>
                  )}
                </div>

                <hr className="border-slate-100 dark:border-slate-850" />

                {/* Features Checklists */}
                <ul className="space-y-3.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <div className="p-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-tight">
                        {feat}
                      </span>
                    </li>
                  ))}
                  
                  {plan.notIncluded && plan.notIncluded.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 opacity-40">
                      <div className="p-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex-shrink-0 mt-0.5">
                        <X className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-sm text-slate-500 font-medium leading-tight line-through">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => navigate('/login')}
                className={`w-full py-4 mt-8 font-extrabold text-sm rounded-2xl tracking-wide shadow-md transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white hover:scale-[1.02]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 hover:scale-[1.01]'
                }`}
              >
                {plan.cta}
              </button>

            </motion.div>
          ))}
        </div>

        {/* Dedicated Warning / Callout segment for Clinic Owners */}
        <div className="max-w-4xl mx-auto bg-teal-950/20 border border-teal-900/50 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between text-left gap-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-2xl text-teal-400 flex-shrink-0">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-extrabold text-white">
                Clinic Owners: Need Custom Configurations?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                We offer custom enterprise SLA agreements, multi-hospital network integrations, and direct custom server deployments for hospital chains across India.
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md shadow-teal-500/10 flex-shrink-0"
          >
            Contact Enterprise Sales
          </button>
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
export { PricingSection };
