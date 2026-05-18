import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useAuthStore from './store/authStore';

// Layout
import WebsiteLayout from './layouts/WebsiteLayout';

// Landing
import LandingPage from './pages/landing/LandingPage';

// Auth
import PatientLoginPage from './pages/auth/PatientLoginPage';

// Legal
import TermsPage from './pages/legal/TermsPage';
import PrivacyPage from './pages/legal/PrivacyPage';
import RefundPage from './pages/legal/RefundPage';
import CookiePolicyPage from './pages/legal/CookiePolicyPage';

// Public Marketing
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import BlogPage from './pages/public/BlogPage';
import BlogArticlePage from './pages/public/BlogArticlePage';
import CareersPage from './pages/public/CareersPage';
import HelpPage from './pages/public/HelpPage';
import HelpArticlePage from './pages/public/HelpArticlePage';
import PricingPage from './pages/public/PricingPage';

/* ─── Diagnostic / Dashboard fallback ───────────────────────────── */
import { Activity, ShieldCheck, Database, Zap, Sparkles } from 'lucide-react';

const DiagnosticScreen = () => {
  const { theme, toggleTheme, user, userType } = useAuthStore();
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 flex flex-col items-center justify-center p-4">
      <div className="absolute top-6 right-6">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm hover:shadow-md transition-all font-medium text-sm text-slate-800 dark:text-slate-200"
        >
          Toggle {theme === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
        </button>
      </div>

      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="relative p-6 bg-teal-500/10 rounded-3xl border border-teal-500/20 shadow-inner">
            <Activity className="w-16 h-16 text-teal-600 dark:text-teal-400" />
            <div className="absolute -top-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
            {user ? `Welcome back, ${user.name || 'Valued Member'}!` : 'ClinicBook Platform'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-lg mx-auto">
            {user
              ? <span>Logged in as <span className="font-bold text-teal-600 dark:text-teal-400 capitalize">{userType || user.role || 'patient'}</span>. Explore your secure healthcare portal.</span>
              : 'Multi-channel healthcare transactional ecosystem powered by Gemini and Twilio.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
          {[
            { Icon: ShieldCheck, color: 'text-teal-500', title: 'Core Security', desc: 'Dual-Token auth rotation and httpOnly cookies active.', status: 'Secured' },
            { Icon: Database, color: 'text-indigo-500', title: 'API State', desc: 'Axios configurations mapped to local endpoint gates.', status: 'Operational' },
            { Icon: Zap, color: 'text-emerald-500', title: 'Asset Caching', desc: 'TanStack queries dynamic stale ranges initialized.', status: 'Active' },
          ].map(({ Icon, color, title, desc, status }) => (
            <div key={title} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-3">
                <Icon className={`w-6 h-6 ${color}`} />
                <h3 className="font-bold text-sm tracking-wide uppercase">{title}</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{desc}</p>
              <div className="mt-4 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">{status}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-slate-400 text-xs font-mono">
          ClinicBook Platform / v2.0.0 / React 19 + Vite + Tailwind CSS
        </div>
      </div>
    </div>
  );
};

/* ─── Premium Toaster config ────────────────────────────────────── */
const toasterOptions = {
  style: {
    borderRadius: '12px',
    background: 'var(--color-surface, #fff)',
    color: 'var(--color-text-primary, #09090B)',
    border: '1px solid var(--color-border, #E4E4E7)',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
    fontSize: '14px',
    padding: '12px 16px',
    maxWidth: '380px',
  },
  success: {
    iconTheme: { primary: '#10B981', secondary: '#fff' },
  },
  error: {
    iconTheme: { primary: '#F43F5E', secondary: '#fff' },
  },
};

/* ─── App ────────────────────────────────────────────────────────── */
function App() {
  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} toastOptions={toasterOptions} />
      <Routes>
        {/* ── Public Marketing (with WebsiteLayout) ── */}
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/help/:articleSlug" element={<HelpArticlePage />} />
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route path="/legal/refund" element={<RefundPage />} />
          <Route path="/legal/cookies" element={<CookiePolicyPage />} />
        </Route>

        {/* ── Auth (no layout) ── */}
        <Route path="/login" element={<PatientLoginPage />} />

        {/* ── Authenticated / Diagnostic ── */}
        <Route path="/dashboard" element={<DiagnosticScreen />} />
        <Route path="/diagnostic" element={<DiagnosticScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
export { App };
