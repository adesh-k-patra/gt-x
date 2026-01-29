import { cn } from '@/lib/utils';

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
  variant?: 'default' | 'card' | 'table' | 'circular';
  animate?: boolean;
}

const LoadingSkeleton = ({ 
  className, 
  lines = 1, 
  variant = 'default',
  animate = true 
}: LoadingSkeletonProps) => {
  const baseClasses = cn(
    'bg-gray-800/50 rounded',
    animate && 'animate-pulse',
    className
  );

  if (variant === 'circular') {
    return (
      <div 
        className={cn(baseClasses, 'rounded-full')}
        data-testid="skeleton-circular"
      />
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('glass-card p-4 space-y-3', animate && 'animate-pulse')} data-testid="skeleton-card">
        <div className="h-4 bg-gray-800/50 rounded w-3/4" />
        <div className="h-4 bg-gray-800/50 rounded w-1/2" />
        <div className="h-32 bg-gray-800/50 rounded" />
        <div className="h-4 bg-gray-800/50 rounded w-2/3" />
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={cn('space-y-2', animate && 'animate-pulse')} data-testid="skeleton-table">
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="flex space-x-4">
            <div className="h-4 bg-gray-800/50 rounded w-1/4" />
            <div className="h-4 bg-gray-800/50 rounded w-1/3" />
            <div className="h-4 bg-gray-800/50 rounded w-1/6" />
            <div className="h-4 bg-gray-800/50 rounded w-1/4" />
          </div>
        ))}
      </div>
    );
  }

  // Default variant
  return (
    <div className="space-y-2" data-testid="skeleton-default">
      {Array.from({ length: lines }).map((_, index) => {
        // Vary the width slightly for more realistic appearance
        const widthVariations = ['w-full', 'w-5/6', 'w-4/5', 'w-3/4'];
        const width = widthVariations[index % widthVariations.length];
        
        return (
          <div 
            key={index} 
            className={cn(baseClasses, 'h-4', width)}
          />
        );
      })}
    </div>
  );
};

// Skeleton variants for common use cases
export const CardSkeleton = ({ className }: { className?: string }) => (
  <LoadingSkeleton variant="card" className={className} />
);

export const TableSkeleton = ({ rows = 5, className }: { rows?: number; className?: string }) => (
  <LoadingSkeleton variant="table" lines={rows} className={className} />
);

export const AvatarSkeleton = ({ className }: { className?: string }) => (
  <LoadingSkeleton variant="circular" className={cn('w-10 h-10', className)} />
);

export const TextSkeleton = ({ lines = 3, className }: { lines?: number; className?: string }) => (
  <LoadingSkeleton lines={lines} className={className} />
);

export default LoadingSkeleton;