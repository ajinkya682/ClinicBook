import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

// 1. Zod Form Validation Schema matching requirements
const contactFormSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }).max(100),
  email: z.string().min(1, { message: 'Email is required' }).email({ message: 'Invalid email format' }),
  phone: z.string().optional().refine((val) => !val || /^\d{10}$/.test(val), {
    message: 'Phone number must be exactly 10 digits',
  }),
  subject: z.enum(['General Enquiry', 'Technical Support', 'Partnership', 'Careers', 'Press', 'Billing'], {
    errorMap: () => ({ message: 'Please select a valid subject' }),
  }),
  message: z.string().min(50, { message: 'Message must contain at least 50 characters' }).max(1000),
});

const ContactPage = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // React Hook Form initialization
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: 'General Enquiry',
      message: '',
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/leads/contact`, data);
      if (response.data?.success) {
        setIsSuccess(true);
        reset();
        toast.success('Your message has been dispatched successfully!');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to submit contact details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Google Map parameters
  const mapContainerStyle = {
    width: '100%',
    height: '240px',
    borderRadius: '16px',
  };

  const centerCoordinates = {
    lat: 28.6304,
    lng: 77.2177, // Connaught Place, New Delhi coordinates
  };

  const businessHours = [
    { day: 'Monday - Friday', hours: '09:00 AM - 07:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 04:00 PM' },
    { day: 'Sunday', hours: 'Closed / Digital Booking Active' },
  ];

  return (
    <WebsiteLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left bg-white dark:bg-slate-900 transition-colors duration-300">
        
        {/* Title Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block mb-2">Connect With Us</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact ClinicBook Support
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Reach out for general inquiries, technical partnership proposals, billing reviews, or immediate bot issues.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT COLUMN: Corporate Directories & Address Maps */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                ClinicBook Headquarters
              </h3>
              
              {/* Directory cards */}
              <div className="space-y-4">
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 text-teal-500 rounded-2xl flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">Corporate Office</h5>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">
                      ClinicBook Technologies Pvt Ltd,<br />
                      F-24, Connaught Place, Inner Circle,<br />
                      New Delhi - 110001, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 text-teal-500 rounded-2xl flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">Phone Support</h5>
                    <a
                      href="tel:+911148291039"
                      className="text-xs sm:text-sm text-teal-600 dark:text-teal-400 font-bold hover:underline block mt-0.5"
                    >
                      +91-11-48291039
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 text-teal-500 rounded-2xl flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">Email Address</h5>
                    <a
                      href="mailto:support@clinicbook.com"
                      className="text-xs sm:text-sm text-teal-600 dark:text-teal-400 font-bold hover:underline block mt-0.5"
                    >
                      support@clinicbook.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 text-emerald-500 rounded-2xl flex-shrink-0">
                    <MessageSquare className="h-5 w-5 fill-emerald-500/10" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">WhatsApp Bot Direct</h5>
                    <a
                      href="https://wa.me/919999999999?text=Hi%20ClinicBook,%20I%2520need%2520support."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 font-bold hover:underline block mt-0.5"
                    >
                      Chat with Support Bot
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Operating Hours card */}
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Clock className="h-4.5 w-4.5 text-teal-500" />
                Office Business Hours
              </h4>
              <div className="space-y-2">
                {businessHours.map((bh) => (
                  <div key={bh.day} className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-400">{bh.day}</span>
                    <span className="text-slate-800 dark:text-slate-200">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map Wrapper frame */}
            <div className="border border-slate-150 dark:border-slate-850 rounded-3xl p-2.5 bg-slate-50 dark:bg-slate-950">
              <LoadScript googleMapsApiKey="">
                <GoogleMap
                  mapContainerStyle={mapContainerStyle}
                  center={centerCoordinates}
                  zoom={14}
                  options={{
                    disableDefaultUI: true,
                    zoomControl: false,
                  }}
                >
                  <MarkerF position={centerCoordinates} />
                </GoogleMap>
              </LoadScript>
            </div>

          </div>

          {/* RIGHT COLUMN: React Hook Form with Zod validations */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800/80 rounded-3xl p-6 sm:p-10 shadow-xl min-h-[480px]">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Submit Your Message
                    </h3>

                    {/* Row: Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                        <input
                          type="text"
                          disabled={isLoading}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 px-4 py-3 text-sm rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="Your Name"
                          {...register('name')}
                        />
                        {errors.name && (
                          <p className="text-xs text-rose-500 font-semibold">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                        <input
                          type="email"
                          disabled={isLoading}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 px-4 py-3 text-sm rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="you@example.com"
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-500 font-semibold">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Row: Phone and Subject */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone (Optional)</label>
                        <input
                          type="text"
                          disabled={isLoading}
                          maxLength={10}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 px-4 py-3 text-sm rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500"
                          placeholder="10-digit mobile number"
                          {...register('phone')}
                        />
                        {errors.phone && (
                          <p className="text-xs text-rose-500 font-semibold">{errors.phone.message}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Subject Category</label>
                        <select
                          disabled={isLoading}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 px-4 py-3 text-sm rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500 appearance-none"
                          {...register('subject')}
                        >
                          <option value="General Enquiry">General Enquiry</option>
                          <option value="Technical Support">Technical Support</option>
                          <option value="Partnership">Partnership</option>
                          <option value="Careers">Careers</option>
                          <option value="Press">Press</option>
                          <option value="Billing">Billing</option>
                        </select>
                        {errors.subject && (
                          <p className="text-xs text-rose-500 font-semibold">{errors.subject.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Message Area */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Your Message</label>
                      <textarea
                        disabled={isLoading}
                        rows={5}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 px-4 py-3 text-sm rounded-xl focus:border-teal-500 focus:outline-none dark:text-white placeholder-slate-500 leading-normal"
                        placeholder="Write down your detailed requirements or discrepancies here (minimum 50 characters)..."
                        {...register('message')}
                      />
                      {errors.message && (
                        <p className="text-xs text-rose-500 font-semibold">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-teal-500/10 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <span className="h-4.5 w-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Dispatch Message
                          <ArrowRight className="h-4.5 w-4.5" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-center py-12 space-y-6 flex flex-col items-center justify-center"
                  >
                    <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-500/5">
                      <CheckCircle className="h-8 w-8 animate-scaleIn" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-slate-900 dark:text-white">
                        Message Dispatched!
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                        We have logged your query in our tracking system. Our Grievance and Support team will respond back to your email within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      Submit Another Query
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default ContactPage;
export { ContactPage };
