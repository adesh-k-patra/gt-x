import { Wallet, TrendingUp, Users, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

interface QuickStatsProps {
  user?: User;
}

export default function QuickStats({ user }: QuickStatsProps) {
  const stats = [
    {
      title: "Wallet Balance",
      value: `$${user?.balance || "0.00"}`,
      icon: Wallet,
      color: "neon-green",
      bgColor: "bg-green-500/20",
    },
    {
      title: "Monthly Revenue",
      value: "$12,450",
      icon: TrendingUp,
      color: "neon-blue",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Active Players",
      value: "8,921",
      icon: Users,
      color: "neon-purple",
      bgColor: "bg-blue-700/20",
    },
    {
      title: "Pending Payouts",
      value: "$3,240",
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-game-card border border-gray-700 rounded-xl p-6 hover:border-neon-green transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">{stat.title}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
              <stat.icon className={`${stat.color} text-xl w-6 h-6`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
