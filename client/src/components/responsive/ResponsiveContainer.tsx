import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useResponsive } from '@/hooks/use-responsive';

interface ResponsiveContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'content' | 'prose' | 'narrow' | 'wide' | 'none';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'fluid';
  center?: boolean;
  breakout?: boolean; // Allow content to break out of container on larger screens
  fluidSpacing?: boolean; // Use fluid spacing that scales with viewport
  'data-testid'?: string;
}

const maxWidthClasses = {
  xs: 'max-w-xs',
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  content: 'max-w-content',
  prose: 'max-w-prose',
  narrow: 'max-w-narrow',
  wide: 'max-w-wide',
  none: '',
};

const paddingClasses = {
  none: '',
  sm: 'px-4 py-2',
  md: 'px-6 py-4',
  lg: 'px-8 py-6',
  fluid: 'px-fluid-4 py-fluid-3',
};

const ResponsiveContainer = forwardRef<HTMLDivElement, ResponsiveContainerProps>(
  ({
    children,
    maxWidth = 'content',
    padding = 'fluid',
    center = true,
    breakout = false,
    fluidSpacing = true,
    className,
    ...props
  }, ref) => {
    const responsive = useResponsive();
    
    const containerClasses = cn(
      // Base container
      'w-full',
      
      // Max width
      maxWidthClasses[maxWidth],
      
      // Padding
      paddingClasses[padding],
      
      // Centering
      center && 'mx-auto',
      
      // Breakout behavior - allows content to be full-width on mobile but constrained on larger screens
      breakout && [
        'mx-auto',
        'mobile:px-4',
        'tablet:px-6',
        'desktop:px-0'
      ],
      
      // Fluid spacing adjustments
      fluidSpacing && [
        'space-y-fluid-3',
        'md:space-y-fluid-4',
        'lg:space-y-fluid-5'
      ],
      
      // Device-specific optimizations
      responsive.isTouchDevice && 'touch-optimized',
      responsive.isRetina && 'retina-optimized',
      responsive.isReducedMotion && 'motion-reduced',
      
      className
    );

    return (
      <div
        ref={ref}
        className={containerClasses}
        data-responsive-container=""
        data-device-type={responsive.deviceType}
        data-breakpoint={responsive.breakpoint}
        {...props}
      >
        {children}
      </div>
    );
  }
);

ResponsiveContainer.displayName = 'ResponsiveContainer';

export default ResponsiveContainer;