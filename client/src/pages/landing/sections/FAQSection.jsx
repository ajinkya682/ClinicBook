import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, HeartHandshake } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How does the SMS OTP login work?',
      answer: 'ClinicBook operates with zero password management hassles. When logging in, simply enter your 10-digit mobile number. You will instantly receive a secure 6-digit verification code via SMS. Enter it to sign in or register instantly.',
    },
    {
      question: 'Are physical clinic consultations different from video consultations?',
      answer: 'No, ClinicBook handles both physical in-person appointments and digital video consultation slots. When booking, select either "Walk-in" or "Online Video call". For video consults, connect instantly via high-fidelity, WebRTC encrypted peer video channels straight in your browser.',
    },
    {
      question: 'How secure are my digital medical reports?',
      answer: 'Your health records and clinical history are stored inside our secure records vault using industry-grade 256-bit AES database encryption. Only you and your authorized consulting medical specialists can access or download these PDF files.',
    },
    {
      question: 'Is there any commission or extra platform charges when booking?',
      answer: 'Zero platform commission fees! Patients pay the exact physician consultation fees set directly by partner clinics. ClinicBook does not append hidden brokerage or commission charges on booking transactions.',
    },
    {
      question: 'How do clinic owners verify and approve patient appointments?',
      answer: 'Clinic Owners receive real-time dashboard updates and WhatsApp notifications for new bookings. They can verify payment receipts, view medical histories shared voluntarily, and mark slots as confirmed or rescheduled instantly.',
    },
  ];

  // Dynamically compile JSON-LD schema representing FAQPage structures for SEO crawlers
  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative bg-white dark:bg-slate-900 py-24 overflow-hidden border-b border-slate-100 dark:border-slate-800">
      
      {/* 1. SEO Head Meta Injections using react-helmet-async */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(jsonLdSchema)}
        </script>
      </Helmet>

      {/* Ambient background blur circles */}
      <div className="absolute top-1/3 left-[-10%] w-[300px] h-[300px] bg-teal-100/30 dark:bg-teal-900/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[-10%] w-[300px] h-[300px] bg-emerald-100/30 dark:bg-emerald-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
            FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Frequently Answered Questions
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Got questions about booking slots, video calls, or record securities? Find answers below.
          </p>
        </div>

        {/* Accordions timeline listing */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none gap-4"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <span className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {faq.question}
                  </span>
                </div>
                <div className={`p-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-slate-500 transition-transform duration-300 ${
                  openIndex === idx ? 'rotate-180' : ''
                }`}>
                  <ChevronDown className="h-4.5 w-4.5" />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-900/60 leading-relaxed pl-14">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

        {/* Support callout footer block */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-slate-500 font-semibold bg-slate-100 dark:bg-slate-950 px-4 py-2.5 rounded-full border border-slate-200/30 dark:border-slate-800/30">
            <HeartHandshake className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" />
            Still have questions? Reach our active support channels at{' '}
            <a href="mailto:support@clinicbook.com" className="text-teal-600 dark:text-teal-400 hover:underline">
              support@clinicbook.com
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
export { FAQSection };
