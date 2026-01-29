import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Calendar, DollarSign, User, FileText, Clock, Trophy, Settings, MapPin, Monitor, Globe } from "lucide-react";

interface ActivityMetadata {
  amount?: number;
  status?: string;
  details?: string;
  ipAddress?: string;
  device?: string;
  location?: string;
}

interface ActivityDetails {
  id: number;
  type: "payment" | "invoice" | "attendance" | "profile" | "achievement" | "system" | "login";
  title: string;
  description: string;
  timestamp: string;
  metadata?: ActivityMetadata;
}

interface ActivityDetailsModalProps {
  activity: ActivityDetails;
  onClose: () => void;
}

export default function ActivityDetailsModal({ activity, onClose }: ActivityDetailsModalProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <DollarSign className="w-6 h-6" />;
      case "invoice":
        return <FileText className="w-6 h-6" />;
      case "attendance":
        return <Clock className="w-6 h-6" />;
      case "profile":
        return <User className="w-6 h-6" />;
      case "achievement":
        return <Trophy className="w-6 h-6" />;
      case "system":
        return <Settings className="w-6 h-6" />;
      case "login":
        return <User className="w-6 h-6" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "payment":
        return { bg: "bg-green-100", text: "text-green-600", badge: "bg-green-500" };
      case "invoice":
        return { bg: "bg-[#1e3a5f]/10", text: "text-[#1e3a5f]", badge: "bg-[#1e3a5f]" };
      case "attendance":
        return { bg: "bg-gray-100", text: "text-gray-600", badge: "bg-gray-500" };
      case "profile":
        return { bg: "bg-[#1e3a5f]/10", text: "text-[#1e3a5f]", badge: "bg-[#1e3a5f]" };
      case "achievement":
        return { bg: "bg-red-100", text: "text-red-600", badge: "bg-red-500" };
      case "system":
        return { bg: "bg-gray-100", text: "text-gray-600", badge: "bg-gray-500" };
      case "login":
        return { bg: "bg-[#1e3a5f]/10", text: "text-[#1e3a5f]", badge: "bg-[#1e3a5f]" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-600", badge: "bg-gray-500" };
    }
  };

  const formatDateTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString('en-US', { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "approved":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-gray-500 text-white";
      case "failed":
      case "rejected":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const { date, time } = formatDateTime(activity.timestamp);
  const activityColors = getActivityColor(activity.type);

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header Section - Dark Blue Background */}
        <div className="bg-[#1e3a5f] px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 ${activityColors.bg} ${activityColors.text} flex items-center justify-center`}>
                {getActivityIcon(activity.type)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Activity Details</h2>
                <span className={`inline-block px-3 py-1 ${activityColors.badge} text-white text-sm font-medium mt-1 capitalize`}>
                  {activity.type}
                </span>
              </div>
            </div>
            <button 
              className="p-2 bg-white/10 hover:bg-white/20 transition-all duration-200 group"
              onClick={onClose}
            >
              <X className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-88px)]">
          {/* Activity Information */}
          <div className="bg-gray-50 p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{activity.title}</h3>
            <p className="text-gray-600 leading-relaxed">{activity.description}</p>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-[#1e3a5f]/10">
                  <Calendar className="w-5 h-5 text-[#1e3a5f]" />
                </div>
                <span className="text-gray-600 font-medium">Date</span>
              </div>
              <p className="text-gray-900 font-bold text-lg">{date}</p>
            </div>
            
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gray-200">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-600 font-medium">Time</span>
              </div>
              <p className="text-gray-900 font-bold text-lg">{time}</p>
            </div>
          </div>

          {/* Metadata Section */}
          {activity.metadata && (
            <div className="space-y-4">
              {/* Amount */}
              {activity.metadata.amount !== undefined && (
                <div className="bg-[#1e3a5f] p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-300 mb-2">Transaction Amount</h4>
                      <p className="text-3xl font-bold">${activity.metadata.amount.toLocaleString()}</p>
                    </div>
                    <DollarSign className="w-12 h-12 text-white/20" />
                  </div>
                </div>
              )}

              {/* Status */}
              {activity.metadata.status && (
                <div className="bg-gray-50 p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-gray-200">
                      <Clock className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="text-gray-600 font-medium">Current Status</span>
                  </div>
                  <span className={`inline-block px-4 py-2 ${getStatusColor(activity.metadata.status)} font-semibold capitalize`}>
                    {activity.metadata.status}
                  </span>
                </div>
              )}

              {/* Additional Details */}
              {activity.metadata.details && (
                <div className="bg-gray-50 p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#1e3a5f]" />
                    Additional Details
                  </h4>
                  <p className="text-gray-700 leading-relaxed">{activity.metadata.details}</p>
                </div>
              )}

              {/* Technical Information */}
              {(activity.metadata.ipAddress || activity.metadata.device || activity.metadata.location) && (
                <div className="bg-gray-50 p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#1e3a5f]" />
                    Technical Information
                  </h4>
                  <div className="space-y-3">
                    {activity.metadata.device && (
                      <div className="flex items-center justify-between p-4 bg-white border border-gray-200">
                        <div className="flex items-center gap-3">
                          <Monitor className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-600 font-medium">Device</span>
                        </div>
                        <span className="text-gray-900 font-semibold">{activity.metadata.device}</span>
                      </div>
                    )}
                    {activity.metadata.ipAddress && (
                      <div className="flex items-center justify-between p-4 bg-white border border-gray-200">
                        <div className="flex items-center gap-3">
                          <Globe className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-600 font-medium">IP Address</span>
                        </div>
                        <span className="text-gray-900 font-mono">{activity.metadata.ipAddress}</span>
                      </div>
                    )}
                    {activity.metadata.location && (
                      <div className="flex items-center justify-between p-4 bg-white border border-gray-200">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-600 font-medium">Location</span>
                        </div>
                        <span className="text-gray-900 font-semibold">{activity.metadata.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Button */}
          <div className="flex gap-4 pt-6 border-t-2 border-gray-200">
            <button 
              onClick={onClose}
              className="flex-1 bg-[#1e3a5f] text-white font-bold py-4 px-6 hover:bg-[#2d4a6f] transition-all duration-200"
            >
              Close Activity Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}