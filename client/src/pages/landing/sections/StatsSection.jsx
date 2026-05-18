import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Stethoscope, Users, Building, Clock } from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';

/* ─── Animated counter with spring acceleration easing ─────────── */
const AnimatedCounter = ({ endValue, duration = 2200, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;
    let frame;
    const end = parseInt(endValue, 10);
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Accelerating curve (easeInCubic starting slow, accelerating at end)
      const eased = Math.pow(progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, endValue, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  );
};

/* ─── Stats data with customized icons ─────────────────────────── */
const stats = [
  {
    icon: Stethoscope,
    endValue: '2500',
    suffix: '+',
    label: 'Active Doctors',
    caption: 'Verified super-specialists',
  },
  {
    icon: Users,
    endValue: '50000',
    suffix: '+',
    label: 'Happy Patients',
    caption: 'Onboarded via OTP',
  },
  {
    icon: Building,
    endValue: '400',
    suffix: '+',
    label: 'Partner Clinics',
    caption: 'Across metropolitan India',
  },
  {
    icon: Clock,
    endValue: '100000',
    suffix: '+',
    label: 'Consultation Hours',
    caption: 'Delivered & growing daily',
  },
];

/* ─── Alternating Ticker Items ──────────────────────────────────── */
const tickerItems = [
  { type: 'city', text: 'Mumbai' },
  { type: 'trust', text: 'NABH Compliant' },
  { type: 'city', text: 'Pune' },
  { type: 'trust', text: '4.8 Star Rated' },
  { type: 'city', text: 'Bangalore' },
  { type: 'trust', text: 'ISO 27001 Certified' },
  { type: 'city', text: 'Delhi NCR' },
  { type: 'trust', text: '256-bit Encrypted' },
  { type: 'city', text: 'Chennai' },
  { type: 'trust', text: 'Instant OTP Verify' },
  { type: 'city', text: 'Hyderabad' },
  { type: 'trust', text: 'Verified Doctors Only' },
];

const tickerContent = [...tickerItems, ...tickerItems];

/* ─── StatsSection ───────────────────────────────────────────────── */
const StatsSection = () => (
  <section className="relative bg-gradient-to-br from-white via-white to-teal-50/10 dark:from-darkBase dark:via-darkBase dark:to-[#0C192E] overflow-hidden py-24 border-y border-zinc-100 dark:border-darkBorder">
    
    {/* CSS Stylesheet wrapper for Custom Ticker Loop speeds and Hover Pause */}
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes tickerLoop {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-ticker-loop {
        animation: tickerLoop 40s linear infinite;
      }
      .animate-ticker-loop:hover {
        animation-play-state: paused;
      }
    `}} />

    {/* Subtle ambient glows */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-teal-400/5 rounded-full blur-[100px]" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-indigo-400/4 rounded-full blur-[80px]" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      {/* Section header */}
      <AnimatedSection direction="up" className="text-center mb-16 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 border border-teal-200/50 dark:border-teal-700/30">
          ClinicBook by the Numbers
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight max-w-2xl mx-auto">
          Empowering Healthcare Accessibility Across Indian Cities
        </h2>
      </AnimatedSection>

      {/* Stats Grid with custom borders, vertical dividers and hover animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 mb-20 bg-white/40 dark:bg-transparent rounded-3xl overflow-hidden">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="relative flex flex-col items-center group">
              {/* Stat Block Card with subtle hover teal state */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="w-full h-full flex flex-col items-center text-center px-8 py-12 transition-all duration-300 hover:bg-teal-50/20 dark:hover:bg-teal-950/10 hover:scale-[1.01] rounded-2xl cursor-default"
              >
                {/* Modern Square rounded icon wrapper */}
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center mb-5 border border-teal-100/50 dark:border-teal-900/40 group-hover:scale-110 transition-transform duration-200">
                  <Icon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>

                {/* Big number counter */}
                <div className="text-5xl sm:text-6xl font-black tracking-tight text-zinc-950 dark:text-white leading-none mb-3">
                  <AnimatedCounter endValue={stat.endValue} suffix={<span className="text-teal-500 font-extrabold">{stat.suffix}</span>} />
                </div>

                {/* Info Text */}
                <p className="text-base font-extrabold text-zinc-800 dark:text-zinc-200 mt-1">{stat.label}</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">{stat.caption}</p>
              </motion.div>

              {/* Vertical divider line on desktop only */}
              {idx < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-20 bg-zinc-150 dark:bg-zinc-800" />
              )}
            </div>
          );
        })}
      </div>

      {/* Marquee ticker with customized entries */}
      <div className="border-t border-zinc-100 dark:border-darkBorder pt-12">
        <p className="text-center text-xs font-bold text-zinc-400 uppercase tracking-widest mb-8">
          Now Live &amp; Serving
        </p>
        <div className="relative w-full overflow-hidden py-3 mask-gradient-marquee">
          <div className="flex gap-0 whitespace-nowrap animate-ticker-loop">
            {tickerContent.map((item, i) => (
              <span key={i} className="flex items-center gap-3.5 mx-6 flex-shrink-0">
                <span
                  className={`text-sm font-semibold tracking-wide ${
                    item.type === 'trust'
                      ? 'text-teal-600 dark:text-teal-400 font-bold'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {item.text}
                </span>
                <span className="text-[10px] text-zinc-300 dark:text-zinc-700 select-none">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default StatsSection;
export { StatsSection };
