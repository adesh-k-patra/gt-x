import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useResponsive } from '@/hooks/use-responsive';

interface ResponsiveGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  // Grid configuration for each breakpoint
  cols?: {
    mobile?: number | 'auto-fit' | 'auto-fill';
    tablet?: number | 'auto-fit' | 'auto-fill';
    desktop?: number | 'auto-fit' | 'auto-fill';
    ultrawide?: number | 'auto-fit' | 'auto-fill';
  };
  // Minimum column width for auto-fit/auto-fill
  minColWidth?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
    ultrawide?: string;
  };
  // Gap configuration
  gap?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
    ultrawide?: string;
  } | string;
  // Aspect ratio for grid items
  aspectRatio?: string;
  // Dense packing
  dense?: boolean;
  // Equal height items
  equalHeight?: boolean;
  'data-testid'?: string;
}

const ResponsiveGrid = forwardRef<HTMLDivElement, ResponsiveGridProps>(
  ({
    children,
    cols = { mobile: 1, tablet: 2, desktop: 3, ultrawide: 4 },
    minColWidth = { mobile: '250px', tablet: '300px', desktop: '350px', ultrawide: '400px' },
    gap = 'fluid-4',
    aspectRatio,
    dense = false,
    equalHeight = false,
    className,
    ...props
  }, ref) => {
    const responsive = useResponsive();
    
    // Determine current configuration based on breakpoint
    const getCurrentConfig = () => {
      const { deviceType } = responsive;
      
      const currentCols = (() => {
        switch (deviceType) {
          case '4k':
          case 'ultrawide':
            return cols.ultrawide ?? cols.desktop ?? cols.tablet ?? cols.mobile ?? 4;
          case 'desktop':
            return cols.desktop ?? cols.tablet ?? cols.mobile ?? 3;
          case 'tablet':
            return cols.tablet ?? cols.mobile ?? 2;
          case 'mobile':
          default:
            return cols.mobile ?? 1;
        }
      })();
      
      const currentMinWidth = (() => {
        switch (deviceType) {
          case '4k':
          case 'ultrawide':
            return minColWidth.ultrawide ?? minColWidth.desktop ?? minColWidth.tablet ?? minColWidth.mobile ?? '400px';
          case 'desktop':
            return minColWidth.desktop ?? minColWidth.tablet ?? minColWidth.mobile ?? '350px';
          case 'tablet':
            return minColWidth.tablet ?? minColWidth.mobile ?? '300px';
          case 'mobile':
          default:
            return minColWidth.mobile ?? '250px';
        }
      })();
      
      return { cols: currentCols, minWidth: currentMinWidth };
    };
    
    const { cols: currentCols, minWidth: currentMinWidth } = getCurrentConfig();
    
    // Generate grid template columns
    const getGridTemplateColumns = () => {
      if (typeof currentCols === 'string') {
        // auto-fit or auto-fill
        return `repeat(${currentCols}, minmax(${currentMinWidth}, 1fr))`;
      }
      return `repeat(${currentCols}, 1fr)`;
    };
    
    // Gap handling
    const getGapClass = () => {
      if (typeof gap === 'string') {
        return gap.startsWith('fluid-') ? `gap-${gap}` : gap;
      }
      
      switch (responsive.deviceType) {
        case '4k':
        case 'ultrawide':
          return gap.ultrawide ?? gap.desktop ?? gap.tablet ?? gap.mobile ?? 'gap-6';
        case 'desktop':
          return gap.desktop ?? gap.tablet ?? gap.mobile ?? 'gap-6';
        case 'tablet':
          return gap.tablet ?? gap.mobile ?? 'gap-4';
        case 'mobile':
        default:
          return gap.mobile ?? 'gap-4';
      }
    };
    
    const gridClasses = cn(
      // Base grid
      'grid',
      
      // Gap
      getGapClass(),
      
      // Dense packing
      dense && 'grid-flow-dense',
      
      // Equal height items
      equalHeight && 'items-stretch',
      
      // Responsive grid columns
      'grid-cols-1',
      'md:grid-cols-2',
      'lg:grid-cols-3',
      '2xl:grid-cols-4',
      
      // Touch optimizations
      responsive.isTouchDevice && [
        'touch:gap-6', // Larger gaps on touch devices
        'select-none'   // Prevent text selection during scrolling
      ],
      
      // High DPI optimizations
      responsive.isRetina && 'retina:subpixel-antialiased',
      
      className
    );
    
    const gridItemClasses = cn(
      // Aspect ratio if specified
      aspectRatio && `aspect-${aspectRatio}`,
      
      // Equal height for auto-generated items
      equalHeight && 'h-full',
      
      // Touch target optimization
      responsive.isTouchDevice && 'min-h-touch-target'
    );
    
    return (
      <div
        ref={ref}
        className={gridClasses}
        style={{
          gridTemplateColumns: getGridTemplateColumns(),
        }}
        data-responsive-grid=""
        data-device-type={responsive.deviceType}
        data-breakpoint={responsive.breakpoint}
        data-cols={currentCols}
        {...props}
      >
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <div key={index} className={gridItemClasses}>
              {child}
            </div>
          ))
        ) : (
          children
        )}
      </div>
    );
  }
);

ResponsiveGrid.displayName = 'ResponsiveGrid';

export default ResponsiveGrid;