import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Aditya Vardhan',
      role: 'Patient (Digital Booking)',
      location: 'New Delhi, India',
      quote: 'ClinicBook saved me hours of waiting! I booked a Cardiologist appointment instantly via WhatsApp, verified the OTP, and walked directly into the doctors chamber at 10:30 AM without standard frontdesk delays.',
      stars: 5,
      avatar: 'AV',
      color: 'from-teal-600 to-emerald-600',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Super Specialist (Cardiologist)',
      location: 'Fortis Hospital, Mumbai',
      quote: 'As a practicing physician, the real-time slot lock system has completely organized our daily clinic pipeline. Overlay notifications keep patients on time, reducing no-show slots by almost 85 percent.',
      stars: 5,
      avatar: 'PS',
      color: 'from-indigo-600 to-teal-600',
    },
    {
      name: 'Meenakshi Iyer',
      role: 'Patient (Online Video Consults)',
      location: 'Bengaluru, Karnataka',
      quote: 'Frictionless, crisp video consults. No app downloads required on my phone. The automatic prescriptions vault holds all historical consultations safely. Highly recommended healthcare engine!',
      stars: 5,
      avatar: 'MI',
      color: 'from-emerald-600 to-blue-600',
    },
  ];

  // Auto-rotate slide pages every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative bg-white dark:bg-slate-900 py-24 overflow-hidden border-b border-slate-100 dark:border-slate-800">
      
      {/* Decorative Blur BG */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-teal-100/40 dark:bg-teal-900/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-indigo-100/40 dark:bg-indigo-900/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/60 px-3 py-1.5 rounded-full border border-teal-200/50 dark:border-teal-900/50">
            Real Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Loved by Patients and Medical Specialists
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400">
            Hear from verified platform participants using ClinicBook daily.
          </p>
        </div>

        {/* Carousel Slider Viewport */}
        <div className="relative min-h-[380px] sm:min-h-[300px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="w-full max-w-4xl mx-auto"
            >
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row gap-8 items-center relative overflow-hidden text-left">
                
                {/* Accent Backdrop quote */}
                <Quote className="absolute right-6 top-6 h-28 w-28 text-slate-200/30 dark:text-slate-800/10 pointer-events-none" />

                {/* Avatar Shield Card */}
                <div className="flex-shrink-0">
                  <div className={`h-24 w-24 rounded-2xl bg-gradient-to-tr ${testimonials[activeIndex].color} flex items-center justify-center text-white font-black text-3xl shadow-lg shadow-teal-500/10`}>
                    {testimonials[activeIndex].avatar}
                  </div>
                </div>

                {/* Review Text details */}
                <div className="space-y-4">
                  <div className="flex text-amber-500">
                    {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic">
                    "{testimonials[activeIndex].quote}"
                  </p>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {testimonials[activeIndex].role} &bull; <span className="text-teal-600 dark:text-teal-400 font-bold">{testimonials[activeIndex].location}</span>
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls Left/Right Buttons */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none px-2 sm:px-6">
            <button
              onClick={handlePrev}
              className="p-3 bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all pointer-events-auto hover:bg-teal-50 dark:hover:bg-slate-950 focus:outline-none"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all pointer-events-auto hover:bg-teal-50 dark:hover:bg-slate-950 focus:outline-none"
              aria-label="Next Review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Bullet Indicator dots */}
        <div className="flex justify-center items-center gap-2 pt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'w-8 bg-teal-500' : 'w-2.5 bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
export { TestimonialsSection };
