import React, { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle, Sparkles, TrendingUp, DollarSign, FileText, Users, Target, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ToastNotificationProps {
  id: string;
  title: string;
  description?: string;
  amount?: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'achievement' | 'payment';
  icon?: React.ReactNode;
  duration?: number;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
  metadata?: {
    from?: string;
    to?: string;
    progress?: number;
    badge?: string;
  };
}

const ToastNotification: React.FC<ToastNotificationProps> = ({
  id,
  title,
  description,
  amount,
  type = 'info',
  icon,
  duration = 5000,
  onClose,
  action,
  metadata
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // Animate in
    setTimeout(() => setIsVisible(true), 10);

    // Progress animation
    if (duration > 0 && !isHovered) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev <= 0) {
            clearInterval(interval);
            return 0;
          }
          return prev - (100 / (duration / 100));
        });
      }, 100);

      // Auto dismiss
      const timer = setTimeout(() => {
        if (!isHovered) {
          handleClose();
        }
      }, duration);

      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
  }, [duration, isHovered]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  const typeConfig = {
    success: {
      icon: <CheckCircle className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-emerald-400 to-green-600',
      borderColor: 'border-emerald-500/40',
      glowColor: 'shadow-emerald-500/30',
      titleColor: 'text-emerald-400',
      bgGradient: 'from-emerald-500/20 to-green-500/20',
      progressBg: 'bg-gradient-to-r from-emerald-400 to-green-500'
    },
    error: {
      icon: <X className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-rose-400 to-red-600',
      borderColor: 'border-rose-500/40',
      glowColor: 'shadow-rose-500/30',
      titleColor: 'text-rose-400',
      bgGradient: 'from-rose-500/20 to-red-500/20',
      progressBg: 'bg-gradient-to-r from-rose-400 to-red-500'
    },
    warning: {
      icon: <AlertTriangle className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-600',
      borderColor: 'border-amber-500/40',
      glowColor: 'shadow-amber-500/30',
      titleColor: 'text-amber-400',
      bgGradient: 'from-amber-500/20 to-orange-500/20',
      progressBg: 'bg-gradient-to-r from-amber-400 to-orange-500'
    },
    info: {
      icon: <Info className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-sky-400 to-blue-600',
      borderColor: 'border-sky-500/40',
      glowColor: 'shadow-sky-500/30',
      titleColor: 'text-sky-400',
      bgGradient: 'from-sky-500/20 to-blue-500/20',
      progressBg: 'bg-gradient-to-r from-sky-400 to-blue-500'
    },
    achievement: {
      icon: <Award className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-blue-600 to-red-600',
      borderColor: 'border-blue-600/40',
      glowColor: 'shadow-blue-600/30',
      titleColor: 'text-blue-600',
      bgGradient: 'from-blue-600/20 to-red-600/20',
      progressBg: 'bg-gradient-to-r from-blue-600 to-red-600'
    },
    payment: {
      icon: <DollarSign className="w-5 h-5" />,
      iconBg: 'bg-gradient-to-br from-cyan-400 to-teal-600',
      borderColor: 'border-cyan-500/40',
      glowColor: 'shadow-cyan-500/30',
      titleColor: 'text-cyan-400',
      bgGradient: 'from-cyan-500/20 to-teal-500/20',
      progressBg: 'bg-gradient-to-r from-cyan-400 to-teal-500'
    }
  };

  const config = typeConfig[type];

  return (
    <div
      className={cn(
        "relative w-[420px] transition-all duration-500",
        "transform",
        isVisible && !isExiting ? "translate-x-0 opacity-100 scale-100" : "translate-x-full opacity-0 scale-95",
        isExiting && "translate-x-full scale-95",
        isHovered && "scale-[1.02]"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Enhanced Glow Effect */}
      <div className={cn(
        "absolute -inset-4 rounded-2xl blur-3xl transition-all duration-700",
        config.iconBg,
        isHovered ? "opacity-50 scale-110" : "opacity-20 scale-100"
      )} />
      
      {/* Animated Border Effect */}
      <div className={cn(
        "absolute -inset-[2px] rounded-2xl bg-gradient-to-r opacity-0 transition-opacity duration-500",
        type === 'success' ? "from-emerald-500 via-green-500 to-emerald-500" :
        type === 'error' ? "from-red-500 via-rose-500 to-red-500" :
        type === 'info' ? "from-blue-600 via-blue-500 to-blue-600" :
        "from-blue-600 via-red-600 to-blue-600",
        isHovered && "opacity-100 animate-gradient-x"
      )} />
      
      {/* Main Container */}
      <div className={cn(
        "relative bg-black backdrop-blur-3xl border-2 rounded-2xl overflow-hidden",
        config.borderColor,
        "shadow-2xl transform transition-all duration-500",
        isHovered && "shadow-[0_20px_70px_-15px_rgba(0,0,0,0.5)] border-white/20"
      )}>
        {/* Animated Background Gradient */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br transition-opacity duration-500",
          config.bgGradient,
          isHovered ? "opacity-30" : "opacity-15"
        )} />
        
        {/* Sparkle Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-4 right-8 w-1 h-1 bg-white rounded-full animate-ping" />
          <div className="absolute bottom-8 left-16 w-1 h-1 bg-white/60 rounded-full animate-ping animation-delay-200" />
          <div className="absolute top-12 left-32 w-1 h-1 bg-white/40 rounded-full animate-ping animation-delay-400" />
        </div>
        
        {/* Content */}
        <div className="relative p-6">
          <div className="flex items-start space-x-4">
            {/* Enhanced Icon */}
            <div className="relative">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-2xl",
                "transform transition-all duration-500",
                config.iconBg,
                isHovered && "scale-110 rotate-3"
              )}>
                {icon || config.icon}
              </div>
              <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-yellow-400 animate-pulse" />
              {type === 'achievement' && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
              )}
            </div>
            
            {/* Text Content */}
            <div className="flex-1 min-w-0">
              {/* Header Section */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className={cn(
                    "font-bold text-lg leading-tight transition-colors duration-300",
                    config.titleColor,
                    isHovered && "text-white"
                  )}>
                    {title}
                  </h3>
                  {metadata?.badge && (
                    <span className={cn(
                      "inline-flex mt-1 px-2 py-0.5 text-xs font-medium rounded-full",
                      "bg-gradient-to-r",
                      config.bgGradient,
                      "text-white border",
                      config.borderColor
                    )}>
                      {metadata.badge}
                    </span>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className={cn(
                    "ml-3 p-1.5 rounded-lg transition-all duration-300",
                    "text-gray-500 hover:text-white",
                    "hover:bg-white/10 hover:scale-110"
                  )}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              {/* Description */}
              {description && (
                <p className="text-sm text-gray-300 leading-relaxed mb-3">
                  {description}
                </p>
              )}
              
              {/* Enhanced Amount Display */}
              {amount && (
                <div className={cn(
                  "mt-4 p-4 rounded-xl bg-gradient-to-r",
                  config.bgGradient,
                  "border",
                  config.borderColor,
                  "transform transition-all duration-500",
                  isHovered && "scale-[1.02]"
                )}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        config.iconBg,
                        "shadow-lg"
                      )}>
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider">Amount</p>
                        <p className="text-3xl font-bold text-white">{amount}</p>
                      </div>
                    </div>
                    {type === 'payment' && (
                      <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-400">Processing</span>
                        <div className="flex space-x-1 mt-1">
                          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
                          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse animation-delay-200" />
                          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse animation-delay-400" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Enhanced Metadata */}
              {metadata && (metadata.from || metadata.to) && (
                <div className="mt-4 p-3 bg-white/5 rounded-lg space-y-2">
                  {metadata.from && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Users className={cn("w-4 h-4", config.titleColor)} />
                      <span className="text-gray-400">From:</span>
                      <span className="text-white font-medium">{metadata.from}</span>
                    </div>
                  )}
                  {metadata.to && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Target className={cn("w-4 h-4", config.titleColor)} />
                      <span className="text-gray-400">To:</span>
                      <span className="text-white font-medium">{metadata.to}</span>
                    </div>
                  )}
                </div>
              )}
              
              {/* Enhanced Progress */}
              {metadata?.progress !== undefined && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-400">Progress</span>
                    <span className={cn("font-medium", config.titleColor)}>{metadata.progress}%</span>
                  </div>
                  <div className="relative h-3 bg-gray-800/50 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "absolute inset-y-0 left-0 rounded-full transition-all duration-1000",
                        config.progressBg,
                        "shadow-lg"
                      )}
                      style={{ width: `${metadata.progress}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                    </div>
                  </div>
                </div>
              )}
              
              {/* Enhanced Action Button */}
              {action && (
                <button
                  onClick={action.onClick}
                  className={cn(
                    "mt-4 px-4 py-2 text-sm font-medium rounded-lg",
                    "bg-gradient-to-r",
                    config.bgGradient,
                    "text-white border",
                    config.borderColor,
                    "transform transition-all duration-300",
                    "hover:scale-105 hover:shadow-lg",
                    "active:scale-95"
                  )}
                >
                  {action.label}
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Enhanced Progress Bar */}
        <div className="relative h-1 bg-gray-900/50">
          <div 
            className={cn(
              "absolute inset-y-0 left-0 transition-all duration-100",
              config.progressBg,
              "shadow-lg"
            )}
            style={{ 
              width: `${progress}%`,
              transition: isHovered ? 'none' : 'width 100ms linear'
            }}
          >
            <div className="absolute inset-0 bg-white/30 animate-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToastNotification;