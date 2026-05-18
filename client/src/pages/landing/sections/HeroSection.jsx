import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Play, Shield, Star, CheckCircle, MessageSquare, X,
  Video, Zap, ChevronDown,
} from 'lucide-react';

/* ─── Floating notification cards data ─────────────────────────── */
const floatingCards = [
  {
    id: 'confirmed',
    position: 'absolute top-[12%] -left-12 md:-left-16',
    delay: 0,
    duration: 3.8,
    content: (
      <div className="flex items-center gap-3 min-w-[210px] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl p-3 shadow-[0_15px_30px_rgba(0,0,0,0.12)]">
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl text-emerald-600 dark:text-emerald-400 flex-shrink-0">
          <CheckCircle className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-extrabold text-zinc-900 dark:text-white leading-tight">Appointment Confirmed</p>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">Dr. Priya Sharma · 10:30 AM</p>
        </div>
      </div>
    ),
  },
  {
    id: 'online',
    position: 'absolute bottom-[20%] -right-8 md:-right-12',
    delay: 0.9,
    duration: 4.8,
    content: (
      <div className="flex items-center gap-3 min-w-[190px] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl p-3 shadow-[0_15px_30px_rgba(0,0,0,0.12)]">
        <div className="p-2.5 bg-teal-50 dark:bg-teal-950/60 rounded-xl text-teal-600 dark:text-teal-400 flex-shrink-0">
          <Video className="h-4.5 w-4.5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping absolute" />
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
            <p className="text-[11px] font-extrabold text-zinc-900 dark:text-white">Dr. Ravi is Online</p>
          </div>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">Consult in 5 min</p>
        </div>
      </div>
    ),
  },
  {
    id: 'whatsapp',
    position: 'absolute top-1/2 -translate-y-1/2 -right-10 md:-right-16',
    delay: 1.8,
    duration: 4.3,
    content: (
      <div className="flex items-center gap-3 min-w-[200px] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl p-3 shadow-[0_15px_30px_rgba(0,0,0,0.12)]">
        <div className="p-2.5 bg-green-500 rounded-xl flex-shrink-0 flex items-center justify-center">
          <MessageSquare className="h-4.5 w-4.5 text-white fill-white" />
        </div>
        <div>
          <p className="text-[11px] font-extrabold text-zinc-900 dark:text-white leading-tight">Booked via WhatsApp</p>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-450 font-bold mt-0.5">✓ Confirmed instantly</p>
        </div>
      </div>
    ),
  },
];

/* ─── Social proof avatars ────────────────────────────────────────── */
const avatarBgs = [
  'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
  'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
  'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
  'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
];
const avatarInitials = ['AJ', 'SK', 'PV', 'MR', 'NP'];

