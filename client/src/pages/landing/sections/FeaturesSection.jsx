import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, MessageSquare, Video, FolderOpen, Bot,
  Check, ChevronRight, Activity, Shield, Clock,
} from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';
import Badge from '../../../components/ui/Badge';

/* ─── Feature data ──────────────────────────────────────────────── */
const features = [
  {
    id: 'realtime',
    tab: 'Real-time Booking',
    icon: Calendar,
    color: 'teal',
    label: 'Live Availability',
    title: 'Book the Moment a Slot Opens',
    description:
      'Real-time slot visibility means no double-bookings and no outdated calendars. See what\'s available right now and lock your appointment in under 2 minutes.',
    stats: [
      { value: '14 days', label: 'Advance booking' },
      { value: '2 min', label: 'Avg booking time' },
      { value: '99.9%', label: 'Uptime SLA' },
    ],
    bullets: [
      'Live slot updates every 30 seconds',
      'Date, time & doctor preference filters',
      'Instant SMS + WhatsApp confirmation',
      'Rescheduling with one tap',
    ],
  },
  {
    id: 'whatsapp',
    tab: 'WhatsApp Bot',
    icon: MessageSquare,
    color: 'emerald',
    label: 'AI-Powered Booking',
    title: 'Book via WhatsApp — Zero App Install',
    description:
      'Our AI booking bot handles the entire appointment flow over WhatsApp. It understands natural language in 4 Indian languages.',
    stats: [
      { value: '4 langs', label: 'Supported' },
      { value: '60%', label: 'Bookings via WA' },
      { value: '<30s', label: 'Booking time' },
    ],
    bullets: [
      'English, Hindi, Marathi, Gujarati',
      'Intelligent specialty recommendation',
      'Location-based clinic discovery',
      'Confirmation & reminder messages',
    ],
  },
  {
    id: 'video',
    tab: 'Video Consult',
    icon: Video,
    color: 'indigo',
    label: 'HD Video Consult',
    title: 'See a Doctor Without Leaving Home',
    description:
      'End-to-end encrypted HD video consultations with HIPAA-compliant infrastructure. Receive digital prescriptions and lab referrals instantly.',
    stats: [
      { value: 'HD Live', label: 'Video quality' },
      { value: 'E2E', label: 'Encryption' },
      { value: '24/7', label: 'Availability' },
    ],
    bullets: [
      'One-click join, no downloads',
      'Digital prescriptions post-call',
      'Screen sharing for reports',
      'Follow-up reminders built-in',
    ],
  },
  {
    id: 'records',
    tab: 'Health Records',
    icon: FolderOpen,
    color: 'amber',
    label: 'Digital Records',
    title: 'Your Complete Health History in One Place',
    description:
      'Prescriptions, lab results, X-rays, and doctor notes — all securely stored and accessible anywhere, forever.',
    stats: [
      { value: 'Lifetime', label: 'Storage' },
      { value: '256-bit', label: 'AES Encryption' },
      { value: '1-click', label: 'Share with doctor' },
    ],
    bullets: [
      'Automatic prescription capture',
      'PDF download & sharing',
      'Lab result trend graphs',
      'Family member profiles',
    ],
  },
  {
    id: 'ai',
    tab: 'AI Assistant',
    icon: Bot,
    color: 'rose',
    label: 'Powered by Gemini',
    title: 'AI That Actually Understands Your Health',
    description:
      'Describe symptoms in plain language and get specialist recommendations, risk assessments, and preventive tips — powered by Google Gemini.',
    stats: [
      { value: 'Gemini', label: 'AI engine' },
      { value: '200+', label: 'Conditions mapped' },
      { value: 'Private', label: 'Never stored' },
    ],
    bullets: [
      'Symptom checker & triage',
      'Doctor specialty recommendation',
      'Drug interaction checker',
      'Post-visit health summary',
    ],
  },
];

const colorMap = {
  teal:    { bg: 'bg-teal-50 dark:bg-teal-950/30', text: 'text-teal-600 dark:text-teal-400', activeText: 'text-white', inactiveText: 'text-zinc-600 dark:text-zinc-400', badge: 'teal', check: 'text-teal-500', border: 'border-teal-500' },
  emerald: { bg: 'bg-emerald-50 dark:bg-emerald-950/30', text: 'text-emerald-600 dark:text-emerald-400', activeText: 'text-white', inactiveText: 'text-zinc-600 dark:text-zinc-400', badge: 'success', check: 'text-emerald-500', border: 'border-emerald-500' },
  indigo:  { bg: 'bg-indigo-50 dark:bg-indigo-950/30', text: 'text-indigo-600 dark:text-indigo-400', activeText: 'text-white', inactiveText: 'text-zinc-600 dark:text-zinc-400', badge: 'indigo', check: 'text-indigo-500', border: 'border-indigo-500' },
  amber:   { bg: 'bg-amber-50 dark:bg-amber-950/30', text: 'text-amber-600 dark:text-amber-400', activeText: 'text-white', inactiveText: 'text-zinc-600 dark:text-zinc-400', badge: 'warning', check: 'text-amber-500', border: 'border-amber-500' },
  rose:    { bg: 'bg-rose-50 dark:bg-rose-950/30', text: 'text-rose-600 dark:text-rose-400', activeText: 'text-white', inactiveText: 'text-zinc-600 dark:text-zinc-400', badge: 'error', check: 'text-rose-500', border: 'border-rose-500' },
};

