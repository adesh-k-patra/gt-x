import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Send, 
  Clock, 
  TrendingUp,
  Users,
  ArrowUpRight,
  Timer,
  ChevronRight
} from "lucide-react";
import { useLocation } from "wouter";

interface PayoutWidgetProps {
  className?: string;
}

export function PayoutWidget({ className }: PayoutWidgetProps) {
  const [, navigate] = useLocation();
  
  const pendingPayouts = [
    { id: 1, name: "Alex Chen", amount: 3200, type: "salary", due: "Today" },
    { id: 2, name: "Sarah Kim", amount: 2800, type: "contract", due: "Tomorrow" },
    { id: 3, name: "Mike Johnson", amount: 1500, type: "bonus", due: "In 2 days" }
  ];

  const stats = {
    totalPending: 7500,
    processed: 45200,
    avgTime: "1.8",
    teamMembers: 48
  };

  return (
    <Card className={`glass-strong border border-white/10 ${className} hover:border-red-500/30 transition-all duration-300`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Smart Payouts</h3>
              <p className="text-white/60 text-sm">Instant salary & contract payments</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white/60 hover:text-red-400"
            onClick={() => navigate("/admin/payouts")}
          >
            View All
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-3 bg-white/5 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span className="text-xs text-green-400">-15%</span>
            </div>
            <p className="text-2xl font-bold text-white">${stats.totalPending.toLocaleString()}</p>
            <p className="text-xs text-white/60">Pending Payouts</p>
          </div>
          
          <div className="p-3 bg-white/5 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <Timer className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-green-400">Fast</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.avgTime} min</p>
            <p className="text-xs text-white/60">Avg Processing</p>
          </div>
        </div>

        {/* Pending Payouts List */}
        <div className="space-y-3 mb-6">
          <p className="text-sm text-white/60 font-medium">Requires Action</p>
          {pendingPayouts.map((payout) => (
            <div 
              key={payout.id}
              className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              onClick={() => navigate("/admin/payouts")}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500/20 to-white/10 border border-white/30 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {payout.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{payout.name}</p>
                  <p className="text-white/40 text-xs">{payout.type} • {payout.due}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">${payout.amount.toLocaleString()}</p>
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                  Pending
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            className="glass border-white/10 hover:border-red-500/50 hover:shadow-glow"
            onClick={() => navigate("/admin/payouts")}
          >
            <Send className="w-4 h-4 mr-2" />
            Process All
          </Button>
          <Button 
            className="btn-primary hover:shadow-glow"
            onClick={() => navigate("/admin/payouts")}
          >
            <Zap className="w-4 h-4 mr-2" />
            New Payout
          </Button>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-white/40" />
            <span className="text-xs text-white/60">{stats.teamMembers} recipients</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-xs text-white/60">
              ${stats.processed.toLocaleString()} processed
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}