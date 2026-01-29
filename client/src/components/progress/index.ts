// User Progress Flow System
// Comprehensive system for managing user progress, loading states, wizards, navigation, and feedback

// Core Progress Components
export { 
  ProgressSystem, 
  AnimatedProgressBar, 
  ProgressStats,
  type ProgressStep,
  type ProgressSystemProps 
} from './ProgressSystem';

// Loading State Management
export {
  LoadingStateProvider,
  useLoadingState,
  useComponentLoading,
  LoadingSkeleton,
  InlineLoading,
  type LoadingState,
  type LoadingStateContextValue
} from './LoadingStateManager';

// Wizard Flow System
export {
  WizardProvider,
  Wizard,
  useWizard,
  type WizardStep,
  type WizardConfig,
  type WizardStepProps
} from './WizardFlow';

// Breadcrumb Navigation
export {
  NavigationProvider,
  BreadcrumbNavigation,
  useNavigation,
  useBreadcrumbs,
  type BreadcrumbItem,
  type NavigationContextValue
} from './BreadcrumbNavigation';

// Progress Persistence
export {
  ProgressPersistenceProvider,
  ProgressPersistenceDashboard,
  useProgressPersistence,
  type ProgressSnapshot,
  type PersistenceContextValue
} from './ProgressPersistence';

// Enhanced Feedback System
export {
  FeedbackProvider,
  AchievementShowcase,
  PointsDisplay,
  useFeedback,
  useQuickFeedback,
  type FeedbackMessage,
  type Achievement,
  type FeedbackType,
  type FeedbackContextValue
} from './FeedbackSystem';