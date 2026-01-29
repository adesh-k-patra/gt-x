import { useState, useEffect, useCallback } from 'react';
import AITooltipService from '@/services/ai-tooltip-service';

interface UseAITooltipOptions {
  context: string;
  userRole?: 'admin' | 'member';
  feature?: string;
  data?: any;
  autoLoad?: boolean;
  trackBehavior?: boolean;
}

interface AITooltipHook {
  insight: any;
  isLoading: boolean;
  error: string | null;
  loadInsight: () => Promise<void>;
  trackAction: (action: string, data?: any) => void;
  clearError: () => void;
}

export const useAITooltip = (options: UseAITooltipOptions): AITooltipHook => {
  const {
    context,
    userRole = 'admin',
    feature,
    data,
    autoLoad = false,
    trackBehavior = true
  } = options;

  const [insight, setInsight] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const aiService = AITooltipService.getInstance();

  const loadInsight = useCallback(async () => {
    if (isLoading || insight) return;

    setIsLoading(true);
    setError(null);

    try {
      const userContext = {
        role: userRole,
        currentPage: window.location.pathname,
        recentActions: [], // Could be populated from local storage or context
        userData: data?.user,
        teamData: data?.team,
        performanceMetrics: data?.performance
      };

      const generatedInsight = await aiService.generateContextualInsight(context, userContext);
      setInsight(generatedInsight);

      if (trackBehavior) {
        aiService.trackUserBehavior('tooltip_viewed', {
          context,
          userRole,
          feature,
          timestamp: Date.now()
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load AI insight');
    } finally {
      setIsLoading(false);
    }
  }, [context, userRole, feature, data, isLoading, insight, trackBehavior]);

  const trackAction = useCallback((action: string, actionData?: any) => {
    if (trackBehavior) {
      aiService.trackUserBehavior(action, {
        context,
        userRole,
        feature,
        data: actionData,
        timestamp: Date.now()
      });
    }
  }, [context, userRole, feature, trackBehavior]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (autoLoad) {
      loadInsight();
    }
  }, [autoLoad, loadInsight]);

  return {
    insight,
    isLoading,
    error,
    loadInsight,
    trackAction,
    clearError
  };
};

export default useAITooltip;