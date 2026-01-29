import { cn } from '@/lib/utils';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'default' | 'card' | 'table' | 'avatar' | 'text';
  lines?: number;
  animate?: boolean;
}

export function SkeletonLoader({ 
  className, 
  variant = 'default',
  lines = 1,
  animate = true
}: SkeletonLoaderProps) {
  const baseClasses = cn(
    "bg-muted rounded",
    animate && "animate-pulse",
    className
  );

  if (variant === 'card') {
    return (
      <div className={cn("space-y-3 p-4", className)}>
        <div className={cn("h-4 bg-muted rounded w-3/4", animate && "animate-pulse")} />
        <div className={cn("h-3 bg-muted rounded w-1/2", animate && "animate-pulse")} />
        <div className={cn("h-24 bg-muted rounded w-full", animate && "animate-pulse")} />
        <div className="flex gap-2">
          <div className={cn("h-8 bg-muted rounded w-20", animate && "animate-pulse")} />
          <div className={cn("h-8 bg-muted rounded w-20", animate && "animate-pulse")} />
        </div>
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className={cn("h-4 bg-muted rounded flex-1", animate && "animate-pulse")} />
            <div className={cn("h-4 bg-muted rounded w-24", animate && "animate-pulse")} />
            <div className={cn("h-4 bg-muted rounded w-16", animate && "animate-pulse")} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn("flex items-center space-x-3", className)}>
        <div className={cn("h-10 w-10 bg-muted rounded-full", animate && "animate-pulse")} />
        <div className="space-y-2">
          <div className={cn("h-4 bg-muted rounded w-32", animate && "animate-pulse")} />
          <div className={cn("h-3 bg-muted rounded w-24", animate && "animate-pulse")} />
        </div>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-4 bg-muted rounded",
              animate && "animate-pulse",
              i === lines - 1 ? "w-3/4" : "w-full"
            )} 
          />
        ))}
      </div>
    );
  }

  return <div className={baseClasses} />;
}