import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Activity, ShieldCheck, Database, Zap, Sparkles } from 'lucide-react';
import useAuthStore from './store/authStore';

// Simple welcome screen using premium Tailwind CSS definitions
const WelcomeScreen = () => {
  const { theme, toggleTheme } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-900 dark:text-white transition-colors duration-300 flex flex-col items-center justify-center p-4">
      {/* Premium Floating Header */}
      <div className="absolute top-6 right-6">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-lg shadow-sm hover:shadow-md transition-all font-medium text-sm"
        >
          Toggle {theme === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
        </button>
      </div>

      <div className="max-w-3xl w-full text-center space-y-8 animate-scaleIn">
        {/* Logo Shield */}
        <div className="flex justify-center">
          <div className="relative p-6 bg-clinicBlue-500/10 rounded-3xl border border-clinicBlue-500/20 shadow-inner float-animation">
            <Activity className="w-16 h-16 text-clinicBlue-500" />
            <div className="absolute -top-1 -right-1 bg-clinicEmerald-500 text-white p-1.5 rounded-full shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Branding Title */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-clinicBlue-500 to-clinicIndigo-500 bg-clip-text text-transparent">
            ClinicBook Platform
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-lg mx-auto">
            Multi-channel healthcare transactional ecosystem powered by Claude 3.5 Sonnet and Twilio.
          </p>
        </div>

        {/* Diagnostic Status Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200 dark:border-darkBorder shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-clinicBlue-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">Core Security</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Dual-Token authentication rotation and httpOnly cookies active.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-clinicEmerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-clinicEmerald-500">Secured</span>
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200 dark:border-darkBorder shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-clinicIndigo-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">API State</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Axios request/response configurations mapped to local endpoint gates.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-clinicEmerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-clinicEmerald-500">Operational</span>
            </div>
          </div>

          <div className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-200 dark:border-darkBorder shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-clinicEmerald-500" />
              <h3 className="font-bold text-sm tracking-wide uppercase">Asset Caching</h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              TanStack queries dynamic memory stale ranges initialized.
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-clinicEmerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-clinicEmerald-500">Active</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-slate-200 dark:border-darkBorder text-slate-400 text-xs font-mono">
          ClinicBook Platform Setup / v1.0.0 / React 19 + Vite
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
