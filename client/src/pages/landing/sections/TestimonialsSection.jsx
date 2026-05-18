import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '../../../components/ui/AnimatedSection';
import Avatar from '../../../components/ui/Avatar';

/* ─── Testimonial data ───────────────────────────────────────────── */
const testimonials = [
  {
    name: 'Anjali Mehta',
    city: 'Mumbai',
    specialty: 'Visited Cardiologist',
    rating: 5,
    quote: 'I booked an appointment within 2 minutes via WhatsApp. No app, no login — just a message. Dr. Sharma was incredibly professional. ClinicBook is genuinely the future of healthcare.',
    initials: 'AM',
  },
  {
    name: 'Suresh Kumar',
    city: 'Bangalore',
    specialty: 'Visited Dermatologist',
    rating: 5,
    quote: 'The real-time slot availability is a game changer. I could see exactly which slots were free and book instantly. The digital prescription was ready before I even reached home.',
    initials: 'SK',
  },
  {
    name: 'Priya Verma',
    city: 'Delhi',
    specialty: 'Visited Pediatrician',
    rating: 5,
    quote: 'As a working mom, I barely have time to make phone calls. ClinicBook let me book my son\'s appointment during my lunch break. The reminder system is excellent too!',
    initials: 'PV',
  },
  {
    name: 'Rajesh Nair',
    city: 'Pune',
    specialty: 'Visited Orthopedic',
    rating: 5,
    quote: 'Video consultation at 11 PM saved me a trip to the ER. The doctor was thorough, the call quality was excellent, and I had my prescription in 5 minutes. Truly remarkable.',
    initials: 'RN',
  },
  {
    name: 'Meena Patel',
    city: 'Ahmedabad',
    specialty: 'Visited Gynecologist',
    rating: 5,
    quote: 'I was nervous about sharing my medical history online. But ClinicBook\'s 256-bit encryption and privacy policy convinced me. My records are safer here than anywhere else.',
    initials: 'MP',
  },
  {
    name: 'Vikram Singh',
    city: 'Hyderabad',
    specialty: 'Visited General Physician',
    rating: 5,
    quote: 'The AI symptom checker correctly suggested I see a cardiologist. I was skeptical, but it was spot on. Early detection, early treatment. ClinicBook might have saved my life.',
    initials: 'VS',
  },
];

/* ─── Rotating banner quote ─────────────────────────────────────── */
const bannerQuotes = [
  '"ClinicBook changed how I think about healthcare." — Anjali M., Mumbai',
  '"Booked in 90 seconds. Got better in 3 days." — Suresh K., Bangalore',
  '"The AI caught what two doctors missed." — Vikram S., Hyderabad',
];

const RotatingBanner = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % bannerQuotes.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="border-b border-white/5 py-4.5 px-6 text-center overflow-hidden bg-white/[0.02]">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
          className="text-xs sm:text-sm text-zinc-300 italic tracking-wide"
        >
          {bannerQuotes[idx]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

/* ─── Single testimonial card (Prompt 5 Glassmorphism) ───────────── */
const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white/[0.04] dark:bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-7 flex flex-col gap-5 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 relative group overflow-hidden snap-center min-w-[85%] md:min-w-0 flex-shrink-0 md:flex-shrink shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
    
    {/* Background Glow Particle inside card */}
    <div className="absolute -top-12 -right-12 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl group-hover:bg-teal-500/20 transition-colors" />

    {/* Stars + Quote Icon Wrapper */}
    <div className="flex items-center justify-between relative z-10">
      <div className="flex gap-0.5">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <Quote className="h-9 w-9 text-teal-400/15 absolute -right-2 -top-2 select-none" />
    </div>

    {/* Quote Text */}
    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed italic flex-1 relative z-10">
      &ldquo;{testimonial.quote}&rdquo;
    </p>

    {/* Divider line */}
    <div className="h-px bg-white/10" />

    {/* Author & Specialty Badge Info */}
    <div className="flex items-center gap-3 relative z-10">
      <Avatar name={testimonial.name} size="md" className="flex-shrink-0 ring-2 ring-white/10" />
      <div className="flex-1 min-w-0 text-left">
        <p className="font-extrabold text-white text-xs sm:text-sm">{testimonial.name}</p>
        <p className="text-[10px] text-zinc-400 mt-0.5 font-bold uppercase tracking-widest">{testimonial.city}</p>
      </div>
      
      {/* Premium specialty badge in a teal-900 background pill */}
      <span className="text-[9px] font-black text-teal-400 bg-teal-950/60 border border-teal-900/40 px-2.5 py-1 rounded-full whitespace-nowrap">
        {testimonial.specialty}
      </span>
    </div>

    {/* Verification Footer Indicator */}
    <div className="flex items-center gap-1.5 text-[9px] font-bold text-zinc-500 mt-1.5 border-t border-white/[0.04] pt-3 relative z-10">
      <CheckCircle className="h-3.5 w-3.5 text-emerald-555" />
      <span>Verified Patient · Completed Appointment</span>
    </div>
  </div>
);

