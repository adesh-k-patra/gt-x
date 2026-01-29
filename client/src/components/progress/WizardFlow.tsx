import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, X, Save, RotateCcw, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ProgressSystem, ProgressStep } from './ProgressSystem';
import { useComponentLoading } from './LoadingStateManager';
import { cn } from '@/lib/utils';

// Wizard Types
export interface WizardStep {
  id: string;
  title: string;
  description?: string;
  icon?: React.ComponentType<any>;
  component: React.ComponentType<WizardStepProps>;
  validationFn?: (data: any) => Promise<boolean> | boolean;
  optional?: boolean;
  estimatedTime?: string;
  dependencies?: string[];
  onEnter?: (data: any) => void;
  onExit?: (data: any) => void;
  canSkip?: boolean;
  skipCondition?: (data: any) => boolean;
}

export interface WizardStepProps {
  data: any;
  updateData: (updates: any) => void;
  nextStep: () => void;
  previousStep: () => void;
  jumpToStep: (stepId: string) => void;
  isValid: boolean;
  setValid: (valid: boolean) => void;
  errors: string[];
  setErrors: (errors: string[]) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export interface WizardConfig {
  id: string;
  title: string;
  description?: string;
  steps: WizardStep[];
  persistData?: boolean;
  allowBack?: boolean;
  allowSkip?: boolean;
  autoSave?: boolean;
  saveInterval?: number;
  onComplete?: (data: any) => Promise<void> | void;
  onCancel?: () => void;
  onStepChange?: (stepId: string, data: any) => void;
  showProgress?: boolean;
  showEstimates?: boolean;
  progressVariant?: 'horizontal' | 'vertical' | 'compact' | 'detailed';
}

interface WizardContextValue {
  config: WizardConfig;
  currentStepId: string;
  currentStepIndex: number;
  data: any;
  isValid: boolean;
  errors: string[];
  isLoading: boolean;
  completedSteps: string[];
  skippedSteps: string[];
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  canProceed: boolean;
  updateData: (updates: any) => void;
  nextStep: () => void;
  previousStep: () => void;
  jumpToStep: (stepId: string) => void;
  completeWizard: () => void;
  cancelWizard: () => void;
  skipStep: () => void;
  setValid: (valid: boolean) => void;
  setErrors: (errors: string[]) => void;
  setLoading: (loading: boolean) => void;
  saveProgress: () => void;
  loadProgress: () => void;
  resetWizard: () => void;
}

// Wizard Context
const WizardContext = createContext<WizardContextValue | undefined>(undefined);

export function useWizard() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizard must be used within a WizardProvider');
  }
  return context;
}

