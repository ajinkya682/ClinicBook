import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, HeartPulse } from 'lucide-react';
import useAuthStore from '../store/authStore';
import FooterSection from '../pages/landing/sections/FooterSection';

/**
 * Premium Website Layout wrapper for all public-facing landing and marketing pages.
 * Handles sticky scrolled navigations, themes toggle actions, and drawer controls.
 */
const WebsiteLayout = ({ children }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme, isAuthenticated } = useAuthStore();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Monitor page scroll positions to morph transparent-to-solid headers
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync scroll lock when full-screen drawer is active
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Help', path: '/help' },
  ];

  // Tailwind classes mapping dynamically based on scroll states
  const navbarClasses = isScrolled
    ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-900 py-3.5'
    : 'bg-transparent py-5';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. Header Navigation Bar */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navbarClasses}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left: SVG Logo Mark & Brand */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="p-2 bg-gradient-to-tr from-teal-500 to-emerald-500 rounded-xl shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Clinic<span className="text-teal-600 dark:text-teal-400">Book</span>
              </span>
            </Link>

            {/* Center: Main desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right: Actions, buttons & theme toggler */}
            <div className="hidden md:flex items-center gap-4">
              
              {/* Theme Toggler */}
              <button
                onClick={toggleTheme}
                className="p-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl transition-all duration-200 focus:outline-none"
                aria-label="Toggle theme mode"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4.5 w-4.5 text-amber-500 animate-spin-slow" />
                ) : (
                  <Moon className="h-4.5 w-4.5 text-slate-600" />
                )}
              </button>

              {/* Authentication CTAs */}
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-sm font-bold rounded-xl shadow-md shadow-teal-600/10 hover:shadow-teal-500/20 hover:scale-[1.02] transition-all duration-200"
                >
                  My Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4.5 py-2.5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-950 text-sm font-bold rounded-xl transition-all duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/login"
                    className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-sm font-bold rounded-xl shadow-md shadow-teal-600/10 hover:shadow-teal-500/20 hover:scale-[1.02] transition-all duration-200"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Navigation controls */}
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 text-slate-600 dark:text-slate-300 focus:outline-none"
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5 text-amber-500" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
              
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-600 dark:text-slate-300 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Fullscreen Menu Drawer using AnimatePresence */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: '100vh' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="absolute top-full inset-x-0 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 overflow-hidden flex flex-col justify-between py-8 px-6 z-40 md:hidden"
            >
              <div className="flex flex-col gap-6 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-bold text-slate-800 dark:text-slate-100 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-4 pb-12">
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full py-4 text-center bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold rounded-xl"
                  >
                    My Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full py-3.5 text-center border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-xl"
                    >
                      Login
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full py-4 text-center bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold rounded-xl"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. Main Content viewport */}
      <main className="flex-grow pt-[72px] md:pt-[88px]">
        {children}
      </main>

      {/* 3. Footer Navigation layout */}
      <FooterSection />

    </div>
  );
};

export default WebsiteLayout;
export { WebsiteLayout };
