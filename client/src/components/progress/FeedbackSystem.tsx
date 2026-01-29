import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  AlertCircle, 
  Info, 
  X, 
  Bell, 
  Star, 
  TrendingUp, 
  Award, 
  Target,
  Zap,
  Heart,
  ThumbsUp,
  MessageCircle,
  Gift
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AnimatedProgressBar } from './ProgressSystem';
import { cn } from '@/lib/utils';

// Feedback Types
export type FeedbackType = 'success' | 'error' | 'warning' | 'info' | 'achievement' | 'milestone' | 'engagement' | 'celebration';

export interface FeedbackMessage {
  id: string;
  type: FeedbackType;
  title: string;
  message: string;
  description?: string;
  icon?: React.ComponentType<any>;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
  persistent?: boolean;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  metadata?: Record<string, any>;
  timestamp: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress?: {
    current: number;
    total: number;
  };
  unlocked: boolean;
  unlockedAt?: number;
  category: string;
  points: number;
}

export interface FeedbackContextValue {
  messages: FeedbackMessage[];
  achievements: Achievement[];
  totalPoints: number;
  addMessage: (message: Omit<FeedbackMessage, 'id' | 'timestamp'>) => string;
  removeMessage: (id: string) => void;
  clearMessages: () => void;
  unlockAchievement: (achievementId: string) => void;
  addPoints: (points: number, reason?: string) => void;
  celebrateSuccess: (title: string, description?: string) => void;
  showMilestone: (title: string, progress: number, total: number) => void;
  showEngagement: (message: string, type?: 'tip' | 'encouragement' | 'guidance') => void;
  getMessagesByType: (type: FeedbackType) => FeedbackMessage[];
  getAchievementsByCategory: (category: string) => Achievement[];
}

// Feedback Context
const FeedbackContext = createContext<FeedbackContextValue | undefined>(undefined);

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error('useFeedback must be used within a FeedbackProvider');
  }
  return context;
}

