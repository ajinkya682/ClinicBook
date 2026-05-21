import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, UserCheck, ShieldAlert, Award } from 'lucide-react';

/**
 * Self-contained Animated Number Counter component.
 * Triggers animation automatically when the component scrolls into the viewport.
 */
const AnimatedCounter = ({ endValue, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(endValue, 10);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 16); // cap at 60fps (~16ms)
    
    const step = () => {
      start += Math.ceil(end / (totalMiliseconds / 16));
      if (start >= end) {
        setCount(end);
      } else {
        setCount(start);
        requestAnimationFrame(step);
      }
    };
    
    requestAnimationFrame(step);
  }, [isInView, endValue, duration]);

  return (
    <span ref={ref} className="font-extrabold tabular-nums tracking-tight">
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const stats = [
    {
      id: 'docs',
      icon: <UserCheck className="h-6 w-6 text-teal-400" />,
      endValue: '2500',
      suffix: '+',
      label: 'Active Doctors',
      desc: 'Verified super specialists',
    },
    {
      id: 'patients',
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      endValue: '50000',
      suffix: '+',
      label: 'Happy Patients',
      desc: 'Onboarded seamlessly via OTP',
    },
    {
      id: 'clinics',
      icon: <ShieldAlert className="h-6 w-6 text-teal-400" />,
      endValue: '400',
      suffix: '+',
      label: 'Partner Clinics',
      desc: 'Across metropolitan India',
    },
    {
      id: 'hours',
      icon: <Award className="h-6 w-6 text-emerald-400" />,
      endValue: '100000',
      suffix: '+',
      label: 'Consultation Hours',
      desc: 'Delivered digitally & physically',
    },
  ];

  const activeCities = [
    'Delhi NCR',
    'Mumbai',
    'Bengaluru',
    'Chennai',
    'Pune',
    'Hyderabad',
    'Ahmedabad',
    'Jaipur',
    'Lucknow',
    'Chandigarh',
    'Kolkata',
    'Indore',
  ];

  return (
    <section className="relative bg-slate-950 text-white overflow-hidden py-20 border-t border-slate-900 border-b border-slate-900">
      
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[90px]" />
        <div className="absolute top-1/3 right-1/4 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-teal-400 uppercase tracking-widest">
            ClinicBook by the Numbers
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Empowering Healthcare Accessibility Across Indian Cities
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/30 p-6 rounded-2xl flex flex-col justify-between h-full hover:scale-[1.02] transition-all duration-300 group shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Verified</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-3xl lg:text-4xl font-extrabold text-white">
                  <AnimatedCounter endValue={stat.endValue} suffix={stat.suffix} />
                </h3>
                <h4 className="text-sm font-bold text-slate-300">{stat.label}</h4>
                <p className="text-xs text-slate-500 font-medium">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cities Marquee Divider */}
        <div className="relative border-t border-slate-900 pt-10">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Now Live & Serving
            </span>
          </div>

          {/* Marquee Viewport */}
          <div className="relative w-full overflow-hidden whitespace-nowrap py-4 mask-gradient-marquee">
            <div className="inline-block animate-marquee">
              {activeCities.map((city, idx) => (
                <span
                  key={`city-1-${idx}`}
                  className="text-sm font-bold tracking-wide text-slate-400 hover:text-teal-400 mx-8 uppercase cursor-default transition-colors duration-200"
                >
                  &bull; {city}
                </span>
              ))}
            </div>
            
            {/* Repeated marquee string to create endless horizontal looping illusion */}
            <div className="inline-block absolute top-4 left-full animate-marquee">
              {activeCities.map((city, idx) => (
                <span
                  key={`city-2-${idx}`}
                  className="text-sm font-bold tracking-wide text-slate-400 hover:text-teal-400 mx-8 uppercase cursor-default transition-colors duration-200"
                >
                  &bull; {city}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;
export { StatsSection };
