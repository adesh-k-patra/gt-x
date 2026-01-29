import { Plus, FileText, DollarSign, Clock, Settings, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function QuickActions() {
  const [location, setLocation] = useLocation();
  
  const actions = [
    {
      icon: FileText,
      label: "Create Invoice",
      description: "Submit new invoice",
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/20",
      action: () => setLocation("/member/invoices")
    },
    {
      icon: Clock,
      label: "Log Hours",
      description: "Track work time",
      color: "text-primary-blue",
      bgColor: "bg-primary-blue/20",
      action: () => setLocation("/member/attendance")
    },
    {
      icon: DollarSign,
      label: "Payment Info",
      description: "Update payment method",
      color: "text-secondary-green",
      bgColor: "bg-secondary-green/20",
      action: () => setLocation("/member/settings")
    },
    {
      icon: Send,
      label: "Request Payout",
      description: "Get paid faster",
      color: "text-accent-pink",
      bgColor: "bg-accent-pink/20",
      action: () => setLocation("/member/payout-requests")
    }
  ];

  return (
    <div className="card-glass">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-primary-blue/20 flex items-center justify-center mr-4">
          <Plus className="w-6 h-6 text-primary-blue" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">Quick Actions</h3>
          <p className="text-secondary text-sm">Common tasks</p>
        </div>
      </div>

      <div className="space-y-3">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="ghost"
            onClick={action.action}
            className="glass p-4 h-auto w-full hover:bg-primary-blue/10 transition-all animate-fade-in group"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-center w-full">
              <div className={`w-10 h-10 ${action.bgColor} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <div className="text-left">
                <p className="text-white font-medium">{action.label}</p>
                <p className="text-secondary text-sm">{action.description}</p>
              </div>
            </div>
          </Button>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-primary-blue/20">
        <Button className="btn-secondary w-full">
          <Settings className="w-4 h-4 mr-2" />
          More Options
        </Button>
      </div>
    </div>
  );
}