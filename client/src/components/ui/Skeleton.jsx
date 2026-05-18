import React from 'react';

/** Skeleton — Prompt 11 */
const Skeleton = ({ className = '', ...props }) => (
  <div
    className={`skeleton-shimmer rounded-md ${className}`}
    {...props}
  />
);

const SkeletonText = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className="h-4"
        style={{ width: i === lines - 1 ? '60%' : '100%' }}
      />
    ))}
  </div>
);

const SkeletonCard = ({ className = '' }) => (
  <div className={`p-5 rounded-card border border-zinc-100 dark:border-darkBorder space-y-4 ${className}`}>
    <div className="flex items-center gap-3">
      <Skeleton className="w-12 h-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
    <SkeletonText lines={3} />
    <Skeleton className="h-9 rounded-button" />
  </div>
);

const SkeletonAvatar = ({ size = 10 }) => (
  <Skeleton className={`w-${size} h-${size} rounded-full`} />
);

const SkeletonImage = ({ className = '' }) => (
  <Skeleton className={`rounded-lg ${className}`} />
);

export { Skeleton, SkeletonText, SkeletonCard, SkeletonAvatar, SkeletonImage };
export default Skeleton;
