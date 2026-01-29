// Advanced Responsive Design System
export interface AdvancedBreakpointOptions {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  '2xl'?: number;
  '3xl'?: number;
  '4xl'?: number;
}

export const advancedBreakpoints: Required<AdvancedBreakpointOptions> = {
  xs: 480,    // Extra small devices (large phones)
  sm: 640,    // Small devices (landscape phones)
  md: 768,    // Medium devices (tablets)
  lg: 1024,   // Large devices (desktops)
  xl: 1280,   // Extra large devices (large desktops)
  '2xl': 1536, // 2X large devices (larger desktops)
  '3xl': 1920, // 3X large devices (ultra-wide)
  '4xl': 2560, // 4X large devices (4K displays)
};

export type AdvancedBreakpoint = keyof AdvancedBreakpointOptions;
export type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'ultrawide' | '4k';
export type Orientation = 'portrait' | 'landscape';
export type DeviceCapability = 'touch' | 'pointer' | 'hybrid';

export interface ResponsiveDevice {
  width: number;
  height: number;
  breakpoint: AdvancedBreakpoint;
  deviceType: DeviceType;
  orientation: Orientation;
  pixelRatio: number;
  capability: DeviceCapability;
  isRetina: boolean;
  isDarkMode: boolean;
  isReducedMotion: boolean;
  isTouchDevice: boolean;
  supportsHover: boolean;
  containerWidth?: number;
  viewportHeight: {
    static: number;    // 100vh
    dynamic: number;   // 100dvh
    small: number;     // 100svh
    large: number;     // 100lvh
  };
}

export interface FluidSpacingConfig {
  min: string;
  max: string;
  unit?: 'rem' | 'px' | 'em';
  scaleMin?: number;
  scaleMax?: number;
}

export interface ResponsiveGridConfig {
  mobile: {
    columns: number;
    minColumnWidth?: string;
    gap: string;
  };
  tablet: {
    columns: number;
    minColumnWidth?: string;
    gap: string;
  };
  desktop: {
    columns: number;
    minColumnWidth?: string;
    gap: string;
  };
  ultrawide?: {
    columns: number;
    minColumnWidth?: string;
    gap: string;
  };
}

export interface TypographyScale {
  fontSize: string;
  lineHeight: string;
  letterSpacing?: string;
  fontWeight?: number;
  marginBottom?: string;
}

export interface ResponsiveTypographyConfig {
  mobile: TypographyScale;
  tablet: TypographyScale;
  desktop: TypographyScale;
  ultrawide?: TypographyScale;
}

// Fluid spacing utilities
export function createFluidSpacing(config: FluidSpacingConfig): string {
  const { min, max, unit = 'rem', scaleMin = 320, scaleMax = 1200 } = config;
  return `clamp(${min}${unit}, ${min}${unit} + ${max}${unit} - ${min}${unit}) * 100vw / (${scaleMax} - ${scaleMin}), ${max}${unit})`;
}

export function createFluidClamp(min: number, max: number, minVw: number = 320, maxVw: number = 1200, unit: string = 'rem'): string {
  const slope = (max - min) / (maxVw - minVw);
  const yAxisIntersection = -minVw * slope + min;
  
  return `clamp(${min}${unit}, ${yAxisIntersection.toFixed(4)}${unit} + ${(slope * 100).toFixed(4)}vw, ${max}${unit})`;
}

// Modern container query utilities
export function createContainerQuery(size: string, styles: Record<string, any>): Record<string, any> {
  return {
    [`@container (min-width: ${size})`]: styles
  };
}

export function createAspectRatioContainer(ratio: string): Record<string, any> {
  return {
    aspectRatio: ratio,
    containerType: 'inline-size',
  };
}

// Responsive image utilities
export interface ResponsiveImageConfig {
  src: string;
  alt: string;
  sizes?: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  loading?: 'lazy' | 'eager';
  decoding?: 'sync' | 'async' | 'auto';
}

export function generateSrcSet(baseSrc: string, widths: number[]): string {
  return widths
    .map(width => `${baseSrc}?w=${width} ${width}w`)
    .join(', ');
}

