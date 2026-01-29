import { motion } from 'framer-motion';
import { Check, Circle, User, Building, Users, CreditCard, Target, Trophy } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

interface ProgressTrackerProps {
  progress: number;
  profileComplete: boolean;
  teamSetup: boolean;
  firstPaymentMethod: boolean;
  firstGoalCreated: boolean;
  onResume: () => void;
  onDismiss: () => void;
}

export function ProgressTracker({
  progress,
  profileComplete,
  teamSetup,
  firstPaymentMethod,
  firstGoalCreated,
  onResume,
  onDismiss
}: ProgressTrackerProps) {
  const steps = [
    {
      id: 'profile',
      title: 'Complete Profile',
      description: 'Add your personal details',
      icon: User,
      complete: profileComplete,
    },
    {
      id: 'team',
      title: 'Setup Team',
      description: 'Invite team members',
      icon: Users,
      complete: teamSetup,
    },
    {
      id: 'payment',
      title: 'Add Payment Method',
      description: 'Configure payouts',
      icon: CreditCard,
      complete: firstPaymentMethod,
    },
    {
      id: 'goal',
      title: 'Create First Goal',
      description: 'Set team targets',
      icon: Target,
      complete: firstGoalCreated,
    }
  ];

  const completedSteps = steps.filter(s => s.complete).length;
  const allComplete = completedSteps === steps.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="progress-tracker-3d p-6 mb-6"
      data-testid="progress-tracker"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {allComplete ? (
              <Trophy className="w-6 h-6 text-yellow-400" />
            ) : (
              <div className="relative">
                <Circle className="w-6 h-6 text-blue-400" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-400">{completedSteps}</span>
                </div>
              </div>
            )}
            <h3 className="text-lg font-semibold text-white">
              {allComplete ? 'Setup Complete!' : 'Complete Your Setup'}
            </h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            {allComplete 
              ? 'Congratulations! Your GT Pay Now account is fully configured.'
              : `You're ${Math.round(progress)}% complete. Finish setting up to unlock all features.`
            }
          </p>
          
          {!allComplete && (
            <Progress value={progress} className="h-3 mb-6" data-testid="overall-progress" />
          )}
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className={`progress-step-3d p-3 transition-all ${
                    step.complete ? 'completed' : ''
                  }`}
                  data-testid={`progress-step-${step.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 ${
                      step.complete ? 'bg-green-600/20' : 'bg-gray-800'
                    }`}>
                      {step.complete ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Icon className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-sm font-medium ${
                        step.complete ? 'text-green-400' : 'text-gray-300'
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                    </div>
                  </div>
                  
                  {idx < steps.length - 1 && (
                    <div className={`hidden md:block absolute top-5 -right-4 w-8 h-0.5 ${
                      step.complete ? 'bg-green-600/30' : 'bg-gray-700'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {!allComplete && (
        <div className="flex gap-3 mt-6">
          <Button
            onClick={onResume}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Resume Setup
          </Button>
          <Button
            onClick={onDismiss}
            size="sm"
            variant="outline"
            className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800"
          >
            Dismiss
          </Button>
        </div>
      )}
    </motion.div>
  );
}