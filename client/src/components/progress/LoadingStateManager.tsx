import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

// Loading State Types
export interface LoadingState {
  id: string;
  message: string;
  progress?: number;
  status: 'loading' | 'success' | 'error' | 'warning';
  duration?: number;
  cancelable?: boolean;
  onCancel?: () => void;
  metadata?: Record<string, any>;
}

export interface LoadingStateContextValue {
  loadingStates: LoadingState[];
  addLoadingState: (state: Omit<LoadingState, 'id'>) => string;
  updateLoadingState: (id: string, updates: Partial<LoadingState>) => void;
  removeLoadingState: (id: string) => void;
  clearAllLoadingStates: () => void;
  isLoading: (id?: string) => boolean;
}

// Loading State Context
const LoadingStateContext = createContext<LoadingStateContextValue | undefined>(undefined);

export function useLoadingState() {
  const context = useContext(LoadingStateContext);
  if (!context) {
    throw new Error('useLoadingState must be used within a LoadingStateProvider');
  }
  return context;
}

// Loading State Provider
export function LoadingStateProvider({ children }: { children: ReactNode }) {
  const [loadingStates, setLoadingStates] = useState<LoadingState[]>([]);

  const addLoadingState = useCallback((state: Omit<LoadingState, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newState: LoadingState = { ...state, id };
    
    setLoadingStates(prev => [...prev, newState]);
    
    // Auto-remove after duration if specified
    if (state.duration) {
      setTimeout(() => {
        removeLoadingState(id);
      }, state.duration);
    }
    
    return id;
  }, []);

  const updateLoadingState = useCallback((id: string, updates: Partial<LoadingState>) => {
    setLoadingStates(prev => 
      prev.map(state => 
        state.id === id ? { ...state, ...updates } : state
      )
    );
  }, []);

  const removeLoadingState = useCallback((id: string) => {
    setLoadingStates(prev => prev.filter(state => state.id !== id));
  }, []);

  const clearAllLoadingStates = useCallback(() => {
    setLoadingStates([]);
  }, []);

  const isLoading = useCallback((id?: string) => {
    if (id) {
      const state = loadingStates.find(s => s.id === id);
      return state?.status === 'loading';
    }
    return loadingStates.some(s => s.status === 'loading');
  }, [loadingStates]);

  const value: LoadingStateContextValue = {
    loadingStates,
    addLoadingState,
    updateLoadingState,
    removeLoadingState,
    clearAllLoadingStates,
    isLoading
  };

  return (
    <LoadingStateContext.Provider value={value}>
      {children}
      <LoadingStateOverlay />
    </LoadingStateContext.Provider>
  );
}