/* ─── TestimonialsSection ────────────────────────────────────────── */
const TestimonialsSection = () => {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const current = testimonials.slice(page * perPage, page * perPage + perPage);
  const scrollContainerRef = useRef(null);

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-gradient-to-br from-slate-950 via-[#0A0F1D] to-indigo-950 overflow-hidden"
    >
      {/* Cinematic Star particles (Prompt 5) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(45)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-[0.25]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              boxShadow: '0 0 8px rgba(255,255,255,0.4)',
            }}
          />
        ))}
        {/* Soft elegant glowing mesh backdrops */}
        <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-teal-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Rotating top verified banner */}
      <RotatingBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <AnimatedSection direction="up" className="text-center mb-16 space-y-4 pt-12">
          <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-400/10 border border-teal-400/25 shadow-sm">
            Real Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            What Patients Are Saying
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
            Real reviews from real patients who completed verified appointments on ClinicBook.
          </p>
        </AnimatedSection>

        {/* Aggregate Stars / Review Anchor Stats Block (Prompt 5) */}
        <div className="max-w-3xl mx-auto mb-16 p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md flex items-center justify-around gap-6 flex-wrap shadow-lg">
          <div className="text-center flex flex-col items-center">
            {/* Big beautiful 4.8 figure */}
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-black text-white leading-none">4.8</span>
              <span className="text-sm font-extrabold text-zinc-400">/5</span>
            </div>
            {/* High-end Gold filled stars */}
            <div className="flex gap-0.5 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-[#FFB800] text-[#FFB800] drop-shadow-[0_2px_4px_rgba(255,184,0,0.2)]" />
              ))}
            </div>
            <p className="text-[10px] font-bold text-zinc-400 mt-2.5 uppercase tracking-wider">Average Rating</p>
          </div>
          
          <div className="hidden sm:block w-[1px] h-14 bg-white/10" />
          
          <div className="text-center">
            <p className="text-5xl sm:text-6xl font-black text-white leading-none">2,400+</p>
            <p className="text-[10px] font-bold text-zinc-400 mt-3.5 uppercase tracking-wider">Verified Reviews</p>
          </div>
          
          <div className="hidden sm:block w-[1px] h-14 bg-white/10" />
          
          <div className="text-center">
            <p className="text-5xl sm:text-6xl font-black text-white leading-none">98%</p>
            <p className="text-[10px] font-bold text-zinc-400 mt-3.5 uppercase tracking-wider">Recommend us</p>
          </div>
        </div>

        {/* Cards Grid wrapper with Mobile Native Peeking Slider (Prompt 5) */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 md:pb-0 scrollbar-none snap-x snap-mandatory px-4 md:px-0"
        >
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} testimonial={t} />
          ))}
        </div>

        {/* Custom Navigation buttons */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={() => {
              if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
              }
            }}
            className="p-3 rounded-xl bg-white/[0.05] border border-white/10 hover:bg-white/[0.08] text-white transition-all active:scale-95"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          
          <div className="flex items-center gap-2 select-none">
            {testimonials.map((_, i) => (
              <span 
                key={i} 
                className="w-1.5 h-1.5 rounded-full bg-white/20" 
              />
            ))}
          </div>

          <button
            onClick={() => {
              if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
              }
            }}
            className="p-3 rounded-xl bg-white/[0.05] border border-white/10 hover:bg-white/[0.08] text-white transition-all active:scale-95"
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
export { TestimonialsSection };
