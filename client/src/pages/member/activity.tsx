import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ActivityDetailsModal from "@/components/modals/activity-details-modal";
import { 
  Activity, 
  Clock, 
  Calendar, 
  Search, 
  Filter, 
  CheckCircle,
  FileText,
  DollarSign,
  User,
  Settings,
  Trophy,
  Target,
  Zap,
  Bell
} from "lucide-react";

interface ActivityLog {
  id: number;
  type: "login" | "payment" | "invoice" | "profile" | "attendance" | "achievement" | "system";
  title: string;
  description: string;
  timestamp: string;
  metadata?: {
    amount?: number;
    status?: string;
    details?: string;
  };
}

export default function MemberActivity() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateRange, setDateRange] = useState("week");
  const [selectedActivity, setSelectedActivity] = useState<ActivityLog | null>(null);

  const activities: ActivityLog[] = [
    {
      id: 1,
      type: "payment",
      title: "Payment Received",
      description: "Monthly salary payment processed successfully",
      timestamp: "2024-06-30T14:30:00Z",
      metadata: {
        amount: 3200.00,
        status: "completed"
      }
    },
    {
      id: 2,
      type: "achievement",
      title: "Performance Milestone",
      description: "Achieved 95% attendance rate for Q2 2024",
      timestamp: "2024-06-30T10:15:00Z",
      metadata: {
        details: "Attendance Excellence Award"
      }
    },
    {
      id: 3,
      type: "invoice",
      title: "Invoice Submitted",
      description: "Coaching sessions invoice submitted for approval",
      timestamp: "2024-06-28T16:45:00Z",
      metadata: {
        amount: 800.00,
        status: "pending"
      }
    },
    {
      id: 4,
      type: "attendance",
      title: "Check-in Recorded",
      description: "Daily check-in at team practice facility",
      timestamp: "2024-06-28T09:00:00Z"
    },
    {
      id: 5,
      type: "payment",
      title: "Bonus Payment",
      description: "Tournament performance bonus received",
      timestamp: "2024-06-25T11:20:00Z",
      metadata: {
        amount: 1200.00,
        status: "completed"
      }
    },
    {
      id: 6,
      type: "profile",
      title: "Profile Updated",
      description: "Updated gaming achievements and bio information",
      timestamp: "2024-06-24T15:30:00Z"
    },
    {
      id: 7,
      type: "login",
      title: "Account Access",
      description: "Logged in from new device (Chrome on Windows)",
      timestamp: "2024-06-24T08:45:00Z"
    },
    {
      id: 8,
      type: "system",
      title: "Security Update",
      description: "Two-factor authentication enabled for account",
      timestamp: "2024-06-23T13:15:00Z"
    },
    {
      id: 9,
      type: "achievement",
      title: "Tournament Victory",
      description: "First place in VCT Regional Championship",
      timestamp: "2024-06-22T19:30:00Z",
      metadata: {
        details: "Team Victory - Individual MVP Award"
      }
    },
    {
      id: 10,
      type: "invoice",
      title: "Invoice Approved",
      description: "Equipment reimbursement invoice approved for payment",
      timestamp: "2024-06-20T14:20:00Z",
      metadata: {
        amount: 450.00,
        status: "approved"
      }
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <DollarSign className="w-5 h-5 text-green-400" />;
      case "invoice":
        return <FileText className="w-5 h-5 text-blue-400" />;
      case "attendance":
        return <Clock className="w-5 h-5 text-blue-400" />;
      case "profile":
        return <User className="w-5 h-5 text-orange-400" />;
      case "achievement":
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case "system":
        return <Settings className="w-5 h-5 text-gray-400" />;
      case "login":
        return <CheckCircle className="w-5 h-5 text-blue-400" />;
      default:
        return <Activity className="w-5 h-5 text-white" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "payment":
        return "bg-green-500/20 border-green-500/30";
      case "invoice":
        return "bg-blue-500/20 border-blue-500/30";
      case "attendance":
        return "bg-blue-500/20 border-blue-500/30";
      case "profile":
        return "bg-orange-500/20 border-orange-500/30";
      case "achievement":
        return "bg-yellow-500/20 border-yellow-500/30";
      case "system":
        return "bg-gray-500/20 border-gray-500/30";
      case "login":
        return "bg-blue-500/20 border-blue-500/30";
      default:
        return "bg-white/10 border-white/20";
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return time.toLocaleDateString();
  };

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || activity.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const stats = {
    totalActivities: activities.length,
    thisWeek: activities.filter(a => {
      const activityDate = new Date(a.timestamp);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return activityDate >= weekAgo;
    }).length,
    payments: activities.filter(a => a.type === "payment").length,
    achievements: activities.filter(a => a.type === "achievement").length
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Activity Feed</h1>
            <p className="text-white/80 mt-2">Track all your account activities and achievements</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Button variant="secondary">
              <Filter className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card-glass">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Activities</p>
                <p className="text-2xl font-bold text-white">{stats.totalActivities}</p>
              </div>
              <Activity className="w-8 h-8 text-white/60" />
            </div>
          </div>
          <div className="card-glass">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">This Week</p>
                <p className="text-2xl font-bold text-blue-400">{stats.thisWeek}</p>
              </div>
              <Zap className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="card-glass">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Payments</p>
                <p className="text-2xl font-bold text-green-400">{stats.payments}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <div className="card-glass">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Achievements</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.achievements}</p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card-glass">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-glass pl-10 w-full"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="input-glass"
              >
                <option value="all">All Types</option>
                <option value="payment">Payments</option>
                <option value="invoice">Invoices</option>
                <option value="attendance">Attendance</option>
                <option value="achievement">Achievements</option>
                <option value="profile">Profile</option>
                <option value="system">System</option>
                <option value="login">Login</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input-glass"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="all">All Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="card-glass">
          <div className="space-y-0">
            {filteredActivities.map((activity, index) => (
              <div key={activity.id} className={`relative p-6 ${index < filteredActivities.length - 1 ? 'border-b border-white/10' : ''}`}>
                {/* Timeline line */}
                {index < filteredActivities.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-6 bg-white/20"></div>
                )}
                
                <div className="flex items-start gap-4">
                  {/* Activity icon */}
                  <div className={`w-12 h-12 rounded-lg ${getActivityColor(activity.type)} border flex items-center justify-center flex-shrink-0`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  
                  {/* Activity content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 
                        className="text-lg font-semibold text-white cursor-pointer hover:text-red-400 transition-colors"
                        onClick={() => setSelectedActivity(activity)}
                      >
                        {activity.title}
                      </h3>
                      <span className="text-sm text-white/60">{formatTimeAgo(activity.timestamp)}</span>
                    </div>
                    <p className="text-white/70 mb-2">{activity.description}</p>
                    
                    {/* Metadata */}
                    {activity.metadata && (
                      <div className="flex items-center gap-4 text-sm">
                        {activity.metadata.amount && (
                          <span className="text-green-400 font-semibold">
                            ${activity.metadata.amount.toLocaleString()}
                          </span>
                        )}
                        {activity.metadata.status && (
                          <Badge className={`${
                            activity.metadata.status === "completed" ? "bg-green-500/20 text-green-400 border-green-500/30" :
                            activity.metadata.status === "pending" ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" :
                            activity.metadata.status === "approved" ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                            "bg-gray-500/20 text-gray-400 border-gray-500/30"
                          } border`}>
                            {activity.metadata.status}
                          </Badge>
                        )}
                        {activity.metadata.details && (
                          <span className="text-white/60">{activity.metadata.details}</span>
                        )}
                      </div>
                    )}
                    
                    {/* Timestamp */}
                    <div className="flex items-center gap-1 text-xs text-white/40 mt-2">
                      <Calendar className="w-3 h-3" />
                      {new Date(activity.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Details Modal */}
        {selectedActivity && (
          <ActivityDetailsModal
            activity={selectedActivity}
            onClose={() => setSelectedActivity(null)}
          />
        )}
      </div>
    </MemberLayout>
  );
}