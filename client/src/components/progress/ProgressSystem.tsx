import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, AlertCircle, Zap, Star, Trophy, Target, Users } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Enhanced Progress Types
export interface ProgressStep {
  id: string;
  title: string;
  description?: string;
  icon?: React.ComponentType<any>;
  status: 'pending' | 'in-progress' | 'completed' | 'error' | 'skipped';
  progress?: number;
  optional?: boolean;
  estimatedTime?: string;
  dependencies?: string[];
}

export interface ProgressSystemProps {
  steps: ProgressStep[];
  currentStep: string;
  variant?: 'horizontal' | 'vertical' | 'compact' | 'detailed';
  showProgress?: boolean;
  showEstimates?: boolean;
  allowSkip?: boolean;
  onStepClick?: (stepId: string) => void;
  onSkip?: (stepId: string) => void;
  className?: string;
}

// Enhanced Animated Progress Bar
export function AnimatedProgressBar({ 
  value, 
  max = 100, 
  variant = 'default',
  showLabel = false,
  animated = true,
  className
}: {
  value: number;
  max?: number;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'gradient';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const variantStyles = {
    default: 'from-blue-500 to-purple-600',
    success: 'from-green-500 to-emerald-600', 
    warning: 'from-yellow-500 to-orange-600',
    error: 'from-red-500 to-pink-600',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500'
  };

  return (
    <div className={cn("space-y-2", className)} data-testid="animated-progress-bar">
      {showLabel && (
        <div className="flex justify-between text-sm text-white/80">
          <span>Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div className="relative h-3 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
        <motion.div
          className={cn(
            "h-full bg-gradient-to-r rounded-full relative",
            variantStyles[variant]
          )}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: animated ? 0.8 : 0,
            ease: "easeOut" 
          }}
        >
          {/* Animated shimmer effect */}
          {animated && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['−100%', '100%'] }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "linear" 
              }}
            />
          )}
          
          {/* Glass highlight */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full" />
        </motion.div>
      </div>
    </div>
  );
}

