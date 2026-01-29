import { TrendingUp, TrendingDown, Wallet, Users, DollarSign, Clock } from "lucide-react";
import { ResponsiveGrid, ResponsiveText, useResponsive } from "@/components/responsive";

interface StatsCardsProps {
  stats: {
    totalBalance: number;
    monthlyPayroll: number;
    activeMembers: number;
    pendingPayouts: number;
    monthlyGrowth: number;
    memberGrowth: number;
    payrollGrowth: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const responsive = useResponsive();
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    const isPositive = value >= 0;
    // Touch-optimized icon size for better accessibility
    const iconSize = responsive.isTouchDevice ? 'w-5 h-5' : 'w-4 h-4';
    
    return (
      <div className={`flex items-center ${isPositive ? 'text-secondary-green' : 'text-red-400'}`}>
        {isPositive ? <TrendingUp className={`${iconSize} mr-1`} /> : <TrendingDown className={`${iconSize} mr-1`} />}
        <span>{Math.abs(value)}%</span>
      </div>
    );
  };

  const statCards = [
    {
      title: "Total Balance",
      value: formatCurrency(stats.totalBalance),
      change: formatPercentage(stats.monthlyGrowth),
      icon: Wallet,
      color: "text-primary-blue",
      bgColor: "bg-primary-blue/20",
      description: "Available funds"
    },
    {
      title: "Monthly Payroll",
      value: formatCurrency(stats.monthlyPayroll),
      change: formatPercentage(stats.payrollGrowth),
      icon: DollarSign,
      color: "text-secondary-green",
      bgColor: "bg-secondary-green/20",
      description: "This month's total"
    },
    {
      title: "Active Members",
      value: stats.activeMembers.toString(),
      change: formatPercentage(stats.memberGrowth),
      icon: Users,
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/20",
      description: "Team members"
    },
    {
      title: "Pending Payouts",
      value: formatCurrency(stats.pendingPayouts),
      change: null,
      icon: Clock,
      color: "text-accent-pink",
      bgColor: "bg-accent-pink/20",
      description: "Awaiting approval"
    }
  ];

  return (
    <ResponsiveGrid
      cols={{
        mobile: 1,
        tablet: 2,
        desktop: 4,
        ultrawide: 4
      }}
      gap={{
        mobile: 'gap-4',
        tablet: 'gap-5', 
        desktop: 'gap-6',
        ultrawide: 'gap-8'
      }}
      equalHeight
      className="stats-grid"
      data-testid="stats-cards-grid"
    >
      {statCards.map((card, index) => (
        <div
          key={index}
          className={`
            card-glass hover-lift 
            ${responsive.isReducedMotion ? '' : 'animate-slide-up'}
            ${responsive.isTouchDevice ? 'touch-optimized' : ''}
            ${responsive.isRetina ? 'retina-optimized' : ''}
          `}
          style={{ 
            animationDelay: responsive.isReducedMotion ? '0s' : `${index * 0.1}s`,
          }}
          data-testid={`stats-card-${index}`}
        >
          <div className="flex items-center justify-between mb-fluid-3">
            <div className="flex-1">
              <ResponsiveText
                as="p"
                size="sm"
                responsiveSize={{
                  mobile: 'sm',
                  tablet: 'sm',
                  desktop: 'sm',
                  ultrawide: 'base'
                }}
                weight="medium"
                color="secondary"
                className="leading-tight"
                data-testid={`stats-card-title-${index}`}
              >
                {card.title}
              </ResponsiveText>
              
              <ResponsiveText
                as="p"
                size="3xl"
                responsiveSize={{
                  mobile: '2xl',
                  tablet: '3xl',
                  desktop: '3xl', 
                  ultrawide: '4xl'
                }}
                weight="bold"
                color="white"
                className="mt-1 leading-none stats-value"
                fluid
                data-testid={`stats-card-value-${index}`}
              >
                {card.value}
              </ResponsiveText>
            </div>
            
            <div className={`
              ${responsive.isTouchDevice ? 'w-16 h-16' : 'w-14 h-14'} 
              ${card.bgColor} 
              flex items-center justify-center neumorphic-inset flex-shrink-0
              ${responsive.isTouchDevice ? 'rounded-2xl' : 'rounded-xl'}
            `}>
              <card.icon className={`
                ${responsive.isTouchDevice ? 'w-8 h-8' : 'w-7 h-7'} 
                ${card.color}
              `} />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <ResponsiveText
              as="p"
              size="xs"
              responsiveSize={{
                mobile: 'xs',
                tablet: 'xs',
                desktop: 'xs',
                ultrawide: 'sm'
              }}
              color="muted"
              className="leading-tight"
              data-testid={`stats-card-description-${index}`}
            >
              {card.description}
            </ResponsiveText>
            
            {card.change && (
              <div className={`
                ${responsive.isTouchDevice ? 'text-sm' : 'text-xs'} 
                leading-tight flex-shrink-0 
                ${responsive.isTouchDevice ? 'ml-3' : 'ml-2'}
              `}>
                {card.change}
              </div>
            )}
          </div>
        </div>
      ))}
    </ResponsiveGrid>
  );
}