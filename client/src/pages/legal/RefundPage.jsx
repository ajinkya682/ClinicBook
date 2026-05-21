import React from 'react';
import WebsiteLayout from '../../layouts/WebsiteLayout';

const RefundPage = () => {
  const sections = [
    { id: 'cancellation-rules', label: '1. Booking Cancellations' },
    { id: 'refund-eligibility', label: '2. Refund Eligibility' },
    { id: 'processing-timelines', label: '3. Processing & Credit Timelines' },
    { id: 'cliniccash-credit', label: '4. ClinicCash Wallet Credits' },
    { id: 'contact-refunds', label: '5. Discrepancy Redressal' },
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
            Refund & Cancellation Guidelines
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
            Last Updated: May 18, 2026 &bull; Operational Guidelines
          </p>
        </div>

        {/* 2-Column Grid */}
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
            <section id="cancellation-rules" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                1. Booking Cancellations
              </h2>
              <p>
                Appointments secured via ClinicBook can be cancelled or rescheduled up to <strong>4 hours prior</strong> to the scheduled consultation time slot.
              </p>
              <p>
                Cancellations requested within 4 hours of the slot start are subject to individual clinic cancellation guidelines. In some scenarios, late cancellations might trigger a clinic fee deduction set independently by the partner physician.
              </p>
            </section>

            {/* Section 2 */}
            <section id="refund-eligibility" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                2. Refund Eligibility
              </h2>
              <p>
                Patients are eligible for a 100% consultation fee refund under the following conditions:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The appointment is cancelled at least 4 hours before the slot time.</li>
                <li>The consulting doctor cancels or misses the appointment slot entirely.</li>
                <li>Technical communication issues occur during video consults preventing clinical interactions (verified by call connection logs).</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section id="processing-timelines" className="space-y-4 scroll-mt-28 bg-teal-500/5 border border-teal-500/20 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                3. Processing & Credit Timelines
              </h2>
              <p>
                Once a refund is approved by our system:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Refund triggers are dispatched to our secure payment gateway providers (Razorpay) within <strong>24 business hours</strong>.</li>
                <li>Credits typically reflect back in your original source bank account, credit card, or UPI wallet within <strong>5 to 7 working bank days</strong>.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="cliniccash-credit" className="space-y-4 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                4. ClinicCash Wallet Credits
              </h2>
              <p>
                To avoid banking delays, you can opt to receive your refund credit instantly as **ClinicCash** inside your platform wallet balance.
              </p>
              <p>
                ClinicCash balances are credited instantly and can be utilized to book future slots or pay bills across any partner clinics with zero convenience fees.
              </p>
            </section>

            {/* Section 5 */}
            <section id="contact-refunds" className="space-y-4 scroll-mt-28 bg-slate-950 border border-slate-800 p-6 rounded-2xl">
              <h2 className="text-2xl font-extrabold text-white">
                5. Discrepancy Redressal
              </h2>
              <p>
                If your refund has been marked as initiated but has not reflected inside your bank accounts after 7 working days, please contact our financial reconciliations team:
              </p>
              <div className="space-y-1 text-slate-400 font-semibold pt-2 text-xs sm:text-sm">
                <p><strong>Email Address:</strong> <a href="mailto:billing@clinicbook.com" className="text-teal-400 hover:underline">billing@clinicbook.com</a></p>
                <p><strong>Support Hotline:</strong> +91-11-48291039 (Active 10:00 AM - 6:00 PM IST)</p>
              </div>
            </section>

          </article>

        </div>

      </div>
    </WebsiteLayout>
  );
};

export default RefundPage;
export { RefundPage };
