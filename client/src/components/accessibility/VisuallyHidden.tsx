import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Visually Hidden Component
 * Hides content visually but keeps it available to screen readers
 * Based on the clip technique for maximum screen reader compatibility
 */

interface VisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  focusable?: boolean; // Whether the element should be focusable when needed
}

const VisuallyHidden = forwardRef<HTMLElement, VisuallyHiddenProps>(
  ({ 
    children, 
    as: Component = 'span',
    focusable = false,
    className,
    ...props 
  }, ref) => {
    const hiddenClasses = cn(
      // Visually hidden but accessible to screen readers
      'absolute overflow-hidden whitespace-nowrap',
      'w-px h-px p-0 m-0',
      'border-0',
      
      // Use clip for maximum compatibility
      'clip-path-[inset(50%)]',
      
      // Fallback for older browsers
      '[clip:rect(0,0,0,0)]',
      
      // Focusable variant - reveals on focus for keyboard navigation
      focusable && [
        'focus:static focus:overflow-visible focus:whitespace-normal',
        'focus:w-auto focus:h-auto focus:p-1',
        'focus:clip-auto focus:[clip:auto]',
        'focus:bg-primary focus:text-primary-foreground',
        'focus:rounded focus:shadow-md',
        'focus:z-50'
      ],
      
      className
    );

    return (
      <Component
        ref={ref as any}
        className={hiddenClasses}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

VisuallyHidden.displayName = 'VisuallyHidden';

export default VisuallyHidden;