import React from 'react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const TermsPage = () => {
  const sections = [
    { id: 'introduction', label: '1. Introduction' },
    { id: 'medical-disclaimer', label: '2. Strict Medical Disclaimer' },
    { id: 'booking-policy', label: '3. Slot Booking & Consultation Policies' },
    { id: 'dpdpa-compliance', label: '4. Indian DPDPA 2023 Compliance' },
    { id: 'limitation-liability', label: '5. Limitation of Liability' },
    { id: 'governing-law', label: '6. Governing Law & Jurisdictions' },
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
        
        {/* Page Title Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest block mb-2">Legal Center</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Terms of Service & Platform Policies
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Last Updated: May 18, 2026 &bull; Effective Immediately
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Sticky TOC Sidebar */}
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

          {/* RIGHT: Document Content Details */}
          <article className="lg:col-span-8 space-y-12 prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            
            {/* Section 1 */}
            <section id="introduction" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                1. Introduction
              </h2>
              <p>
                Welcome to ClinicBook ("Platform", "we", "us", "our"). These Terms of Service ("Terms") govern your access to and use of our website, applications, WhatsApp bot automation services, and consulting routers (collectively, the "Services").
              </p>
              <p>
                By registering on the platform, receiving SMS OTP verification logins, or consulting partner clinics, you explicitly agree to align and comply with these detailed legal terms. If you disagree with any segment, please terminate service utilization immediately.
              </p>
            </section>

            {/* Section 2 */}
            <section id="medical-disclaimer" className="space-y-4 scroll-mt-28 bg-rose-500/5 border border-rose-500/20 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 flex items-center gap-2">
                2. Strict Medical Disclaimer
              </h2>
              <p className="font-semibold text-rose-700 dark:text-rose-300">
                CRITICAL WARNING: CLINICBOOK IS NOT A HEALTHCARE PROVIDER OR A MEDICAL EMERGENCY SERVICE.
              </p>
              <p>
                ClinicBook is purely a technology slot-booking and communication facilitation intermediary. We enable patients to discover independent medical practitioners and secure walk-in or online video consultation slots.
              </p>
              <p>
                <strong>We do not provide clinical advice, medical diagnoses, or issue prescriptions directly.</strong> All medical advice, diagnoses, treatment regimes, and medication instructions are provided solely by independent medical experts consulting on our platform.
              </p>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                IN THE EVENT OF A LIFE-THREATENING EMERGENCY OR SEVERE CLINICAL DISTRESS, IMMEDIATELY CONTACT THE GOVERNMENT INITIATIVES AT 102/112, OR SPEED TO THE NEAREST SPECIALTY HOSPITAL IN PERSON.
              </p>
            </section>

            {/* Section 3 */}
            <section id="booking-policy" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                3. Slot Booking & Consultation Policies
              </h2>
              <p>
                Consultations booked via ClinicBook are subject to the independent fees specified by partner clinics. We take zero commissions from patient slot bookings. All booking payments are routed securely to clinic merchant vaults directly.
              </p>
              <p>
                Patients must ensure they join video consultation slots or walk-in to partner clinics on schedule. Missed appointments or no-shows are subject to individual clinic cancellation guidelines and rescheduling fees.
              </p>
            </section>

            {/* Section 4 */}
            <section id="dpdpa-compliance" className="space-y-4 scroll-mt-28 bg-teal-500/5 border border-teal-500/20 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                4. Indian DPDPA 2023 Compliance
              </h2>
              <p>
                ClinicBook strictly complies with the provisions of the <strong>Digital Personal Data Protection Act, 2023 (DPDPA 2023)</strong>. By registering on our platform:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>You give unconditional, detailed, and specific consent to our processing of your personal data (name, phone, billing details) for facilitating medical bookings.</li>
                <li>Your clinical files, reports, and consultation histories are processed securely as "Sensitive Personal Data" with automatic end-to-end 256-bit encryption.</li>
                <li>You retain the right to correct, update, or completely erase your personal profiles in our records vault by contacting our Grievance Officer at <a href="mailto:grievance@clinicbook.com" className="text-teal-500 hover:underline">grievance@clinicbook.com</a>.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section id="limitation-liability" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                5. Limitation of Liability
              </h2>
              <p>
                ClinicBook acts solely as an intermediary. To the maximum extent permitted by applicable laws of the Republic of India, we shall not be held liable for any clinical malpractices, inaccurate prescriptions, clinic delays, operational faults, or emotional distress resulting from consultations with independent doctors booked via the Services.
              </p>
            </section>

            {/* Section 6 */}
            <section id="governing-law" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                6. Governing Law & Jurisdictions
              </h2>
              <p>
                These Terms shall be interpreted and governed in accordance with the laws of the Republic of India. Any legal actions or disputes arising under or relative to these terms shall be subject to the exclusive jurisdiction of the competent courts in New Delhi, India.
              </p>
            </section>

          </article>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default TermsPage;
export { TermsPage };
