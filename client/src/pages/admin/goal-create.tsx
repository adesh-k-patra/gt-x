import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft,
  ArrowRight,
  Target,
  FileText,
  DollarSign,
  Trophy,
  Calendar,
  Users,
  Plus,
  Trash2,
  Info,
  CheckCircle,
  CreditCard,
  Crown,
  Star,
  Upload,
  Link2,
  Gamepad2,
  Type,
  AlertCircle
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface PerformanceMetric {
  id: string;
  name: string;
  type: string;
  targetValue: number;
  unit: string;
  proofRequired: boolean;
  proofType: string;
  verificationMethod: string;
  gamersTagDataPoint: string;
  allowedFileTypes: string[];
  maxFileSize: number;
  linkFormat: string;
  inputFieldType: string;
}

interface PerformanceBonus {
  id: string;
  type: string;
  amount: number;
  triggerMetric: string;
  description: string;
}

interface PenaltyClause {
  id: string;
  type: string;
  amount: number;
  condition: string;
  description: string;
}

interface FormData {
  goalType: string;
  contractPlan: string;
  title: string;
  description: string;
  assignedTo: number[];
  contractId: string;
  goalPeriod: string;
  startDate: string;
  endDate: string;
  status: string;
  performanceMetrics: PerformanceMetric[];
  overallGoalLogic: string;
  baseCompensation: string;
  currency: string;
  performanceBonuses: PerformanceBonus[];
  nonMonetaryRewards: string;
  penaltyClauses: PenaltyClause[];
}

