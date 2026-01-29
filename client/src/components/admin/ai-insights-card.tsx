import { Brain, AlertTriangle, TrendingUp, Gift, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface AIInsight {
  type: "prediction" | "alert" | "opportunity";
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  action: string;
}

interface AIInsightsCardProps {
  insights: AIInsight[];
}

export default function AIInsightsCard({ insights }: AIInsightsCardProps) {
  const [dismissedInsights, setDismissedInsights] = useState<number[]>([]);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "prediction":
        return TrendingUp;
      case "alert":
        return AlertTriangle;
      case "opportunity":
        return Gift;
      default:
        return Brain;
    }
  };

  const getInsightColor = (type: string, priority: string) => {
    if (priority === "high") return "text-red-400";
    if (type === "prediction") return "text-primary-blue";
    if (type === "alert") return "text-accent-pink";
    if (type === "opportunity") return "text-secondary-green";
    return "text-accent-purple";
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "bg-secondary-green/20 text-secondary-green",
      medium: "bg-accent-pink/20 text-accent-pink",
      high: "bg-red-500/20 text-red-400"
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const handleDismiss = (index: number) => {
    setDismissedInsights([...dismissedInsights, index]);
  };

  const visibleInsights = insights.filter((_, index) => !dismissedInsights.includes(index));

  if (visibleInsights.length === 0) {
    return (
      <div className="card-glass">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-accent-purple/20 rounded-lg flex items-center justify-center mr-4">
            <Brain className="w-6 h-6 text-accent-purple" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">AI Insights</h3>
            <p className="text-secondary text-sm">No new insights available</p>
          </div>
        </div>
        <div className="text-center py-8">
          <Brain className="w-16 h-16 text-muted mx-auto mb-4" />
          <p className="text-secondary">All insights have been reviewed</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-glass">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-accent-purple/20 rounded-lg flex items-center justify-center mr-4">
          <Brain className="w-6 h-6 text-accent-purple animate-glow" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">AI Financial Insights</h3>
          <p className="text-secondary text-sm">Powered by advanced analytics</p>
        </div>
      </div>

      <div className="space-y-4">
        {visibleInsights.map((insight, index) => {
          const Icon = getInsightIcon(insight.type);
          const color = getInsightColor(insight.type, insight.priority);
          
          return (
            <div
              key={index}
              className="glass rounded-lg p-4 hover:bg-primary-blue/5 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${color}`} />
                  <div>
                    <h4 className="text-white font-semibold">{insight.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs ${getPriorityBadge(insight.priority)}`}>
                      {insight.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDismiss(insights.indexOf(insight))}
                  className="text-muted hover:text-red-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <p className="text-secondary text-sm mb-4 leading-relaxed">
                {insight.description}
              </p>
              
              <Button className="btn-secondary text-sm hover-lift">
                {insight.action}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-primary-blue/20">
        <div className="flex items-center justify-between">
          <p className="text-muted text-xs">
            Last updated: {new Date().toLocaleTimeString()}
          </p>
          <Button variant="ghost" className="text-primary-blue hover:text-blue-300 text-sm">
            View All Insights
          </Button>
        </div>
      </div>
    </div>
  );
}