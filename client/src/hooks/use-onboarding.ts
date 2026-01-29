import { useState, useEffect } from 'react';

interface OnboardingState {
  isNewUser: boolean;
  currentStep: number;
  completedSteps: string[];
  showWelcome: boolean;
  showTour: boolean;
  profileComplete: boolean;
  teamSetup: boolean;
  firstPaymentMethod: boolean;
  firstGoalCreated: boolean;
}

export function useOnboarding() {
  const [onboardingState, setOnboardingState] = useState<OnboardingState>(() => {
    const saved = localStorage.getItem('gt-pay-onboarding');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      isNewUser: true,
      currentStep: 0,
      completedSteps: [],
      showWelcome: true,
      showTour: false,
      profileComplete: false,
      teamSetup: false,
      firstPaymentMethod: false,
      firstGoalCreated: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('gt-pay-onboarding', JSON.stringify(onboardingState));
  }, [onboardingState]);

  const completeStep = (stepId: string) => {
    setOnboardingState(prev => ({
      ...prev,
      completedSteps: [...prev.completedSteps, stepId],
    }));
  };

  const nextStep = () => {
    setOnboardingState(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1,
    }));
  };

  const skipOnboarding = () => {
    setOnboardingState(prev => ({
      ...prev,
      isNewUser: false,
      showWelcome: false,
      showTour: false,
    }));
  };

  const startTour = () => {
    setOnboardingState(prev => ({
      ...prev,
      showWelcome: false,
      showTour: true,
    }));
  };

  const completeTour = () => {
    setOnboardingState(prev => ({
      ...prev,
      showTour: false,
    }));
  };

  const updateProfile = () => {
    setOnboardingState(prev => ({
      ...prev,
      profileComplete: true,
    }));
    completeStep('profile-setup');
  };

  const setupTeam = () => {
    setOnboardingState(prev => ({
      ...prev,
      teamSetup: true,
    }));
    completeStep('team-setup');
  };

  const addPaymentMethod = () => {
    setOnboardingState(prev => ({
      ...prev,
      firstPaymentMethod: true,
    }));
    completeStep('payment-setup');
  };

  const createFirstGoal = () => {
    setOnboardingState(prev => ({
      ...prev,
      firstGoalCreated: true,
    }));
    completeStep('goal-created');
  };

  const resetOnboarding = () => {
    localStorage.removeItem('gt-pay-onboarding');
    setOnboardingState({
      isNewUser: true,
      currentStep: 0,
      completedSteps: [],
      showWelcome: true,
      showTour: false,
      profileComplete: false,
      teamSetup: false,
      firstPaymentMethod: false,
      firstGoalCreated: false,
    });
  };

  const getProgress = () => {
    const totalSteps = 4;
    const completed = [
      onboardingState.profileComplete,
      onboardingState.teamSetup,
      onboardingState.firstPaymentMethod,
      onboardingState.firstGoalCreated,
    ].filter(Boolean).length;
    
    return (completed / totalSteps) * 100;
  };

  return {
    ...onboardingState,
    completeStep,
    nextStep,
    skipOnboarding,
    startTour,
    completeTour,
    updateProfile,
    setupTeam,
    addPaymentMethod,
    createFirstGoal,
    resetOnboarding,
    getProgress,
  };
}