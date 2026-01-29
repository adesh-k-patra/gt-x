import { ReactNode, ButtonHTMLAttributes, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

// Premium Button Component
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 whitespace-nowrap rounded-lg';
  
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-md hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5',
    secondary: 'bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 shadow-sm hover:shadow-md',
    ghost: 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50',
    danger: 'bg-gradient-to-r from-red-500 to-red-700 text-white hover:from-red-600 hover:to-pink-700 shadow-md hover:shadow-lg hover:shadow-red-500/25',
    success: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-md hover:shadow-lg hover:shadow-emerald-500/25'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        loading && 'opacity-70 cursor-not-allowed',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

// Premium Card Component
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  gradient?: boolean;
}

export function Card({ 
  className, 
  children, 
  hover = true,
  gradient = false,
  ...props 
}: CardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl bg-slate-800/50 backdrop-blur-md border border-slate-700/50',
        'shadow-lg shadow-black/20',
        hover && 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30',
        gradient && 'before:absolute before:inset-0 before:bg-gradient-to-br before:from-indigo-500/10 before:to-purple-500/10',
        className
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-6 py-4 border-b border-slate-700/50', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-6 py-4 border-t border-slate-700/50', className)} {...props} />;
}

// Premium Badge Component
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

export function Badge({ 
  variant = 'default', 
  className, 
  ...props 
}: BadgeProps) {
  const variants = {
    default: 'bg-slate-700 text-slate-300 border-slate-600',
    primary: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    secondary: 'bg-blue-700/20 text-blue-500 border-blue-600/30',
    success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    danger: 'bg-red-500/20 text-red-300 border-red-500/30'
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border',
        'transition-colors duration-200',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

// Premium Input Component
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ className, error, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full px-4 py-2.5 bg-slate-800/50 border rounded-lg',
        'text-slate-100 placeholder-slate-500',
        'transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-0',
        error 
          ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' 
          : 'border-slate-700 hover:border-slate-600 focus:border-indigo-500 focus:ring-indigo-500/20',
        className
      )}
      {...props}
    />
  );
}

// Premium Label Component
export function Label({ className, ...props }: HTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        'block text-sm font-medium text-slate-300 mb-2',
        className
      )}
      {...props}
    />
  );
}

// Premium Avatar Component
interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'away';
}

export function Avatar({ 
  src, 
  alt, 
  size = 'md', 
  status,
  className,
  children,
  ...props 
}: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const statusColors = {
    online: 'bg-emerald-500',
    offline: 'bg-slate-500',
    away: 'bg-amber-500'
  };

  return (
    <div className={cn('relative', className)} {...props}>
      <div className={cn(
        'relative overflow-hidden rounded-full bg-slate-700 ring-2 ring-slate-800',
        sizes[size]
      )}>
        {src ? (
          <img src={src} alt={alt} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            {children}
          </div>
        )}
      </div>
      {status && (
        <span className={cn(
          'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-800',
          statusColors[status]
        )} />
      )}
    </div>
  );
}

// Premium Tooltip Component
interface TooltipProps {
  content: string;
  children: ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-800 text-slate-200 text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap border border-slate-700 shadow-lg">
        {content}
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-0 h-0 border-4 border-transparent border-t-slate-800" />
      </div>
    </div>
  );
}

// Premium Progress Component
interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: 'default' | 'gradient';
}

export function Progress({ 
  value, 
  max = 100, 
  variant = 'default',
  className,
  ...props 
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div 
      className={cn('relative w-full h-2 bg-slate-800 rounded-full overflow-hidden', className)}
      {...props}
    >
      <div
        className={cn(
          'h-full transition-all duration-500 ease-out rounded-full',
          variant === 'gradient' 
            ? 'bg-gradient-to-r from-indigo-500 to-purple-600' 
            : 'bg-indigo-500'
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

// Premium Skeleton Component
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'animate-pulse bg-slate-800/50 rounded-lg',
        className
      )}
      {...props}
    />
  );
}

// Premium Switch Component
interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({ checked = false, onChange, disabled = false }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      disabled={disabled}
      className={cn(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200',
        checked ? 'bg-indigo-500' : 'bg-slate-700',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      <span
        className={cn(
          'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200',
          checked ? 'translate-x-6' : 'translate-x-1'
        )}
      />
    </button>
  );
}

// Premium Divider Component
export function Divider({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn('relative', className)}
      {...props}
    >
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-slate-700" />
      </div>
    </div>
  );
}

// Export all components
export default {
  Button,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Badge,
  Input,
  Label,
  Avatar,
  Tooltip,
  Progress,
  Skeleton,
  Switch,
  Divider
};