import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useAccessibility } from './AccessibilityProvider';
import VisuallyHidden from './VisuallyHidden';

/**
 * Accessible Button Component
 * Provides enhanced button with proper ARIA attributes, keyboard navigation,
 * and loading/disabled states that work with assistive technology
 */

interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  tooltipText?: string;
  confirmationRequired?: boolean;
  confirmationText?: string;
}

const buttonVariants = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  link: 'text-primary underline-offset-4 hover:underline',
};

const buttonSizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 rounded-md px-3',
  lg: 'h-11 rounded-md px-8',
  icon: 'h-10 w-10',
};

const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  ({
    children,
    variant = 'default',
    size = 'default',
    isLoading = false,
    loadingText = 'Loading...',
    leftIcon,
    rightIcon,
    ariaLabel,
    ariaDescribedBy,
    tooltipText,
    confirmationRequired = false,
    confirmationText = 'Are you sure?',
    className,
    disabled,
    onClick,
    ...props
  }, ref) => {
    const { announceMessage, isKeyboardUser, prefersReducedMotion } = useAccessibility();
    
    const isDisabled = disabled || isLoading;
    
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isLoading) return;
      
      if (confirmationRequired) {
        if (!confirm(confirmationText)) {
          e.preventDefault();
          return;
        }
      }
      
      // Announce important actions to screen readers
      if (variant === 'destructive') {
        announceMessage('Destructive action triggered', 'assertive');
      }
      
      onClick?.(e);
    };

    const buttonClasses = cn(
      // Base styles
      'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium',
      'ring-offset-background transition-colors duration-150',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      
      // Size variants
      buttonSizes[size],
      
      // Color variants
      buttonVariants[variant],
      
      // Loading state
      isLoading && 'cursor-not-allowed',
      
      // Keyboard user enhancements
      isKeyboardUser && 'ring-2 ring-offset-2 ring-transparent',
      
      // Reduced motion
      prefersReducedMotion && 'transition-none',
      
      // Touch optimization
      'touch-manipulation min-h-[44px] min-w-[44px]',
      
      // High contrast mode
      'high-contrast:border-2 high-contrast:border-white',
      
      className
    );

    const loadingSpinner = (
      <svg
        className={cn(
          'animate-spin h-4 w-4',
          prefersReducedMotion && 'animate-none'
        )}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        role="img"
        aria-label="Loading"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    return (
      <button
        ref={ref}
        type="button"
        className={buttonClasses}
        disabled={isDisabled}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-busy={isLoading}
        title={tooltipText}
        data-loading={isLoading}
        data-testid="accessible-button"
        onClick={handleClick}
        {...props}
      >
        {/* Loading state */}
        {isLoading && (
          <>
            {loadingSpinner}
            <VisuallyHidden>
              {loadingText}
            </VisuallyHidden>
            <span className="ml-2" aria-hidden="true">
              {loadingText}
            </span>
          </>
        )}
        
        {/* Normal state */}
        {!isLoading && (
          <>
            {leftIcon && (
              <span className="mr-2" aria-hidden="true">
                {leftIcon}
              </span>
            )}
            
            <span className="flex-1">
              {children}
            </span>
            
            {rightIcon && (
              <span className="ml-2" aria-hidden="true">
                {rightIcon}
              </span>
            )}
          </>
        )}
      </button>
    );
  }
);

AccessibleButton.displayName = 'AccessibleButton';

// Icon Button variant for common use case
interface IconButtonProps extends Omit<AccessibleButtonProps, 'children' | 'size'> {
  icon: ReactNode;
  label: string; // Required for accessibility
  size?: 'sm' | 'default' | 'lg';
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, size = 'default', ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-8 w-8',
      default: 'h-10 w-10',
      lg: 'h-12 w-12',
    };

    return (
      <AccessibleButton
        ref={ref}
        className={cn(sizeClasses[size], props.className)}
        ariaLabel={label}
        {...props}
      >
        <span aria-hidden="true">
          {icon}
        </span>
        <VisuallyHidden>
          {label}
        </VisuallyHidden>
      </AccessibleButton>
    );
  }
);

IconButton.displayName = 'IconButton';

// Toggle Button for on/off states
interface ToggleButtonProps extends Omit<AccessibleButtonProps, 'ariaLabel'> {
  pressed?: boolean;
  onToggle?: (pressed: boolean) => void;
  pressedLabel?: string;
  unpressedLabel?: string;
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({
    pressed = false,
    onToggle,
    pressedLabel = 'pressed',
    unpressedLabel = 'not pressed',
    onClick,
    children,
    ...props
  }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onToggle?.(!pressed);
      onClick?.(e);
    };

    const currentLabel = pressed ? pressedLabel : unpressedLabel;

    return (
      <AccessibleButton
        ref={ref}
        role="switch"
        aria-pressed={pressed}
        ariaLabel={currentLabel}
        className={cn(
          pressed && 'bg-primary text-primary-foreground',
          !pressed && 'bg-secondary text-secondary-foreground',
          props.className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
        <VisuallyHidden>
          {currentLabel}
        </VisuallyHidden>
      </AccessibleButton>
    );
  }
);

ToggleButton.displayName = 'ToggleButton';

export default AccessibleButton;