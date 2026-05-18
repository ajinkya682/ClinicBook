import React from 'react';

/**
 * Badge — Prompt 11
 * Variants: teal | success | warning | error | info | default | indigo
 * Sizes: sm | md
 */
const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  dot = false,
}) => {
  const base = 'inline-flex items-center gap-1.5 font-medium rounded-badge';

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  const variants = {
    teal:    'text-teal-700 bg-teal-50 dark:text-teal-300 dark:bg-teal-900/30 border border-teal-200/60 dark:border-teal-700/30',
    success: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-900/30 border border-emerald-200/60 dark:border-emerald-700/30',
    warning: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-900/30 border border-amber-200/60 dark:border-amber-700/30',
    error:   'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-900/30 border border-rose-200/60 dark:border-rose-700/30',
    info:    'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-900/30 border border-sky-200/60 dark:border-sky-700/30',
    indigo:  'text-indigo-700 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-900/30 border border-indigo-200/60 dark:border-indigo-700/30',
    default: 'text-zinc-700 bg-zinc-100 dark:text-zinc-300 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/30',
  };

  const dotColors = {
    teal: 'bg-teal-500', success: 'bg-emerald-500', warning: 'bg-amber-500',
    error: 'bg-rose-500', info: 'bg-sky-500', indigo: 'bg-indigo-500', default: 'bg-zinc-400',
  };

  return (
    <span className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse-dot`} />}
      {children}
    </span>
  );
};

export default Badge;
export { Badge };