// Wizard Provider
export function WizardProvider({ config, children }: { config: WizardConfig; children: ReactNode }) {
  const [currentStepId, setCurrentStepId] = useState(config.steps[0]?.id || '');
  const [data, setData] = useState<any>({});
  const [isValid, setIsValid] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [skippedSteps, setSkippedSteps] = useState<string[]>([]);

  const { startLoading, finishLoading } = useComponentLoading();

  const currentStepIndex = config.steps.findIndex(step => step.id === currentStepId);
  const currentStep = config.steps[currentStepIndex];
  const totalSteps = config.steps.length;
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const canProceed = isValid && !isLoading;

  // Auto-save functionality
  useEffect(() => {
    if (config.autoSave && config.saveInterval) {
      const interval = setInterval(() => {
        saveProgress();
      }, config.saveInterval);
      return () => clearInterval(interval);
    }
  }, [config.autoSave, config.saveInterval, data]);

  // Load saved progress on mount
  useEffect(() => {
    if (config.persistData) {
      loadProgress();
    }
  }, [config.id]);

  // Step change callback
  useEffect(() => {
    config.onStepChange?.(currentStepId, data);
  }, [currentStepId, data, config.onStepChange]);

  const updateData = useCallback((updates: any) => {
    setData(prev => ({ ...prev, ...updates }));
  }, []);

  const validateStep = useCallback(async (step: WizardStep) => {
    if (!step.validationFn) return true;
    
    try {
      const result = await step.validationFn(data);
      return result;
    } catch (error) {
      setErrors([`Validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`]);
      return false;
    }
  }, [data]);

  const nextStep = useCallback(async () => {
    if (!canProceed || isLastStep) return;

    const loadingId = startLoading('Validating step...');
    
    try {
      const isStepValid = await validateStep(currentStep);
      
      if (isStepValid) {
        // Mark current step as completed
        setCompletedSteps((prev: string[]) => [...prev.filter(id => id !== currentStepId), currentStepId]);
        
        // Move to next step
        const nextStepIndex = currentStepIndex + 1;
        const nextStep = config.steps[nextStepIndex];
        
        if (nextStep) {
          currentStep.onExit?.(data);
          setCurrentStepId(nextStep.id);
          nextStep.onEnter?.(data);
          setIsValid(false);
          setErrors([]);
        }
        
        finishLoading(loadingId, 'success');
      } else {
        finishLoading(loadingId, 'error', 'Validation failed');
      }
    } catch (error) {
      finishLoading(loadingId, 'error', 'Error during validation');
    }
  }, [canProceed, isLastStep, currentStep, currentStepId, currentStepIndex, data, validateStep, startLoading, finishLoading]);

  const previousStep = useCallback(() => {
    if (isFirstStep || !config.allowBack) return;
    
    const prevStepIndex = currentStepIndex - 1;
    const prevStep = config.steps[prevStepIndex];
    
    if (prevStep) {
      // Remove current step from completed if going back
      setCompletedSteps(prev => prev.filter(id => id !== currentStepId));
      
      currentStep.onExit?.(data);
      setCurrentStepId(prevStep.id);
      prevStep.onEnter?.(data);
      setIsValid(true); // Assume previous step is valid
      setErrors([]);
    }
  }, [isFirstStep, config.allowBack, currentStepIndex, currentStep, currentStepId, data]);

  const jumpToStep = useCallback((stepId: string) => {
    const targetStepIndex = config.steps.findIndex(step => step.id === stepId);
    const targetStep = config.steps[targetStepIndex];
    
    if (targetStep && targetStepIndex >= 0) {
      // Check if all required previous steps are completed
      const requiredSteps = config.steps.slice(0, targetStepIndex)
        .filter(step => !step.optional)
        .map(step => step.id);
      
      const missingSteps = requiredSteps.filter(id => !completedSteps.includes(id));
      
      if (missingSteps.length === 0 || targetStepIndex < currentStepIndex) {
        currentStep?.onExit?.(data);
        setCurrentStepId(stepId);
        targetStep.onEnter?.(data);
        setIsValid(false);
        setErrors([]);
      } else {
        setErrors(['Please complete all required previous steps before jumping ahead.']);
      }
    }
  }, [config.steps, completedSteps, currentStep, currentStepIndex, data]);

  const skipStep = useCallback(() => {
    if (!currentStep?.canSkip && !config.allowSkip) return;
    
    const skipCondition = currentStep?.skipCondition?.(data) ?? true;
    
    if (skipCondition) {
      setSkippedSteps(prev => [...prev.filter(id => id !== currentStepId), currentStepId]);
      nextStep();
    }
  }, [currentStep, config.allowSkip, currentStepId, data, nextStep]);

  const completeWizard = useCallback(async () => {
    if (!isLastStep || !canProceed) return;

    const loadingId = startLoading('Completing wizard...');
    
    try {
      await config.onComplete?.(data);
      finishLoading(loadingId, 'success', 'Wizard completed successfully!');
      
      // Clear saved progress
      if (config.persistData) {
        localStorage.removeItem(`wizard-${config.id}`);
      }
    } catch (error) {
      finishLoading(loadingId, 'error', 'Error completing wizard');
    }
  }, [isLastStep, canProceed, config, data, startLoading, finishLoading]);

  const cancelWizard = useCallback(() => {
    config.onCancel?.();
  }, [config.onCancel]);

  const saveProgress = useCallback(() => {
    if (!config.persistData) return;
    
    const progressData = {
      currentStepId,
      data,
      completedSteps,
      skippedSteps,
      timestamp: Date.now()
    };
    
    localStorage.setItem(`wizard-${config.id}`, JSON.stringify(progressData));
  }, [config.id, config.persistData, currentStepId, data, completedSteps, skippedSteps]);

  const loadProgress = useCallback(() => {
    if (!config.persistData) return;
    
    try {
      const saved = localStorage.getItem(`wizard-${config.id}`);
      if (saved) {
        const progressData = JSON.parse(saved);
        setCurrentStepId(progressData.currentStepId);
        setData(progressData.data);
        setCompletedSteps(progressData.completedSteps || []);
        setSkippedSteps(progressData.skippedSteps || []);
      }
    } catch (error) {
      console.error('Failed to load wizard progress:', error);
    }
  }, [config.id, config.persistData]);

  const resetWizard = useCallback(() => {
    setCurrentStepId(config.steps[0]?.id || '');
    setData({});
    setIsValid(false);
    setErrors([]);
    setCompletedSteps([]);
    setSkippedSteps([]);
    
    if (config.persistData) {
      localStorage.removeItem(`wizard-${config.id}`);
    }
  }, [config.id, config.steps, config.persistData]);

  const value: WizardContextValue = {
    config,
    currentStepId,
    currentStepIndex,
    data,
    isValid,
    errors,
    isLoading,
    completedSteps,
    skippedSteps,
    totalSteps,
    isFirstStep,
    isLastStep,
    canProceed,
    updateData,
    nextStep,
    previousStep,
    jumpToStep,
    completeWizard,
    cancelWizard,
    skipStep,
    setValid,
    setErrors,
    setLoading,
    saveProgress,
    loadProgress,
    resetWizard
  };

  return (
    <WizardContext.Provider value={value}>
      {children}
    </WizardContext.Provider>
  );
}

