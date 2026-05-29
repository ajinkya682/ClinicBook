import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { Activity, ShieldCheck, Database, Zap, Sparkles } from 'lucide-react';
import useAuthStore from './store/authStore';

// Page Imports
import LandingPage from './pages/landing/LandingPage';
import PatientLoginPage from './pages/auth/PatientLoginPage';
import TermsPage from './pages/legal/TermsPage';
import PrivacyPage from './pages/legal/PrivacyPage';
import RefundPage from './pages/legal/RefundPage';
import CookiePolicyPage from './pages/legal/CookiePolicyPage';

// Public Pages Imports
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import BlogPage from './pages/public/BlogPage';
import BlogArticlePage from './pages/public/BlogArticlePage';
import CareersPage from './pages/public/CareersPage';
import HelpPage from './pages/public/HelpPage';
import HelpArticlePage from './pages/public/HelpArticlePage';
import PricingPage from './pages/public/PricingPage';

// Simple welcome screen using premium Tailwind CSS definitions
const WelcomeScreen = () => {
  const { theme, toggleTheme, user, userType } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 flex flex-col items-center justify-center p-4">
      {/* Premium Floating Header */}
      <div className="absolute top-6 right-6">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm hover:shadow-md transition-all font-medium text-sm text-slate-800 dark:text-slate-200"
        >
          Toggle {theme === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
        </button>
      </div>

      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Logo Shield */}
        <div className="flex justify-center">
          <div className="relative p-6 bg-teal-500/10 rounded-3xl border border-teal-500/20 shadow-inner">
            <Activity className="w-16 h-16 text-teal-600 dark:text-teal-400" />
            <div className="absolute -top-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Branding Title */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
            {user ? `Welcome back, ${user.name || 'Valued Member'}!` : 'ClinicBook Diagnostic Core'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-lg mx-auto">
            {user ? (
              <span>Logged in as <span className="font-bold text-teal-600 dark:text-teal-400 capitalize">{userType || user.role || 'patient'}</span>. Explore your secure healthcare portal.</span>
            ) : (
              'Multi-channel healthcare transactional ecosystem powered by Gemini and Twilio.'
            )}
          </p>
        </div>

        {/* Diagnostic Status Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-teal-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">Core Security</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Dual-Token authentication rotation and httpOnly cookies active.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Secured</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-indigo-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">API State</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Axios request/response configurations mapped to local endpoint gates.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Operational</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-emerald-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">Asset Caching</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              TanStack queries dynamic memory stale ranges initialized.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">Active</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-slate-400 text-xs font-mono">
          ClinicBook Platform Setup / v1.0.0 / React 19 + Vite
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          {/* Main Landing & Marketing */}
          <Route path="/" element={<LandingPage />} />

          {/* Public Marketing Channels */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/help/:articleSlug" element={<HelpArticlePage />} />

          {/* Secure Patient Authentication logins */}
          <Route path="/login" element={<PatientLoginPage />} />

          {/* Policy Legal Directories */}
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route path="/legal/refund" element={<RefundPage />} />
          <Route path="/legal/cookies" element={<CookiePolicyPage />} />

          {/* Diagnostic Core View */}
          <Route path="/dashboard" element={<WelcomeScreen />} />
          <Route path="/diagnostic" element={<WelcomeScreen />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;
export { App };
