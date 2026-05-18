import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

/**
 * Premium Button component — Prompt 11
 * Variants: primary | secondary | ghost | danger | gradient
 * Sizes: sm | md | lg | xl
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  iconLeft: IconLeft,
  iconRight: IconRight,
  className = '',
  ...props
}) => {
  const base =
    'relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 select-none overflow-hidden';

  const sizes = {
    sm: 'text-xs px-3 py-1.5 rounded-button',
    md: 'text-sm px-5 py-2.5 rounded-button',
    lg: 'text-base px-7 py-3.5 rounded-xl',
    xl: 'text-base px-8 py-4 rounded-xl h-[52px]',
  };

  const variants = {
    primary:
      'bg-teal-600 hover:bg-teal-700 text-white shadow-premium-sm hover:shadow-glow-teal hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'border-2 border-zinc-300 dark:border-darkBorderStrong text-zinc-700 dark:text-zinc-300 bg-transparent hover:bg-zinc-50 dark:hover:bg-white/5 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50',
    ghost:
      'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 active:scale-[0.98]',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-premium-sm hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50',
    gradient:
      'bg-gradient-to-r from-teal-500 via-teal-600 to-indigo-600 text-white shadow-premium-sm hover:shadow-glow-teal hover:scale-[1.01] active:scale-[0.98] animate-gradient-shift background-size-200 disabled:opacity-50',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {/* Inner glass shine */}
      {(variant === 'primary' || variant === 'gradient') && (
        <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      )}

      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        IconLeft && <IconLeft className="h-4 w-4 flex-shrink-0" />
      )}

      {children}

      {!loading && IconRight && <IconRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </motion.button>
  );
};

export default Button;
export { Button };