// Wizard Component
export function Wizard({ config, className }: { config: WizardConfig; className?: string }) {
  return (
    <WizardProvider config={config}>
      <div className={cn("space-y-6", className)} data-testid="wizard-flow">
        <WizardHeader />
        <WizardProgress />
        <WizardContent />
        <WizardNavigation />
      </div>
    </WizardProvider>
  );
}

// Wizard Header
function WizardHeader() {
  const { config, currentStepIndex, totalSteps } = useWizard();

  return (
    <div className="text-center space-y-2" data-testid="wizard-header">
      <h1 className="text-2xl font-bold text-white">{config.title}</h1>
      {config.description && (
        <p className="text-white/60">{config.description}</p>
      )}
      <Badge variant="outline" className="text-xs">
        Step {currentStepIndex + 1} of {totalSteps}
      </Badge>
    </div>
  );
}

// Wizard Progress
function WizardProgress() {
  const { 
    config, 
    currentStepId, 
    completedSteps, 
    skippedSteps,
    jumpToStep
  } = useWizard();

  if (!config.showProgress) return null;

  const progressSteps: ProgressStep[] = config.steps.map(step => ({
    id: step.id,
    title: step.title,
    description: step.description,
    icon: step.icon,
    status: completedSteps.includes(step.id) 
      ? 'completed' 
      : skippedSteps.includes(step.id)
      ? 'skipped'
      : step.id === currentStepId
      ? 'in-progress'
      : 'pending',
    optional: step.optional,
    estimatedTime: step.estimatedTime
  }));

  return (
    <ProgressSystem
      steps={progressSteps}
      currentStep={currentStepId}
      variant={config.progressVariant || 'horizontal'}
      showProgress={true}
      showEstimates={config.showEstimates}
      allowSkip={config.allowSkip}
      onStepClick={jumpToStep}
    />
  );
}

// Wizard Content
function WizardContent() {
  const { 
    config, 
    currentStepId, 
    data, 
    isValid, 
    errors, 
    isLoading,
    updateData, 
    nextStep, 
    previousStep, 
    jumpToStep, 
    setValid, 
    setErrors, 
    setLoading 
  } = useWizard();

  const currentStep = config.steps.find(step => step.id === currentStepId);
  
  if (!currentStep) return null;

  const StepComponent = currentStep.component;

  return (
    <Card className="glass-card border-glass" data-testid="wizard-content">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Step Header */}
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              {currentStep.icon && <currentStep.icon className="w-5 h-5" />}
              {currentStep.title}
            </h2>
            {currentStep.description && (
              <p className="text-white/60">{currentStep.description}</p>
            )}
            {currentStep.estimatedTime && (
              <Badge variant="outline" className="text-xs">
                ~{currentStep.estimatedTime}
              </Badge>
            )}
          </div>

          {/* Error Messages */}
          <AnimatePresence>
            {errors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 glass rounded-lg border border-red-400/30"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    {errors.map((error, index) => (
                      <p key={index} className="text-red-300 text-sm">{error}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step Component */}
          <div className="min-h-[200px]">
            <StepComponent
              data={data}
              updateData={updateData}
              nextStep={nextStep}
              previousStep={previousStep}
              jumpToStep={jumpToStep}
              isValid={isValid}
              setValid={setValid}
              errors={errors}
              setErrors={setErrors}
              isLoading={isLoading}
              setLoading={setLoading}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Wizard Navigation
function WizardNavigation() {
  const { 
    config,
    isFirstStep, 
    isLastStep, 
    canProceed,
    previousStep, 
    nextStep, 
    completeWizard,
    cancelWizard,
    skipStep,
    saveProgress,
    resetWizard
  } = useWizard();

  const currentStepConfig = config.steps.find(step => step.id === currentStepId);

  return (
    <div className="flex items-center justify-between" data-testid="wizard-navigation">
      {/* Left Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          onClick={previousStep}
          disabled={isFirstStep || !config.allowBack}
          className="bg-gray-800/50 border-gray-700"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        {config.persistData && (
          <Button
            variant="ghost"
            size="sm"
            onClick={saveProgress}
            className="text-white/60 hover:text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        )}
      </div>

      {/* Center Actions */}
      <div className="flex items-center gap-2">
        {(currentStep?.canSkip || config.allowSkip) && !isLastStep && (
          <Button
            variant="ghost"
            onClick={skipStep}
            className="text-white/60 hover:text-white"
          >
            Skip Step
          </Button>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          onClick={cancelWizard}
          className="text-white/60 hover:text-white"
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={resetWizard}
          className="text-white/60 hover:text-white"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>

        {isLastStep ? (
          <Button
            onClick={completeWizard}
            disabled={!canProceed}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Check className="w-4 h-4 mr-2" />
            Complete
          </Button>
        ) : (
          <Button
            onClick={nextStep}
            disabled={!canProceed}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}