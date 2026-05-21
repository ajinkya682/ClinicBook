import React from 'react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const PrivacyPage = () => {
  const sections = [
    { id: 'data-collection', label: '1. Information We Collect' },
    { id: 'data-processing', label: '2. Purpose of Data Processing' },
    { id: 'dpdpa-rights', label: '3. Your Rights Under DPDPA 2023' },
    { id: 'medical-vault-security', label: '4. Medical Records Vault Security' },
    { id: 'data-sharing', label: '5. Sharing & Disclosing Boundaries' },
    { id: 'contact-officer', label: '6. Grievance Redressal Officer' },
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
            Privacy Policy & Data Charters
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
            <section id="data-collection" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                1. Information We Collect
              </h2>
              <p>
                At ClinicBook, we collect minimal data essential to facilitating direct medical slot bookings. The data collected under your detailed consent includes:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Identity Details:</strong> Full name, phone number, age, gender.</li>
                <li><strong>Clinical Reports:</strong> Lab diagnosis files, historical prescription documents uploaded voluntarily inside your secure vault.</li>
                <li><strong>Technical Telemetries:</strong> Browser agents, IP addresses, and secure device fingerprints to secure tokens.</li>
              </ul>
            </section>

            {/* Section 2 */}
            <section id="data-processing" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                2. Purpose of Data Processing
              </h2>
              <p>
                Your personal and clinical health information is processed exclusively to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Register your profile secure state and verify identity bounds via SMS OTP links.</li>
                <li>Sync consultation slots directly with independent partner physicians.</li>
                <li>Store lab reports and digital health archives securely inside your private vault.</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="dpdpa-rights" className="space-y-4 scroll-mt-28 bg-teal-500/5 border border-teal-500/20 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                3. Your Rights Under DPDPA 2023
              </h2>
              <p>
                Under the Indian <strong>Digital Personal Data Protection Act, 2023 (DPDPA 2023)</strong>, you represent the "Data Principal" and hold absolute legal rights over your processed personal information:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Right to Access:</strong> You can fetch a detailed list of all your personal or clinical files processed on our databases at any moment.</li>
                <li><strong>Right to Erasure (Withdrawal of Consent):</strong> You hold the right to completely delete your ClinicBook profile and health vault. Terminating consent erases your active documents within 15 business days.</li>
                <li><strong>Right to Grievance Redressal:</strong> You retain the absolute right to register discrepancies directly with our designated Grievance Redressal Officer.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="medical-vault-security" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                4. Medical Records Vault Security
              </h2>
              <p>
                All sensitive clinical files (lab reviews, doctor notes, prescriptions) are locked inside our private medical archives vault.
              </p>
              <p>
                These files are stored in AWS S3 or Cloudinary storage engines encrypted with <strong>256-bit AES cryptographic protocols</strong>. All transit channels utilize SSL/TLS secure boundaries, shielding medical assets from third-party interception.
              </p>
            </section>

            {/* Section 5 */}
            <section id="data-sharing" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                5. Sharing & Disclosing Boundaries
              </h2>
              <p>
                ClinicBook has an absolute strict no-sale policy on your sensitive health datasets. Your medical files are shared <strong>only with the target medical practitioner whom you chose to consult</strong>.
              </p>
              <p>
                We do not sell medical analytics or user profiles to pharmaceutical organizations, insurance providers, or independent advertising networks.
              </p>
            </section>

            {/* Section 6 */}
            <section id="contact-officer" className="space-y-4 scroll-mt-28 bg-slate-950 border border-slate-800 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-white">
                6. Grievance Redressal Officer
              </h2>
              <p>
                In compliance with the Information Technology Act 2000 and the Digital Personal Data Protection Act 2023, please direct any data concerns to our designated Grievance Officer:
              </p>
              <div className="space-y-1 text-slate-400 font-semibold pt-2 text-xs sm:text-sm">
                <p><strong>Name:</strong> Mr. Ajinkya Sai Var</p>
                <p><strong>Designation:</strong> Data Protection & Grievance Officer</p>
                <p><strong>Email Address:</strong> <a href="mailto:grievance@clinicbook.com" className="text-teal-400 hover:underline">grievance@clinicbook.com</a></p>
                <p><strong>Address:</strong> ClinicBook Technologies, Connaught Place, New Delhi - 110001, India</p>
              </div>
            </section>

          </article>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default PrivacyPage;
export { PrivacyPage };
