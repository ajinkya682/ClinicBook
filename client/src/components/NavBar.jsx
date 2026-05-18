import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Sun, Moon, ChevronRight, Globe, Check,
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import logoImg from '../assets/images/logo.png';

/* ─── Announcement banner ────────────────────────────────────────── */
const BANNER_KEY = 'cb_banner_dismissed';
const BANNER_MSG = '🚀 New: Video Consultations now available 24/7 — Book your first one free!';

const AnnouncementBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(BANNER_KEY);
    if (!dismissed) setVisible(true);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(BANNER_KEY, '1');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative z-[60] bg-gradient-to-r from-teal-600 to-indigo-600 text-white text-xs sm:text-sm py-2 px-4 flex items-center justify-center gap-3"
        >
          <span className="font-medium text-center">{BANNER_MSG}</span>
          <button
            onClick={dismiss}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ─── Language selector ──────────────────────────────────────────── */
const languages = [
  { code: 'en', label: 'English',  flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी',    flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी',    flag: '🇮🇳' },
  { code: 'gu', label: 'ગુજરાતી',  flag: '🇮🇳' },
];

const LanguageDropdown = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('en');
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 p-2 rounded-button text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-all duration-150"
        aria-label="Change language"
      >
        <Globe className="h-4 w-4" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-40 bg-white dark:bg-darkElevated border border-zinc-100 dark:border-darkBorder rounded-xl shadow-premium-lg overflow-hidden z-50"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => { setSelected(lang.code); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors"
              >
                <span className="text-base">{lang.flag}</span>
                <span className="flex-1 text-left">{lang.label}</span>
                {selected === lang.code && <Check className="h-3.5 w-3.5 text-teal-600" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─── Premium Logo ──────────────────────────────────────────────── */
const Logo = ({ size = 'md' }) => (
  <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
    <img
      src={logoImg}
      alt="ClinicBook"
      className={`${size === 'lg' ? 'h-10' : 'h-8'} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]`}
    />
    <span className={`font-semibold ${size === 'lg' ? 'text-2xl' : 'text-xl'} hidden sm:block`}>
      <span className="text-zinc-900 dark:text-white">Clinic</span>
      <span className="text-teal-600 dark:text-teal-400">Book</span>
    </span>
  </Link>
);

/* ─── Nav links definition ───────────────────────────────────────── */
const navLinks = [
  { name: 'Find Doctors', path: '/doctors' },
  { name: 'For Clinics',  path: '/login' },
  { name: 'Blog',         path: '/blog' },
  { name: 'Pricing',      path: '/pricing' },
  { name: 'Help',         path: '/help' },
];

/* ─── Main NavBar ────────────────────────────────────────────────── */
const NavBar = () => {
  const { theme, toggleTheme, isAuthenticated } = useAuthStore();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollRef = useRef(false);

  /* Throttled scroll listener */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const crossed = window.scrollY > 60;
          if (crossed !== scrollRef.current) {
            scrollRef.current = crossed;
            setHasScrolled(crossed);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll on mobile menu */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navbarBase = 'fixed top-0 inset-x-0 z-50 transition-all duration-300';
  const navbarScrolled = hasScrolled
    ? 'bg-white/92 dark:bg-[#0A0F1E]/90 backdrop-blur-xl border-b border-zinc-100 dark:border-darkBorder shadow-premium-sm'
    : 'bg-transparent';

  return (
    <>
      <AnnouncementBanner />
      <nav className={`${navbarBase} ${navbarScrolled}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[68px]">

            {/* Logo */}
            <Logo />

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <React.Fragment key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `px-3 py-1.5 text-sm font-medium rounded-button transition-colors duration-150 ${
                        isActive
                          ? 'text-teal-600 dark:text-teal-400'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-white/5'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                  {i < navLinks.length - 1 && (
                    <span className="w-px h-px bg-zinc-300 dark:bg-zinc-700 opacity-50 mx-0.5" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Desktop right actions */}
            <div className="hidden md:flex items-center gap-2">
              {/* Language */}
              <LanguageDropdown />

              {/* Dark mode toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-button text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-all duration-150"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.div key="sun" initial={{ rotate: -90, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: 90, scale: 0.5 }} transition={{ duration: 0.2 }}>
                      <Sun className="h-4 w-4 text-amber-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: -90, scale: 0.5 }} transition={{ duration: 0.2 }}>
                      <Moon className="h-4 w-4 text-zinc-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* Auth CTAs */}
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-button shadow-premium-sm hover:shadow-glow-teal transition-all duration-200 hover:scale-[1.02]"
                >
                  My Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-white/5 rounded-button transition-all duration-150"
                  >
                    Login
                  </Link>
                  <Link
                    to="/login"
                    className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-button shadow-premium-sm hover:shadow-glow-teal transition-all duration-200 hover:scale-[1.02] flex items-center gap-1.5"
                  >
                    Get Started
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </>
              )}
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-button text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
              </button>
              <Link
                to="/login"
                className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-button transition-colors"
              >
                Get Started
              </Link>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 rounded-button bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile fullscreen drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed inset-0 top-0 z-40 bg-white dark:bg-darkBase flex flex-col md:hidden"
            >
              {/* Close button & logo */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-zinc-100 dark:border-darkBorder">
                <Logo />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-button bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Nav links */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 text-lg font-medium border-b border-zinc-100 dark:border-darkBorder transition-colors ${
                          isActive ? 'text-teal-600 dark:text-teal-400' : 'text-zinc-800 dark:text-zinc-200'
                        }`
                      }
                    >
                      {link.name}
                      <ChevronRight className="h-4 w-4 text-zinc-400" />
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Bottom CTA buttons */}
              <div className="px-5 pb-10 space-y-3 border-t border-zinc-100 dark:border-darkBorder pt-6">
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full py-4 text-center bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors"
                  >
                    My Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-3.5 text-center border-2 border-zinc-200 dark:border-darkBorderStrong text-zinc-700 dark:text-zinc-200 font-semibold rounded-xl hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-4 text-center bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors"
                    >
                      Get Started Free
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default NavBar;
export { NavBar, Logo };