// Step Status Icon Component
function StepStatusIcon({ status, icon: Icon, isActive }: { 
  status: ProgressStep['status']; 
  icon?: React.ComponentType<any>;
  isActive: boolean;
}) {
  const iconComponents = {
    pending: Clock,
    'in-progress': Zap,
    completed: Check,
    error: AlertCircle,
    skipped: Target
  };

  const statusColors = {
    pending: 'text-gray-400',
    'in-progress': 'text-blue-400',
    completed: 'text-green-400',
    error: 'text-red-400',
    skipped: 'text-yellow-400'
  };

  const bgColors = {
    pending: 'bg-gray-800/50',
    'in-progress': 'bg-blue-600/20 border-blue-400/30',
    completed: 'bg-green-600/20 border-green-400/30',
    error: 'bg-red-600/20 border-red-400/30',
    skipped: 'bg-yellow-600/20 border-yellow-400/30'
  };

  const DisplayIcon = Icon || iconComponents[status];

  return (
    <motion.div
      className={cn(
        "w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300",
        bgColors[status],
        isActive && "scale-110 shadow-lg"
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      data-testid={`step-icon-${status}`}
    >
      <DisplayIcon className={cn("w-5 h-5", statusColors[status])} />
    </motion.div>
  );
}

// Horizontal Progress System
function HorizontalProgress({ 
  steps, 
  currentStep, 
  showProgress, 
  onStepClick,
  allowSkip,
  onSkip
}: ProgressSystemProps) {
  const currentIndex = steps.findIndex(step => step.id === currentStep);
  const overallProgress = steps.filter(s => s.status === 'completed').length / steps.length * 100;

  return (
    <div className="space-y-6" data-testid="horizontal-progress">
      {/* Overall Progress */}
      {showProgress && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-white/80">
            <span>Overall Progress</span>
            <span>{steps.filter(s => s.status === 'completed').length} of {steps.length} completed</span>
          </div>
          <AnimatedProgressBar value={overallProgress} variant="gradient" />
        </div>
      )}

      {/* Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex flex-col items-center flex-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Step Icon */}
            <div 
              className={cn(
                "relative cursor-pointer",
                onStepClick && "hover:scale-105"
              )}
              onClick={() => onStepClick?.(step.id)}
            >
              <StepStatusIcon 
                status={step.status} 
                icon={step.icon}
                isActive={step.id === currentStep}
              />
              
              {/* Step progress for in-progress steps */}
              {step.status === 'in-progress' && step.progress !== undefined && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-1 bg-black/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${step.progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Connection Line */}
            {index < steps.length - 1 && (
              <div className="absolute top-6 left-1/2 transform translate-x-6 w-full h-0.5 -z-10">
                <div className={cn(
                  "h-full transition-colors duration-500",
                  steps[index + 1].status === 'completed' || 
                  (currentIndex > index) ? 'bg-green-400/50' : 'bg-gray-700'
                )} />
              </div>
            )}

            {/* Step Info */}
            <div className="mt-3 text-center max-w-24">
              <h4 className={cn(
                "text-sm font-medium transition-colors",
                step.id === currentStep ? 'text-white' : 'text-white/60'
              )}>
                {step.title}
              </h4>
              
              {step.estimatedTime && step.status === 'pending' && (
                <p className="text-xs text-white/40 mt-1">
                  ~{step.estimatedTime}
                </p>
              )}
              
              {step.optional && (
                <Badge variant="outline" className="mt-1 text-xs">
                  Optional
                </Badge>
              )}

              {/* Skip button */}
              {allowSkip && step.optional && step.status === 'pending' && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-xs text-white/60 hover:text-white"
                  onClick={() => onSkip?.(step.id)}
                >
                  Skip
                </Button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Vertical Progress System
function VerticalProgress({ 
  steps, 
  currentStep, 
  showProgress,
  onStepClick,
  allowSkip,
  onSkip
}: ProgressSystemProps) {
  const currentIndex = steps.findIndex(step => step.id === currentStep);
  const overallProgress = steps.filter(s => s.status === 'completed').length / steps.length * 100;

  return (
    <div className="space-y-6" data-testid="vertical-progress">
      {/* Overall Progress */}
      {showProgress && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-white/80">
            <span>Progress</span>
            <span>{Math.round(overallProgress)}%</span>
          </div>
          <AnimatedProgressBar value={overallProgress} variant="gradient" />
        </div>
      )}

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex items-start gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Step Icon and Line */}
            <div className="flex flex-col items-center">
              <div 
                className={cn(
                  "relative cursor-pointer",
                  onStepClick && "hover:scale-105"
                )}
                onClick={() => onStepClick?.(step.id)}
              >
                <StepStatusIcon 
                  status={step.status} 
                  icon={step.icon}
                  isActive={step.id === currentStep}
                />
              </div>

              {/* Vertical Connection Line */}
              {index < steps.length - 1 && (
                <div className={cn(
                  "w-0.5 h-12 mt-2 transition-colors duration-500",
                  steps[index + 1].status === 'completed' || 
                  (currentIndex > index) ? 'bg-green-400/50' : 'bg-gray-700'
                )} />
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={cn(
                    "font-medium transition-colors",
                    step.id === currentStep ? 'text-white' : 'text-white/80'
                  )}>
                    {step.title}
                  </h4>
                  
                  {step.description && (
                    <p className="text-sm text-white/60 mt-1">
                      {step.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {step.estimatedTime && step.status === 'pending' && (
                    <Badge variant="outline" className="text-xs">
                      {step.estimatedTime}
                    </Badge>
                  )}
                  
                  {step.optional && (
                    <Badge variant="secondary" className="text-xs">
                      Optional
                    </Badge>
                  )}

                  {/* Skip button */}
                  {allowSkip && step.optional && step.status === 'pending' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs text-white/60 hover:text-white"
                      onClick={() => onSkip?.(step.id)}
                    >
                      Skip
                    </Button>
                  )}
                </div>
              </div>

              {/* Step progress for in-progress steps */}
              {step.status === 'in-progress' && step.progress !== undefined && (
                <div className="mt-3">
                  <AnimatedProgressBar 
                    value={step.progress} 
                    variant="default"
                    showLabel
                    className="max-w-md"
                  />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Compact Progress System
function CompactProgress({ steps, currentStep }: ProgressSystemProps) {
  const currentIndex = steps.findIndex(step => step.id === currentStep);
  const completed = steps.filter(s => s.status === 'completed').length;
  const total = steps.length;
  const percentage = (completed / total) * 100;

  return (
    <div className="flex items-center gap-4 p-4 glass rounded-lg" data-testid="compact-progress">
      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <span className="text-sm font-medium text-white">
          {completed}/{total} Complete
        </span>
      </div>
      
      <div className="flex-1">
        <AnimatedProgressBar 
          value={percentage} 
          variant="gradient"
          className="max-w-none"
        />
      </div>
      
      <Badge variant="outline" className="text-xs">
        {Math.round(percentage)}%
      </Badge>
    </div>
  );
}

// Main Progress System Component
export function ProgressSystem(props: ProgressSystemProps) {
  const { variant = 'horizontal', className } = props;

  const variants = {
    horizontal: HorizontalProgress,
    vertical: VerticalProgress,
    compact: CompactProgress,
    detailed: VerticalProgress // Use vertical for detailed view
  };

  const Component = variants[variant];

  return (
    <div className={cn("w-full", className)}>
      <Component {...props} />
    </div>
  );
}

// Progress Statistics Component
export function ProgressStats({ 
  steps,
  showTimeEstimates = false,
  className 
}: {
  steps: ProgressStep[];
  showTimeEstimates?: boolean;
  className?: string;
}) {
  const stats = {
    completed: steps.filter(s => s.status === 'completed').length,
    inProgress: steps.filter(s => s.status === 'in-progress').length,
    pending: steps.filter(s => s.status === 'pending').length,
    error: steps.filter(s => s.status === 'error').length,
    skipped: steps.filter(s => s.status === 'skipped').length
  };

  const total = steps.length;
  const percentage = (stats.completed / total) * 100;

  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-5 gap-4", className)} data-testid="progress-stats">
      <div className="text-center p-3 glass rounded-lg">
        <Check className="w-6 h-6 text-green-400 mx-auto mb-2" />
        <div className="text-lg font-bold text-white">{stats.completed}</div>
        <div className="text-xs text-white/60">Completed</div>
      </div>
      
      <div className="text-center p-3 glass rounded-lg">
        <Zap className="w-6 h-6 text-blue-400 mx-auto mb-2" />
        <div className="text-lg font-bold text-white">{stats.inProgress}</div>
        <div className="text-xs text-white/60">In Progress</div>
      </div>
      
      <div className="text-center p-3 glass rounded-lg">
        <Clock className="w-6 h-6 text-gray-400 mx-auto mb-2" />
        <div className="text-lg font-bold text-white">{stats.pending}</div>
        <div className="text-xs text-white/60">Pending</div>
      </div>
      
      <div className="text-center p-3 glass rounded-lg">
        <AlertCircle className="w-6 h-6 text-red-400 mx-auto mb-2" />
        <div className="text-lg font-bold text-white">{stats.error}</div>
        <div className="text-xs text-white/60">Errors</div>
      </div>
      
      <div className="text-center p-3 glass rounded-lg">
        <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
        <div className="text-lg font-bold text-white">{Math.round(percentage)}%</div>
        <div className="text-xs text-white/60">Complete</div>
      </div>
    </div>
  );
}