import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Video, MessageSquare } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Search & Pick Specialty',
      desc: 'Browse hundreds of verified super-specialists near you or online. Select based on slots, fees, or real patient reviews.',
      icon: <Search className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      color: 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-900',
    },
    {
      number: '02',
      title: 'Verify via OTP & Lock Slot',
      desc: 'No passwords to remember. Verify your phone number instantly via SMS OTP and secure your direct consultation slot within 30 seconds.',
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      color: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900',
    },
    {
      number: '03',
      title: 'Experience Seamless Consultation',
      desc: 'Walk straight into the partner clinic or connect on an ultra-secure, HD video consultation call with digital prescriptions saved automatically.',
      icon: <Video className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      color: 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-900',
    },
  ];

  return (
    <section id="how-it-works" className="relative bg-white dark:bg-slate-900 py-24 overflow-hidden border-b border-slate-100 dark:border-slate-800">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-teal-100/30 dark:bg-teal-900/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[250px] h-[250px] bg-emerald-100/30 dark:bg-emerald-900/10 rounded-full blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
            Frictionless Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            How ClinicBook Simplifies Your Health Journey
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Three simple steps engineered to connect you with top medical specialists. No friction, no password resets, just instant care.
          </p>
        </div>

        {/* 2-Column Core Layout (Timeline & Quick WhatsApp QR Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Timeline Steps Column */}
          <div className="lg:col-span-7 space-y-10 relative">
            
            {/* Desktop Vertical Progress Connector Line */}
            <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-slate-100 dark:bg-slate-800 hidden md:block">
              {/* Dynamic scroll active segment overlay */}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-teal-500 to-emerald-500 rounded-full" />
            </div>

            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col md:flex-row items-start gap-6 relative z-10 group"
              >
                
                {/* Desktop Icon Circle Overlay */}
                <div className={`p-4 border-2 rounded-2xl ${step.color} shadow-sm group-hover:scale-115 transition-transform duration-200 flex-shrink-0 z-20`}>
                  {step.icon}
                </div>

                <div className="text-left space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-teal-600/30 dark:text-teal-400/20 tracking-tight select-none">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

              </motion.div>
            ))}

          </div>

          {/* Quick WhatsApp QR Direct Click CTA Card Column */}
          <div className="lg:col-span-5 flex justify-center">
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.7 }}
              className="w-full max-w-sm bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden"
            >
              {/* Shimmer badge overlay */}
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />

              <div className="text-center space-y-6">
                
                {/* Floating QR Header Box */}
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <MessageSquare className="h-3.5 w-3.5 fill-emerald-600 dark:fill-emerald-400 text-emerald-500" />
                    Instant WhatsApp Booking
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-950 dark:text-white pt-2">
                    Prefer Chatting?
                  </h4>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Skip forms entirely. Click below to consult top specialists directly over WhatsApp.
                  </p>
                </div>

                {/* Simulated QR Code Canvas UI Card */}
                <div className="relative mx-auto w-44 h-44 bg-white rounded-2xl border-4 border-slate-150 dark:border-slate-800 p-3 flex items-center justify-center shadow-inner hover:scale-[1.03] transition-transform duration-300">
                  
                  {/* Outer Scanning Border Animations */}
                  <div className="absolute inset-2 border-2 border-emerald-500/30 rounded-xl pointer-events-none" />
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-500" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-500" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-500" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-500" />
                  
                  {/* Clean SVG QR mockup representation */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full text-slate-900"
                    fill="currentColor"
                  >
                    <rect x="10" y="10" width="20" height="20" />
                    <rect x="14" y="14" width="12" height="12" fill="white" />
                    <rect x="17" y="17" width="6" height="6" />

                    <rect x="70" y="10" width="20" height="20" />
                    <rect x="74" y="14" width="12" height="12" fill="white" />
                    <rect x="77" y="17" width="6" height="6" />

                    <rect x="10" y="70" width="20" height="20" />
                    <rect x="14" y="74" width="12" height="12" fill="white" />
                    <rect x="17" y="77" width="6" height="6" />

                    {/* Scattered random dots for realism */}
                    <rect x="40" y="15" width="6" height="6" />
                    <rect x="50" y="10" width="6" height="12" />
                    <rect x="40" y="30" width="12" height="6" />
                    <rect x="15" y="45" width="6" height="12" />
                    <rect x="30" y="45" width="12" height="6" />
                    <rect x="55" y="40" width="6" height="6" />
                    <rect x="65" y="35" width="12" height="12" />
                    
                    <rect x="45" y="60" width="6" height="12" />
                    <rect x="35" y="75" width="12" height="6" />
                    <rect x="60" y="70" width="6" height="18" />
                    <rect x="75" y="60" width="12" height="6" />
                    <rect x="80" y="75" width="6" height="12" />

                    {/* Centered Whatsapp Logo badge overlay */}
                    <circle cx="50" cy="50" r="11" fill="white" />
                    <circle cx="50" cy="50" r="9" fill="#10b981" />
                  </svg>

                </div>

                {/* Direct Action Link button */}
                <a
                  href="https://wa.me/919999999999?text=Hi%20ClinicBook,%20I%20want%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-200 shadow-md shadow-emerald-500/10"
                >
                  <MessageSquare className="h-4.5 w-4.5 fill-white text-emerald-500" />
                  Chat with WhatsApp Bot
                </a>

              </div>

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
export { HowItWorksSection };
