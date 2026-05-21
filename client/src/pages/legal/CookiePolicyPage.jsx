import React from 'react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const CookiePolicyPage = () => {
  const sections = [
    { id: 'cookie-intro', label: '1. What Are Cookies' },
    { id: 'cookies-we-use', label: '2. Cookies We Utilize' },
    { id: 'session-cookies', label: '3. Essential Authentication Cookies' },
    { id: 'dpdpa-cookies', label: '4. DPDPA Consent Integrity' },
    { id: 'control-cookies', label: '5. How to Manage Cookies' },
  ];

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <WebsiteLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-left">
        
        {/* Title Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block mb-2">Legal Center</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Cookie Policy & Browser Charters
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Last Updated: May 18, 2026 &bull; DPDPA 2023 Compliant Edition
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT Sidebar */}
          <aside className="lg:col-span-4 sticky top-28 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-6 rounded-2xl shadow-sm hidden lg:block">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-4">
              Table of Contents
            </h4>
            <nav className="space-y-3">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleScrollTo(sec.id)}
                  className="w-full text-left text-sm text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 font-semibold transition-colors focus:outline-none block py-1 border-l-2 border-transparent pl-3 hover:border-teal-500"
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* RIGHT Content */}
          <article className="lg:col-span-8 space-y-12 prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            
            {/* Section 1 */}
            <section id="cookie-intro" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                1. What Are Cookies
              </h2>
              <p>
                Cookies are small, lightweight text files stored inside your browser directory when you visit online platforms. They are processed to make the browser experience safer, faster, and more personalized.
              </p>
              <p>
                ClinicBook uses cookies solely for secure session validation, preserving user visual preference states, and safeguarding identity checks.
              </p>
            </section>

            {/* Section 2 */}
            <section id="cookies-we-use" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                2. Cookies We Utilize
              </h2>
              <p>
                We run two distinct classifications of cookies across our platform services:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Session Tracker Cookies:</strong> Temporary cookies cleared automatically once the web browser session is closed. Used to preserve login actions.</li>
                <li><strong>Persistent State Cookies:</strong> Stored on your device for longer periods. Used to preserve configurations such as light/dark mode theme setups.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="session-cookies" className="space-y-4 scroll-mt-28 bg-teal-500/5 border border-teal-500/20 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                3. Essential Authentication Cookies
              </h2>
              <p>
                To protect user safety and restrict cross-site token hijacking, our authentication mechanism leverages <strong>HttpOnly, secure, SameSite=Strict cookies</strong>:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>refreshToken:</strong> A cryptographically signed JSON Web Token (JWT) cookie used to seamlessly rotate authentication tokens.</li>
                <li>This cookie is invisible to browser client-side JavaScript APIs, blocking Cross-Site Scripting (XSS) extraction attempts entirely.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="dpdpa-cookies" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                4. DPDPA Consent Integrity
              </h2>
              <p>
                In compliance with the <strong>DPDPA 2023</strong> data principals consent parameters:
              </p>
              <p>
                ClinicBook does not deploy tracking or analytical cookies without explicit consent triggers. The essential cookies set are strictly limited to technical necessities required to deliver our core booking and identity services.
              </p>
            </section>

            {/* Section 5 */}
            <section id="control-cookies" className="space-y-4 scroll-mt-28 bg-slate-950 border border-slate-800 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-white">
                5. How to Manage Cookies
              </h2>
              <p>
                You can block, disable, or delete active cookies straight from your web browser settings dashboard (Google Chrome, Apple Safari, Mozilla Firefox).
              </p>
              <p className="text-slate-400">
                Please note that completely disabling essential session cookies will prevent the ClinicBook secure OTP login dashboard hubs from operating correctly.
              </p>
            </section>

          </article>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default CookiePolicyPage;
export { CookiePolicyPage };
