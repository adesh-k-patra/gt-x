import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Info,
  ChevronRight,
  RefreshCw,
  Brain,
  Target,
  Award,
  DollarSign,
  Clock,
  Users,
  Activity,
  Lightbulb,
  Zap,
  Star,
  Eye,
  MessageSquare
} from "lucide-react";
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

interface AIWidgetProps {
  title: string;
  type: "insight" | "prediction" | "recommendation" | "alert" | "opportunity";
  priority?: "high" | "medium" | "low";
  icon?: React.ComponentType<any>;
  data?: any;
  onAction?: () => void;
  actionLabel?: string;
  refreshable?: boolean;
  expandable?: boolean;
  className?: string;
}

export function AIWidget({
  title,
  type,
  priority = "medium",
  icon: Icon = Sparkles,
  data,
  onAction,
  actionLabel = "View Details",
  refreshable = true,
  expandable = true,
  className
}: AIWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const typeStyles = {
    insight: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      icon: "text-purple-400",
      badge: "bg-purple-500/20 text-purple-300"
    },
    prediction: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      icon: "text-blue-400",
      badge: "bg-blue-500/20 text-blue-300"
    },
    recommendation: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      icon: "text-emerald-400",
      badge: "bg-emerald-500/20 text-emerald-300"
    },
    alert: {
      bg: "bg-red-500/10",
      border: "border-red-500/30",
      icon: "text-red-400",
      badge: "bg-red-500/20 text-red-300"
    },
    opportunity: {
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
      icon: "text-yellow-400",
      badge: "bg-yellow-500/20 text-yellow-300"
    }
  };

  const priorityIcons = {
    high: <AlertTriangle className="w-4 h-4" />,
    medium: <Info className="w-4 h-4" />,
    low: <CheckCircle className="w-4 h-4" />
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate AI data refresh
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const style = typeStyles[type];

  return (
    <Card className={cn(
      "glass-panel overflow-hidden transition-all duration-300",
      isExpanded ? "h-auto" : "h-fit",
      className
    )}>
      <CardHeader className={cn("p-4 border-b", style.border)}>
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className={cn("p-2 rounded-lg", style.bg)}>
              <Icon className={cn("w-5 h-5", style.icon)} />
            </div>
            <div className="flex-1">
              <CardTitle className="text-base font-medium text-white flex items-center gap-2">
                {title}
                <Badge className={cn("text-xs", style.badge)}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Badge>
              </CardTitle>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {priority && (
              <Badge 
                variant={priority === "high" ? "destructive" : "secondary"}
                className="text-xs"
              >
                {priorityIcons[priority]}
                <span className="ml-1">{priority}</span>
              </Badge>
            )}
            
            {refreshable && (
              <Button
                size="sm"
                variant="ghost"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="h-8 w-8 p-0"
              >
                <RefreshCw className={cn(
                  "w-4 h-4",
                  isRefreshing && "animate-spin"
                )} />
              </Button>
            )}
            
            {expandable && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsExpanded(!isExpanded)}
                className="h-8 w-8 p-0"
              >
                <ChevronRight className={cn(
                  "w-4 h-4 transition-transform",
                  isExpanded && "rotate-90"
                )} />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        {data?.summary && (
          <p className="text-sm text-secondary mb-3">{data.summary}</p>
        )}
        
        {data?.metrics && (
          <div className="grid grid-cols-2 gap-3 mb-3">
            {data.metrics.map((metric: any, index: number) => (
              <div key={index} className="space-y-1">
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <p className="text-lg font-semibold text-white flex items-center">
                  {metric.value}
                  {metric.trend && (
                    <span className={cn(
                      "ml-2 text-xs flex items-center",
                      metric.trend > 0 ? "text-green-400" : "text-red-400"
                    )}>
                      {metric.trend > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {Math.abs(metric.trend)}%
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        )}
        
        {data?.chart && (
          <div className="h-24 mb-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.chart}>
                <defs>
                  <linearGradient id={`gradient-${type}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={style.icon.replace('text-', '#').replace('-400', '')} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={style.icon.replace('text-', '#').replace('-400', '')} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                    border: 'none',
                    borderRadius: '8px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={style.icon.replace('text-', '#').replace('-400', '')}
                  fillOpacity={1}
                  fill={`url(#gradient-${type})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
        
        {isExpanded && data?.details && (
          <div className="mt-4 pt-4 border-t border-accent-red/20 space-y-3">
            {data.details.map((detail: any, index: number) => (
              <div key={index} className="flex items-start space-x-2">
                <div className={cn("p-1 rounded", style.bg)}>
                  <detail.icon className={cn("w-3 h-3", style.icon)} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white font-medium">{detail.title}</p>
                  <p className="text-xs text-secondary">{detail.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {onAction && (
          <Button
            size="sm"
            variant={type === "alert" ? "destructive" : "default"}
            onClick={onAction}
            className="w-full mt-3"
          >
            <Zap className="w-4 h-4 mr-2" />
            {actionLabel}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

// Specialized AI Widget Components
export function AIInsightWidget({ data, ...props }: Omit<AIWidgetProps, 'type'>) {
  return <AIWidget type="insight" icon={Brain} {...props} data={data} />;
}

export function AIPredictionWidget({ data, ...props }: Omit<AIWidgetProps, 'type'>) {
  return <AIWidget type="prediction" icon={Activity} {...props} data={data} />;
}

export function AIRecommendationWidget({ data, ...props }: Omit<AIWidgetProps, 'type'>) {
  return <AIWidget type="recommendation" icon={Lightbulb} {...props} data={data} />;
}

export function AIAlertWidget({ data, ...props }: Omit<AIWidgetProps, 'type'>) {
  return <AIWidget type="alert" icon={AlertTriangle} {...props} data={data} />;
}

export function AIOpportunityWidget({ data, ...props }: Omit<AIWidgetProps, 'type'>) {
  return <AIWidget type="opportunity" icon={Star} {...props} data={data} />;
}