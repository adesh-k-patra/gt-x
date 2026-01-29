import { forwardRef, HTMLAttributes, ReactNode, ElementType } from 'react';
import { cn } from '@/lib/utils';
import { useResponsive } from '@/hooks/use-responsive';

interface ResponsiveTextProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  // HTML element to render
  as?: ElementType;
  // Typography scale
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl' | 'display-sm' | 'display-md' | 'display-lg' | 'display-xl';
  // Responsive size overrides
  responsiveSize?: {
    mobile?: ResponsiveTextProps['size'];
    tablet?: ResponsiveTextProps['size'];
    desktop?: ResponsiveTextProps['size'];
    ultrawide?: ResponsiveTextProps['size'];
  };
  // Weight
  weight?: 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  // Text color
  color?: 'inherit' | 'current' | 'primary' | 'secondary' | 'muted' | 'accent' | 'destructive' | 'white' | 'black';
  // Text alignment - responsive
  align?: 'left' | 'center' | 'right' | 'justify' | {
    mobile?: 'left' | 'center' | 'right' | 'justify';
    tablet?: 'left' | 'center' | 'right' | 'justify';
    desktop?: 'left' | 'center' | 'right' | 'justify';
    ultrawide?: 'left' | 'center' | 'right' | 'justify';
  };
  // Line height
  leading?: 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose';
  // Letter spacing
  tracking?: 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest';
  // Text transform
  transform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  // Maximum width for optimal reading
  maxWidth?: 'none' | 'prose' | 'content' | 'narrow' | 'wide';
  // Fluid scaling
  fluid?: boolean;
  // Balance text for better line breaks
  balance?: boolean;
  'data-testid'?: string;
}

const sizeClasses = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
  '6xl': 'text-6xl',
  '7xl': 'text-7xl',
  '8xl': 'text-8xl',
  '9xl': 'text-9xl',
  'display-sm': 'text-display-sm',
  'display-md': 'text-display-md',
  'display-lg': 'text-display-lg',
  'display-xl': 'text-display-xl',
};

const weightClasses = {
  thin: 'font-thin',
  extralight: 'font-extralight',
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
  black: 'font-black',
};

const colorClasses = {
  inherit: 'text-inherit',
  current: 'text-current',
  primary: 'text-primary',
  secondary: 'text-secondary',
  muted: 'text-muted-foreground',
  accent: 'text-accent-foreground',
  destructive: 'text-destructive',
  white: 'text-white',
  black: 'text-black',
};

const alignClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
};

const leadingClasses = {
  none: 'leading-none',
  tight: 'leading-tight',
  snug: 'leading-snug',
  normal: 'leading-normal',
  relaxed: 'leading-relaxed',
  loose: 'leading-loose',
};

const trackingClasses = {
  tighter: 'tracking-tighter',
  tight: 'tracking-tight',
  normal: 'tracking-normal',
  wide: 'tracking-wide',
  wider: 'tracking-wider',
  widest: 'tracking-widest',
};

const transformClasses = {
  none: 'normal-case',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  capitalize: 'capitalize',
};

const maxWidthClasses = {
  none: '',
  prose: 'max-w-prose',
  content: 'max-w-content',
  narrow: 'max-w-narrow',
  wide: 'max-w-wide',
};

const ResponsiveText = forwardRef<HTMLElement, ResponsiveTextProps>(
  ({
    children,
    as: Component = 'p',
    size = 'base',
    responsiveSize,
    weight = 'normal',
    color = 'inherit',
    align = 'left',
    leading = 'normal',
    tracking = 'normal',
    transform = 'none',
    maxWidth = 'none',
    fluid = false,
    balance = false,
    className,
    ...props
  }, ref) => {
    const responsive = useResponsive();
    
    // Get current size based on device type
    const getCurrentSize = () => {
      if (!responsiveSize) return size;
      
      switch (responsive.deviceType) {
        case '4k':
        case 'ultrawide':
          return responsiveSize.ultrawide ?? responsiveSize.desktop ?? responsiveSize.tablet ?? responsiveSize.mobile ?? size;
        case 'desktop':
          return responsiveSize.desktop ?? responsiveSize.tablet ?? responsiveSize.mobile ?? size;
        case 'tablet':
          return responsiveSize.tablet ?? responsiveSize.mobile ?? size;
        case 'mobile':
        default:
          return responsiveSize.mobile ?? size;
      }
    };
    
    // Get current alignment
    const getCurrentAlign = () => {
      if (typeof align === 'string') return align;
      
      switch (responsive.deviceType) {
        case '4k':
        case 'ultrawide':
          return align.ultrawide ?? align.desktop ?? align.tablet ?? align.mobile ?? 'left';
        case 'desktop':
          return align.desktop ?? align.tablet ?? align.mobile ?? 'left';
        case 'tablet':
          return align.tablet ?? align.mobile ?? 'left';
        case 'mobile':
        default:
          return align.mobile ?? 'left';
      }
    };
    
    const currentSize = getCurrentSize();
    const currentAlign = getCurrentAlign();
    
    const textClasses = cn(
      // Size
      sizeClasses[currentSize],
      
      // Weight
      weightClasses[weight],
      
      // Color
      colorClasses[color],
      
      // Alignment
      alignClasses[currentAlign],
      
      // Leading
      leadingClasses[leading],
      
      // Tracking
      trackingClasses[tracking],
      
      // Transform
      transformClasses[transform],
      
      // Max width
      maxWidthClasses[maxWidth],
      
      // Fluid scaling
      fluid && 'text-fluid',
      
      // Text balance for better line breaks
      balance && 'text-balance',
      
      // Accessibility and device optimizations
      responsive.isReducedMotion && 'motion-reduced',
      responsive.isRetina && 'subpixel-antialiased',
      responsive.isTouchDevice && 'select-none touch:select-auto',
      
      className
    );
    
    return (
      <Component
        ref={ref}
        className={textClasses}
        data-responsive-text=""
        data-size={currentSize}
        data-device-type={responsive.deviceType}
        style={{
          // Text balance for better typography
          ...(balance && { textWrap: 'balance' }),
        }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

ResponsiveText.displayName = 'ResponsiveText';

export default ResponsiveText;