import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Check, Clock, AlertCircle } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'active' | 'completed' | 'error';
}

interface ProgressIndicatorProps {
  steps: Step[];
  currentStep?: string;
  className?: string;
  variant?: 'linear' | 'circular' | 'minimal';
  showProgress?: boolean;
}

const ProgressIndicator = ({
  steps,
  currentStep,
  className,
  variant = 'linear',
  showProgress = true
}: ProgressIndicatorProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const completedSteps = steps.filter(step => step.status === 'completed').length;
    const totalSteps = steps.length;
    const newProgress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
    setProgress(newProgress);
  }, [steps]);

  const getStepIcon = (step: Step) => {
    switch (step.status) {
      case 'completed':
        return <Check className="w-4 h-4 text-green-500" data-testid={`icon-completed-${step.id}`} />;
      case 'active':
        return <Clock className="w-4 h-4 text-blue-500 animate-spin" data-testid={`icon-active-${step.id}`} />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" data-testid={`icon-error-${step.id}`} />;
      default:
        return <div className="w-4 h-4 rounded-full border-2 border-gray-600" data-testid={`icon-pending-${step.id}`} />;
    }
  };

  if (variant === 'minimal') {
    return (
      <div className={cn('space-y-2', className)} data-testid="progress-minimal">
        {showProgress && (
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
        )}
        {showProgress && (
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        )}
        <div className="text-sm text-gray-300">
          {steps.find(s => s.status === 'active')?.title || 'Complete'}
        </div>
      </div>
    );
  }

  if (variant === 'circular') {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
      <div className={cn('flex flex-col items-center space-y-4', className)} data-testid="progress-circular">
        <div className="relative">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="rgb(75, 85, 99)"
              strokeWidth="8"
              fill="transparent"
              className="opacity-25"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="rgb(59, 130, 246)"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300 ease-in-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{Math.round(progress)}%</span>
          </div>
        </div>
        <div className="text-center">
          <div className="font-medium text-white">
            {steps.find(s => s.status === 'active')?.title || 'Complete'}
          </div>
          <div className="text-sm text-gray-400">
            {steps.filter(s => s.status === 'completed').length} of {steps.length} steps completed
          </div>
        </div>
      </div>
    );
  }

  // Linear variant (default)
  return (
    <div className={cn('space-y-4', className)} data-testid="progress-linear">
      {showProgress && (
        <div>
          <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
            <span>Overall Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>
      )}
      
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              'flex items-start space-x-3 p-3 rounded-lg transition-all duration-200',
              step.status === 'active' && 'bg-blue-500/10 border border-blue-500/20',
              step.status === 'completed' && 'bg-green-500/10 border border-green-500/20',
              step.status === 'error' && 'bg-red-500/10 border border-red-500/20',
              step.status === 'pending' && 'bg-gray-800/30 border border-gray-700/30',
              currentStep === step.id && 'ring-2 ring-blue-500/50'
            )}
            data-testid={`step-${step.id}`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {getStepIcon(step)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className={cn(
                'font-medium',
                step.status === 'completed' && 'text-green-400',
                step.status === 'active' && 'text-blue-400',
                step.status === 'error' && 'text-red-400',
                step.status === 'pending' && 'text-gray-400'
              )}>
                {step.title}
              </div>
              
              {step.description && (
                <div className="text-sm text-gray-500 mt-1">
                  {step.description}
                </div>
              )}
            </div>
            
            <div className="flex-shrink-0 text-xs text-gray-500">
              {index + 1}/{steps.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;