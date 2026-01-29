import { useState, useEffect, useCallback } from 'react';

interface BreakpointOptions {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  '2xl'?: number;
  '3xl'?: number;
  '4xl'?: number;
}

const defaultBreakpoints: Required<BreakpointOptions> = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
  '4xl': 2560,
};

type Breakpoint = keyof BreakpointOptions;
type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'ultrawide' | '4k';
type Orientation = 'portrait' | 'landscape';
type DeviceCapability = 'touch' | 'pointer' | 'hybrid';

interface ViewportHeight {
  static: number;    // 100vh
  dynamic?: number;  // 100dvh
  small?: number;    // 100svh
  large?: number;    // 100lvh
}

interface ResponsiveInfo {
  width: number;
  height: number;
  breakpoint: Breakpoint;
  deviceType: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isUltrawide: boolean;
  is4K: boolean;
  orientation: Orientation;
  pixelRatio: number;
  isRetina: boolean;
  isTouchDevice: boolean;
  supportsHover: boolean;
  isDarkMode: boolean;
  isReducedMotion: boolean;
  capability: DeviceCapability;
  viewportHeight: ViewportHeight;
  containerWidth?: number;
}

export function useResponsive(breakpoints: BreakpointOptions = {}, container?: HTMLElement): ResponsiveInfo {
  const mergedBreakpoints = { ...defaultBreakpoints, ...breakpoints };
  
  const [responsive, setResponsive] = useState<ResponsiveInfo>(() => {
    if (typeof window === 'undefined') {
      return {
        width: 1024,
        height: 768,
        breakpoint: 'lg',
        deviceType: 'desktop',
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isUltrawide: false,
        is4K: false,
        orientation: 'landscape',
        pixelRatio: 1,
        isRetina: false,
        isTouchDevice: false,
        supportsHover: true,
        isDarkMode: false,
        isReducedMotion: false,
        capability: 'pointer',
        viewportHeight: { static: 768 }
      };
    }

    return getResponsiveInfo();
  });

  const getResponsiveInfo = useCallback((): ResponsiveInfo => {
    const width = container?.clientWidth || window.innerWidth;
    const height = container?.clientHeight || window.innerHeight;
    
    // Determine breakpoint
    let breakpoint: Breakpoint = 'xs';
    if (width >= mergedBreakpoints['4xl']) breakpoint = '4xl';
    else if (width >= mergedBreakpoints['3xl']) breakpoint = '3xl';
    else if (width >= mergedBreakpoints['2xl']) breakpoint = '2xl';
    else if (width >= mergedBreakpoints.xl) breakpoint = 'xl';
    else if (width >= mergedBreakpoints.lg) breakpoint = 'lg';
    else if (width >= mergedBreakpoints.md) breakpoint = 'md';
    else if (width >= mergedBreakpoints.sm) breakpoint = 'sm';

    // Determine device type
    let deviceType: DeviceType = 'mobile';
    if (width >= mergedBreakpoints['4xl']) deviceType = '4k';
    else if (width >= mergedBreakpoints['3xl']) deviceType = 'ultrawide';
    else if (width >= mergedBreakpoints.lg) deviceType = 'desktop';
    else if (width >= mergedBreakpoints.md) deviceType = 'tablet';

    // Device capabilities
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const pixelRatio = window.devicePixelRatio || 1;
    const isRetina = pixelRatio >= 2;
    
    // System preferences
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Determine capability
    let capability: DeviceCapability = 'pointer';
    if (isTouchDevice && supportsHover) capability = 'hybrid';
    else if (isTouchDevice) capability = 'touch';
    
    // Viewport heights
    const viewportHeight: ViewportHeight = {
      static: window.innerHeight,
    };
    
    // Try to get modern viewport units if supported
    try {
      const testEl = document.createElement('div');
      testEl.style.height = '100dvh';
      if (testEl.style.height === '100dvh') {
        viewportHeight.dynamic = window.visualViewport?.height || window.innerHeight;
      }
      
      testEl.style.height = '100svh';
      if (testEl.style.height === '100svh') {
        viewportHeight.small = window.screen?.availHeight || window.innerHeight;
      }
      
      testEl.style.height = '100lvh';
      if (testEl.style.height === '100lvh') {
        viewportHeight.large = window.outerHeight || window.innerHeight;
      }
    } catch (e) {
      // Fallback if modern viewport units aren't supported
    }

    return {
      width,
      height,
      breakpoint,
      deviceType,
      isMobile: width < mergedBreakpoints.md,
      isTablet: width >= mergedBreakpoints.md && width < mergedBreakpoints.lg,
      isDesktop: width >= mergedBreakpoints.lg && width < mergedBreakpoints['3xl'],
      isUltrawide: width >= mergedBreakpoints['3xl'] && width < mergedBreakpoints['4xl'],
      is4K: width >= mergedBreakpoints['4xl'],
      orientation: width > height ? 'landscape' : 'portrait',
      pixelRatio,
      isRetina,
      isTouchDevice,
      supportsHover,
      isDarkMode,
      isReducedMotion,
      capability,
      viewportHeight,
      containerWidth: container?.clientWidth
    };
  }, [mergedBreakpoints, container]);

  useEffect(() => {
    const handleResize = () => {
      setResponsive(getResponsiveInfo());
    };

    const handleOrientationChange = () => {
      // Small delay to ensure dimensions are updated
      setTimeout(() => {
        setResponsive(getResponsiveInfo());
      }, 100);
    };

    const handleVisualViewportChange = () => {
      setResponsive(getResponsiveInfo());
    };

    // Standard resize and orientation events
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleOrientationChange, { passive: true });
    
    // Visual viewport API for mobile browsers
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleVisualViewportChange, { passive: true });
    }
    
    // Container resize observer
    let resizeObserver: ResizeObserver | null = null;
    if (container && window.ResizeObserver) {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
      
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleVisualViewportChange);
      }
      
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [getResponsiveInfo, container]);

  return responsive;
}

