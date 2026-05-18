import React from 'react';

/**
 * Card — Prompt 11
 * Variants: default | elevated | glass | gradient
 */
const Card = ({
  children,
  variant = 'default',
  hover = false,
  className = '',
  ...props
}) => {
  const base = 'rounded-card transition-all duration-300';

  const variants = {
    default:
      'bg-white dark:bg-darkSurface border border-zinc-100 dark:border-darkBorder shadow-premium',
    elevated:
      'bg-white dark:bg-darkSurface border border-zinc-100 dark:border-darkBorder shadow-premium-lg',
    glass:
      'glass',
    gradient:
      'bg-gradient-to-br from-teal-500 to-indigo-600 text-white shadow-premium-lg',
    dark:
      'bg-darkBase border border-darkBorder shadow-premium',
  };

  const hoverStyles = hover
    ? 'hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer'
    : '';

  return (
    <div
      className={`${base} ${variants[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
export { Card };
