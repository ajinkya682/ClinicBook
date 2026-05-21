import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Bot, Video, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

const FeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: 'slots',
      icon: <Calendar className="h-6 w-6" />,
      title: 'Real-Time Slots Tracking',
      tagline: 'Lock Slots Instantly',
      desc: 'No more waiting rooms or overlapping time slots. Our live calendar tracking lets patients view exact real-time physician schedules and book a direct, guaranteed meeting slot within seconds.',
      color: 'from-teal-600 to-emerald-600',
      tabColor: 'text-teal-600 border-teal-500 bg-teal-50/50 dark:bg-teal-950/20 dark:text-teal-400',
      mockup: (
        <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-5 text-left text-xs text-slate-400 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="font-bold text-white">Select Appointment Date</span>
            <span className="text-[10px] text-teal-400 bg-teal-950/80 px-2 py-0.5 rounded border border-teal-900 font-bold">Today</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'].map((time, idx) => (
              <div
                key={time}
                className={`py-2 px-1 text-center rounded-lg border font-bold cursor-pointer transition-all ${
                  idx === 2
                    ? 'bg-teal-500 border-teal-500 text-white shadow-md shadow-teal-500/20'
                    : 'bg-slate-950 border-slate-800 hover:border-teal-500/35'
                }`}
              >
                {time}
              </div>
            ))}
          </div>
          <div className="bg-slate-950 border border-slate-850 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="font-bold text-white">Dr. Priya Sharma</p>
              <p className="text-[10px]">Cardiology Specialist</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-900">
              Direct Slot Secured
            </span>
          </div>
        </div>
      ),
    },
    {
      id: 'whatsapp',
      icon: <Bot className="h-6 w-6" />,
      title: 'WhatsApp Automation Bot',
      tagline: 'Skip Forms & Login Screens',
      desc: 'Book, cancel, reschedule, and retrieve digital prescriptions directly from WhatsApp. Our super-smart clinical assistant automated chatbot does all the heavy lifting via direct chatting.',
      color: 'from-emerald-600 to-teal-600',
      tabColor: 'text-emerald-600 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 dark:text-emerald-400',
      mockup: (
        <div className="w-full bg-slate-950 border border-slate-800 rounded-3xl p-5 text-left text-xs space-y-4 max-w-sm mx-auto shadow-2xl relative">
          {/* Header Bar */}
          <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
            <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white text-[10px]">
              CB
            </div>
            <div>
              <h5 className="font-bold text-white text-[11px]">ClinicBook Assistant</h5>
              <p className="text-[9px] text-emerald-400 font-semibold">&bull; Online</p>
            </div>
          </div>
          
          {/* Chat Messages */}
          <div className="space-y-3 pt-2">
            <div className="bg-slate-900 border border-slate-850 p-2.5 rounded-2xl rounded-tl-none max-w-[80%] text-slate-300">
              Hi Rahul! Please reply with <strong>"1"</strong> to book an appointment, or <strong>"2"</strong> to view your prescription history.
            </div>
            <div className="bg-emerald-600 text-white p-2.5 rounded-2xl rounded-tr-none max-w-[30%] ml-auto text-right font-bold">
              1
            </div>
            <div className="bg-slate-900 border border-slate-850 p-2.5 rounded-2xl rounded-tl-none max-w-[80%] text-slate-300">
              Dr. Priya Sharma is available today at <strong>11:00 AM</strong>. Confirm booking? Reply <strong>"YES"</strong>.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'video',
      icon: <Video className="h-6 w-6" />,
      title: 'HD Video Consultations',
      tagline: 'Connect Instantly Anywhere',
      desc: 'Seamless, high-fidelity tele-health consults integrated directly inside your browser. No extra app downloads required. Backed by absolute privacy encrypts and dynamic bandwidth adaptations.',
      color: 'from-blue-600 to-teal-600',
      tabColor: 'text-blue-600 border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 dark:text-blue-400',
      mockup: (
        <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative aspect-video flex flex-col justify-between p-4">
          {/* Stream Overlay Background mock */}
          <div className="absolute inset-0 bg-slate-850 flex items-center justify-center z-0">
            <Video className="h-12 w-12 text-slate-700 animate-pulse" />
          </div>
          
          {/* Active Call UI Headers */}
          <div className="flex justify-between items-center z-10 w-full">
            <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-md flex items-center gap-1.5 shadow">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
              LIVE consultation
            </span>
            <span className="text-[10px] text-white font-bold bg-slate-950/80 px-2 py-1 rounded-md">
              Dr. Priya Sharma (08:42)
            </span>
          </div>

          {/* Local participant mock feed */}
          <div className="absolute right-4 bottom-14 h-20 w-28 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-lg z-10 flex items-center justify-center">
            <span className="text-[9px] font-bold text-slate-500">Rahul (Patient)</span>
          </div>

          {/* Actions controls toolbar */}
          <div className="flex justify-center gap-4 z-10 w-full pt-16">
            <div className="h-8 w-8 rounded-full bg-slate-950/90 border border-slate-800 text-white flex items-center justify-center font-bold">Mute</div>
            <div className="h-8 w-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">End</div>
            <div className="h-8 w-8 rounded-full bg-slate-950/90 border border-slate-800 text-white flex items-center justify-center font-bold">Cam</div>
          </div>
        </div>
      ),
    },
    {
      id: 'vault',
      icon: <ShieldCheck className="h-6 w-6" />,
      title: 'Secure Digital Records Vault',
      tagline: '256-bit AES Encryption',
      desc: 'All prescriptions, diagnoses, lab reports, and billing slips are automatically organized in an elegant, private vault. Access your medical record timeline at any moment with single-click downloads.',
      color: 'from-teal-600 to-indigo-600',
      tabColor: 'text-teal-600 border-teal-500 bg-teal-50/50 dark:bg-teal-950/20 dark:text-teal-400',
      mockup: (
        <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-5 text-left text-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="font-bold text-white">Digital Health Records</span>
            <span className="text-[9px] text-teal-400 font-bold bg-teal-950/80 px-2.5 py-0.5 rounded border border-teal-900">Encrypted</span>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Dr. Sharma - Cardiac Report.pdf', size: '1.2 MB', date: 'May 18, 2026' },
              { name: 'Prescription - Ortho Consultation.pdf', size: '480 KB', date: 'May 10, 2026' },
              { name: 'Blood Diagnosis Panel.pdf', size: '2.4 MB', date: 'Apr 24, 2026' },
            ].map((doc, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-850 rounded-xl p-3 flex items-center justify-between hover:border-teal-500/20 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-200">{doc.name}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{doc.date} &bull; {doc.size}</p>
                </div>
                <span className="text-[10px] text-teal-400 font-bold hover:underline">Download</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'ai',
      icon: <Cpu className="h-6 w-6" />,
      title: 'AI Specialty Diagnostic Assistant',
      tagline: 'Natural Language Analyzer',
      desc: 'Unsure which doctor specialty you need to book? Speak to our AI assistant. Simply outline your symptoms in plain terms and let our NLP model accurately guide you to the perfect expert specialization.',
      color: 'from-indigo-600 to-teal-600',
      tabColor: 'text-indigo-600 border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 dark:text-indigo-400',
      mockup: (
        <div className="w-full bg-slate-950 border border-slate-800 rounded-3xl p-5 text-left text-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-indigo-400" />
              Symptom Smart Scanner
            </span>
            <span className="text-[9px] text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-900 font-bold">AI Active</span>
          </div>
          <div className="space-y-3">
            <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl">
              <span className="text-[9px] text-slate-500 font-bold uppercase block mb-1">Your symptoms inputs</span>
              <p className="text-slate-300 italic font-medium leading-relaxed">"I have a mild chest squeeze after climbing steps, accompanied by shortness of breath."</p>
            </div>
            <div className="bg-indigo-950/40 border border-indigo-900/50 rounded-xl p-3.5 text-indigo-300 space-y-1">
              <span className="text-[9px] text-indigo-400 font-extrabold uppercase">Recommended Specialization</span>
              <p className="font-bold text-white text-sm">Cardiology (98% match probability)</p>
              <p className="text-[10px] text-slate-400 leading-normal pt-1">Symptoms indicate potential cardiovascular loading. Prompt clinical review by an active Cardiologist is recommended.</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="relative bg-slate-50 dark:bg-slate-950 py-24 overflow-hidden border-b border-slate-100 dark:border-slate-900">
      
      {/* Decorative Gradients */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[450px] h-[450px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
            Enterprise Features Depth
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Designed for Seamless Medical Care Experiences
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Every feature is engineered to remove delays and protect your absolute data privacy.
          </p>
        </div>

        {/* Dynamic Responsive Tabbed Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          
          {/* Tabs Listing Column (Left) */}
          <div className="lg:col-span-5 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none whitespace-nowrap lg:whitespace-normal">
            {features.map((feature, idx) => (
              <button
                key={feature.id}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left px-5 py-4 border-l-4 rounded-r-2xl flex items-center gap-4 transition-all focus:outline-none flex-shrink-0 lg:flex-shrink ${
                  activeTab === idx
                    ? `${feature.tabColor} font-bold shadow-md shadow-slate-100 dark:shadow-none`
                    : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <div className={`p-2.5 rounded-xl border ${
                  activeTab === idx
                    ? 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-sm'
                    : 'bg-transparent border-transparent'
                }`}>
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-base leading-snug">{feature.title}</h4>
                  <span className="text-[10px] text-slate-400 block font-semibold lg:mt-0.5">{feature.tagline}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active Feature Showcase viewport Column (Right) */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center gap-10 min-h-[400px]">
              
              <div className="text-left space-y-6 md:w-1/2">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
                  {features[activeTab].tagline}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  {features[activeTab].title}
                </h3>
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  {features[activeTab].desc}
                </p>
                <button className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 dark:text-teal-400 group hover:underline">
                  Get Started With Feature
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

              {/* Animate Viewport display mockups */}
              <div className="md:w-1/2 w-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex justify-center"
                  >
                    {features[activeTab].mockup}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
export { FeaturesSection };