/* ─── Phone mockup inner content (Light Theme App Layout) ────────── */
const PhoneMockup = () => (
  <div className="absolute inset-0 bg-[#F8F9FA] p-5 pt-12 flex flex-col justify-between overflow-hidden text-left font-sans select-none">
    
    {/* Simulated Status Bar icons */}
    <div className="absolute top-2 inset-x-5 flex justify-between items-center text-[9px] font-black text-zinc-800 z-35">
      <span>09:41</span>
      <div className="flex items-center gap-1">
        {/* Signal */}
        <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
          <path d="M2 22h20V2z"/>
        </svg>
        {/* WiFi */}
        <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 21l-12-12a17 17 0 0 1 24 0z"/>
        </svg>
        {/* Battery */}
        <div className="w-4 h-2 rounded-[2px] border border-zinc-800 p-[0.5px] flex items-center">
          <div className="h-full w-2.5 bg-zinc-800 rounded-[0.5px]" />
        </div>
      </div>
    </div>

    {/* Dynamic Island style cutout */}
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full flex items-center justify-center gap-1.5 z-30">
      <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 border border-zinc-800" />
      <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-850" />
    </div>

    {/* App header section */}
    <div className="flex justify-between items-center mt-3">
      <div>
        <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest leading-none">Welcome back</p>
        <h4 className="text-xs font-black text-zinc-900 mt-1 leading-tight flex items-center gap-1">
          <span>Rahul Sharma</span>
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
        </h4>
        <p className="text-[8px] text-zinc-450 font-bold flex items-center gap-0.5 mt-0.5">
          <span>📍 Apollo Clinics, Mumbai</span>
        </p>
      </div>
      
      <div className="relative">
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-teal-500 to-indigo-650 flex items-center justify-center shadow-sm">
          <span className="text-[10px] font-black text-white">RS</span>
        </div>
        {/* Alert active dot */}
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full border border-[#F8F9FA]" />
      </div>
    </div>

    {/* Specialist search input card */}
    <div className="mt-3">
      <div className="bg-white border border-zinc-200/70 rounded-xl p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex items-center gap-2">
        <svg className="h-3.5 w-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-[10px] text-zinc-400 font-bold">Search doctors, clinics...</span>
      </div>
    </div>

    {/* Filter Tab bar pills */}
    <div className="flex gap-1.5 mt-3 overflow-x-auto scrollbar-none select-none">
      {['Specialists', 'Telehealth', 'Locker'].map((t, idx) => (
        <span
          key={t}
          className={`px-3 py-1 rounded-full text-[8.5px] font-black tracking-wide leading-none whitespace-nowrap flex-shrink-0 ${
            idx === 0
              ? 'bg-teal-500 text-white shadow-sm shadow-teal-500/10'
              : 'bg-white border border-zinc-150 text-zinc-500 font-bold'
          }`}
        >
          {t}
        </span>
      ))}
    </div>

    {/* Primary App Card Layout (Live Doctor booking interface) */}
    <div className="my-3 space-y-2.5 flex-1 flex flex-col justify-center">
      <div className="bg-white border border-zinc-150 rounded-2xl p-3 shadow-[0_4px_12px_rgba(0,0,0,0.02)] relative overflow-hidden text-left">
        
        {/* Dynamic status badge */}
        <div className="absolute top-2.5 right-2.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full px-1.5 py-0.5 text-[7.5px] font-black flex items-center gap-0.5 select-none">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span>ONLINE</span>
        </div>

        <div className="flex gap-2.5 items-start">
          {/* Avatar representation placeholder */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-50 to-indigo-50 border border-zinc-100 flex items-center justify-center flex-shrink-0">
            <span className="text-base">👩‍⚕️</span>
          </div>
          <div>
            <h5 className="text-[11.5px] font-black text-zinc-900 leading-tight">Dr. Priya Sharma</h5>
            <p className="text-[8.5px] text-zinc-400 font-bold leading-none mt-0.5">Cardiologist · 12 Yrs Exp</p>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-[#FFB800] text-[9.5px]">★</span>
              <span className="text-[8.5px] font-black text-zinc-800">4.9</span>
              <span className="text-[8px] text-zinc-400 font-bold">(1.2K reviews)</span>
            </div>
          </div>
        </div>

        {/* Available booking slots */}
        <div className="mt-3 pt-2.5 border-t border-zinc-100">
          <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1.5">Book Available Slot</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { time: '10:30 AM', booked: false },
              { time: '11:00 AM', booked: false },
              { time: '12:30 PM', booked: true }
            ].map((s) => (
              <span
                key={s.time}
                className={`py-1.5 rounded-lg text-[8px] font-black text-center border transition-all ${
                  s.booked
                    ? 'bg-zinc-50 border-zinc-200 text-zinc-300 line-through select-none'
                    : 'bg-teal-50/50 border-teal-150/60 text-teal-600 hover:bg-teal-50 shadow-sm shadow-teal-500/5 cursor-pointer'
                }`}
              >
                {s.booked ? 'Booked' : s.time}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* High Fidelity secondary panel (AI symptom tracker update) */}
      <div className="bg-gradient-to-r from-indigo-50 to-indigo-100/40 border border-indigo-100 rounded-2xl p-2.5 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center text-[10px] flex-shrink-0">
            🩺
          </div>
          <div className="text-left">
            <p className="text-[9px] font-black text-indigo-950 leading-none">Gemini AI Symptom Analyzer</p>
            <p className="text-[7.5px] text-indigo-500 font-bold mt-0.5">Cardiac triage suggestion created</p>
          </div>
        </div>
        <ChevronDown className="h-3 w-3 text-indigo-650 rotate-270 flex-shrink-0" />
      </div>
    </div>

    {/* Phone Simulated navigation bottom bar */}
    <div className="border-t border-zinc-150 pt-2 flex justify-between px-3 text-[9px] font-black text-zinc-400 select-none bg-[#F8F9FA]/80 backdrop-blur-md relative z-10">
      <div className="flex flex-col items-center gap-0.5 text-teal-600">
        <span className="text-xs">🏠</span>
        <span className="text-[7px]">Home</span>
      </div>
      <div className="flex flex-col items-center gap-0.5 hover:text-zinc-700">
        <span className="text-xs">📅</span>
        <span className="text-[7px]">Bookings</span>
      </div>
      <div className="flex flex-col items-center gap-0.5 hover:text-zinc-700">
        <span className="text-xs">📁</span>
        <span className="text-[7px]">Records</span>
      </div>
      <div className="flex flex-col items-center gap-0.5 hover:text-zinc-700">
        <span className="text-xs">👤</span>
        <span className="text-[7px]">Profile</span>
      </div>
    </div>

  </div>
);

/* ─── Main HeroSection ───────────────────────────────────────────── */
const HeroSection = () => {
  const navigate = useNavigate();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center bg-white dark:bg-darkBase overflow-hidden py-16 lg:py-0">
      
      {/* Self-contained styling for specialized micro-animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmerSweep {
          0% { transform: translateX(-150%) skewX(-15deg); }
          100% { transform: translateX(150%) skewX(-15deg); }
        }
        .animate-shimmer-sweep {
          position: relative;
          overflow: hidden;
        }
        .animate-shimmer-sweep::after {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(20, 184, 166, 0.2), transparent);
          transform: translateX(-100%);
          animation: shimmerSweep 3s infinite ease-in-out;
        }
        @keyframes slowBlobLeft {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(25px, -30px) scale(1.08); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes slowBlobRight {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 25px) scale(1.1); }
        }
        .animate-slow-blob-1 {
          animation: slowBlobLeft 15s infinite ease-in-out;
        }
        .animate-slow-blob-2 {
          animation: slowBlobRight 18s infinite ease-in-out;
        }
      `}} />

      {/* ── Layer 1: Premium Dot Grid Pattern (Prompt 1) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #E2E8F0 1.5px, transparent 1.5px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* ── Layer 2: Slow-Moving Ambient Glowing Blobs (Prompt 1) ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Glow 1: Teal */}
        <div className="absolute top-[15%] left-[-10%] w-[550px] h-[550px] bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-[110px] animate-slow-blob-1" />
        {/* Glow 2: Indigo */}
        <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-indigo-500/8 dark:bg-indigo-600/4 rounded-full blur-[120px] animate-slow-blob-2" />
        {/* Glow 3: Sky */}
        <div className="absolute bottom-[10%] left-[40%] w-[400px] h-[400px] bg-sky-400/6 dark:bg-sky-500/3 rounded-full blur-[100px] animate-slow-blob-1" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ──── LEFT COLUMN (P1 & Responsive stack) ──── */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1 text-left mt-8 lg:mt-0">

            {/* A. Premium Shimmer Badge with Pulse Dot */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              className="animate-shimmer-sweep inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-r from-teal-50 to-sky-50 dark:from-teal-950/40 dark:to-sky-950/40 shadow-sm cursor-default"
            >
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-350">
                Trusted by <strong className="text-teal-800 dark:text-white font-extrabold">50,000+</strong> patients across India
              </span>
            </motion.div>

            {/* B. Bold Elevated Headline with organic teal/sky gradient */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-zinc-950 dark:text-white leading-[1.15]">
                Book Doctor<br />
                Appointments in{' '}
                <span className="relative inline-block mt-1 sm:mt-0">
                  <span className="bg-gradient-to-r from-teal-400 to-sky-500 bg-clip-text text-transparent font-black tracking-tight text-5xl sm:text-6xl xl:text-7xl">
                    Minutes
                  </span>
                  {/* Enhanced Wavy SVG underline */}
                  <span className="absolute left-0 right-0 -bottom-2.5 h-3.5 pointer-events-none">
                    <svg viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" className="w-full h-full">
                      <motion.path
                        d="M2 9.5C35 3.5 70 2.5 105 5.5C140 8.5 175 7.5 198 2"
                        stroke="#14B8A6"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.2 }}
              className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[520px]"
            >
              Check real-time doctor slots, consult via secure HD video calls, manage
              encrypted health records, and bypass waiting rooms with instant bot routing.
            </motion.p>

            {/* C. Differentiated CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              {/* Primary: Subtle Inner Glow, Sliding Arrow, Custom Easing Active click */}
              <button
                onClick={() => navigate('/login')}
                className="group relative overflow-hidden flex items-center justify-center gap-2 h-14 px-8 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white text-sm font-extrabold rounded-xl shadow-premium hover:shadow-glow-teal hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                {/* Inner top highlight border for depth */}
                <span className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-white/25 via-white/5 to-transparent pointer-events-none" />
                Get Your Free Appointment
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </button>

              {/* Secondary: Watch Demo with Play circle & duration badge */}
              <button
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center justify-center gap-3 h-14 px-6 border-2 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 bg-transparent hover:bg-zinc-50 dark:hover:bg-white/5 rounded-xl font-bold transition-all duration-250 hover:scale-[1.01]"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Play className="h-3.5 w-3.5 fill-zinc-700 dark:fill-zinc-300 ml-0.5" />
                </div>
                <span>Watch Demo</span>
                <span className="text-[10px] bg-zinc-150 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded-full font-bold ml-1 border border-zinc-200/50 dark:border-zinc-700/50">2 min</span>
              </button>
            </motion.div>

            {/* D. Integrated Social Proof Strip in Single Row (Prompt 1) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
              className="flex items-center gap-4 sm:gap-5 flex-wrap"
            >
              {/* Overlapping Avatars */}
              <div className="flex items-center">
                {avatarInitials.map((init, i) => (
                  <div
                    key={init}
                    className={`w-9.5 h-9.5 rounded-full border-2 border-white dark:border-darkBase flex items-center justify-center font-bold text-xs ${avatarBgs[i]} flex-shrink-0`}
                    style={{ marginLeft: i > 0 ? '-12px' : '0', zIndex: 10 - i }}
                  >
                    {init}
                  </div>
                ))}
                <div
                  className="w-9.5 h-9.5 rounded-full border-2 border-white dark:border-darkBase bg-teal-600 flex items-center justify-center text-white text-[10px] font-black flex-shrink-0"
                  style={{ marginLeft: '-12px', zIndex: 0 }}
                >
                  50K+
                </div>
              </div>

              {/* Vertical divider line */}
              <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-800" />

              {/* Star Rating Column */}
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-black text-zinc-950 dark:text-white">4.8 Rating</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Vertical divider line */}
              <div className="w-px h-8 bg-zinc-200 dark:bg-zinc-800" />

              {/* Verified Count Column */}
              <div className="text-left">
                <p className="text-xs font-bold text-zinc-800 dark:text-zinc-300">2,400+ Reviews</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-550 font-semibold">100% Genuine Patients</p>
              </div>
            </motion.div>

            {/* Trust highlights */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.5 }}
              className="flex items-center gap-2 flex-wrap"
            >
              {[
                { icon: <Shield className="h-3.5 w-3.5 text-teal-600" />, label: '256-bit Encrypted' },
                { icon: <CheckCircle className="h-3.5 w-3.5 text-teal-600" />, label: 'NABH Guidelines' },
                { icon: <Zap className="h-3.5 w-3.5 text-teal-600" />, label: 'Instant Booking' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200/50 dark:border-zinc-800/80 text-xs font-bold text-zinc-600 dark:text-zinc-400">
                  {icon} {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ──── RIGHT COLUMN — 3D phone + Floating Notification Cards (Prompt 1) ──── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 60, damping: 20, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 relative mt-4 lg:mt-0"
          >
            {/* Ambient Background blur glows specifically behind the phone (Prompt 1) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
              {/* Teal Glow */}
              <div className="absolute w-[500px] h-[500px] bg-teal-400/10 dark:bg-teal-500/8 rounded-full blur-[80px] scale-95" />
              {/* Indigo Glow */}
              <div className="absolute w-[400px] h-[400px] bg-indigo-500/8 dark:bg-indigo-650/6 rounded-full blur-[65px] translate-x-12 translate-y-6" />
              {/* Sky Glow */}
              <div className="absolute w-[300px] h-[300px] bg-sky-400/6 dark:bg-sky-500/4 rounded-full blur-[50px] -translate-x-12 -translate-y-8" />
            </div>

            <div className="relative z-10 py-10 px-4">
              {/* iPhone-style frame with custom rotateY/rotateX and subtle internal glow */}
              <div
                className="relative mx-auto w-[275px] h-[570px] bg-zinc-900 dark:bg-zinc-950 rounded-[46px] border-[5px] border-zinc-850 dark:border-zinc-900 transition-all duration-300"
                style={{
                  transform: 'perspective(1400px) rotateY(-8deg) rotateX(3deg)',
                  boxShadow: '0 0 0 1px rgba(20,184,166,0.1), inset 0 0 20px rgba(20,184,166,0.15), 0 35px 70px -15px rgba(0,0,0,0.5)',
                }}
              >
                {/* Screen viewport */}
                <div className="w-full h-full rounded-[40px] overflow-hidden relative">
                  {/* Glass reflection cover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/8 via-transparent to-black/3 pointer-events-none z-20" />
                  <PhoneMockup />
                </div>
              </div>

              {/* Floating iOS style notification cards bobbing at different speed parameters */}
              {floatingCards.map((card) => (
                <div
                  key={card.id}
                  className={`${card.position} z-30 transition-transform duration-300 hover:scale-105`}
                  style={{
                    animation: `float ${card.duration}s ease-in-out infinite`,
                    animationDelay: `${card.delay}s`,
                    transform: 'perspective(1400px) rotateY(-8deg) rotateX(3deg)',
                  }}
                >
                  {card.content}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden lg:flex"
        >
          <div className="w-6 h-10 rounded-full border-2 border-zinc-300 dark:border-zinc-700 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-teal-500"
            />
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-600" />
        </motion.div>
      </div>

      {/* Video modal container */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative bg-zinc-950 rounded-3xl overflow-hidden w-full max-w-4xl aspect-video border border-zinc-800 shadow-2xl"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 p-2 bg-black/75 hover:bg-black text-white rounded-full transition-colors z-10"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </button>
              <iframe
                title="ClinicBook Demo Video"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;
export { HeroSection };