// Loading State Overlay Component
function LoadingStateOverlay() {
  const { loadingStates } = useLoadingState();
  const activeStates = loadingStates.filter(state => state.status === 'loading');

  if (activeStates.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2" data-testid="loading-overlay">
      <AnimatePresence>
        {activeStates.map(state => (
          <LoadingCard key={state.id} state={state} />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Individual Loading Card
function LoadingCard({ state }: { state: LoadingState }) {
  const { removeLoadingState } = useLoadingState();

  const statusIcons = {
    loading: Loader2,
    success: CheckCircle,
    error: AlertCircle,
    warning: Clock
  };

  const statusColors = {
    loading: 'text-blue-400',
    success: 'text-green-400',
    error: 'text-red-400',
    warning: 'text-yellow-400'
  };

  const Icon = statusIcons[state.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className="glass-card border-glass max-w-sm p-4"
      data-testid={`loading-card-${state.id}`}
    >
      <div className="flex items-start gap-3">
        <Icon 
          className={cn(
            "w-5 h-5 mt-0.5 flex-shrink-0",
            statusColors[state.status],
            state.status === 'loading' && "animate-spin"
          )} 
        />
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white">
            {state.message}
          </p>
          
          {state.progress !== undefined && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-white/60 mb-1">
                <span>Progress</span>
                <span>{Math.round(state.progress)}%</span>
              </div>
              <Progress value={state.progress} className="h-1" />
            </div>
          )}
          
          {state.cancelable && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 text-xs text-white/60 hover:text-white"
              onClick={() => {
                state.onCancel?.();
                removeLoadingState(state.id);
              }}
            >
              Cancel
            </Button>
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-white/60 hover:text-white p-1"
          onClick={() => removeLoadingState(state.id)}
        >
          ×
        </Button>
      </div>
    </motion.div>
  );
}

// Loading State Hook for Components
export function useComponentLoading() {
  const { addLoadingState, updateLoadingState, removeLoadingState, isLoading } = useLoadingState();

  const startLoading = useCallback((message: string, options?: {
    progress?: number;
    cancelable?: boolean;
    onCancel?: () => void;
    metadata?: Record<string, any>;
  }) => {
    return addLoadingState({
      message,
      status: 'loading',
      ...options
    });
  }, [addLoadingState]);

  const updateProgress = useCallback((id: string, progress: number, message?: string) => {
    updateLoadingState(id, { 
      progress, 
      ...(message && { message })
    });
  }, [updateLoadingState]);

  const finishLoading = useCallback((id: string, status: 'success' | 'error' | 'warning' = 'success', message?: string) => {
    updateLoadingState(id, { 
      status,
      ...(message && { message })
    });
    
    // Auto-remove after a delay
    setTimeout(() => {
      removeLoadingState(id);
    }, status === 'success' ? 2000 : 3000);
  }, [updateLoadingState, removeLoadingState]);

  return {
    startLoading,
    updateProgress,
    finishLoading,
    isLoading
  };
}

// Loading Skeleton Components
export function LoadingSkeleton({ 
  variant = 'default',
  className,
  count = 1
}: {
  variant?: 'default' | 'card' | 'table' | 'avatar' | 'text' | 'button' | 'form';
  className?: string;
  count?: number;
}) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  const variants = {
    default: () => (
      <div className="animate-pulse bg-white/10 h-4 w-full rounded"></div>
    ),
    card: () => (
      <div className="animate-pulse glass-card border-glass p-6">
        <div className="flex items-center space-x-4">
          <div className="rounded-full bg-white/10 h-12 w-12"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
            <div className="h-3 bg-white/10 rounded w-1/2"></div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-3 bg-white/10 rounded"></div>
          <div className="h-3 bg-white/10 rounded w-5/6"></div>
        </div>
      </div>
    ),
    table: () => (
      <div className="animate-pulse space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className="h-4 bg-white/10 rounded flex-1"></div>
            <div className="h-4 bg-white/10 rounded flex-1"></div>
            <div className="h-4 bg-white/10 rounded flex-1"></div>
          </div>
        ))}
      </div>
    ),
    avatar: () => (
      <div className="animate-pulse flex items-center space-x-3">
        <div className="rounded-full bg-white/10 h-8 w-8"></div>
        <div className="h-4 bg-white/10 rounded w-24"></div>
      </div>
    ),
    text: () => (
      <div className="animate-pulse space-y-2">
        <div className="h-3 bg-white/10 rounded w-full"></div>
        <div className="h-3 bg-white/10 rounded w-4/5"></div>
        <div className="h-3 bg-white/10 rounded w-3/5"></div>
      </div>
    ),
    button: () => (
      <div className="animate-pulse h-10 bg-white/10 rounded-lg w-24"></div>
    ),
    form: () => (
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-white/10 rounded w-1/4"></div>
        <div className="h-10 bg-white/10 rounded"></div>
        <div className="h-4 bg-white/10 rounded w-1/3"></div>
        <div className="h-10 bg-white/10 rounded"></div>
      </div>
    )
  };

  const SkeletonComponent = variants[variant];

  return (
    <div className={cn("space-y-3", className)} data-testid={`loading-skeleton-${variant}`}>
      {skeletons.map(i => (
        <SkeletonComponent key={i} />
      ))}
    </div>
  );
}

// Inline Loading Component
export function InlineLoading({ 
  message = "Loading...",
  variant = 'spinner',
  size = 'default',
  className
}: {
  message?: string;
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}) {
  const sizeClasses = {
    sm: 'text-xs',
    default: 'text-sm',
    lg: 'text-base'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    default: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const variants = {
    spinner: () => (
      <Loader2 className={cn("animate-spin", iconSizes[size])} />
    ),
    dots: () => (
      <div className="flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={cn("bg-white/60 rounded-full", 
              size === 'sm' ? 'w-1 h-1' : size === 'lg' ? 'w-2 h-2' : 'w-1.5 h-1.5'
            )}
            style={{
              animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite both`
            }}
          />
        ))}
      </div>
    ),
    pulse: () => (
      <div className={cn(
        "bg-white/60 rounded animate-pulse",
        size === 'sm' ? 'w-8 h-2' : size === 'lg' ? 'w-12 h-3' : 'w-10 h-2.5'
      )} />
    ),
    bars: () => (
      <div className="flex space-x-1 items-end">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={cn("bg-white/60", 
              size === 'sm' ? 'w-1' : size === 'lg' ? 'w-1.5' : 'w-1'
            )}
            style={{
              height: `${Math.random() * 10 + 5}px`,
              animation: `pulse 1s ease-in-out ${i * 0.1}s infinite alternate`
            }}
          />
        ))}
      </div>
    )
  };

  const LoadingIcon = variants[variant];

  return (
    <div className={cn("flex items-center gap-2 text-white/60", sizeClasses[size], className)} data-testid="inline-loading">
      <LoadingIcon />
      <span>{message}</span>
    </div>
  );
}