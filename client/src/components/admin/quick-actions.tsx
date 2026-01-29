import { Plus, DollarSign, Users, FileText, Award, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function QuickActions() {
  const [location, setLocation] = useLocation();
  
  const actions = [
    {
      icon: Plus,
      label: "Add Team Member",
      description: "Invite new player or staff",
      color: "text-primary-blue",
      bgColor: "bg-primary-blue/20",
      action: () => setLocation("/admin/team")
    },
    {
      icon: DollarSign,
      label: "Process Payout",
      description: "Send payment to member",
      color: "text-secondary-green",
      bgColor: "bg-secondary-green/20",
      action: () => setLocation("/admin/payouts")
    },
    {
      icon: FileText,
      label: "Create Invoice",
      description: "Generate new invoice",
      color: "text-accent-purple",
      bgColor: "bg-accent-purple/20",
      action: () => setLocation("/admin/invoices")
    },
    {
      icon: Award,
      label: "Add Sponsorship",
      description: "Log sponsorship funds",
      color: "text-accent-pink",
      bgColor: "bg-accent-pink/20",
      action: () => setLocation("/admin/sponsorships")
    },
    {
      icon: Calendar,
      label: "Schedule Payroll",
      description: "Set up payroll run",
      color: "text-primary-blue",
      bgColor: "bg-primary-blue/20",
      action: () => setLocation("/admin/payroll")
    },
    {
      icon: Send,
      label: "Bulk Payment",
      description: "Pay multiple members",
      color: "text-secondary-green",
      bgColor: "bg-secondary-green/20",
      action: () => setLocation("/admin/payouts")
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

      <div className="grid grid-cols-1 gap-3">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="ghost"
            onClick={action.action}
            className="glass p-4 h-auto hover:bg-primary-blue/10 transition-all animate-fade-in group"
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
        <Button className="btn-primary w-full">
          <Plus className="w-4 h-4 mr-2" />
          More Actions
        </Button>
      </div>
    </div>
  );
}