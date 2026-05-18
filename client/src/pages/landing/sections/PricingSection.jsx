import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X as XIcon, ChevronDown, ChevronUp, Zap, HelpCircle } from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';

/* ─── Plan data ─────────────────────────────────────────────────── */
const patientPlans = [
  {
    id: 'free',
    name: 'Free Starter',
    monthly: 0,
    annual: 0,
    tagline: 'Essential access for beginners',
    features: [
      'Book up to 3 appointments/month',
      'Instant WhatsApp booking assistant',
      'Lifetime digital health prescriptions',
      'Basic health record locker (2 GB)',
      'Self-service web support portal',
    ],
    allFeatures: [
      'Book up to 3 appointments/month',
      'Instant WhatsApp booking assistant',
      'Lifetime digital health prescriptions',
      'Basic health record locker (2 GB)',
      'Self-service web support portal',
    ],
    unavailable: ['Video consultations', 'AI health assistant', 'Priority booking', 'Family profiles'],
    cta: 'Get Started Free',
    popular: false,
    dark: false,
  },
  {
    id: 'pro',
    name: 'Pro Health Care',
    monthly: 199,
    annual: 119,
    tagline: 'For active families & health monitoring',
    features: [
      'Unlimited bookings & confirmations',
      'Priority slot access & cancellation recovery',
      '10 HD Telehealth video consults/month',
      'AI symptom assistant & specialist suggestion',
      'Secured family health records (50 GB)',
      'Sub-profiles for up to 4 family members',
      'Priority chat & dedicated phone support',
    ],
    allFeatures: [
      'Unlimited bookings & confirmations',
      'Priority slot access & cancellation recovery',
      '10 HD Telehealth video consults/month',
      'AI symptom assistant & specialist suggestion',
      'Secured family health records (50 GB)',
      'Sub-profiles for up to 4 family members',
      'Priority chat & dedicated phone support',
      'Automated medicine prescription refills',
      'Premium lab report trends analysis',
    ],
    unavailable: [],
    cta: 'Start Pro Trial',
    popular: true,
    dark: false,
  },
  {
    id: 'premium',
    name: 'Premium Concierge',
    monthly: 499,
    annual: 299,
    tagline: 'Full concierge personalized health',
    features: [
      'Everything in Pro Care tier',
      'Unlimited Telehealth video consultations',
      'Personal dedicated health care manager',
      'Complimentary annual wellness blood-checks',
      'Unlimited encrypted document storage',
      'Unlimited family profiles & histories',
      '24/7 priority emergency triage support',
    ],
    allFeatures: [
      'Everything in Pro Care tier',
      'Unlimited Telehealth video consultations',
      'Personal dedicated health care manager',
      'Complimentary annual wellness blood-checks',
      'Unlimited encrypted document storage',
      'Unlimited family profiles & histories',
      '24/7 priority emergency triage support',
      'Free home diagnostic sample extraction',
      'Cross-border digital consultations',
    ],
    unavailable: [],
    cta: 'Get Premium Care',
    popular: false,
    dark: true,
  },
];

/* Comparison Table Row Data */
const comparisonRows = [
  { feature: 'Monthly Appointments Limit', free: '3 appointments', pro: 'Unlimited', premium: 'Unlimited' },
  { feature: 'WhatsApp Booking Support', free: 'Basic Bot', pro: 'Interactive Bot', premium: 'Dedicated Priority Bot' },
  { feature: 'HD Video consultations', free: '✘', pro: '10 / month', premium: 'Unlimited' },
  { feature: 'Encrypted Locker Space', free: '2 GB Basic', pro: '50 GB Secure', premium: 'Unlimited Storage' },
  { feature: 'AI Symptom Checker', free: '✘', pro: '✓ (Gemini Tier)', premium: '✓ (Gemini Tier)' },
  { feature: 'Family Profiles Limit', free: '1 User Profile', pro: 'Up to 4 Profiles', premium: 'Unlimited Family members' },
  { feature: 'Dedicated Wellness Support', free: 'Email support', pro: 'Phone & Chat Support', premium: '24/7 Concierge line' },
  { feature: 'Home Blood Sample Capture', free: '✘', pro: 'Discounted', premium: '✓ Included Free' },
  { feature: 'International Consultation', free: '✘', pro: '✘', premium: '✓ Included Free' }
];

