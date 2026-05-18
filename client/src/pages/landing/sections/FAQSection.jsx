import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';

/* ─── FAQ data ───────────────────────────────────────────────────── */
const faqs = [
  {
    q: 'How do I book an appointment on ClinicBook?',
    a: 'You can book in three ways: through our app, via website, or by sending a WhatsApp message to our AI booking bot. The bot works in English, Hindi, Marathi, and Gujarati. Most bookings complete in under 90 seconds.',
  },
  {
    q: 'Are the doctors on ClinicBook verified?',
    a: 'Yes, every doctor on ClinicBook goes through a rigorous 5-step verification process: medical license check, MCI registration verification, qualification validation, background check, and practice address confirmation. We display verified badges to make it easy to identify them.',
  },
  {
    q: 'Is my health data safe on ClinicBook?',
    a: 'Your data is encrypted with AES 256-bit encryption at rest and in transit. We follow DISHA (Digital Information Security in Healthcare Act) guidelines and never sell your data to third parties. You control who sees your health records.',
  },
  {
    q: 'Can I get a digital prescription?',
    a: 'Yes! After every consultation — whether in-person or video — your doctor can generate a digital prescription directly on ClinicBook. It\'s legally valid, digitally signed, and accessible in your health records forever.',
  },
  {
    q: 'How does video consultation work?',
    a: 'Video consultations run on our end-to-end encrypted video platform. No download required — just click the link in your appointment confirmation. Consultations are billed per 15-minute slot and include a digital prescription if needed.',
  },
  {
    q: 'What if I need to cancel or reschedule?',
    a: 'You can cancel or reschedule up to 2 hours before your appointment at no charge. Cancellations within 2 hours may incur a 50% fee. Clinics may have their own policies, which are clearly shown before booking.',
  },
  {
    q: 'Is ClinicBook available in my city?',
    a: 'ClinicBook is currently live in Mumbai, Pune, Delhi NCR, Bangalore, Chennai, Hyderabad, Ahmedabad, Kolkata, Jaipur, Surat, Indore, and Chandigarh. We add new cities every month. Video consultations are available nationwide.',
  },
];

/* ─── Standalone premium accordion card (Prompt 7) ────────────────── */
const FAQItemCard = ({ item }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={`rounded-2xl border transition-all duration-300 ${
        open
          ? 'bg-zinc-50 dark:bg-zinc-900/60 border-teal-500/20 shadow-md'
          : 'bg-white dark:bg-zinc-950 border-zinc-150 dark:border-zinc-850 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm'
      } p-5 sm:p-6 mb-4`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left group transition-colors"
        aria-expanded={open}
      >
        <span className="font-extrabold text-zinc-900 dark:text-white text-sm sm:text-base pr-4 leading-snug">
          {item.q}
        </span>
        
        {/* Dynamic active circle indicator */}
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            open
              ? 'bg-teal-600 text-white shadow-md rotate-180'
              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 group-hover:scale-105'
          }`}
        >
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </div>
      </button>

      {/* Smooth collapser for description */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-zinc-200/50 dark:border-zinc-800/40 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed text-left">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ─── FAQSection ─────────────────────────────────────────────────── */
const FAQSection = () => (
  <section className="py-24 bg-white dark:bg-darkBase relative" id="faq">
    
    {/* Decorative background grid */}
    <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

        {/* Left column - sticky with beautiful CTA */}
        <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-24 text-left">
          <AnimatedSection direction="left">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/40">
                Common Questions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                Everything You<br />Need to Know
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                Can't find what you're looking for? Our team is available 24/7 to assist you.
              </p>
            </div>

            {/* Jaw-dropping Metallic dark/cyan glow help card (Prompt 7) */}
            <div className="mt-10 p-7 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-teal-500/20 shadow-[0_12px_40px_rgba(20,184,166,0.1)] relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl group-hover:bg-teal-500/20 transition-all duration-300" />
              
              <h3 className="font-extrabold text-lg text-white mb-2 relative z-10 flex items-center gap-2">
                <span>Still have questions?</span>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              </h3>
              
              <p className="text-xs text-zinc-400 mb-6 leading-relaxed relative z-10">
                Our support team is live and responds in under 2 hours, 7 days a week.
              </p>
              
              <div className="space-y-3.5 relative z-10">
                <a
                  href="mailto:support@clinicbook.in"
                  className="flex items-center justify-between bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-bold text-white transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-teal-400" />
                    <span>Email Priority Desk</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
                
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 rounded-xl px-4 py-3.5 text-xs font-bold text-white transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-teal-400" />
                    <span>WhatsApp Concierge</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Right column — scrollable accordion of standalone premium cards */}
        <AnimatedSection direction="right" className="lg:col-span-3">
          <div className="w-full">
            {faqs.map((item) => (
              <FAQItemCard key={item.q} item={item} />
            ))}
          </div>
        </AnimatedSection>

      </div>
    </div>
  </section>
);

export default FAQSection;
export { FAQSection };