export default function GoalCreatePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    // Step 0: Goal Type & Plan
    goalType: "",
    contractPlan: "",
    
    // Step 1: Basic Information
    title: "",
    description: "",
    assignedTo: [],
    contractId: "",
    goalPeriod: "",
    startDate: "",
    endDate: "",
    status: "draft",
    
    // Step 2: Performance Metrics & KPIs
    performanceMetrics: [],
    overallGoalLogic: "all", // all, any, custom
    
    // Step 3: Rewards & Benefits
    baseCompensation: "",
    currency: "USD",
    performanceBonuses: [],
    nonMonetaryRewards: "",
    penaltyClauses: [],
    
    // Step 4: Review
  });

  const steps = [
    { id: 0, title: "Goal Type & Plan", description: "Select goal type and billing plan" },
    { id: 1, title: "Basic Information", description: "Define goal details and assignment" },
    { id: 2, title: "Performance Metrics", description: "Set measurable targets and KPIs" },
    { id: 3, title: "Rewards & Benefits", description: "Configure compensation and bonuses" },
    { id: 4, title: "Review & Publish", description: "Review and activate the goal" }
  ];

  const goalTypes = [
    { value: "contract-linked", label: "Contract-Linked Goal", description: "Tied to existing contract" },
    { value: "custom", label: "Custom Organizational Goal", description: "Internal goal not tied to contracts" },
    { value: "sponsorship", label: "Sponsorship Deliverable", description: "Tied to sponsorship deals" },
    { value: "partnership", label: "Partnership Objective", description: "Tied to partnership agreements" },
    { value: "esports-offer", label: "Esports Team Offer Goal", description: "Goals from external team offers" }
  ];

  const contractPlans = [
    {
      value: "normal",
      label: "Normal Plan",
      price: "₹100",
      features: [
        "Standard multi-step creation",
        "Basic document storage",
        "Email reminders",
        "Up to 3 Performance Bonuses",
        "Basic audit logs"
      ],
      limitations: [
        "No e-signature/OTP",
        "No PDF upload",
        "No chat/negotiation",
        "Manual approval only"
      ]
    },
    {
      value: "pro",
      label: "Pro Plan",
      price: "₹500",
      features: [
        "All Normal features",
        "E-signature & OTP workflows",
        "Advanced PDF upload",
        "Real-time chat & negotiation",
        "Unlimited bonuses & KPIs",
        "Advanced clause library",
        "Automated renewal",
        "API access"
      ],
      limitations: []
    }
  ];

  const members = [
    { id: 1, name: "Alex Chen", role: "Pro Player", gtId: "GT001", avatar: "/api/placeholder/32/32" },
    { id: 2, name: "Sarah Kim", role: "Content Creator", gtId: "GT002", avatar: "/api/placeholder/32/32" },
    { id: 3, name: "Marcus Rodriguez", role: "Coach", gtId: "GT003", avatar: "/api/placeholder/32/32" },
    { id: 4, name: "Emily Foster", role: "Social Media Manager", gtId: "GT004", avatar: "/api/placeholder/32/32" }
  ];

  const contracts = [
    { id: "CT-000001", title: "Alex Chen - Main Player Contract", member: "Alex Chen" },
    { id: "CT-000002", title: "Sarah Kim - Content Creator Agreement", member: "Sarah Kim" },
    { id: "CT-000003", title: "Marcus Rodriguez - Coaching Contract", member: "Marcus Rodriguez" }
  ];

  const gamersTagDataPoints = [
    { value: "total_stream_hours", label: "Total Stream Hours (Twitch)", platform: "Twitch" },
    { value: "youtube_subscribers", label: "YouTube Subscriber Count", platform: "YouTube" },
    { value: "tournament_kd_ratio", label: "Tournament K/D Ratio (Valorant)", platform: "Valorant" },
    { value: "ranked_wins", label: "Ranked Match Wins", platform: "Game" },
    { value: "content_views", label: "Total Content Views", platform: "Social" },
    { value: "stream_average_viewers", label: "Average Stream Viewership", platform: "Twitch" }
  ];

  const addPerformanceMetric = () => {
    const newMetric = {
      id: Date.now().toString(),
      name: "",
      type: "numerical",
      targetValue: 0,
      unit: "",
      proofRequired: true,
      proofType: "manual",
      verificationMethod: "manual",
      gamersTagDataPoint: "",
      allowedFileTypes: ["PDF", "JPG", "PNG"],
      maxFileSize: 10,
      linkFormat: "",
      inputFieldType: "number"
    };
    
    setFormData(prev => ({
      ...prev,
      performanceMetrics: [...prev.performanceMetrics, newMetric]
    }));
  };

  const updatePerformanceMetric = (id: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      performanceMetrics: prev.performanceMetrics.map(metric =>
        metric.id === id ? { ...metric, [field]: value } : metric
      )
    }));
  };

  const removePerformanceMetric = (id: string) => {
    setFormData(prev => ({
      ...prev,
      performanceMetrics: prev.performanceMetrics.filter(metric => metric.id !== id)
    }));
  };

  const addPerformanceBonus = () => {
    const newBonus = {
      id: Date.now().toString(),
      type: "flat",
      amount: 0,
      triggerMetric: "",
      description: ""
    };
    
    setFormData(prev => ({
      ...prev,
      performanceBonuses: [...prev.performanceBonuses, newBonus]
    }));
  };

  const addPenaltyClause = () => {
    const newPenalty = {
      id: Date.now().toString(),
      type: "flat",
      amount: 0,
      condition: "",
      description: ""
    };
    
    setFormData(prev => ({
      ...prev,
      penaltyClauses: [...prev.penaltyClauses, newPenalty]
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.goalType && (formData.goalType !== "contract-linked" || formData.contractPlan);
      case 1:
        return formData.title && formData.assignedTo.length > 0 && formData.goalPeriod && formData.startDate;
      case 2:
        return formData.performanceMetrics.length > 0;
      case 3:
        return true; // Rewards are optional
      default:
        return true;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-3">
                Goal Type <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-1 gap-3">
                {goalTypes.map(type => (
                  <div 
                    key={type.value}
                    className={`p-4 border cursor-pointer transition-all ${
                      formData.goalType === type.value 
                        ? 'border-blue-500 bg-blue-500/10' 
                        : 'border-white/20 bg-black/20 hover:border-white/30'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, goalType: type.value }))}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-4 h-4 border-2 mt-1 ${
                        formData.goalType === type.value 
                          ? 'border-blue-500 bg-blue-500' 
                          : 'border-white/30'
                      }`} />
                      <div>
                        <h4 className="text-white font-medium">{type.label}</h4>
                        <p className="text-white/60 text-sm">{type.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {formData.goalType === "contract-linked" && (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-3">
                  Contract Plan <span className="text-red-400">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {contractPlans.map(plan => (
                    <div 
                      key={plan.value}
                      className={`p-6 border cursor-pointer transition-all ${
                        formData.contractPlan === plan.value 
                          ? 'border-blue-500 bg-blue-500/10' 
                          : 'border-white/20 bg-black/20 hover:border-white/30'
                      }`}
                      onClick={() => setFormData(prev => ({ ...prev, contractPlan: plan.value }))}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          {plan.value === "pro" ? (
                            <Crown className="w-5 h-5 text-yellow-400" />
                          ) : (
                            <Star className="w-5 h-5 text-blue-400" />
                          )}
                          <h4 className="text-white font-medium">{plan.label}</h4>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-white">{plan.price}</div>
                          <div className="text-xs text-white/60">per contract</div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="text-sm font-medium text-green-400 mb-2">Features</h5>
                          <ul className="text-xs text-white/60 space-y-1">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="flex items-center">
                                <CheckCircle className="w-3 h-3 mr-2 text-green-400" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {plan.limitations.length > 0 && (
                          <div>
                            <h5 className="text-sm font-medium text-red-400 mb-2">Limitations</h5>
                            <ul className="text-xs text-white/60 space-y-1">
                              {plan.limitations.map((limitation, index) => (
                                <li key={index} className="flex items-center">
                                  <AlertCircle className="w-3 h-3 mr-2 text-red-400" />
                                  {limitation}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Goal Title <span className="text-red-400">*</span>
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Achieve 100 Stream Hours for Sponsor X"
                  className="bg-black/20 border-white/20 text-white"
                />
                <p className="text-xs text-white/50 mt-1">Minimum 5 characters required</p>
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Goal Period <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.goalPeriod}
                  onChange={(e) => setFormData(prev => ({ ...prev, goalPeriod: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="" className="bg-black text-white">Select Period</option>
                  <option value="daily" className="bg-black text-white">Daily</option>
                  <option value="weekly" className="bg-black text-white">Weekly</option>
                  <option value="monthly" className="bg-black text-white">Monthly</option>
                  <option value="quarterly" className="bg-black text-white">Quarterly</option>
                  <option value="yearly" className="bg-black text-white">Yearly</option>
                  <option value="anytime" className="bg-black text-white">Anytime</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Description
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Detailed explanation, context, and instructions for this goal..."
                className="bg-black/20 border-white/20 text-white min-h-[100px]"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Assigned To <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {members.map(member => (
                  <div 
                    key={member.id}
                    className={`p-3 border cursor-pointer transition-all ${
                      formData.assignedTo.includes(member.id) 
                        ? 'border-blue-500 bg-blue-500/10' 
                        : 'border-white/20 bg-black/20 hover:border-white/30'
                    }`}
                    onClick={() => {
                      const isSelected = formData.assignedTo.includes(member.id);
                      setFormData(prev => ({
                        ...prev,
                        assignedTo: isSelected 
                          ? prev.assignedTo.filter(id => id !== member.id)
                          : [...prev.assignedTo, member.id]
                      }));
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <img src={member.avatar} alt={member.name} className="w-8 h-8" />
                      <div>
                        <h4 className="text-white font-medium text-sm">{member.name}</h4>
                        <p className="text-white/60 text-xs">{member.role} • {member.gtId}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {formData.goalType === "contract-linked" && (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Linked Contract <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.contractId}
                  onChange={(e) => setFormData(prev => ({ ...prev, contractId: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="" className="bg-black text-white">Select Contract</option>
                  {contracts.map(contract => (
                    <option key={contract.id} value={contract.id} className="bg-black text-white">
                      {contract.id} - {contract.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Start Date <span className="text-red-400">*</span>
                </label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              {formData.goalPeriod !== "anytime" && (
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    End Date <span className="text-red-400">*</span>
                  </label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    className="bg-black/20 border-white/20 text-white"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
              >
                <option value="draft" className="bg-black text-white">Draft</option>
                <option value="pending" className="bg-black text-white">Pending Approval</option>
                <option value="active" className="bg-black text-white">Active</option>
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-white">Performance Metrics & KPIs</h3>
              <Button 
                type="button"
                className="btn-primary"
                onClick={addPerformanceMetric}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Metric
              </Button>
            </div>

            {formData.performanceMetrics.length === 0 && (
              <div className="text-center py-8 border border-white/20 bg-black/10">
                <Target className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <h4 className="text-white font-medium mb-2">No Performance Metrics Added</h4>
                <p className="text-white/60 mb-4">Add at least one metric to define measurable targets</p>
                <Button 
                  type="button"
                  className="btn-primary"
                  onClick={addPerformanceMetric}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Metric
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {formData.performanceMetrics.map((metric, index) => (
                <Card key={metric.id} className="bg-black/20 border-white/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white text-sm">Metric #{index + 1}</CardTitle>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:bg-red-500/10"
                        onClick={() => removePerformanceMetric(metric.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Metric Name <span className="text-red-400">*</span>
                        </label>
                        <Input
                          value={metric.name}
                          onChange={(e) => updatePerformanceMetric(metric.id, 'name', e.target.value)}
                          placeholder="e.g., Stream Hours, Tournament Wins"
                          className="bg-black/20 border-white/20 text-white"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Metric Type <span className="text-red-400">*</span>
                        </label>
                        <select
                          value={metric.type}
                          onChange={(e) => updatePerformanceMetric(metric.id, 'type', e.target.value)}
                          className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                        >
                          <option value="numerical" className="bg-black text-white">Numerical</option>
                          <option value="percentage" className="bg-black text-white">Percentage</option>
                          <option value="boolean" className="bg-black text-white">Boolean (Yes/No)</option>
                          <option value="count" className="bg-black text-white">Count</option>
                          <option value="custom" className="bg-black text-white">Custom</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Target Value <span className="text-red-400">*</span>
                        </label>
                        <Input
                          type="number"
                          value={metric.targetValue}
                          onChange={(e) => updatePerformanceMetric(metric.id, 'targetValue', parseFloat(e.target.value) || 0)}
                          placeholder="100"
                          className="bg-black/20 border-white/20 text-white"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Unit
                        </label>
                        <Input
                          value={metric.unit}
                          onChange={(e) => updatePerformanceMetric(metric.id, 'unit', e.target.value)}
                          placeholder="hours, wins, posts, %"
                          className="bg-black/20 border-white/20 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id={`proof-${metric.id}`}
                          checked={metric.proofRequired}
                          onChange={(e) => updatePerformanceMetric(metric.id, 'proofRequired', e.target.checked)}
                          className="w-4 h-4"
                        />
                        <label htmlFor={`proof-${metric.id}`} className="text-white/80 text-sm">
                          Proof Required
                        </label>
                      </div>

                      {metric.proofRequired && (
                        <div className="pl-6 space-y-4">
                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">
                              Proof Type <span className="text-red-400">*</span>
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                              {[
                                { value: "file", label: "File Upload", icon: Upload },
                                { value: "link", label: "Link", icon: Link2 },
                                { value: "gamers-tag", label: "Gamers Tag", icon: Gamepad2 },
                                { value: "manual", label: "Manual Input", icon: Type }
                              ].map(option => (
                                <div 
                                  key={option.value}
                                  className={`p-3 border cursor-pointer transition-all ${
                                    metric.proofType === option.value 
                                      ? 'border-blue-500 bg-blue-500/10' 
                                      : 'border-white/20 bg-black/20 hover:border-white/30'
                                  }`}
                                  onClick={() => updatePerformanceMetric(metric.id, 'proofType', option.value)}
                                >
                                  <option.icon className="w-4 h-4 text-blue-400 mb-1" />
                                  <div className="text-xs text-white">{option.label}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {metric.proofType === "gamers-tag" && (
                            <div>
                              <label className="block text-white/80 text-sm font-medium mb-2">
                                Gamers Tag Data Point <span className="text-red-400">*</span>
                              </label>
                              <select
                                value={metric.gamersTagDataPoint}
                                onChange={(e) => updatePerformanceMetric(metric.id, 'gamersTagDataPoint', e.target.value)}
                                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                              >
                                <option value="" className="bg-black text-white">Select Data Point</option>
                                {gamersTagDataPoints.map(point => (
                                  <option key={point.value} value={point.value} className="bg-black text-white">
                                    {point.label} ({point.platform})
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {metric.proofType === "file" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">
                                  Allowed File Types
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                  {["PDF", "JPG", "PNG", "MP4", "DOCX", "XLSX"].map(type => (
                                    <div key={type} className="flex items-center space-x-2">
                                      <input
                                        type="checkbox"
                                        id={`${metric.id}-${type}`}
                                        checked={metric.allowedFileTypes?.includes(type)}
                                        onChange={(e) => {
                                          const types = metric.allowedFileTypes || [];
                                          const newTypes = e.target.checked 
                                            ? [...types, type]
                                            : types.filter(t => t !== type);
                                          updatePerformanceMetric(metric.id, 'allowedFileTypes', newTypes);
                                        }}
                                        className="w-3 h-3"
                                      />
                                      <label htmlFor={`${metric.id}-${type}`} className="text-xs text-white/80">
                                        {type}
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">
                                  Max File Size (MB)
                                </label>
                                <Input
                                  type="number"
                                  value={metric.maxFileSize}
                                  onChange={(e) => updatePerformanceMetric(metric.id, 'maxFileSize', parseInt(e.target.value) || 10)}
                                  placeholder="10"
                                  className="bg-black/20 border-white/20 text-white"
                                />
                              </div>
                            </div>
                          )}

                          {metric.proofType === "link" && (
                            <div>
                              <label className="block text-white/80 text-sm font-medium mb-2">
                                Link Format
                              </label>
                              <Input
                                value={metric.linkFormat}
                                onChange={(e) => updatePerformanceMetric(metric.id, 'linkFormat', e.target.value)}
                                placeholder="e.g., Twitch VOD URL, YouTube Video Link"
                                className="bg-black/20 border-white/20 text-white"
                              />
                            </div>
                          )}

                          {metric.proofType === "manual" && (
                            <div>
                              <label className="block text-white/80 text-sm font-medium mb-2">
                                Input Field Type
                              </label>
                              <select
                                value={metric.inputFieldType}
                                onChange={(e) => updatePerformanceMetric(metric.id, 'inputFieldType', e.target.value)}
                                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                              >
                                <option value="text" className="bg-black text-white">Text</option>
                                <option value="number" className="bg-black text-white">Number</option>
                                <option value="date" className="bg-black text-white">Date</option>
                              </select>
                            </div>
                          )}

                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">
                              Verification Method
                            </label>
                            <select
                              value={metric.verificationMethod}
                              onChange={(e) => updatePerformanceMetric(metric.id, 'verificationMethod', e.target.value)}
                              className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                            >
                              <option value="manual" className="bg-black text-white">Manual Admin Review</option>
                              {metric.proofType === "gamers-tag" && (
                                <option value="automated" className="bg-black text-white">Automated (Gamers Tag API)</option>
                              )}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {formData.performanceMetrics.length > 1 && (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Overall Goal Status Calculation
                </label>
                <select
                  value={formData.overallGoalLogic}
                  onChange={(e) => setFormData(prev => ({ ...prev, overallGoalLogic: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All metrics must be met</option>
                  <option value="any" className="bg-black text-white">Any metric can be met</option>
                  <option value="custom" className="bg-black text-white">Custom logic</option>
                </select>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Base Compensation
                </label>
                <Input
                  type="number"
                  value={formData.baseCompensation}
                  onChange={(e) => setFormData(prev => ({ ...prev, baseCompensation: e.target.value }))}
                  placeholder="5000"
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Currency
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="USD" className="bg-black text-white">USD ($)</option>
                  <option value="EUR" className="bg-black text-white">EUR (€)</option>
                  <option value="INR" className="bg-black text-white">INR (₹)</option>
                  <option value="GBP" className="bg-black text-white">GBP (£)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-white/80 text-sm font-medium">
                  Performance Bonuses
                </label>
                <Button 
                  type="button"
                  size="sm"
                  className="btn-primary"
                  onClick={addPerformanceBonus}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Bonus
                </Button>
              </div>
              
              {formData.performanceBonuses.map((bonus, index) => (
                <Card key={bonus.id} className="bg-black/20 border-white/20 mb-3">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white text-sm font-medium">Bonus #{index + 1}</h4>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:bg-red-500/10"
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          performanceBonuses: prev.performanceBonuses.filter(b => b.id !== bonus.id)
                        }))}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-white/80 text-xs font-medium mb-1">Type</label>
                        <select
                          value={bonus.type}
                          onChange={(e) => {
                            const updated = formData.performanceBonuses.map(b =>
                              b.id === bonus.id ? { ...b, type: e.target.value } : b
                            );
                            setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                          }}
                          className="w-full bg-black/20 border border-white/20 text-white px-2 py-1 text-sm"
                        >
                          <option value="flat" className="bg-black text-white">Flat Amount</option>
                          <option value="percentage" className="bg-black text-white">Percentage</option>
                          <option value="custom" className="bg-black text-white">Custom</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-white/80 text-xs font-medium mb-1">Amount</label>
                        <Input
                          type="number"
                          value={bonus.amount}
                          onChange={(e) => {
                            const updated = formData.performanceBonuses.map(b =>
                              b.id === bonus.id ? { ...b, amount: parseFloat(e.target.value) || 0 } : b
                            );
                            setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                          }}
                          placeholder="500"
                          className="bg-black/20 border-white/20 text-white text-sm"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-white/80 text-xs font-medium mb-1">Trigger Metric</label>
                        <select
                          value={bonus.triggerMetric}
                          onChange={(e) => {
                            const updated = formData.performanceBonuses.map(b =>
                              b.id === bonus.id ? { ...b, triggerMetric: e.target.value } : b
                            );
                            setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                          }}
                          className="w-full bg-black/20 border border-white/20 text-white px-2 py-1 text-sm"
                        >
                          <option value="" className="bg-black text-white">Select Metric</option>
                          {formData.performanceMetrics.map(metric => (
                            <option key={metric.id} value={metric.id} className="bg-black text-white">
                              {metric.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <label className="block text-white/80 text-xs font-medium mb-1">Description</label>
                      <Input
                        value={bonus.description}
                        onChange={(e) => {
                          const updated = formData.performanceBonuses.map(b =>
                            b.id === bonus.id ? { ...b, description: e.target.value } : b
                          );
                          setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                        }}
                        placeholder="Extra bonus for exceeding target"
                        className="bg-black/20 border-white/20 text-white text-sm"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Non-Monetary Rewards
              </label>
              <Textarea
                value={formData.nonMonetaryRewards}
                onChange={(e) => setFormData(prev => ({ ...prev, nonMonetaryRewards: e.target.value }))}
                placeholder="e.g., Exclusive Team Merch, Profile Boost on Gamers Tag, Featured on Team Socials"
                className="bg-black/20 border-white/20 text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-white/80 text-sm font-medium">
                  Penalty Clauses
                </label>
                <Button 
                  type="button"
                  size="sm"
                  className="btn-primary"
                  onClick={addPenaltyClause}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Penalty
                </Button>
              </div>
              
              {formData.penaltyClauses.map((penalty, index) => (
                <Card key={penalty.id} className="bg-black/20 border-white/20 mb-3">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white text-sm font-medium">Penalty #{index + 1}</h4>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:bg-red-500/10"
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          penaltyClauses: prev.penaltyClauses.filter(p => p.id !== penalty.id)
                        }))}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/80 text-xs font-medium mb-1">Type</label>
                        <select
                          value={penalty.type}
                          onChange={(e) => {
                            const updated = formData.penaltyClauses.map(p =>
                              p.id === penalty.id ? { ...p, type: e.target.value } : p
                            );
                            setFormData(prev => ({ ...prev, penaltyClauses: updated }));
                          }}
                          className="w-full bg-black/20 border border-white/20 text-white px-2 py-1 text-sm"
                        >
                          <option value="flat" className="bg-black text-white">Flat Deduction</option>
                          <option value="percentage" className="bg-black text-white">Percentage Deduction</option>
                          <option value="warning" className="bg-black text-white">Warning</option>
                          <option value="review" className="bg-black text-white">Contract Review</option>
                        </select>
                      </div>
                      
                      {(penalty.type === "flat" || penalty.type === "percentage") && (
                        <div>
                          <label className="block text-white/80 text-xs font-medium mb-1">Amount</label>
                          <Input
                            type="number"
                            value={penalty.amount || ""}
                            onChange={(e) => {
                              const updated = formData.penaltyClauses.map(p =>
                                p.id === penalty.id ? { ...p, amount: parseFloat(e.target.value) || 0 } : p
                              );
                              setFormData(prev => ({ ...prev, penaltyClauses: updated }));
                            }}
                            placeholder="150"
                            className="bg-black/20 border-white/20 text-white text-sm"
                          />
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-3">
                      <label className="block text-white/80 text-xs font-medium mb-1">Trigger Condition</label>
                      <Input
                        value={penalty.condition}
                        onChange={(e) => {
                          const updated = formData.penaltyClauses.map(p =>
                            p.id === penalty.id ? { ...p, condition: e.target.value } : p
                          );
                          setFormData(prev => ({ ...prev, penaltyClauses: updated }));
                        }}
                        placeholder="e.g., If Stream Hours < 50%, Failure to submit proof by deadline"
                        className="bg-black/20 border-white/20 text-white text-sm"
                      />
                    </div>
                    
                    <div className="mt-3">
                      <label className="block text-white/80 text-xs font-medium mb-1">Description</label>
                      <Input
                        value={penalty.description}
                        onChange={(e) => {
                          const updated = formData.penaltyClauses.map(p =>
                            p.id === penalty.id ? { ...p, description: e.target.value } : p
                          );
                          setFormData(prev => ({ ...prev, penaltyClauses: updated }));
                        }}
                        placeholder="Equipment advance deduction"
                        className="bg-black/20 border-white/20 text-white text-sm"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-white mb-4">Review Goal Details</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/20 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center justify-between">
                    Goal Type & Plan
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-blue-400 hover:bg-blue-500/10"
                      onClick={() => setCurrentStep(0)}
                    >
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="text-white/60 text-sm">Type:</span>
                    <p className="text-white">{goalTypes.find(t => t.value === formData.goalType)?.label}</p>
                  </div>
                  {formData.goalType === "contract-linked" && (
                    <div>
                      <span className="text-white/60 text-sm">Plan:</span>
                      <div className="flex items-center space-x-2">
                        <p className="text-white">{contractPlans.find(p => p.value === formData.contractPlan)?.label}</p>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                          {contractPlans.find(p => p.value === formData.contractPlan)?.price}
                        </Badge>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center justify-between">
                    Basic Information
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-blue-400 hover:bg-blue-500/10"
                      onClick={() => setCurrentStep(1)}
                    >
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <span className="text-white/60 text-sm">Title:</span>
                    <p className="text-white">{formData.title}</p>
                  </div>
                  <div>
                    <span className="text-white/60 text-sm">Period:</span>
                    <p className="text-white capitalize">{formData.goalPeriod}</p>
                  </div>
                  <div>
                    <span className="text-white/60 text-sm">Assigned To:</span>
                    <p className="text-white">
                      {formData.assignedTo.map(id => members.find(m => m.id === id)?.name).join(", ")}
                    </p>
                  </div>
                  <div>
                    <span className="text-white/60 text-sm">Duration:</span>
                    <p className="text-white">{formData.startDate} to {formData.endDate || "Open-ended"}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center justify-between">
                    Performance Metrics ({formData.performanceMetrics.length})
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-blue-400 hover:bg-blue-500/10"
                      onClick={() => setCurrentStep(2)}
                    >
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {formData.performanceMetrics.map((metric, index) => (
                      <div key={metric.id} className="text-sm">
                        <span className="text-white font-medium">{metric.name}:</span>
                        <span className="text-white/60 ml-2">
                          {metric.targetValue} {metric.unit}
                          {metric.proofRequired && (
                            <Badge className="ml-2 bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                              Proof Required
                            </Badge>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center justify-between">
                    Rewards & Benefits
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-blue-400 hover:bg-blue-500/10"
                      onClick={() => setCurrentStep(3)}
                    >
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {formData.baseCompensation && (
                    <div>
                      <span className="text-white/60 text-sm">Base Compensation:</span>
                      <p className="text-white">{formData.baseCompensation} {formData.currency}</p>
                    </div>
                  )}
                  {formData.performanceBonuses.length > 0 && (
                    <div>
                      <span className="text-white/60 text-sm">Bonuses:</span>
                      <p className="text-white">{formData.performanceBonuses.length} bonus clauses</p>
                    </div>
                  )}
                  {formData.penaltyClauses.length > 0 && (
                    <div>
                      <span className="text-white/60 text-sm">Penalties:</span>
                      <p className="text-white">{formData.penaltyClauses.length} penalty clauses</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                className="btn-secondary"
                onClick={() => {
                  // Save as draft
                  apiRequest("POST", "/api/admin/goals/draft", {
                    ...formData,
                    status: "draft"
                  }).then(() => {
                    toast({
                      title: "Success",
                      description: "Goal saved as draft successfully",
                    });
                    setLocation("/admin/goals");
                  }).catch(error => {
                    toast({
                      title: "Error",
                      description: error.message || "Failed to save draft",
                      variant: "destructive",
                    });
                  });
                }}
              >
                Save Draft
              </Button>
              
              <Button 
                className="btn-secondary"
                onClick={() => {
                  // Send for approval
                  apiRequest("POST", "/api/admin/goals/approval", {
                    ...formData,
                    status: "pending_approval"
                  }).then(() => {
                    toast({
                      title: "Success",
                      description: "Goal sent for approval successfully",
                    });
                    setLocation("/admin/goals");
                  }).catch(error => {
                    toast({
                      title: "Error",
                      description: error.message || "Failed to send for approval",
                      variant: "destructive",
                    });
                  });
                }}
              >
                Send for Approval
              </Button>
              
              <Button 
                className="btn-primary"
                onClick={() => {
                  if (formData.goalType === "contract-linked" && formData.contractPlan === "pro") {
                    // Navigate to Stripe checkout for Pro plan
                    apiRequest("POST", "/api/admin/goals/create-payment-intent", {
                      plan: formData.contractPlan,
                      goalData: formData
                    }).then((response: any) => {
                      if (response.checkoutUrl) {
                        window.location.href = response.checkoutUrl;
                      } else {
                        toast({
                          title: "Error",
                          description: "Failed to create payment session",
                          variant: "destructive",
                        });
                      }
                    }).catch(error => {
                      toast({
                        title: "Error",
                        description: error.message || "Failed to process payment",
                        variant: "destructive",
                      });
                    });
                  } else {
                    // Publish immediately for free plans or custom goals
                    apiRequest("POST", "/api/admin/goals", {
                      ...formData,
                      status: "published"
                    }).then(() => {
                      toast({
                        title: "Success",
                        description: "Goal published successfully",
                      });
                      setLocation("/admin/goals");
                    }).catch(error => {
                      toast({
                        title: "Error",
                        description: error.message || "Failed to publish goal",
                        variant: "destructive",
                      });
                    });
                  }
                }}
              >
                {formData.goalType === "contract-linked" ? (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Pay & Activate ({contractPlans.find(p => p.value === formData.contractPlan)?.price})
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Publish & Activate
                  </>
                )}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setLocation("/admin/goals")}
            className="text-black"
          >
            <ArrowLeft className="w-4 h-4 text-black" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white">Create Goal</h1>
            <p className="text-white/80 mt-2">Set up performance objectives and rewards</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Progress Steps Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-black border border-white/20 sticky top-4">
              <CardHeader>
                <CardTitle className="text-white text-sm">Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {steps.map((step, index) => (
                    <div 
                      key={step.id}
                      className={`flex items-start space-x-3 cursor-pointer p-2 transition-all ${
                        currentStep === index 
                          ? 'bg-blue-500/10 border-l-2 border-blue-500' 
                          : currentStep > index 
                            ? 'text-green-400' 
                            : 'text-white/60'
                      }`}
                      onClick={() => currentStep > index && setCurrentStep(index)}
                    >
                      <div className={`w-6 h-6 border-2 flex items-center justify-center text-xs ${
                        currentStep === index 
                          ? 'border-blue-500 bg-blue-500 text-white' 
                          : currentStep > index 
                            ? 'border-green-500 bg-green-500 text-white'
                            : 'border-white/30'
                      }`}>
                        {currentStep > index ? <CheckCircle className="w-3 h-3" /> : index + 1}
                      </div>
                      <div>
                        <h4 className={`text-sm font-medium ${
                          currentStep === index ? 'text-white' : currentStep > index ? 'text-green-400' : 'text-white/60'
                        }`}>
                          {step.title}
                        </h4>
                        <p className="text-xs text-white/50">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">
                  {steps[currentStep].title}
                </CardTitle>
                <p className="text-white/60 text-sm">{steps[currentStep].description}</p>
              </CardHeader>
              <CardContent>
                {renderStepContent()}
                
                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/20">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="text-white hover:bg-white/10"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => setLocation("/admin/goals")}
                      className="bg-black/50 border-white/20 text-white hover:bg-white/10"
                    >
                      Cancel
                    </Button>
                    
                    {currentStep < steps.length - 1 ? (
                      <Button
                        className="btn-primary"
                        onClick={handleNext}
                        disabled={!canProceed()}
                      >
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : null}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}