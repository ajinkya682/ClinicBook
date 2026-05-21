import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Shield, Star, CheckCircle, MessageSquare, X } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Smooth scroll handler to testimonials or how-it-works section
  const handleSmoothScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen lg:flex lg:items-center bg-gradient-to-b from-slate-50 via-teal-50/10 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 overflow-hidden py-16 lg:py-0">
      
      {/* Decorative Floating Ambient Blobs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-[140px] animate-bounce-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Brand Values & Text Core */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1 text-left">
            
            {/* 1. Animated Badge Tag */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-200/80 bg-teal-50 dark:border-teal-900/60 dark:bg-teal-950/40 cursor-default"
            >
              <Sparkles className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400 animate-spin-slow" />
              <span className="relative overflow-hidden text-sm font-semibold tracking-wide text-teal-800 dark:text-teal-300">
                Revolutionizing Indian Healthcare
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
              </span>
            </motion.div>

            {/* 2. Premium H1 Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Book Doctor <br />
                Appointments in{' '}
                <span className="relative inline-block text-teal-600 dark:text-teal-400">
                  Minutes
                  {/* Underline Wavy SVG Path */}
                  <span className="absolute left-0 right-0 -bottom-2 h-3 pointer-events-none">
                    <svg
                      viewBox="0 0 200 12"
                      fill="none"
                      preserveAspectRatio="none"
                      className="w-full h-full"
                    >
                      <motion.path
                        d="M2 10C30 3 60 3 90 6C120 9 150 9 198 2"
                        stroke="#0d9488"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: 'easeInOut' }}
                      />
                    </svg>
                  </span>
                </span>
              </h1>
              
              {/* 3. Subheading Copy */}
              <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
                India's most trusted platform to find verified doctors, book appointments instantly, and manage your complete health journey with zero password management hassles.
              </p>
            </div>

            {/* 4. Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-base rounded-2xl shadow-xl shadow-teal-600/20 hover:scale-[1.02] hover:shadow-teal-500/35 transition-all duration-200 text-center"
              >
                Book Free Appointment
              </button>
              <button
                onClick={() => setIsVideoOpen(true)}
                className="px-6 py-4 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-900/60 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold text-base rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all duration-200"
              >
                <Play className="h-5 w-5 fill-slate-700 dark:fill-slate-200 text-slate-700 dark:text-slate-200" />
                See How It Works
              </button>
            </div>

            {/* 5. Social Proof Strip */}
            <div 
              onClick={() => handleSmoothScroll('testimonials')}
              className="flex items-center gap-3.5 cursor-pointer pt-2 group"
            >
              {/* Avatar Row */}
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full border-2 border-white dark:border-slate-950 bg-teal-100 flex items-center justify-center font-bold text-xs text-teal-800 z-30">AJ</div>
                <div className="h-10 w-10 rounded-full border-2 border-white dark:border-slate-950 bg-indigo-100 flex items-center justify-center font-bold text-xs text-indigo-800 -ml-3 z-20">SK</div>
                <div className="h-10 w-10 rounded-full border-2 border-white dark:border-slate-950 bg-emerald-100 flex items-center justify-center font-bold text-xs text-emerald-800 -ml-3 z-10">PV</div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    + 50,000+
                  </span>
                  <div className="flex text-amber-500">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  </div>
                  <span className="text-xs font-bold text-slate-500">(4.8/5 Rating)</span>
                </div>
                <p className="text-xs font-semibold text-slate-400 tracking-wide text-left">
                  Trusted by Patients Across India
                </p>
              </div>
            </div>

            {/* 6. Trust Badges */}
            <div className="flex items-center gap-4 flex-wrap pt-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-sm font-semibold border border-slate-200/40 dark:border-slate-800/40">
                <Shield className="h-4.5 w-4.5 text-teal-600" />
                256-bit Encryption
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-sm font-semibold border border-slate-200/40 dark:border-slate-800/40">
                <Star className="h-4.5 w-4.5 text-teal-600 fill-teal-600" />
                4.8 out of 5 Rating
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-sm font-semibold border border-slate-200/40 dark:border-slate-800/40">
                <CheckCircle className="h-4.5 w-4.5 text-teal-600" />
                NABH Guidelines
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Phone Frame & Cards Mockup */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 relative">
            
            {/* Pulsing Gradient Ambient Blobs directly behind the Mockup */}
            <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
              <div className="w-[350px] h-[350px] bg-gradient-to-tr from-teal-400/20 to-indigo-400/10 dark:from-teal-500/10 dark:to-indigo-500/5 rounded-full blur-[80px] animate-pulse-slow" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 18, delay: 0.3 }}
              className="relative z-10"
            >
              {/* Premium Phone Frame Container */}
              <div 
                className="relative mx-auto w-[290px] h-[580px] bg-slate-950 rounded-[40px] shadow-2xl p-3 border-4 border-slate-800 dark:border-slate-900"
                style={{
                  transform: 'perspective(1000px) rotateY(-8deg)',
                  boxShadow: 'inset 0 0 20px rgba(13, 148, 136, 0.4), 0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Camera notch cutout */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-4.5 bg-slate-950 rounded-full z-30 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-800" />
                </div>

                {/* Mockup Screen Viewport */}
                <div className="w-full h-full rounded-[30px] overflow-hidden bg-slate-900 border border-slate-900 relative">
                  
                  {/* Interactive App Mockup View */}
                  <div className="absolute inset-0 bg-gradient-to-b from-teal-950 via-slate-950 to-slate-950 p-5 pt-8 flex flex-col justify-between">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Welcome Back</span>
                        <h4 className="text-sm font-bold text-white leading-tight">Rahul Sharma</h4>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                        <Star className="h-4 w-4 text-teal-400 fill-teal-400" />
                      </div>
                    </div>

                    {/* Quick Search */}
                    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 space-y-2">
                      <span className="text-[10px] text-slate-400 font-bold">Search Specialist</span>
                      <div className="bg-slate-950 text-xs px-3 py-2 text-slate-500 rounded-lg text-left">
                        Cardiologist, Dentist, Dermatologist...
                      </div>
                    </div>

                    {/* Dynamic Slots Grid Mockup */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Next Available Slot</span>
                      <div className="bg-gradient-to-r from-teal-900/50 to-slate-900/50 border border-teal-500/20 rounded-2xl p-3.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-white">Dr. Priya Sharma</p>
                          <p className="text-[10px] text-teal-400">Cardiology Specialist</p>
                        </div>
                        <span className="text-[10px] bg-teal-500 text-white font-bold px-2 py-1 rounded-lg">
                          10:30 AM
                        </span>
                      </div>
                    </div>

                    {/* Bottom Nav Mockup */}
                    <div className="border-t border-slate-800/80 pt-3 flex justify-between px-2 text-slate-500 text-[10px]">
                      <span className="text-teal-400 font-bold">Home</span>
                      <span>Bookings</span>
                      <span>Records</span>
                      <span>Profile</span>
                    </div>

                  </div>

                </div>

              </div>

              {/* THREE FLOATING NOTIFICATION CARDS */}
              
              {/* Card 1: Top Left */}
              <div 
                className="absolute top-10 -left-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl p-3.5 flex items-center gap-3.5 max-w-[220px] animate-float z-20"
                style={{ animationDelay: '0s' }}
              >
                <div className="p-2 bg-emerald-100 dark:bg-emerald-950/80 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">Appointment Confirmed</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Dr. Sharma, 10:30 AM</p>
                </div>
              </div>

              {/* Card 2: Bottom Right */}
              <div 
                className="absolute bottom-16 -right-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl p-3.5 flex items-center gap-3.5 max-w-[210px] animate-float z-20"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="p-2 bg-amber-100 dark:bg-amber-950/80 rounded-xl text-amber-500 dark:text-amber-400">
                  <Star className="h-5 w-5 fill-amber-500" />
                </div>
                <div className="text-left">
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">4.9 Rating Verified</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">Dr. Priya Sharma</p>
                </div>
              </div>

              {/* Card 3: Top Right */}
              <div 
                className="absolute top-1/3 -right-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl p-3.5 flex items-center gap-3.5 max-w-[190px] animate-float z-20"
                style={{ animationDelay: '2.4s' }}
              >
                <div className="p-2.5 bg-emerald-500 rounded-xl text-white">
                  <MessageSquare className="h-4.5 w-4.5 fill-white text-emerald-500" />
                </div>
                <div className="text-left">
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">Booked via WhatsApp</h5>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">Online Instantly</p>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>

      {/* VIDEO MODAL IFRAME */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative bg-black rounded-3xl overflow-hidden w-full max-w-4xl aspect-video border border-slate-800"
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 p-2 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full transition-colors z-10 focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
              
              <iframe
                title="How ClinicBook Works Demo"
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
