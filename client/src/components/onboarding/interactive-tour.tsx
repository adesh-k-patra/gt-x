import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TourStep {
  id: string;
  target: string;
  title: string;
  content: string;
  position: 'top' | 'bottom' | 'left' | 'right';
  highlight: boolean;
}

interface InteractiveTourProps {
  isActive: boolean;
  currentStepIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onSkip: () => void;
  onComplete: () => void;
}

const tourSteps: TourStep[] = [
  {
    id: 'dashboard',
    target: '[data-tour="dashboard"]',
    title: 'Welcome to Your Dashboard',
    content: 'This is your command center. View real-time analytics, manage team operations, and track financial performance all in one place.',
    position: 'bottom',
    highlight: true,
  },
  {
    id: 'navigation',
    target: '[data-tour="navigation"]',
    title: 'Navigate with Ease',
    content: 'Access all platform features from the sidebar. Each section is designed for specific workflows in your gaming organization.',
    position: 'right',
    highlight: true,
  },
  {
    id: 'team',
    target: '[data-tour="team"]',
    title: 'Team Management',
    content: 'Add players, staff, and creators to your organization. Set up their payment details and track performance.',
    position: 'right',
    highlight: true,
  },
  {
    id: 'payroll',
    target: '[data-tour="payroll"]',
    title: 'Automated Payroll',
    content: 'Process payments to your entire team with one click. Support for multiple currencies and payment methods.',
    position: 'right',
    highlight: true,
  },
  {
    id: 'goals',
    target: '[data-tour="goals"]',
    title: 'Performance Goals',
    content: 'Set targets for your team and automate reward distributions. Our AI verifies achievements in real-time.',
    position: 'right',
    highlight: true,
  },
  {
    id: 'ai-insights',
    target: '[data-tour="ai-insights"]',
    title: 'AI-Powered Insights',
    content: 'Get personalized recommendations to optimize your operations and increase revenue.',
    position: 'bottom',
    highlight: true,
  }
];

export function InteractiveTour({
  isActive,
  currentStepIndex,
  onNext,
  onPrev,
  onSkip,
  onComplete
}: InteractiveTourProps) {
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const currentStep = tourSteps[currentStepIndex] || tourSteps[0];

  useEffect(() => {
    if (isActive && currentStep) {
      const element = document.querySelector(currentStep.target) as HTMLElement;
      setTargetElement(element);
      
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        if (currentStep.highlight) {
          element.style.position = 'relative';
          element.style.zIndex = '1001';
        }
      }
    }
    
    return () => {
      if (targetElement && currentStep.highlight) {
        targetElement.style.position = '';
        targetElement.style.zIndex = '';
      }
    };
  }, [isActive, currentStep, targetElement]);

  if (!isActive || !targetElement) return null;

  const rect = targetElement.getBoundingClientRect();
  let tooltipStyle: React.CSSProperties = {};
  
  switch (currentStep.position) {
    case 'top':
      tooltipStyle = {
        bottom: window.innerHeight - rect.top + 20,
        left: rect.left + rect.width / 2,
        transform: 'translateX(-50%)',
      };
      break;
    case 'bottom':
      tooltipStyle = {
        top: rect.bottom + 20,
        left: rect.left + rect.width / 2,
        transform: 'translateX(-50%)',
      };
      break;
    case 'left':
      tooltipStyle = {
        top: rect.top + rect.height / 2,
        right: window.innerWidth - rect.left + 20,
        transform: 'translateY(-50%)',
      };
      break;
    case 'right':
      tooltipStyle = {
        top: rect.top + rect.height / 2,
        left: rect.right + 20,
        transform: 'translateY(-50%)',
      };
      break;
  }

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {currentStep.highlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[1000]"
            style={{
              clipPath: `polygon(
                0 0,
                0 100%,
                ${rect.left - 10}px 100%,
                ${rect.left - 10}px ${rect.top - 10}px,
                ${rect.right + 10}px ${rect.top - 10}px,
                ${rect.right + 10}px ${rect.bottom + 10}px,
                ${rect.left - 10}px ${rect.bottom + 10}px,
                ${rect.left - 10}px 100%,
                100% 100%,
                100% 0
              )`
            }}
          />
        )}
      </AnimatePresence>

      {/* Highlight border */}
      {currentStep.highlight && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed pointer-events-none z-[1002]"
          style={{
            top: rect.top - 10,
            left: rect.left - 10,
            width: rect.width + 20,
            height: rect.height + 20,
            border: '3px solid',
            borderColor: '#3B82F6',
            boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.2)',
          }}
        />
      )}

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed z-[1003] w-80 bg-gray-900 border border-gray-700 shadow-2xl p-6"
        style={tooltipStyle}
      >
        {/* Close button */}
        <button
          onClick={onSkip}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">{currentStep.title}</h3>
          </div>
          <p className="text-gray-300 text-sm">{currentStep.content}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1">
            {tourSteps.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 w-6 transition-all ${
                  idx === currentStepIndex
                    ? 'bg-blue-500 w-8'
                    : idx < currentStepIndex
                    ? 'bg-blue-600/50'
                    : 'bg-gray-700'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">
            {currentStepIndex + 1} of {tourSteps.length}
          </span>
        </div>

        {/* Actions */}
        <div className="flex justify-between">
          <Button
            onClick={onPrev}
            variant="outline"
            size="sm"
            className="border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800"
            disabled={currentStepIndex === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>
          
          <Button
            onClick={currentStepIndex === tourSteps.length - 1 ? onComplete : onNext}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {currentStepIndex === tourSteps.length - 1 ? 'Finish Tour' : 'Next'}
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </motion.div>
    </>
  );
}