// Hook for matching specific breakpoints
export function useBreakpoint(breakpoint: Breakpoint, breakpoints?: BreakpointOptions): boolean {
  const responsive = useResponsive(breakpoints);
  const mergedBreakpoints = { ...defaultBreakpoints, ...breakpoints };
  
  return responsive.width >= mergedBreakpoints[breakpoint];
}

// Hook for matching breakpoint ranges
export function useBreakpointRange(min: Breakpoint, max?: Breakpoint, breakpoints?: BreakpointOptions): boolean {
  const responsive = useResponsive(breakpoints);
  const mergedBreakpoints = { ...defaultBreakpoints, ...breakpoints };
  
  const minWidth = mergedBreakpoints[min];
  const maxWidth = max ? mergedBreakpoints[max] : Infinity;
  
  return responsive.width >= minWidth && responsive.width < maxWidth;
}

// Hook for device-specific matching
export function useDeviceType(type: DeviceType): boolean {
  const responsive = useResponsive();
  return responsive.deviceType === type;
}

// Hook for orientation matching
export function useOrientation(orientation: Orientation): boolean {
  const responsive = useResponsive();
  return responsive.orientation === orientation;
}

// Hook for capability matching
export function useDeviceCapability(capability: DeviceCapability): boolean {
  const responsive = useResponsive();
  return responsive.capability === capability;
}

// Hook for accessibility preferences
export function useReducedMotion(): boolean {
  const responsive = useResponsive();
  return responsive.isReducedMotion;
}

export function useDarkMode(): boolean {
  const responsive = useResponsive();
  return responsive.isDarkMode;
}

// Hook for retina/high-DPI displays
export function useRetina(): boolean {
  const responsive = useResponsive();
  return responsive.isRetina;
}

// Hook for touch devices
export function useTouchDevice(): boolean {
  const responsive = useResponsive();
  return responsive.isTouchDevice;
}

// Advanced hook for container queries
export function useContainerQuery(container: HTMLElement, query: string): boolean {
  const [matches, setMatches] = useState(false);
  
  useEffect(() => {
    if (!container || !window.ResizeObserver) return;
    
    const checkQuery = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      // Basic container query parsing (supports width-based queries)
      const widthMatch = query.match(/\(min-width:\s*(\d+)px\)/);
      if (widthMatch) {
        const minWidth = parseInt(widthMatch[1]);
        setMatches(width >= minWidth);
        return;
      }
      
      const maxWidthMatch = query.match(/\(max-width:\s*(\d+)px\)/);
      if (maxWidthMatch) {
        const maxWidth = parseInt(maxWidthMatch[1]);
        setMatches(width <= maxWidth);
        return;
      }
      
      // More complex queries could be added here
      setMatches(false);
    };
    
    const resizeObserver = new ResizeObserver(checkQuery);
    resizeObserver.observe(container);
    checkQuery(); // Initial check
    
    return () => {
      resizeObserver.disconnect();
    };
  }, [container, query]);
  
  return matches;
}

// Enhanced hook for media queries with performance optimization
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia(query);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setMatches(e.matches);
    };

    // Use the newer addEventListener API if available, with fallback
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
    }
    
    // Set initial value
    setMatches(mediaQuery.matches);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        // Fallback for older browsers
        mediaQuery.removeListener(handleChange);
      }
    };
  }, [query]);

  return matches;
}

// Hook for multiple media queries
export function useMultipleMediaQueries(queries: Record<string, string>): Record<string, boolean> {
  const [matches, setMatches] = useState<Record<string, boolean>>({});
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQueries = Object.entries(queries).map(([key, query]) => ({
      key,
      mediaQuery: window.matchMedia(query)
    }));
    
    const updateMatches = () => {
      const newMatches = mediaQueries.reduce((acc, { key, mediaQuery }) => {
        acc[key] = mediaQuery.matches;
        return acc;
      }, {} as Record<string, boolean>);
      
      setMatches(newMatches);
    };
    
    // Set up listeners
    mediaQueries.forEach(({ mediaQuery }) => {
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', updateMatches);
      } else {
        mediaQuery.addListener(updateMatches);
      }
    });
    
    // Initial update
    updateMatches();
    
    return () => {
      mediaQueries.forEach(({ mediaQuery }) => {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener('change', updateMatches);
        } else {
          mediaQuery.removeListener(updateMatches);
        }
      });
    };
  }, [queries]);
  
  return matches;
}

// Utility hook for viewport dimensions with debouncing
export function useViewportSize(debounceMs: number = 100): { width: number; height: number } {
  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  }));
  
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, debounceMs);
    };
    
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [debounceMs]);
  
  return size;
}