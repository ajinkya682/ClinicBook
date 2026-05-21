import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';

const FooterSection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await axios.post(`${API_BASE_URL}/leads/newsletter`, { email });
      if (response.data?.success) {
        setStatus('success');
        setEmail('');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage(err.response?.data?.message || 'Subscription failed. Please check your email and try again.');
    }
  };

  const platformLinks = [
    { name: 'Find Doctors', path: '/doctors' },
    { name: 'Book Appointment', path: '/login' },
    { name: 'Video Consult', path: '/login' },
    { name: 'Instant Consult', path: '/login' },
    { name: 'Health Records', path: '/login' },
    { name: 'ClinicCash', path: '/login' },
  ];

  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/press' },
    { name: 'Help Center', path: '/help' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const legalLinks = [
    { name: 'Terms of Service', path: '/legal/terms' },
    { name: 'Privacy Policy', path: '/legal/privacy' },
    { name: 'Refund Policy', path: '/legal/refund' },
    { name: 'Cookie Policy', path: '/legal/cookies' },
  ];

  const socialLinks = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      href: 'https://linkedin.com/company/clinicbook',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      ),
      href: 'https://twitter.com/clinicbook',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
      href: 'https://instagram.com/clinicbook',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3" />
        </svg>
      ),
      href: 'https://facebook.com/clinicbook',
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Four-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Column 1: Logo & Description */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-tr from-teal-500 to-emerald-500 rounded-xl shadow-md shadow-teal-500/20">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Clinic<span className="text-teal-400">Book</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              India's most trusted healthcare consultation platform. Finding doctors, booking slots, and securing health archives are now fully simplified.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 hover:bg-teal-600 hover:text-white rounded-lg transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Platform</h4>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Horizontal Divider */}
        <hr className="border-slate-800 mb-8" />

        {/* Newsletter & Copyright Flex Container */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pt-2">
          
          {/* Newsletter subscription form */}
          <div className="w-full lg:w-auto">
            {status === 'success' ? (
              <div className="flex items-center gap-3 bg-teal-950/40 border border-teal-900 rounded-2xl px-5 py-4 max-w-md">
                <CheckCircle className="h-6 w-6 text-teal-400 flex-shrink-0" />
                <span className="text-sm font-medium text-teal-300">
                  Subscribed successfully! Thank you for joining our newsletter.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3 max-w-md">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Subscribe to our Newsletter
                </h4>
                <div className="flex rounded-xl overflow-hidden border border-slate-800 focus-within:border-teal-500 transition-colors bg-slate-950 p-1">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading'}
                    placeholder="Enter your email address"
                    className="bg-transparent border-0 px-4 py-2.5 text-sm w-full text-white placeholder-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 px-4 text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs font-semibold text-rose-500">{errorMessage}</p>
                )}
              </form>
            )}
          </div>

          {/* Copyright, GSTIN, and CIN details */}
          <div className="text-center lg:text-right space-y-1">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} ClinicBook Technologies Pvt Ltd. All rights reserved.
            </p>
            <p className="text-xs text-slate-600 font-medium">
              CIN: U85110DL2024PTC428190 &bull; GSTIN: 07AAFCC1839F1Z2
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default FooterSection;
export { FooterSection };
