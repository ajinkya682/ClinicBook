import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, CalendarCheck, Video, CheckCircle, ArrowRight } from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';

/* ─── Step data with custom gradients ───────────────────────────── */
const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Find Your Doctor',
    gradient: 'from-teal-500 to-teal-605',
    shadowColor: 'shadow-teal-500/20',
    accentColor: 'text-teal-600 dark:text-teal-400',
    bgColor: 'bg-teal-50 dark:bg-teal-950/40',
    description: 'Search by specialty, name, or clinic. Filter by insurance, language, and client ratings to locate the ideal specialist.',
    bullets: [
      '1,200+ verified specialists',
      'Real patient testimonials only',
      'Multilingual consulting available',
    ],
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Book in Seconds',
    gradient: 'from-indigo-500 to-indigo-650',
    shadowColor: 'shadow-indigo-500/20',
    accentColor: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/40',
    description: 'Choose instant bookings directly from real-time calendar grids. Fast, paperless, and backed by automated reminders.',
    bullets: [
      'Real-time slot calendars',
      'Instant bot WhatsApp booking',
      'Zero booking fees or deposits',
    ],
  },
  {
    number: '03',
    icon: Video,
    title: 'Consult & Get Better',
    gradient: 'from-emerald-500 to-emerald-605',
    shadowColor: 'shadow-emerald-500/20',
    accentColor: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    description: 'Consult via built-in HD secure video call. Receive encrypted digital prescriptions, care plans, and AI health summaries.',
    bullets: [
      'HD secure Telehealth portal',
      'Digital prescriptions on app',
      'AI post-consult care plan recap',
    ],
  },
];

/* ─── Curved SVG Step connector with travelling light dot (Prompt 3) ─── */
const StepConnector = () => (
  <div className="hidden lg:flex flex-col items-center justify-center px-4 pt-16 flex-shrink-0 select-none">
    <svg width="70" height="24" viewBox="0 0 70 24" fill="none" className="overflow-visible">
      <path
        d="M2 12C20 4, 50 20, 68 12"
        stroke="#E2E8F0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 4"
        className="dark:stroke-zinc-800"
      />
      {/* Framer-Motion traveling dot over path */}
      <motion.circle
        r="4"
        fill="#14B8A6"
        animate={{
          cx: [2, 20, 50, 68],
          cy: [12, 4, 20, 12]
        }}
        transition={{
          repeat: Infinity,
          duration: 3.5,
          ease: 'easeInOut'
        }}
      />
    </svg>
  </div>
);

/* ─── Auto-Animating WhatsApp Live Simulator (Prompt 3) ──────────── */
const whatsappTimeline = [
  { from: 'user', text: 'Hi', delay: 1000 },
  { from: 'bot', text: '👋 Welcome to ClinicBook!\nSelect language:\n\n1️⃣ English\n2️⃣ हिंदी\n3️⃣ मराठी', delay: 2500 },
  { from: 'user', text: '1', delay: 1500 },
  { from: 'bot', text: '📍 Please share your location or type your city name.', delay: 2500 },
  { from: 'user', text: 'Mumbai', delay: 1500 },
  { from: 'bot', text: '🏥 Top Clinics Near You:\n\n1. Apollo Clinics (Cardiology) — 0.8km\n2. Max Healthcare (General) — 1.4km\n\nReply with number to book.', delay: 3000 },
  { from: 'user', text: '1', delay: 1500 },
  { from: 'bot', text: '🎉 Appointment Confirmed!\n\n🏥 Apollo Clinics, Mumbai\n📅 Today, 10:30 AM\n👨‍⚕️ Dr. Priya Sharma (Cardiology)\n\nSee you there!', delay: 3500 },
];

