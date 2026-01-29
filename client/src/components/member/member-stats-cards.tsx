import { TrendingUp, TrendingDown, DollarSign, Clock, FileText, Target } from "lucide-react";

interface MemberStatsCardsProps {
  stats: {
    monthlyEarnings: number;
    totalEarnings: number;
    hoursThisMonth: number;
    averageHourly: number;
    attendanceRate: number;
    pendingInvoices: number;
  };
}

export default function MemberStatsCards({ stats }: MemberStatsCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      title: "Monthly Earnings",
      value: formatCurrency(stats.monthlyEarnings),
      change: { value: 12.5, positive: true },
      icon: DollarSign,
      color: "text-secondary-green",
      bgColor: "bg-secondary-green/20",
      description: "This month's total"
    },
    {
      title: "Total Earned",
      value: formatCurrency(stats.totalEarnings),
      change: null,
      icon: TrendingUp,
      color: "text-primary-blue",
      bgColor: "bg-primary-blue/20",
      description: "All-time earnings"
    },
    {
      title: "Hours This Month",
      value: stats.hoursThisMonth.toString(),
      change: { value: 8.3, positive: true },
      icon: Clock,
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/20",
      description: `$${stats.averageHourly}/hour avg`
    },
    {
      title: "Attendance Rate",
      value: `${stats.attendanceRate}%`,
      change: { value: 2.1, positive: true },
      icon: Target,
      color: "text-accent-pink",
      bgColor: "bg-accent-pink/20",
      description: "This month"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((card, index) => (
        <div
          key={index}
          className="card-glass hover-lift animate-slide-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <p className="text-secondary text-sm font-medium leading-tight">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1 leading-none stats-value">{card.value}</p>
            </div>
            <div className={`w-14 h-14 ${card.bgColor} flex items-center justify-center neumorphic-inset flex-shrink-0`}>
              <card.icon className={`w-7 h-7 ${card.color}`} />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <p className="text-muted text-xs">{card.description}</p>
            {card.change && (
              <div className={`flex items-center text-xs ${
                card.change.positive ? 'text-secondary-green' : 'text-red-400'
              }`}>
                {card.change.positive ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                <span>{card.change.value}%</span>
              </div>
            )}
          </div>
          
          {stats.pendingInvoices > 0 && card.title === "Monthly Earnings" && (
            <div className="mt-3 pt-3 border-t border-primary-blue/20">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-accent-pink" />
                <span className="text-accent-pink text-xs">
                  {stats.pendingInvoices} pending invoice{stats.pendingInvoices > 1 ? 's' : ''}
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}