/* ─── Realtime Slot Picker visual with blinking state (Prompt 4) ──────── */
const RealtimeBookingVisual = ({ c }) => {
  const defaultSlots = [
    { time: '9:00 AM', status: 'available' },
    { time: '10:30 AM', status: 'available' },
    { time: '11:00 AM', status: 'available' },
    { time: '2:00 PM', status: 'available' },
    { time: '3:30 PM', status: 'available' },
    { time: '4:00 PM', status: 'available' }
  ];
  
  const [slots, setSlots] = useState(defaultSlots);
  const [flashingIndex, setFlashingIndex] = useState(null);

  useEffect(() => {
    // Animation loop where slots flash amber and then mark as "Booked"
    const interval = setInterval(() => {
      // Pick a random available slot
      const availableIndices = slots
        .map((s, idx) => (s.status === 'available' ? idx : null))
        .filter((v) => v !== null);

      if (availableIndices.length === 0) {
        // Reset all back to available
        setSlots(defaultSlots);
        setFlashingIndex(null);
        return;
      }

      const targetIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      
      // Stage 1: Flash amber
      setFlashingIndex(targetIdx);
      
      // Stage 2: Mark as booked after 1s
      setTimeout(() => {
        setSlots((prev) =>
          prev.map((s, idx) =>
            idx === targetIdx ? { ...s, status: 'booked' } : s
          )
        );
        setFlashingIndex(null);
      }, 1000);

    }, 3500);

    return () => clearInterval(interval);
  }, [slots]);

  return (
    <div className="p-6 space-y-4">
      {/* Date selector header mockup */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x select-none">
        {['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16'].map((d, i) => (
          <div
            key={d}
            className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold text-center snap-center ${
              i === 2
                ? 'bg-teal-600 text-white shadow-md'
                : 'bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Grid of interactive slot cards */}
      <div className="grid grid-cols-3 gap-2.5">
        {slots.map((slot, i) => {
          const isFlashing = flashingIndex === i;
          const isBooked = slot.status === 'booked';
          
          return (
            <div
              key={slot.time}
              className={`px-3 py-3 rounded-xl text-xs font-bold text-center border transition-all duration-300 relative ${
                isFlashing
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 scale-[1.03] animate-pulse'
                  : isBooked
                  ? 'border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-650 bg-zinc-50/50 dark:bg-zinc-900/10 line-through select-none'
                  : 'border-teal-200/60 dark:border-teal-900/60 text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-950/30 hover:bg-teal-50 dark:hover:bg-teal-950/60 cursor-pointer'
              }`}
            >
              {isFlashing ? 'Booking...' : isBooked ? 'Booked' : slot.time}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-bold select-none pt-1">
        <Activity className="h-3.5 w-3.5 text-teal-550 animate-pulse" />
        <span>Updates in real-time · Slots secure instantly</span>
      </div>
    </div>
  );
};

/* ─── Feature visual mockups ─────────────────────────────────────── */
const FeatureVisual = ({ featureId, color }) => {
  const c = colorMap[color];

  if (featureId === 'realtime') {
    return <RealtimeBookingVisual c={c} />;
  }

  if (featureId === 'video') {
    return (
      <div className="p-4 space-y-3.5">
        <div className="relative bg-zinc-900 rounded-2xl overflow-hidden aspect-video shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center bg-radial-gradient">
            <div className="text-center z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-teal-505 flex items-center justify-center text-white font-extrabold text-lg mx-auto mb-2 shadow-lg border-2 border-white/20">
                Dr
              </div>
              <p className="text-white text-xs font-extrabold">Dr. Priya Sharma</p>
              <p className="text-zinc-400 text-[9px] font-bold">Cardiologist · Apollo Clinics</p>
            </div>
          </div>
          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md rounded-lg px-2 py-0.5 text-[9px] text-white font-mono font-bold select-none">
            12:34
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-emerald-500/90 rounded-full px-2.5 py-0.5 border border-emerald-450/40">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            <span className="text-[9px] text-white font-extrabold">HD LIVE</span>
          </div>
        </div>
        <div className="flex justify-center gap-3">
          {[{ icon: '🎙', label: 'Mute' }, { icon: '📷', label: 'Camera' }, { icon: '📞', label: 'End', red: true }].map(({ icon, label, red }) => (
            <button
              key={label}
              className={`flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl text-[9px] font-extrabold transition-all duration-200 ${
                red
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-md'
                  : 'bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <span className="text-sm">{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === 'ai') {
    const aiMessages = [
      { from: 'user', text: 'I have sharp chest pain when walking up-hill.' },
      { from: 'ai', text: 'Gemini Assist: This describes cardiac exertion symptoms. Based on high matching reviews, here are certified cardiologists with direct slot availability:' },
    ];
    return (
      <div className="p-4 space-y-3">
        {aiMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[11px] leading-relaxed font-semibold ${msg.from === 'user' ? 'bg-teal-600 text-white rounded-br-none text-right' : 'bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-750 dark:text-zinc-300 rounded-bl-none text-left'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div className="space-y-2">
          {['Dr. Priya Sharma · Cardiology · 4.9★', 'Dr. Ravi Kumar · Cardiology · 4.7★'].map((doc, i) => (
            <motion.div
              key={doc}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.2 }}
              className="flex items-center justify-between bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-850 rounded-xl px-3.5 py-2.5 shadow-sm"
            >
              <span className="text-[10px] text-zinc-700 dark:text-zinc-300 font-extrabold">{doc}</span>
              <button className="text-[10px] font-black text-teal-600 dark:text-teal-400 hover:underline">Book →</button>
            </motion.div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[9px] text-zinc-400 font-bold select-none pt-1">
          <Bot className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
          <span>HIPAA Secure · Powered by Google Gemini AI</span>
        </div>
      </div>
    );
  }

  /* Default generic visual */
  const Icon = features.find(f => f.id === featureId)?.icon ?? Calendar;
  return (
    <div className="p-8 flex flex-col items-center justify-center h-full text-center gap-4">
      <div className={`p-6 rounded-3xl ${c.bg}`}>
        <Icon className={`h-12 w-12 ${c.text}`} />
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        {[<Shield key="s" className="h-3.5 w-3.5" />, <Clock key="c" className="h-3.5 w-3.5" />, <Check key="ch" className="h-3.5 w-3.5" />].map((icon, i) => (
          <span key={i} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold ${c.bg} ${c.text}`}>
            {icon} Enterprise Standard
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─── FeaturesSection ────────────────────────────────────────────── */
const FeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const feature = features[activeTab];
  const c = colorMap[feature.color];

  return (
    <section className="py-24 bg-white dark:bg-darkBase relative" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <AnimatedSection direction="up" className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-800/40">
            Advanced Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white max-w-xl mx-auto leading-tight">
            Everything You Need for{' '}
            <span className="bg-gradient-to-r from-indigo-500 to-teal-500 bg-clip-text text-transparent font-black">
              Modern Healthcare
            </span>
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Five powerful features, one unified premium healthcare dashboard.
          </p>
        </AnimatedSection>

        {/* Tab strip - Horizontal Scroll, Snap align and Sliding Indicator (Prompt 4) */}
        <div className="relative mb-16 flex overflow-x-auto scrollbar-none snap-x snap-mandatory px-4 md:px-0">
          <div className="flex gap-1.5 mx-auto p-1.5 bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl border border-zinc-150 dark:border-zinc-800/80">
            {features.map((f, i) => {
              const Icon = f.icon;
              const isActive = activeTab === i;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveTab(i)}
                  className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 snap-center ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{f.tab}</span>

                  {/* Framer motion sliding layout indicator background */}
                  {isActive && (
                    <motion.div
                      layoutId="activeFeatureTabIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-r from-teal-500 to-indigo-600 rounded-xl -z-10 shadow-md"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feature content block */}
        <AnimatePresence mode="wait">
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text details side */}
            <div className="space-y-8 order-2 lg:order-1 text-left">
              <div>
                <Badge variant={c.badge} className="mb-4 font-black tracking-widest">{feature.label}</Badge>
                <h3 className="text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed text-sm">{feature.description}</p>
              </div>

              {/* Premium structured micro-stats card grid (Prompt 4) */}
              <div className="grid grid-cols-3 gap-3.5">
                {feature.stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-3.5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30 border border-zinc-150/70 dark:border-zinc-800/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] text-center relative group overflow-hidden"
                  >
                    {/* Glowing thin active border effect */}
                    <div className="absolute inset-0 border border-teal-500/10 dark:border-teal-400/5 rounded-2xl group-hover:border-teal-500/30 transition-all duration-300" />
                    <p className={`text-base sm:text-lg font-black leading-none ${c.text}`}>{s.value}</p>
                    <p className="text-[9px] text-zinc-400 dark:text-zinc-500 mt-1.5 font-bold uppercase tracking-wider">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Bullets feature list */}
              <ul className="space-y-3.5">
                {feature.bullets.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3.5"
                  >
                    <div className={`p-0.5 rounded-full ${c.bg}`}>
                      <Check className={`h-3.5 w-3.5 flex-shrink-0 ${c.check}`} />
                    </div>
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{b}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA interactive element */}
              <div className="pt-2">
                <button className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${c.text} group hover:underline`}>
                  <span>Try {feature.tab}</span>
                  <ChevronRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Premium mock-UI viewer side */}
            <div className={`order-1 lg:order-2 rounded-3xl border border-zinc-150/70 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl overflow-hidden min-h-[350px] flex flex-col justify-center`}>
              <FeatureVisual featureId={feature.id} color={feature.color} />
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default FeaturesSection;
export { FeaturesSection };
