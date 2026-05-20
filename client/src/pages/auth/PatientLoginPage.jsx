import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, HeartPulse, User, Mail, Calendar, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

import apiClient from '../../lib/api';
import useAuthStore from '../../store/authStore';
import PhoneInput from '../../components/forms/PhoneInput';
import OTPInput from '../../components/forms/OTPInput';

const PatientLoginPage = () => {
  const navigate = useNavigate();
  const loginStore = useAuthStore((state) => state.login);

  // Flow step management: 'phone' | 'otp' | 'profile'
  const [step, setStep] = useState('phone');
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  
  // Profile hydration states
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    dateOfBirth: '',
    gender: 'Male',
  });

  // Validation feedback triggers
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [profileError, setProfileError] = useState({});

  // 1. Submit Phone to send OTP code
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setPhoneError('');
    
    if (phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.post('/auth/otp/send', { phone });
      if (response.data?.success) {
        toast.success('OTP verification code sent successfully.');
        setStep('otp');
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to dispatch verification SMS. Please try again.';
      setPhoneError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Submit 6-digit OTP code to verify
  const handleVerifyOtp = async (e) => {
    e?.preventDefault();
    setOtpError('');

    if (otpCode.length !== 6) {
      setOtpError('Please enter the full 6-digit code.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.post('/auth/otp/verify', {
        phone,
        code: otpCode,
      });

      const { accessToken, user, isNewUser } = response.data;
      
      // Save authenticated details in Zustand store
      loginStore(accessToken, user, 'patient');

      if (isNewUser) {
        toast.success('OTP verified. Let\'s complete your profile!');
        setStep('profile');
      } else {
        toast.success('Welcome back to ClinicBook!');
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Verification failed. Code is invalid or has expired.';
      setOtpError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Submit profile fields (Onboarding)
  const handleCompleteProfile = async (e) => {
    e.preventDefault();
    setProfileError({});
    
    const errors = {};
    if (!profileData.name.trim()) {
      errors.name = 'Full name is required.';
    }
    
    if (Object.keys(errors).length > 0) {
      setProfileError(errors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.post('/auth/profile/complete', {
        name: profileData.name.trim(),
        email: profileData.email.trim() || undefined,
        dateOfBirth: profileData.dateOfBirth || undefined,
        gender: profileData.gender || undefined,
      });

      if (response.data?.success) {
        // Update user state inside Zustand
        useAuthStore.getState().mergeTempUser(response.data.user);
        toast.success('Your profile onboarding is complete!');
        navigate('/');
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to complete profile registration. Please verify your fields.';
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Animation layout variant bounds
  const slideVariants = {
    initial: { opacity: 0, x: 50 },
    enter: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.25, ease: 'easeIn' } },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50/20 to-emerald-50/10 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 px-4 py-12">
      {/* Decorative floating grids */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-teal-400 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Logo and branding statement */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3.5 bg-gradient-to-tr from-teal-500 to-emerald-500 rounded-2xl shadow-lg shadow-teal-500/20 mb-4 animate-pulse">
            <HeartPulse className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Clinic<span className="text-teal-600 dark:text-teal-400">Book</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Frictionless medical consultations, zero password hassles.
          </p>
        </div>

        {/* Card Frame wrapper */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none p-8 md:p-10 overflow-hidden">
          <AnimatePresence mode="wait">
            
            {/* Step 1: PHONE INPUT PHASE */}
            {step === 'phone' && (
              <motion.form
                key="phone-step"
                variants={slideVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                onSubmit={handleSendOtp}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-teal-500" /> Patient Sign In
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    We will send a one-time OTP password validation code to confirm your phone.
                  </p>
                </div>

                <PhoneInput
                  value={phone}
                  onChange={setPhone}
                  error={phoneError}
                  disabled={isLoading}
                />

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/25 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Get OTP Code'
                  )}
                </button>
              </motion.form>
            )}

            {/* Step 2: OTP VERIFICATION CODE PHASE */}
            {step === 'otp' && (
              <motion.form
                key="otp-step"
                variants={slideVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                onSubmit={handleVerifyOtp}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-teal-500" /> Confirm Verification
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    A code was dispatched to +91 {phone.slice(0, 5)} {phone.slice(5)}.
                  </p>
                </div>

                <OTPInput
                  value={otpCode}
                  onChange={setOtpCode}
                  error={otpError}
                  disabled={isLoading}
                />

                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 px-6 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/25 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Verify & Continue'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('phone');
                      setOtpCode('');
                      setOtpError('');
                    }}
                    disabled={isLoading}
                    className="w-full py-3 bg-transparent text-slate-500 hover:text-slate-800 dark:hover:text-white font-semibold text-sm transition-all duration-200"
                  >
                    Change Phone Number
                  </button>
                </div>
              </motion.form>
            )}

            {/* Step 3: PROFILE ONBOARDING HYDRATION PHASE */}
            {step === 'profile' && (
              <motion.form
                key="profile-step"
                variants={slideVariants}
                initial="initial"
                animate="enter"
                exit="exit"
                onSubmit={handleCompleteProfile}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Complete Profile Registration
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Almost there! Tell us a little more about yourself to customize your booking dashboard.
                  </p>
                </div>

                {/* Name Input */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-teal-600" />
                    </div>
                    <input
                      type="text"
                      required
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={isLoading}
                      placeholder="e.g. Rahul Sharma"
                      className={`block w-full pl-11 pr-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border ${
                        profileError.name 
                          ? 'border-rose-500 focus:ring-rose-500' 
                          : 'border-slate-200 dark:border-slate-800 focus:ring-teal-500'
                      } rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2`}
                    />
                  </div>
                  {profileError.name && (
                    <p className="text-xs font-semibold text-rose-500">{profileError.name}</p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-teal-600" />
                    </div>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={isLoading}
                      placeholder="e.g. rahul@example.com"
                      className="block w-full pl-11 pr-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:ring-teal-500 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2"
                    />
                  </div>
                </div>

                {/* DOB & Gender Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* DOB */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Date of Birth
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Calendar className="h-5 w-5 text-teal-600" />
                      </div>
                      <input
                        type="date"
                        value={profileData.dateOfBirth}
                        onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
                        disabled={isLoading}
                        className="block w-full pl-11 pr-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:ring-teal-500 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  {/* Gender Select */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Gender
                    </label>
                    <select
                      value={profileData.gender}
                      onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                      disabled={isLoading}
                      className="block w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 focus:ring-teal-500 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="PreferNotToSay">Prefer Not To Say</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-4 py-4 px-6 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-teal-600/25 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    'Complete Registration'
                  )}
                </button>
              </motion.form>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PatientLoginPage;
export { PatientLoginPage };