export function generateSizes(breakpoints: Array<{ breakpoint: string; size: string }>): string {
  const mediaQueries = breakpoints
    .map(({ breakpoint, size }) => `(min-width: ${breakpoint}) ${size}`)
    .join(', ');
  
  // Default size (usually for mobile)
  const defaultSize = breakpoints[breakpoints.length - 1]?.size || '100vw';
  return `${mediaQueries}, ${defaultSize}`;
}

// Touch and interaction utilities
export function getTouchTargetSize(minSize: number = 44): Record<string, any> {
  return {
    minWidth: `${minSize}px`,
    minHeight: `${minSize}px`,
    '@media (hover: none) and (pointer: coarse)': {
      minWidth: `${Math.max(minSize, 48)}px`,
      minHeight: `${Math.max(minSize, 48)}px`,
    },
  };
}

export function createResponsiveGrid(config: ResponsiveGridConfig): Record<string, any> {
  return {
    display: 'grid',
    gap: config.mobile.gap,
    gridTemplateColumns: config.mobile.minColumnWidth 
      ? `repeat(auto-fit, minmax(${config.mobile.minColumnWidth}, 1fr))`
      : `repeat(${config.mobile.columns}, 1fr)`,
    
    [`@media (min-width: ${advancedBreakpoints.md}px)`]: {
      gap: config.tablet.gap,
      gridTemplateColumns: config.tablet.minColumnWidth
        ? `repeat(auto-fit, minmax(${config.tablet.minColumnWidth}, 1fr))`
        : `repeat(${config.tablet.columns}, 1fr)`,
    },
    
    [`@media (min-width: ${advancedBreakpoints.lg}px)`]: {
      gap: config.desktop.gap,
      gridTemplateColumns: config.desktop.minColumnWidth
        ? `repeat(auto-fit, minmax(${config.desktop.minColumnWidth}, 1fr))`
        : `repeat(${config.desktop.columns}, 1fr)`,
    },
    
    ...(config.ultrawide && {
      [`@media (min-width: ${advancedBreakpoints['3xl']}px)`]: {
        gap: config.ultrawide.gap,
        gridTemplateColumns: config.ultrawide.minColumnWidth
          ? `repeat(auto-fit, minmax(${config.ultrawide.minColumnWidth}, 1fr))`
          : `repeat(${config.ultrawide.columns}, 1fr)`,
      },
    }),
  };
}

// Accessibility utilities
export function createReducedMotionStyles(normalStyles: Record<string, any>, reducedStyles: Record<string, any>): Record<string, any> {
  return {
    ...normalStyles,
    '@media (prefers-reduced-motion: reduce)': reducedStyles,
  };
}

export function createHighContrastStyles(normalStyles: Record<string, any>, highContrastStyles: Record<string, any>): Record<string, any> {
  return {
    ...normalStyles,
    '@media (prefers-contrast: high)': highContrastStyles,
  };
}

// Layout utilities
export function createResponsiveSidebar(sidebarWidth: string = '250px'): Record<string, any> {
  return {
    display: 'grid',
    gridTemplateColumns: '1fr',
    
    [`@media (min-width: ${advancedBreakpoints.lg}px)`]: {
      gridTemplateColumns: `${sidebarWidth} 1fr`,
    },
  };
}

export function createResponsiveHeader(mobileHeight: string = '64px', desktopHeight: string = '72px'): Record<string, any> {
  return {
    height: mobileHeight,
    
    [`@media (min-width: ${advancedBreakpoints.md}px)`]: {
      height: desktopHeight,
    },
  };
}

// Modern CSS feature detection
export function supportsContainerQueries(): boolean {
  return CSS.supports('container-type: inline-size');
}

export function supportsViewportUnits(): boolean {
  return CSS.supports('height: 100dvh');
}

export function supportsAspectRatio(): boolean {
  return CSS.supports('aspect-ratio: 16/9');
}

export function supportsLogicalProperties(): boolean {
  return CSS.supports('margin-inline-start: 0');
}

// Performance utilities
export function preloadCriticalResources(resources: Array<{ href: string; as: string; type?: string }>): void {
  resources.forEach(({ href, as, type }) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = href;
    link.as = as;
    if (type) link.type = type;
    document.head.appendChild(link);
  });
}

export function createResponsiveFontSize(
  minSize: number,
  maxSize: number,
  minViewport: number = 320,
  maxViewport: number = 1200,
  unit: string = 'rem'
): string {
  return createFluidClamp(minSize, maxSize, minViewport, maxViewport, unit);
}