const WhatsAppSimulator = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let active = true;

    const runSimulation = async () => {
      // 1. Reset simulation at end of timeline
      if (currentIndex === 0) {
        setMessages([]);
        await new Promise((r) => setTimeout(r, 800));
      }

      if (currentIndex >= whatsappTimeline.length) {
        // Pause before looping back
        await new Promise((r) => setTimeout(r, 5000));
        if (active) setCurrentIndex(0);
        return;
      }

      const nextMsg = whatsappTimeline[currentIndex];

      if (nextMsg.from === 'bot') {
        setIsTyping(true);
        // Realistic bot typing delay
        await new Promise((r) => setTimeout(r, Math.min(nextMsg.delay * 0.7, 1800)));
        setIsTyping(false);
      } else {
        // User typings take less time
        await new Promise((r) => setTimeout(r, 600));
      }

      if (active) {
        setMessages((prev) => [...prev, nextMsg]);
        setCurrentIndex((prev) => prev + 1);
      }
    };

    runSimulation();

    return () => {
      active = false;
    };
  }, [currentIndex]);

  return (
    <div className="relative mx-auto w-[290px] h-[550px] bg-zinc-900 rounded-[44px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border-[5px] border-zinc-800 p-2.5 overflow-hidden">
      {/* Speaker and Camera holes */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-950 rounded-full flex items-center justify-center z-30" />

      {/* Screen container */}
      <div className="w-full h-full rounded-[36px] overflow-hidden flex flex-col bg-[#F0F2F5] dark:bg-zinc-950 relative border border-zinc-850">
        
        {/* WhatsApp Header */}
        <div className="bg-[#075E54] dark:bg-[#128C7E] px-4 pt-7 pb-2.5 flex items-center gap-2.5 shadow-md flex-shrink-0 text-left">
          <div className="w-8 h-8 rounded-full bg-teal-105 dark:bg-teal-900 flex items-center justify-center font-extrabold text-xs text-teal-800 dark:text-teal-300">
            CB
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-white font-bold text-xs truncate">ClinicBook</p>
              {/* WhatsApp Green Verified Badge */}
              <span className="w-3 h-3 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[7px] font-black leading-none">✓</span>
            </div>
            <p className="text-[#B2DFDB] text-[9px] font-medium leading-none">Verified Healthcare Agent</p>
          </div>
        </div>

        {/* WhatsApp Chat Background Body */}
        <div 
          className="flex-1 p-3.5 space-y-3 overflow-y-auto bg-cover relative flex flex-col justify-end"
          style={{
            backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
            backgroundSize: 'contain',
            backgroundBlendMode: 'overlay',
          }}
        >
          {/* Scroll wrapper */}
          <div className="space-y-3 flex-1 overflow-y-auto scrollbar-none flex flex-col justify-end pt-12">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {/* Chat message card box */}
                <div
                  className={`relative max-w-[82%] px-3.5 py-2.5 text-[11px] leading-[1.4] whitespace-pre-wrap shadow-sm rounded-2xl ${
                    msg.from === 'user'
                      ? 'bg-[#DCF8C6] dark:bg-[#1E7246] text-zinc-900 dark:text-white rounded-br-none text-right'
                      : 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 rounded-bl-none text-left'
                  }`}
                >
                  <p className="pr-4">{msg.text}</p>
                  
                  {/* Message details footer line */}
                  <div className="flex items-center justify-end gap-1 mt-1.5 opacity-60 text-[8px] font-semibold text-right">
                    <span>10:30 AM</span>
                    {msg.from === 'user' && (
                      <span className="text-sky-500 font-bold leading-none select-none">✓✓</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Simulated typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-white dark:bg-zinc-800 px-3.5 py-2.5 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-zinc-405 dark:bg-zinc-550 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-405 dark:bg-zinc-550 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-405 dark:bg-zinc-550 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

/* ─── HowItWorksSection ──────────────────────────────────────────── */
const HowItWorksSection = () => (
  <section className="py-24 bg-white dark:bg-darkBase relative" id="how-it-works">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <AnimatedSection direction="up" className="text-center mb-20 space-y-4">
        {/* Custom full-rounded pill step badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-teal-700 dark:text-teal-350 bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-800/40 shadow-sm cursor-default">
          <span className="w-4 h-4 bg-teal-600 text-white rounded-full flex items-center justify-center text-[9px] font-black">3</span>
          <span>Simple Steps Process</span>
        </div>
        
        {/* Center optimized Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight max-w-[620px] mx-auto">
          Book in Less Time Than It Takes To<br />
          <span className="bg-gradient-to-r from-teal-500 to-indigo-650 bg-clip-text text-transparent font-black mt-1 inline-block">
            Make a Cup of Tea
          </span>
        </h2>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
          Three effortless steps from search to consultation. No paperwork, no waiting rooms.
        </p>
      </AnimatedSection>

      {/* Steps cards grid */}
      <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-0 mb-24">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -3 }}
                className="flex-1 bg-white dark:bg-darkElevated border border-zinc-100 dark:border-darkBorder rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgb(0,0,0,0.07)] dark:hover:shadow-[0_15px_40px_rgba(20,184,166,0.05)] transition-all duration-200 cursor-default flex flex-col justify-between"
              >
                <div>
                  {/* Step number circle - uniquely gradiented */}
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg ${step.shadowColor} mb-6`}>
                    <span className="text-2xl font-black text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className={`p-3 rounded-xl ${step.bgColor} inline-flex mb-5`}>
                    <Icon className={`h-6.5 w-6.5 ${step.accentColor}`} />
                  </div>

                  {/* Text */}
                  <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-450 leading-relaxed mb-6">{step.description}</p>

                  {/* Bullet features */}
                  <ul className="space-y-3">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${step.accentColor}`} />
                        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Micro-interaction interactive CTA link */}
                <div className="mt-8 pt-4 border-t border-zinc-50 dark:border-zinc-800/40">
                  <button className={`flex items-center gap-1.5 text-xs font-bold ${step.accentColor} group`}>
                    Try it free <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>

              {idx < steps.length - 1 && <StepConnector />}
            </React.Fragment>
          );
        })}
      </div>

      {/* WhatsApp booking phone mockup wrapper */}
      <AnimatedSection direction="up" delay={0.2} className="mt-20">
        <div className="bg-white dark:bg-darkElevated border border-zinc-150/80 dark:border-darkBorder rounded-3xl p-8 md:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            
            <div className="space-y-6 text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold text-emerald-700 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-900/40 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                WhatsApp Booking
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white leading-tight">
                Book via WhatsApp —<br />
                <span className="text-emerald-600 dark:text-emerald-400">No app download required</span>
              </h3>
              
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">
                Over 60% of ClinicBook appointments are completed via our conversational bot. 
                Get instant booking grids, confirmations, and automated delay notifications directly on WhatsApp.
              </p>
              
              <div className="flex flex-wrap gap-2.5 pt-1">
                {['English', 'हिंदी', 'मराठी', 'ગુજરાતી'].map((lang) => (
                  <span key={lang} className="px-3.5 py-1 bg-zinc-50 dark:bg-zinc-800 rounded-full text-xs font-bold text-zinc-600 dark:text-zinc-400 border border-zinc-150 dark:border-zinc-700/60">
                    {lang}
                  </span>
                ))}
              </div>
              
              <div className="pt-2">
                <a
                  href={`https://wa.me/919999999999?text=Hi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6.5 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-extrabold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.11 1.522 5.834L0 24l6.335-1.463A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.375l-.36-.213-3.728.861.924-3.618-.234-.373A9.818 9.818 0 0112 2.182c5.421 0 9.818 4.397 9.818 9.818 0 5.422-4.397 9.818-9.818 9.818z"/></svg>
                  <span>Start WhatsApp Booking</span>
                </a>
              </div>
            </div>

            {/* WhatsApp Simulator Mockup */}
            <WhatsAppSimulator />

          </div>
        </div>
      </AnimatedSection>

    </div>
  </section>
);

export default HowItWorksSection;
export { HowItWorksSection };
