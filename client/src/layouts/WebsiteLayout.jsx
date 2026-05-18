import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';
import FooterSection from '../pages/landing/sections/FooterSection';

/* ─── Page Transition variants ──────────────────────────────────── */
const pageVariants = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15, ease: 'easeIn' } },
};

/**
 * Premium WebsiteLayout
 * - Sticky frosted-glass NavBar (Prompt 2)
 * - Page transition wrapper (Prompt 12)
 * - Footer
 */
const WebsiteLayout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] transition-colors duration-300 relative noise-texture">
      {/* Premium Navigation */}
      <NavBar />

      {/* Main content with page transitions */}
      <main className="flex-grow pt-[68px] md:pt-[72px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {children || <Outlet />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* World-class Footer */}
      <FooterSection />
    </div>
  );
};

export default WebsiteLayout;
export { WebsiteLayout };
