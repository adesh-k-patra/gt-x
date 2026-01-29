// Comprehensive Accessibility Component Library
// Export all accessibility components and utilities

// Core Provider
export { AccessibilityProvider, useAccessibility } from './AccessibilityProvider';

// Navigation and Structure
export { default as SkipLinks } from './SkipLinks';

// Content and Communication
export { default as VisuallyHidden } from './VisuallyHidden';
export { default as LiveRegion, PoliteRegion, AssertiveRegion, StatusRegion, AlertRegion } from './LiveRegion';

// Form Components
export { 
  AccessibleForm, 
  FormField, 
  AccessibleInput, 
  AccessibleTextarea, 
  AccessibleSelect,
  ErrorSummary 
} from './AccessibleForm';

// Interactive Components
export { default as AccessibleButton, IconButton, ToggleButton } from './AccessibleButton';

// Re-export hooks for convenience
export * from '@/hooks/use-accessibility';

// Re-export utilities
export * from '@/lib/accessibility';