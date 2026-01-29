import { cn } from '@/lib/utils';
import { Loader2, Zap, Shield, Lock } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'security' | 'payment' | 'processing';
  className?: string;
  message?: string;
  progress?: number;
}

export function LoadingSpinner({ 
  size = 'md', 
  variant = 'default',
  className,
  message,
  progress
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const getIcon = () => {
    switch (variant) {
      case 'security':
        return <Shield className={cn(sizeClasses[size], "animate-pulse text-green-400")} />;
      case 'payment':
        return <Lock className={cn(sizeClasses[size], "animate-pulse text-blue-400")} />;
      case 'processing':
        return <Zap className={cn(sizeClasses[size], "animate-pulse text-yellow-400")} />;
      default:
        return <Loader2 className={cn(sizeClasses[size], "animate-spin")} />;
    }
  };

  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <div className="relative">
        {getIcon()}
        {progress !== undefined && (
          <svg
            className="absolute inset-0 w-full h-full transform -rotate-90"
            viewBox="0 0 36 36"
          >
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeOpacity="0.2"
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray={`${progress}, 100`}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
        )}
      </div>
      
      {message && (
        <p className="text-sm text-muted-foreground text-center max-w-xs">
          {message}
        </p>
      )}
      
      {progress !== undefined && (
        <div className="text-xs text-muted-foreground">
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
}