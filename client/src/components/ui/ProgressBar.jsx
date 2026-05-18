import React from 'react';
import { motion } from 'framer-motion';

/** ProgressBar — Prompt 11 */
const ProgressBar = ({
  value = 0,     // 0–100
  max = 100,
  label,
  showValue = true,
  size = 'md',
  className = '',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</span>}
          {showValue && <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-zinc-100 dark:bg-darkBorder rounded-full overflow-hidden ${heights[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-teal-400 to-teal-600 rounded-full"
        />
      </div>
    </div>
  );
};

export default ProgressBar;
export { ProgressBar };