// Feedback Provider
export function FeedbackProvider({ 
  children,
  maxMessages = 10,
  defaultDuration = 5000,
  persistAchievements = true
}: { 
  children: ReactNode;
  maxMessages?: number;
  defaultDuration?: number;
  persistAchievements?: boolean;
}) {
  const [messages, setMessages] = useState<FeedbackMessage[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [totalPoints, setTotalPoints] = useState(0);

  // Load persisted achievements
  useEffect(() => {
    if (persistAchievements) {
      try {
        const saved = localStorage.getItem('user-achievements');
        const savedPoints = localStorage.getItem('user-points');
        
        if (saved) {
          setAchievements(JSON.parse(saved));
        }
        if (savedPoints) {
          setTotalPoints(parseInt(savedPoints, 10));
        }
      } catch (error) {
        console.error('Failed to load achievements:', error);
      }
    }
  }, [persistAchievements]);

  // Persist achievements
  useEffect(() => {
    if (persistAchievements) {
      localStorage.setItem('user-achievements', JSON.stringify(achievements));
      localStorage.setItem('user-points', totalPoints.toString());
    }
  }, [achievements, totalPoints, persistAchievements]);

  const addMessage = useCallback((message: Omit<FeedbackMessage, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const timestamp = Date.now();
    
    const newMessage: FeedbackMessage = {
      ...message,
      id,
      timestamp,
      duration: message.duration ?? defaultDuration
    };

    setMessages(prev => {
      const updated = [newMessage, ...prev];
      
      // Sort by priority and timestamp
      const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
      const sorted = updated.sort((a, b) => {
        const aPriority = priorityOrder[a.priority || 'medium'];
        const bPriority = priorityOrder[b.priority || 'medium'];
        
        if (aPriority !== bPriority) {
          return bPriority - aPriority;
        }
        
        return b.timestamp - a.timestamp;
      });
      
      // Limit messages
      return sorted.slice(0, maxMessages);
    });

    // Auto-remove non-persistent messages
    if (!message.persistent && message.duration !== 0) {
      setTimeout(() => {
        removeMessage(id);
      }, message.duration || defaultDuration);
    }

    return id;
  }, [defaultDuration, maxMessages]);

  const removeMessage = useCallback((id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const unlockAchievement = useCallback((achievementId: string) => {
    setAchievements(prev => 
      prev.map(achievement => 
        achievement.id === achievementId 
          ? { ...achievement, unlocked: true, unlockedAt: Date.now() }
          : achievement
      )
    );

    // Show achievement notification
    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement) {
      addMessage({
        type: 'achievement',
        title: 'Achievement Unlocked!',
        message: achievement.title,
        description: achievement.description,
        icon: Award,
        duration: 8000,
        priority: 'high'
      });

      addPoints(achievement.points, `Achievement: ${achievement.title}`);
    }
  }, [achievements, addMessage]);

  const addPoints = useCallback((points: number, reason?: string) => {
    setTotalPoints(prev => prev + points);
    
    if (reason && points > 0) {
      addMessage({
        type: 'success',
        title: `+${points} Points`,
        message: reason,
        icon: Star,
        duration: 3000
      });
    }
  }, [addMessage]);

  const celebrateSuccess = useCallback((title: string, description?: string) => {
    addMessage({
      type: 'celebration',
      title,
      message: description || 'Great job!',
      icon: Gift,
      duration: 6000,
      priority: 'high'
    });
  }, [addMessage]);

  const showMilestone = useCallback((title: string, progress: number, total: number) => {
    addMessage({
      type: 'milestone',
      title: 'Milestone Reached!',
      message: title,
      description: `Progress: ${progress}/${total}`,
      icon: Target,
      duration: 5000,
      metadata: { progress, total }
    });
  }, [addMessage]);

  const showEngagement = useCallback((message: string, type: 'tip' | 'encouragement' | 'guidance' = 'tip') => {
    const icons = {
      tip: Info,
      encouragement: Heart,
      guidance: MessageCircle
    };

    const titles = {
      tip: 'Pro Tip',
      encouragement: 'Keep Going!',
      guidance: 'Guidance'
    };

    addMessage({
      type: 'engagement',
      title: titles[type],
      message,
      icon: icons[type],
      duration: 4000
    });
  }, [addMessage]);

  const getMessagesByType = useCallback((type: FeedbackType) => {
    return messages.filter(m => m.type === type);
  }, [messages]);

  const getAchievementsByCategory = useCallback((category: string) => {
    return achievements.filter(a => a.category === category);
  }, [achievements]);

  const value: FeedbackContextValue = {
    messages,
    achievements,
    totalPoints,
    addMessage,
    removeMessage,
    clearMessages,
    unlockAchievement,
    addPoints,
    celebrateSuccess,
    showMilestone,
    showEngagement,
    getMessagesByType,
    getAchievementsByCategory
  };

  return (
    <FeedbackContext.Provider value={value}>
      {children}
      <FeedbackOverlay />
    </FeedbackContext.Provider>
  );
}

// Feedback Overlay Component
function FeedbackOverlay() {
  const { messages } = useFeedback();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm" data-testid="feedback-overlay">
      <AnimatePresence>
        {messages.slice(0, 5).map(message => (
          <FeedbackCard key={message.id} message={message} />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Individual Feedback Card
function FeedbackCard({ message }: { message: FeedbackMessage }) {
  const { removeMessage } = useFeedback();

  const typeStyles = {
    success: {
      bg: 'bg-green-600/20 border-green-400/30',
      text: 'text-green-400',
      icon: CheckCircle
    },
    error: {
      bg: 'bg-red-600/20 border-red-400/30',
      text: 'text-red-400',
      icon: AlertCircle
    },
    warning: {
      bg: 'bg-yellow-600/20 border-yellow-400/30',
      text: 'text-yellow-400',
      icon: AlertCircle
    },
    info: {
      bg: 'bg-blue-600/20 border-blue-400/30',
      text: 'text-blue-400',
      icon: Info
    },
    achievement: {
      bg: 'bg-purple-600/20 border-purple-400/30',
      text: 'text-purple-400',
      icon: Award
    },
    milestone: {
      bg: 'bg-indigo-600/20 border-indigo-400/30',
      text: 'text-indigo-400',
      icon: Target
    },
    engagement: {
      bg: 'bg-cyan-600/20 border-cyan-400/30',
      text: 'text-cyan-400',
      icon: Heart
    },
    celebration: {
      bg: 'bg-pink-600/20 border-pink-400/30',
      text: 'text-pink-400',
      icon: Gift
    }
  };

  const style = typeStyles[message.type];
  const Icon = message.icon || style.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 300, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.95 }}
      className={cn(
        "glass-card border p-4 backdrop-blur-sm",
        style.bg
      )}
      data-testid={`feedback-card-${message.type}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", style.text)} />
        
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium text-sm">
            {message.title}
          </h4>
          <p className="text-white/80 text-sm mt-1">
            {message.message}
          </p>
          
          {message.description && (
            <p className="text-white/60 text-xs mt-1">
              {message.description}
            </p>
          )}

          {/* Progress for milestone messages */}
          {message.type === 'milestone' && message.metadata?.progress !== undefined && (
            <div className="mt-2">
              <AnimatedProgressBar
                value={(message.metadata.progress / message.metadata.total) * 100}
                variant="success"
                className="max-w-none"
              />
            </div>
          )}

          {message.action && (
            <Button
              variant="ghost"
              size="sm"
              className={cn("mt-2 text-xs", style.text)}
              onClick={message.action.onClick}
            >
              {message.action.label}
            </Button>
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-white/60 hover:text-white p-1"
          onClick={() => removeMessage(message.id)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}

// Achievement Showcase Component
export function AchievementShowcase({ 
  category,
  compact = false,
  className 
}: { 
  category?: string;
  compact?: boolean;
  className?: string;
}) {
  const { achievements, getAchievementsByCategory } = useFeedback();

  const displayAchievements = category 
    ? getAchievementsByCategory(category)
    : achievements;

  const rarityColors = {
    common: 'border-gray-400/30 text-gray-400',
    rare: 'border-blue-400/30 text-blue-400',
    epic: 'border-purple-400/30 text-purple-400',
    legendary: 'border-yellow-400/30 text-yellow-400'
  };

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)} data-testid="achievement-compact">
        {displayAchievements.filter(a => a.unlocked).slice(0, 5).map(achievement => (
          <div
            key={achievement.id}
            className={cn(
              "w-8 h-8 rounded-full border-2 flex items-center justify-center",
              rarityColors[achievement.rarity]
            )}
            title={achievement.title}
          >
            <achievement.icon className="w-4 h-4" />
          </div>
        ))}
        {displayAchievements.filter(a => a.unlocked).length > 5 && (
          <Badge variant="outline" className="text-xs">
            +{displayAchievements.filter(a => a.unlocked).length - 5}
          </Badge>
        )}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", className)} data-testid="achievement-showcase">
      {displayAchievements.map(achievement => (
        <Card
          key={achievement.id}
          className={cn(
            "glass-card border transition-all duration-300",
            achievement.unlocked 
              ? rarityColors[achievement.rarity]
              : "border-gray-700/30 opacity-50"
          )}
        >
          <CardContent className="p-4 text-center space-y-2">
            <div className={cn(
              "w-12 h-12 rounded-full border-2 flex items-center justify-center mx-auto",
              achievement.unlocked 
                ? rarityColors[achievement.rarity]
                : "border-gray-600 text-gray-600"
            )}>
              <achievement.icon className="w-6 h-6" />
            </div>
            
            <div>
              <h4 className={cn(
                "font-medium text-sm",
                achievement.unlocked ? "text-white" : "text-gray-400"
              )}>
                {achievement.title}
              </h4>
              <p className="text-white/60 text-xs mt-1">
                {achievement.description}
              </p>
            </div>

            {achievement.progress && !achievement.unlocked && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-white/60">
                  <span>Progress</span>
                  <span>{achievement.progress.current}/{achievement.progress.total}</span>
                </div>
                <Progress 
                  value={(achievement.progress.current / achievement.progress.total) * 100} 
                  className="h-1"
                />
              </div>
            )}

            <div className="flex items-center justify-between text-xs">
              <Badge variant="outline" className="text-xs">
                {achievement.rarity}
              </Badge>
              <span className="text-white/60">
                {achievement.points} pts
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Points Display Component
export function PointsDisplay({ 
  showBreakdown = false,
  className 
}: { 
  showBreakdown?: boolean;
  className?: string;
}) {
  const { totalPoints, achievements } = useFeedback();

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const totalPossiblePoints = achievements.reduce((sum, a) => sum + a.points, 0);

  return (
    <div className={cn("space-y-2", className)} data-testid="points-display">
      <div className="flex items-center gap-2">
        <Star className="w-5 h-5 text-yellow-400" />
        <span className="text-white font-bold text-lg">{totalPoints.toLocaleString()}</span>
        <span className="text-white/60">points</span>
      </div>

      {showBreakdown && (
        <div className="text-sm text-white/60 space-y-1">
          <div>Achievements unlocked: {unlockedAchievements.length}/{achievements.length}</div>
          <div>Points earned: {Math.round((totalPoints / totalPossiblePoints) * 100)}%</div>
        </div>
      )}
    </div>
  );
}

// Quick Feedback Hook
export function useQuickFeedback() {
  const { addMessage, celebrateSuccess, showMilestone, showEngagement } = useFeedback();

  const success = useCallback((message: string, description?: string) => {
    addMessage({
      type: 'success',
      title: 'Success!',
      message,
      description,
      icon: CheckCircle
    });
  }, [addMessage]);

  const error = useCallback((message: string, description?: string) => {
    addMessage({
      type: 'error',
      title: 'Error',
      message,
      description,
      icon: AlertCircle,
      priority: 'high'
    });
  }, [addMessage]);

  const info = useCallback((message: string, description?: string) => {
    addMessage({
      type: 'info',
      title: 'Info',
      message,
      description,
      icon: Info
    });
  }, [addMessage]);

  const tip = useCallback((message: string) => {
    showEngagement(message, 'tip');
  }, [showEngagement]);

  return {
    success,
    error,
    info,
    tip,
    celebrate: celebrateSuccess,
    milestone: showMilestone,
    encourage: (message: string) => showEngagement(message, 'encouragement')
  };
}