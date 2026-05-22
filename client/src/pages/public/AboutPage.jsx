import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Heart, Eye, Award, Users, Activity } from 'lucide-react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const AboutPage = () => {
  const navigate = useNavigate();

  const statistics = [
    { value: '1.4B+', label: 'Population Served', desc: 'Navigating India’s diverse and vast demographic footprints.' },
    { value: '45%+', label: 'Appointment Delay', desc: 'Historical average time patients spent waiting in queue systems.' },
    { value: '80%+', label: 'Fragmented Records', desc: 'Patients lacking single unified access to historical diagnostics.' },
    { value: '90%', label: 'Mobile Penetration', desc: 'Universal access via WhatsApp and SMS OTP authenticators.' },
  ];

  const values = [
    {
      icon: <Heart className="h-6 w-6 text-rose-500" />,
      title: 'Patient First',
      desc: 'Every single system interface and transaction query is engineered to protect patient health comfort and direct onboarding speeds.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-teal-500" />,
      title: 'Verified Quality',
      desc: 'Every partner specialist and clinic registered undergoes multi-step regulatory and credential verification procedures.',
    },
    {
      icon: <Eye className="h-6 w-6 text-indigo-500" />,
      title: 'Radical Transparency',
      desc: 'No hidden commission structures or dynamic premium overlays. Patients pay the exact fee set by independent doctors.',
    },
    {
      icon: <Activity className="h-6 w-6 text-emerald-500" />,
      title: 'Technology for Good',
      desc: 'Leveraging next-gen WebRTC media channels, Redis caching, and automated messaging bot systems to deliver care.',
    },
    {
      icon: <Users className="h-6 w-6 text-blue-500" />,
      title: 'Inclusive Healthcare',
      desc: 'Simplifying interfaces so that individuals of any age or linguistic background can book care with single-click OTPs.',
    },
    {
      icon: <Award className="h-6 w-6 text-amber-500" />,
      title: 'Data Privacy',
      desc: 'Absolute adherence to Indian DPDPA 2023 frameworks. Medical files belong to patients, locked under AES-256 shields.',
    },
  ];

  const timeline = [
    {
      year: '2024',
      title: 'The Spark & Founding',
      desc: 'ClinicBook was incorporated in New Delhi with a core team of three engineers setting out to tackle appointment fragmentation.',
    },
    {
      year: '2025',
      title: 'First 100 Partner Clinics',
      desc: 'Onboarded premier polyclinics across Delhi NCR, replacing physical queues with live slot-locking schedulers.',
    },
    {
      year: '2025 (End)',
      title: '10,000 Verified Patients',
      desc: 'Launched the integrated WhatsApp booking chatbot, crossing 10,000 successful monthly booking completions.',
    },
    {
      year: '2026',
      title: 'Series A Funding & Expansion',
      desc: 'Secured ₹25 Crore in Series A capital to scale real-time booking solutions and HD tele-consults across tier-2 Indian cities.',
    },
  ];

  const team = [
    {
      name: 'Ajinkya Sai Var',
      role: 'Co-Founder & Chief Executive Officer',
      bio: 'Ex-AI systems architect passionate about creating friction-free transactional health access frameworks.',
      avatar: 'AS',
      linkedin: 'https://linkedin.com',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Chief Medical Director & Advisor',
      bio: 'Leading cardiologist advocating for digitized health vaults and reduced patient waiting margins.',
      avatar: 'PS',
      linkedin: 'https://linkedin.com',
    },
    {
      name: 'Rohan Deshmukh',
      role: 'Chief Technology Officer',
      bio: 'Scale engineer architecting micro-channel databases, WebRTC consult corridors, and encrypted vaults.',
      avatar: 'RD',
      linkedin: 'https://linkedin.com',
    },
  ];

  const pressLogos = [
    { name: 'The Economic Times', label: 'ET' },
    { name: 'YourStory', label: 'YS' },
    { name: 'Inc42', label: 'INC42' },
    { name: 'TechCrunch India', label: 'TC' },
    { name: 'LiveMint', label: 'MINT' },
  ];

  return (
    <WebsiteLayout>
      <div className="relative overflow-hidden bg-white dark:bg-slate-900">
        
        {/* 1. Full-Width Hero Section */}
        <section className="relative h-[480px] flex items-center justify-center overflow-hidden">
          
          {/* Cover image with deep slate overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply z-10" />
            <img
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1600&q=80"
              alt="Medical Team at Clinic"
              className="w-full h-full object-cover scale-105"
            />
          </div>

          {/* Heading overlay */}
          <div className="relative z-20 max-w-4xl mx-auto px-4 text-center space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none"
            >
              India’s Healthcare <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Booking Revolution
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl mx-auto font-medium"
            >
              Organizing India’s fragmented healthcare ecosystem into a real-time, zero-friction, encrypted communication channel.
            </motion.p>
          </div>

        </section>

        {/* 2. Story Section (Founders' first-person style) */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Text */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
                Our Genesis Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                "We set out to eliminate the endless waiting game."
              </h2>
              <div className="text-slate-500 dark:text-slate-400 space-y-4 text-sm sm:text-base leading-relaxed">
                <p>
                  As founders living in New Delhi, we experienced firsthand the chaotic fragmentation of India's outpatient healthcare systems. Seeking a super-specialist meant navigating endless directories, calling multiple receptionist queues, and playing phone-tag simply to verify if a doctor was seated at the clinic.
                </p>
                <p>
                  We saw patients traveling hundreds of kilometers from tier-3 locations, only to wait for four hours in crowded, hot clinic waiting rooms. We noticed people carrying physical, plastic folders bursting with torn paper reports, with zero backups or digital organization.
                </p>
                <p>
                  We believed technology could solve this entirely. We built <strong>ClinicBook</strong>—a direct, transactional portal bypassing frontdesk delays. No more password stress, just instant mobile OTP authentications. Patients lock their slots in real-time, consulting from anywhere via WhatsApp or seamless video consulting windows.
                </p>
              </div>
            </div>

            {/* Showcase Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 to-indigo-500/10 rounded-3xl transform rotate-2 pointer-events-none scale-[1.02]" />
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
                alt="Doctor looking at medical digital dashboard"
                className="w-full h-auto rounded-3xl shadow-xl relative z-10 hover:scale-[1.01] transition-transform duration-300 border border-slate-100 dark:border-slate-800"
              />
            </div>

          </div>
        </section>

        {/* 3. Problem Statement & Statistics */}
        <section className="py-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                The Scale of the Problem in India
              </h2>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
                India has over 1.4 billion residents. Organizing access across this volume requires highly optimized, distributed infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {statistics.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 text-left shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-4xl font-black bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {stat.label}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal mt-4">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 4. Team Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100 dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
              The Innovators
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Meet the ClinicBook Team
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
              A diverse crew of engineers, medical directors, and data experts building the future of care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((person) => (
              <div
                key={person.name}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-6 text-left shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-200 group"
              >
                <div className="space-y-6">
                  {/* Styled Avatar/Photo placeholder */}
                  <div className="h-16 w-16 rounded-2xl bg-teal-600/10 border-2 border-teal-500/25 flex items-center justify-center font-black text-2xl text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform duration-200">
                    {person.avatar}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                      {person.name}
                    </h4>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-bold">
                      {person.role}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                    {person.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-900 mt-6 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-semibold">Active Member</span>
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white dark:bg-slate-900 hover:bg-teal-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-teal-600 border border-slate-150 dark:border-slate-800 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Values Section */}
        <section className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <div className="max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1.5 rounded-full border border-indigo-200/50 dark:border-indigo-900/50">
                Core Integrity
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Our Foundational Values
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((val) => (
                <div
                  key={val.title}
                  className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 text-left shadow-sm hover:scale-[1.01] transition-transform duration-200"
                >
                  <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 inline-block mb-5">
                    {val.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 6. Timeline Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100 dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Company Milestones & Evolution
            </h2>
          </div>

          {/* Vertical Timeline container */}
          <div className="relative max-w-4xl mx-auto pt-6">
            
            {/* Core Vertical timeline divider line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-800 hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row md:items-center relative ${
                    idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 h-4 w-4 rounded-full bg-teal-500 border-4 border-white dark:border-slate-900 hidden md:block z-10" />

                  <div className={`w-full md:w-[45%] text-left bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-150 dark:border-slate-800/80 shadow-sm ${
                    idx % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                  }`}>
                    <span className="text-lg font-black text-teal-600 dark:text-teal-400 block mb-1">
                      {item.year}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 7. Press / Publication Mentions */}
        <section className="py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Featured & Mentioned In Publications
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-60">
              {pressLogos.map((pub) => (
                <span
                  key={pub.name}
                  className="text-xl sm:text-2xl font-black text-slate-400 dark:text-slate-600 tracking-tighter"
                  title={pub.name}
                >
                  {pub.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CTA Action Block */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-teal-600 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-6 relative overflow-hidden">
            {/* Shimmer ambient bg overlays */}
            <div className="absolute right-0 top-0 w-44 h-44 bg-white/5 rounded-full blur-3xl" />
            
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Book Your First Consultation?
            </h3>
            <p className="text-sm sm:text-base text-slate-100 max-w-md mx-auto leading-relaxed">
              Verify your mobile number instantly, browse verified top specialists, and lock your slot within 30 seconds.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-4 bg-white text-teal-700 font-extrabold text-sm rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-black/10"
              >
                Book Your First Appointment
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-4 border border-white/35 hover:border-white/80 text-white font-bold text-sm rounded-2xl transition-all"
              >
                Register as Partner Clinic
              </button>
            </div>
          </div>
        </section>

      </div>
    </WebsiteLayout>
  );
};

export default AboutPage;
export { AboutPage };
