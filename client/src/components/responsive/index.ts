// Responsive design system components
export { default as ResponsiveContainer } from './ResponsiveContainer';
export { default as ResponsiveGrid } from './ResponsiveGrid';
export { default as ResponsiveText } from './ResponsiveText';
export { default as ResponsiveImage } from './ResponsiveImage';

// Re-export hooks for convenience
export {
  useResponsive,
  useBreakpoint,
  useBreakpointRange,
  useDeviceType,
  useOrientation,
  useDeviceCapability,
  useReducedMotion,
  useDarkMode,
  useRetina,
  useTouchDevice,
  useContainerQuery,
  useMediaQuery,
  useMultipleMediaQueries,
  useViewportSize,
} from '@/hooks/use-responsive';

// Re-export utilities
export * from '@/lib/responsive';