/* ─── PricingSection ─────────────────────────────────────────────── */
const PricingSection = () => {
  const [annual, setAnnual] = useState(false);
  const [expanded, setExpanded] = useState({});
  const [showCompareTable, setShowCompareTable] = useState(false);

  const toggleExpand = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="py-24 bg-zinc-50 dark:bg-darkBase relative" id="pricing">
      
      {/* Soft Glow decorative backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-teal-400/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-indigo-400/4 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <AnimatedSection direction="up" className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-450 bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/40">
            Simple Plans
          </span>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
            Transparent Pricing, <span className="bg-gradient-to-r from-teal-555 to-indigo-600 bg-clip-text text-transparent font-black">No Hidden Fees</span>
          </h2>
          
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto text-sm leading-relaxed">
            Start free. Upgrade when you need more. Cancel anytime.
          </p>

          {/* Premium Segmented Toggle control (Prompt 6) */}
          <div className="pt-6">
            <div className="relative bg-zinc-150/70 dark:bg-zinc-900 rounded-full p-1 flex items-center w-56 mx-auto border border-zinc-200/60 dark:border-zinc-800/80">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`relative flex-1 py-2 text-xs font-extrabold transition-colors duration-300 rounded-full z-10 ${
                  !annual ? 'text-white' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                Monthly
                {!annual && (
                  <motion.div
                    layoutId="billingCycleIndicator"
                    className="absolute inset-0 bg-teal-600 dark:bg-teal-550 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`relative flex-1 py-2 text-xs font-extrabold transition-colors duration-300 rounded-full z-10 ${
                  annual ? 'text-white' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                Annual
                {annual && (
                  <motion.div
                    layoutId="billingCycleIndicator"
                    className="absolute inset-0 bg-teal-600 dark:bg-teal-550 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                  />
                )}
              </button>
            </div>

            {/* Scale bounce discount badge */}
            <div className="h-6 mt-3 flex items-center justify-center">
              <AnimatePresence>
                {annual && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7, y: -6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.7, y: -6 }}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-[10px] font-black rounded-full border border-emerald-250 dark:border-emerald-900/50 shadow-sm"
                  >
                    🚀 Save up to 40%
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </AnimatedSection>

        {/* Pricing Plan Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {patientPlans.map((plan, idx) => {
            const price = annual ? plan.annual : plan.monthly;
            const isExpanded = expanded[plan.id];
            const visibleFeatures = isExpanded ? plan.allFeatures : plan.features.slice(0, 5);

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative rounded-3xl ${
                  plan.popular
                    ? 'scale-[1.03] shadow-premium-xl z-20 border-[2px] border-teal-500/30'
                    : 'shadow-premium z-10 border border-zinc-150 dark:border-zinc-800'
                } transition-all duration-300 hover:translate-y-[-4px] bg-white dark:bg-zinc-950 overflow-hidden flex flex-col justify-between`}
              >
                {/* Visual gradient backdrop overlay for the pro card */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-teal-500/10 to-indigo-500/10 rounded-full blur-2xl" />
                )}

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Pro or Popular pill */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-1">{plan.name}</h3>
                        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 leading-normal pr-4">{plan.tagline}</p>
                      </div>
                      
                      {plan.popular && (
                        <span className="px-3.5 py-1.5 bg-gradient-to-r from-teal-500 to-indigo-650 text-white text-[10px] font-black rounded-full shadow-sm whitespace-nowrap flex items-center gap-1">
                          <Zap className="h-3 w-3 fill-white" /> Popular
                        </span>
                      )}
                    </div>

                    {/* Styled Price elements with superscript Rupee sign (Prompt 6) */}
                    <div className="mb-6 flex items-baseline select-none">
                      <sup className="text-xl font-black text-zinc-900 dark:text-white mr-0.5">₹</sup>
                      <span className="text-5xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none">
                        {price}
                      </span>
                      {price > 0 && (
                        <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 ml-1.5 uppercase tracking-wider">
                          / Month
                        </span>
                      )}
                    </div>

                    {/* Partition divider */}
                    <div className="h-px bg-zinc-100 dark:bg-zinc-800 mb-6" />

                    {/* Features list using round visual checkmarks */}
                    <ul className="space-y-3.5 mb-6">
                      {visibleFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-left">
                          <div className="w-5 h-5 rounded-full bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center flex-shrink-0 mt-0.5 border border-teal-100/50 dark:border-teal-900/30">
                            <Check className="h-3 w-3 text-teal-600 dark:text-teal-400 stroke-[3]" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 leading-normal">{f}</span>
                        </li>
                      ))}
                      {!isExpanded && plan.unavailable?.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-left">
                          <div className="w-5 h-5 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center flex-shrink-0 mt-0.5 border border-zinc-200/40 dark:border-zinc-800/40">
                            <XIcon className="h-2.5 w-2.5 text-zinc-400 dark:text-zinc-600 stroke-[2.5]" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-zinc-400 dark:text-zinc-600 line-through leading-normal">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Toggle list expansion control */}
                  <div>
                    {plan.allFeatures.length > 5 && (
                      <button
                        onClick={() => toggleExpand(plan.id)}
                        className="flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-teal-500 mb-5 transition-colors"
                      >
                        {isExpanded ? (
                          <><ChevronUp className="h-3.5 w-3.5" /> Show fewer features</>
                        ) : (
                          <><ChevronDown className="h-3.5 w-3.5" /> Show all {plan.allFeatures.length} features</>
                        )}
                      </button>
                    )}

                    {/* Action CTA buttons */}
                    <button
                      className={`w-full py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-teal-500 to-indigo-650 hover:from-teal-600 hover:to-indigo-700 text-white shadow-md hover:shadow-lg'
                          : plan.dark
                          ? 'bg-zinc-800 dark:bg-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-800 text-white'
                          : 'border-2 border-zinc-200 dark:border-zinc-800 text-zinc-750 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Collapsible features comparison table (Prompt 6) */}
        <div className="mt-14 max-w-4xl mx-auto text-center">
          <button
            onClick={() => setShowCompareTable((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 dark:border-zinc-800 rounded-full text-xs font-bold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors shadow-sm cursor-pointer"
          >
            <span>{showCompareTable ? 'Hide Complete Feature Grid' : 'Compare All Plan Features'}</span>
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showCompareTable ? 'rotate-180' : ''}`} />
          </button>

          {/* Smooth collapsing comparison content */}
          <AnimatePresence>
            {showCompareTable && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="overflow-hidden mt-8 text-left bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-2xl shadow-lg"
              >
                <div className="overflow-x-auto p-4 sm:p-6">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-100 dark:border-zinc-800">
                        <th className="py-4 text-left text-xs font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Features Grid</th>
                        <th className="py-4 text-center text-xs font-black text-teal-600 uppercase tracking-wider">Starter</th>
                        <th className="py-4 text-center text-xs font-black text-indigo-500 uppercase tracking-wider">Pro Care</th>
                        <th className="py-4 text-center text-xs font-black text-zinc-800 dark:text-white uppercase tracking-wider">Premium</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row, i) => (
                        <tr key={i} className="border-b border-zinc-50 dark:border-zinc-900/60 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40 transition-colors">
                          <td className="py-3.5 text-xs font-extrabold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                            <span>{row.feature}</span>
                            <HelpCircle className="w-3 h-3 text-zinc-300 dark:text-zinc-650 cursor-help" />
                          </td>
                          <td className="py-3.5 text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400">{row.free}</td>
                          <td className="py-3.5 text-center text-xs font-bold text-zinc-800 dark:text-zinc-200">{row.pro}</td>
                          <td className="py-3.5 text-center text-xs font-bold text-teal-600 dark:text-teal-400">{row.premium}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* GST warning / bottom disclaimer note */}
        <p className="text-center text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mt-12">
          All packages standard with 14 days zero-risk test phase. Cancellation requires single-click command inside system profiles. · GST applies to Indian businesses.
        </p>

      </div>
    </section>
  );
};

export default PricingSection;
export { PricingSection };
