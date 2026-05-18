import React from 'react';

/** Divider — Prompt 11 */
const Divider = ({ label, className = '' }) => {
  if (!label) {
    return (
      <hr className={`border-zinc-100 dark:border-darkBorder ${className}`} />
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-1 h-px bg-zinc-100 dark:bg-darkBorder" />
      <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-1 whitespace-nowrap">
        {label}
      </span>
      <div className="flex-1 h-px bg-zinc-100 dark:bg-darkBorder" />
    </div>
  );
};

export default Divider;
export { Divider };
