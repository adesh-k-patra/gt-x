import { Clock, FileText, UserPlus, DollarSign, Award } from "lucide-react";

interface Activity {
  id: number;
  type: string;
  user: string;
  action: string;
  amount?: number;
  time: string;
  avatar: string;
}

interface TeamActivityFeedProps {
  activities: Activity[];
}

export default function TeamActivityFeed({ activities }: TeamActivityFeedProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "invoice_submitted":
        return FileText;
      case "member_joined":
        return UserPlus;
      case "payroll_processed":
        return DollarSign;
      case "sponsorship_received":
        return Award;
      default:
        return Clock;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "invoice_submitted":
        return "text-accent-purple";
      case "member_joined":
        return "text-primary-blue";
      case "payroll_processed":
        return "text-secondary-green";
      case "sponsorship_received":
        return "text-accent-pink";
      default:
        return "text-secondary";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-secondary-green/20 rounded-lg flex items-center justify-center mr-4">
            <Clock className="w-6 h-6 text-secondary-green" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Team Activity</h3>
            <p className="text-secondary text-sm">Recent updates</p>
          </div>
        </div>
        <button className="text-primary-blue hover:text-blue-300 transition-colors text-sm">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = getActivityIcon(activity.type);
          const color = getActivityColor(activity.type);
          
          return (
            <div
              key={activity.id}
              className="flex items-start space-x-4 p-3 glass rounded-lg hover:bg-primary-blue/5 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0">
                {activity.avatar === "SYS" ? (
                  <div className="w-10 h-10 bg-accent-purple/20 rounded-full flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-primary-blue/20 rounded-full flex items-center justify-center">
                    <span className="text-primary-blue text-sm font-semibold">{activity.avatar}</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="text-white font-medium">{activity.user}</span>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <p className="text-secondary text-sm mt-1">{activity.action}</p>
                {activity.amount && (
                  <p className="text-secondary-green font-semibold text-sm mt-1">
                    {formatCurrency(activity.amount)}
                  </p>
                )}
                <p className="text-muted text-xs mt-2">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-primary-blue/20 text-center">
        <button className="text-primary-blue hover:text-blue-300 transition-colors text-sm">
          Load More Activities
        </button>
      </div>
    </div>
  );
}