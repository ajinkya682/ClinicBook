import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, BadgeCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Badge from '../ui/Badge';
import Avatar from '../ui/Avatar';

/**
 * DoctorCard — Prompt 11
 * sizes: compact | standard | featured
 */
const DoctorCard = ({
  doctor = {},
  size = 'standard',
  className = '',
}) => {
  const navigate = useNavigate();
  const {
    name = 'Dr. Priya Sharma',
    specialty = 'Cardiologist',
    experience = 12,
    rating = 4.8,
    reviewCount = 324,
    clinicName = 'Apollo Clinics',
    location = 'Mumbai',
    fee = 500,
    available = true,
    nextSlot = 'Today 10:30 AM',
    photo,
    verified = true,
  } = doctor;

  if (size === 'compact') {
    return (
      <div className={`flex items-center gap-3 p-3 rounded-xl border border-zinc-100 dark:border-darkBorder bg-white dark:bg-darkSurface hover:shadow-premium transition-all duration-200 ${className}`}>
        <Avatar src={photo} name={name} size="lg" ring={verified} />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-zinc-900 dark:text-white truncate">{name}</p>
          <p className="text-xs text-teal-600 dark:text-teal-400 font-medium">{specialty}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{rating}</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium rounded-button transition-colors flex-shrink-0"
        >
          Book
        </button>
      </div>
    );
  }

  if (size === 'featured') {
    return (
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.12)' }}
        transition={{ duration: 0.2 }}
        className={`bg-white dark:bg-darkSurface border border-zinc-100 dark:border-darkBorder rounded-2xl p-5 w-[280px] flex-shrink-0 shadow-premium cursor-pointer group ${className}`}
        onClick={() => navigate('/login')}
      >
        <div className="flex flex-col items-center text-center gap-3">
          <div className="relative">
            <Avatar src={photo} name={name} size="2xl" ring={verified} />
            {verified && (
              <span className="absolute -bottom-1 -right-1 bg-teal-500 rounded-full p-0.5">
                <BadgeCheck className="h-4 w-4 text-white" />
              </span>
            )}
          </div>
          <div>
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">{name}</h3>
            <p className="text-sm text-teal-600 dark:text-teal-400 font-medium">{specialty}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{clinicName}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{experience} yrs</span>
            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{rating} ({reviewCount})</span>
          </div>
          <div className="w-full flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-darkBorder">
            <Badge variant={available ? 'success' : 'default'} dot={available}>
              {available ? nextSlot : 'Fully Booked'}
            </Badge>
            <span className="font-bold text-zinc-900 dark:text-white text-sm">₹{fee}</span>
          </div>
          <button className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-xl transition-colors group-hover:shadow-glow-teal-sm">
            Book Now
          </button>
        </div>
      </motion.div>
    );
  }

  /* Standard */
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={`bg-white dark:bg-darkSurface border border-zinc-100 dark:border-darkBorder rounded-2xl p-5 shadow-premium hover:shadow-premium-md transition-shadow cursor-pointer group overflow-hidden ${className}`}
      onClick={() => navigate('/login')}
    >
      <div className="flex items-start gap-4">
        <div className="relative flex-shrink-0">
          <Avatar src={photo} name={name} size="xl" ring={verified} />
          {verified && (
            <span className="absolute -bottom-1 -right-1 bg-teal-500 rounded-full p-0.5">
              <BadgeCheck className="h-3.5 w-3.5 text-white" />
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white text-base">{name}</h3>
              <p className="text-sm text-teal-600 dark:text-teal-400 font-medium">{specialty}</p>
            </div>
            <span className="text-sm font-bold text-zinc-900 dark:text-white flex-shrink-0">₹{fee}</span>
          </div>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{experience} yrs exp</span>
            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{location}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-300'}`} />
            ))}
            <span className="text-xs text-zinc-500 ml-0.5">({reviewCount})</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100 dark:border-darkBorder">
        <Badge variant={available ? 'success' : 'default'} dot={available}>
          {available ? nextSlot : 'Not Available'}
        </Badge>
        <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400 group-hover:gap-2 transition-all duration-200">
          Book Now <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
export { DoctorCard };
