import React from 'react';

/** Avatar — Prompt 11 — deterministic color from name */
const COLORS = [
  'bg-teal-100 text-teal-700',
  'bg-indigo-100 text-indigo-700',
  'bg-rose-100 text-rose-700',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
  'bg-sky-100 text-sky-700',
  'bg-purple-100 text-purple-700',
  'bg-orange-100 text-orange-700',
];

const hashName = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash << 5) - hash + name.charCodeAt(i);
  return Math.abs(hash) % COLORS.length;
};

const getInitials = (name = '') =>
  name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

const SIZES = {
  xs: 'w-7 h-7 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-20 h-20 text-xl',
};

const Avatar = ({
  src,
  name = '',
  size = 'md',
  ring = false,
  className = '',
  alt,
}) => {
  const colorClass = COLORS[hashName(name)];
  const sizeClass = SIZES[size] ?? SIZES.md;
  const ringClass = ring ? 'ring-2 ring-teal-400 ring-offset-2 ring-offset-white dark:ring-offset-darkSurface' : '';

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full flex-shrink-0 overflow-hidden ${sizeClass} ${ringClass} ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt ?? name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center font-semibold ${colorClass}`}>
          {getInitials(name) || '?'}
        </div>
      )}
    </div>
  );
};

export default Avatar;
export { Avatar };
