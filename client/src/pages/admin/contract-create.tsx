import { useState } from "react";
import { useLocation } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Crown, 
  Star, 
  CreditCard,
  DollarSign,
  Plus,
  Trash2,
  Save,
  Send,
  Users,
  Trophy,
  Briefcase,
  Video,
  Target,
  Building,
  UserCog,
  Calendar,
  FileText,
  Check,
  ArrowRight
} from "lucide-react";

interface ContractFormData {
  title: string;
  type: string;
  tier: "normal" | "pro";
  memberId: number;
  memberName: string;
  startDate: string;
  endDate: string;
  baseSalary: string;
  currency: string;
  paymentFrequency: string;
  eventName?: string;
  eventLink?: string;
  signingBonus: string;
  performanceBonuses: Array<{
    metric: string;
    threshold: string;
    amount: string;
    type: string;
  }>;
  expectations: string;
  obligations: string;
  specialConditions: string;
  games: string[];
  // Employment specific
  position?: string;
  department?: string;
  employmentType?: string;
  probationPeriod?: string;
  benefits?: string[];
  // Player Transfer specific
  transferFrom?: string;
  transferFee?: string;
  sellOnClause?: string;
  medicalRequired?: boolean;
  // Content Creator specific
  contentQuota?: string;
  platforms?: string[];
  exclusivity?: boolean;
  revenueShare?: string;
  // Coaching specific
  coachingRole?: string;
  certifications?: string;
  teamAssignment?: string;
  // Sponsorship specific
  sponsorName?: string;
  sponsorshipType?: string;
  deliverables?: string[];
  brandUsageRights?: string;
  // Consultant specific
  consultingArea?: string;
  hoursPerMonth?: string;
  deliveryMethod?: string;
  intellectualProperty?: string;
}

export default function ContractCreate() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedTier, setSelectedTier] = useState<"normal" | "pro">("normal");
  const [currentStep, setCurrentStep] = useState(1);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");
  
  const [formData, setFormData] = useState<ContractFormData>({
    title: "",
    type: "employment",
    tier: "normal",
    memberId: 0,
    memberName: "",
    startDate: "",
    endDate: "",
    baseSalary: "",
    currency: "USD",
    paymentFrequency: "monthly",
    eventName: "",
    eventLink: "",
    signingBonus: "",
    performanceBonuses: [],
    expectations: "",
    obligations: "",
    specialConditions: "",
    games: [],
    // Employment specific
    position: "",
    department: "",
    employmentType: "full-time",
    probationPeriod: "",
    benefits: [],
    // Player Transfer specific
    transferFrom: "",
    transferFee: "",
    sellOnClause: "",
    medicalRequired: true,
    // Content Creator specific
    contentQuota: "",
    platforms: [],
    exclusivity: false,
    revenueShare: "",
    // Coaching specific
    coachingRole: "",
    certifications: "",
    teamAssignment: "",
    // Sponsorship specific
    sponsorName: "",
    sponsorshipType: "",
    deliverables: [],
    brandUsageRights: "",
    // Consultant specific
    consultingArea: "",
    hoursPerMonth: "",
    deliveryMethod: "",
    intellectualProperty: ""
  });

  const contractTypes = [
    { value: "employment", label: "Employment Contract", icon: Briefcase, color: "text-blue-400" },
    { value: "player_transfer", label: "Player Transfer", icon: Users, color: "text-green-400" },
    { value: "content_creator", label: "Content Creator", icon: Video, color: "text-purple-400" },
    { value: "coaching", label: "Coaching", icon: Target, color: "text-orange-400" },
    { value: "sponsorship", label: "Sponsorship", icon: Building, color: "text-pink-400" },
    { value: "consultant", label: "Consultant", icon: UserCog, color: "text-yellow-400" }
  ];

  const members = [
    { id: 1, name: "Alex Chen", role: "Pro Player", avatar: "/api/placeholder/32/32" },
    { id: 2, name: "Sarah Kim", role: "Content Creator", avatar: "/api/placeholder/32/32" },
    { id: 3, name: "Mike Johnson", role: "Coach", avatar: "/api/placeholder/32/32" }
  ];

  const games = ["Valorant", "CS2", "League of Legends", "Overwatch", "Dota 2", "Fortnite"];
  const platforms = ["YouTube", "Twitch", "TikTok", "Instagram", "Twitter", "Facebook"];
  const benefits = ["Health Insurance", "Dental", "Vision", "401k", "Gym Membership", "Remote Work", "Equipment Allowance", "Training Budget"];

  const getTierPrice = (tier: string) => {
    return tier === "pro" ? "₹500" : "₹100";
  };

  const getTierFeatures = (tier: string) => {
    if (tier === "pro") {
      return [
        "PDF Upload & E-signatures",
        "Chat & Negotiation",
        "Unlimited Performance Bonuses",
        "Advanced Clause Templates",
        "Bulk Management",
        "Automated Renewals"
      ];
    }
    return [
      "Basic Contract Creation",
      "Simple Approve/Reject",
      "Up to 3 Performance Bonuses",
      "Auto-generated PDF",
      "Manual Renewal"
    ];
  };

  const addPerformanceBonus = () => {
    if (selectedTier === "normal" && formData.performanceBonuses.length >= 3) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      performanceBonuses: [
        ...prev.performanceBonuses,
        { metric: "", threshold: "", amount: "", type: "percentage" }
      ]
    }));
  };

  const removePerformanceBonus = (index: number) => {
    setFormData(prev => ({
      ...prev,
      performanceBonuses: prev.performanceBonuses.filter((_, i) => i !== index)
    }));
  };

  const handlePaymentSuccess = () => {
    if (!selectedPaymentMethod) {
      toast({
        title: "Payment Method Required",
        description: "Please select a payment method to continue.",
        variant: "destructive"
      });
      return;
    }
    
    // Process payment via API
    apiRequest("POST", "/api/admin/contracts/payment", {
      contractData: formData,
      paymentMethod: selectedPaymentMethod,
      amount: parseFloat(formData.baseSalary) || 0
    })
      .then(() => {
        toast({
          title: "Payment Successful",
          description: `Contract activated successfully via ${selectedPaymentMethod.toUpperCase()}.`,
        });
        
        setShowPaymentModal(false);
        // Redirect to contracts list after a short delay
        setTimeout(() => {
          setLocation("/admin/contracts");
        }, 1500);
      })
      .catch(error => {
        toast({
          title: "Payment Failed",
          description: error.message || "Failed to process payment. Please try again.",
          variant: "destructive",
        });
      });
  };

  const steps = [
    { id: 1, title: "Basic Info", icon: "📝" },
    { id: 2, title: "Terms & Compensation", icon: "💰" },
    { id: 3, title: "Performance & Goals", icon: "🎯" },
    { id: 4, title: "Clauses & Conditions", icon: "📋" },
    { id: 5, title: "Review & Payment", icon: "💳" }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-3">
                Select Contract Tier
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["normal", "pro"].map((tier) => (
                  <div
                    key={tier}
                    onClick={() => {
                      setSelectedTier(tier as "normal" | "pro");
                      setFormData(prev => ({ ...prev, tier: tier as "normal" | "pro" }));
                    }}
                    className={`p-6 border-2 cursor-pointer transition-all duration-300 ${
                      selectedTier === tier
                        ? "border-red-500 bg-red-500/10"
                        : "border-white/20 bg-black/20 hover:border-white/40"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      {tier === "pro" ? (
                        <Crown className="w-6 h-6 text-yellow-400" />
                      ) : (
                        <Star className="w-6 h-6 text-blue-400" />
                      )}
                      <div>
                        <h3 className="text-white font-semibold capitalize">{tier} Contract</h3>
                        <p className="text-2xl font-bold text-red-400">{getTierPrice(tier)}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {getTierFeatures(tier).map((feature, index) => (
                        <li key={index} className="text-white/70 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 bg-red-400"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Contract Title
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Main Player Contract"
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Contract Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  {contractTypes.map(type => (
                    <option key={type.value} value={type.value} className="bg-black text-white">
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Select Member
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    onClick={() => setFormData(prev => ({ 
                      ...prev, 
                      memberId: member.id, 
                      memberName: member.name 
                    }))}
                    className={`p-4 border cursor-pointer transition-all ${
                      formData.memberId === member.id
                        ? "border-red-500 bg-red-500/10"
                        : "border-white/20 bg-black/20 hover:border-white/40"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-10 h-10 bg-white/10"
                      />
                      <div>
                        <p className="text-white font-medium">{member.name}</p>
                        <p className="text-white/60 text-sm">{member.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Start Date
                </label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  End Date
                </label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Base Salary
                </label>
                <Input
                  type="number"
                  value={formData.baseSalary}
                  onChange={(e) => setFormData(prev => ({ ...prev, baseSalary: e.target.value }))}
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
                  <option value="USD" className="bg-black text-white">USD</option>
                  <option value="EUR" className="bg-black text-white">EUR</option>
                  <option value="INR" className="bg-black text-white">INR</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Payment Frequency
                </label>
                <select
                  value={formData.paymentFrequency}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentFrequency: e.target.value }))}
                  className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="monthly" className="bg-black text-white">Monthly</option>
                  <option value="weekly" className="bg-black text-white">Weekly</option>
                  <option value="per_event" className="bg-black text-white">Per Event</option>
                </select>
              </div>
            </div>

            {/* Event Details - Show only when Per Event is selected */}
            {formData.paymentFrequency === "per_event" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Event Name (Optional)
                  </label>
                  <Input
                    value={formData.eventName || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, eventName: e.target.value }))}
                    placeholder="e.g., League of Legends World Championship"
                    className="bg-black/20 border-white/20 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Event Link (Optional)
                  </label>
                  <Input
                    value={formData.eventLink || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, eventLink: e.target.value }))}
                    placeholder="e.g., https://worldchampionship.example.com"
                    className="bg-black/20 border-white/20 text-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Signing Bonus (Optional)
              </label>
              <Input
                type="number"
                value={formData.signingBonus}
                onChange={(e) => setFormData(prev => ({ ...prev, signingBonus: e.target.value }))}
                placeholder="1000"
                className="bg-black/20 border-white/20 text-white"
              />
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-white/80 text-sm font-medium">
                  Performance Bonuses
                  {selectedTier === "normal" && (
                    <span className="text-orange-400 text-xs ml-2">
                      (Limited to 3 for Normal tier)
                    </span>
                  )}
                </label>
                <Button
                  type="button"
                  onClick={addPerformanceBonus}
                  disabled={selectedTier === "normal" && formData.performanceBonuses.length >= 3}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Bonus
                </Button>
              </div>
              
              {formData.performanceBonuses.map((bonus, index) => (
                <div key={index} className="p-4 bg-black/20 border border-white/20">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-white/80 text-xs mb-1">Metric</label>
                      <Input
                        value={bonus.metric}
                        onChange={(e) => {
                          const newBonuses = [...formData.performanceBonuses];
                          newBonuses[index].metric = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: newBonuses }));
                        }}
                        placeholder="e.g., Kills per match"
                        className="bg-black/40 border-white/20 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-xs mb-1">Threshold</label>
                      <Input
                        value={bonus.threshold}
                        onChange={(e) => {
                          const newBonuses = [...formData.performanceBonuses];
                          newBonuses[index].threshold = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: newBonuses }));
                        }}
                        placeholder="e.g., >15"
                        className="bg-black/40 border-white/20 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-xs mb-1">Amount</label>
                      <Input
                        value={bonus.amount}
                        onChange={(e) => {
                          const newBonuses = [...formData.performanceBonuses];
                          newBonuses[index].amount = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: newBonuses }));
                        }}
                        placeholder="500"
                        className="bg-black/40 border-white/20 text-white text-sm"
                      />
                    </div>
                    <div className="flex items-end gap-2">
                      <select
                        value={bonus.type}
                        onChange={(e) => {
                          const newBonuses = [...formData.performanceBonuses];
                          newBonuses[index].type = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: newBonuses }));
                        }}
                        className="flex-1 bg-black/40 border border-white/20 text-white px-2 py-1 text-sm"
                      >
                        <option value="fixed" className="bg-black text-white">Fixed</option>
                        <option value="percentage" className="bg-black text-white">Percentage</option>
                      </select>
                      <Button
                        type="button"
                        onClick={() => removePerformanceBonus(index)}
                        variant="secondary"
                        size="sm"
                        className="text-black"
                        style={{ color: '#000000' }}
                      >
                        <Trash2 className="w-3 h-3 text-black" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {formData.type === "employment" && (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Games (For Esports Players)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {games.map((game) => (
                    <label key={game} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.games.includes(game)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData(prev => ({ ...prev, games: [...prev.games, game] }));
                          } else {
                            setFormData(prev => ({ 
                              ...prev, 
                              games: prev.games.filter(g => g !== game) 
                            }));
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-white text-sm">{game}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Expectations & Responsibilities
              </label>
              <textarea
                value={formData.expectations}
                onChange={(e) => setFormData(prev => ({ ...prev, expectations: e.target.value }))}
                rows={4}
                placeholder="Describe the member's key responsibilities and expectations..."
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2 resize-none"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Obligations & Code of Conduct
              </label>
              <textarea
                value={formData.obligations}
                onChange={(e) => setFormData(prev => ({ ...prev, obligations: e.target.value }))}
                rows={4}
                placeholder="Outline behavioral expectations, attendance requirements, etc..."
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2 resize-none"
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Special Conditions & Clauses
              </label>
              <textarea
                value={formData.specialConditions}
                onChange={(e) => setFormData(prev => ({ ...prev, specialConditions: e.target.value }))}
                rows={4}
                placeholder="Any special terms, conditions, or legal clauses..."
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2 resize-none"
              />
            </div>

            {selectedTier === "normal" && (
              <div className="p-4 bg-orange-500/10 border border-orange-500/30">
                <p className="text-orange-400 text-sm">
                  <strong>Normal Tier Limitation:</strong> Advanced clause templates and document uploads are not available. 
                  Upgrade to Pro tier for enhanced contract features.
                </p>
              </div>
            )}
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <div className="card-glass">
              <h3 className="text-xl font-semibold text-white mb-4">Contract Summary</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white/80 font-medium mb-2">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-white/60">Title:</span> <span className="text-white">{formData.title}</span></p>
                    <p><span className="text-white/60">Type:</span> <span className="text-white capitalize">{formData.type.replace('_', ' ')}</span></p>
                    <p><span className="text-white/60">Member:</span> <span className="text-white">{formData.memberName}</span></p>
                    <p><span className="text-white/60">Tier:</span> 
                      <Badge className={`ml-2 ${formData.tier === 'pro' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {formData.tier === 'pro' ? <Crown className="w-3 h-3 mr-1" /> : <Star className="w-3 h-3 mr-1" />}
                        {formData.tier.toUpperCase()}
                      </Badge>
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white/80 font-medium mb-2">Financial Terms</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-white/60">Base Salary:</span> <span className="text-white">{formData.baseSalary} {formData.currency}/{formData.paymentFrequency === "per_event" ? "per event" : formData.paymentFrequency}</span></p>
                    {formData.paymentFrequency === "per_event" && formData.eventName && (
                      <p><span className="text-white/60">Event Name:</span> <span className="text-white">{formData.eventName}</span></p>
                    )}
                    {formData.paymentFrequency === "per_event" && formData.eventLink && (
                      <p><span className="text-white/60">Event Link:</span> <a href={formData.eventLink} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">{formData.eventLink}</a></p>
                    )}
                    {formData.signingBonus && (
                      <p><span className="text-white/60">Signing Bonus:</span> <span className="text-white">{formData.signingBonus} {formData.currency}</span></p>
                    )}
                    <p><span className="text-white/60">Duration:</span> <span className="text-white">{formData.startDate} to {formData.endDate}</span></p>
                    <p><span className="text-white/60">Performance Bonuses:</span> <span className="text-white">{formData.performanceBonuses.length} configured</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-glass">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">Payment Required</h3>
                  <p className="text-white/60">Complete payment to activate and send contract</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-red-400">{getTierPrice(formData.tier)}</p>
                  <p className="text-white/60 text-sm">One-time contract fee</p>
                </div>
              </div>
              
              <div className="mt-6 flex gap-4">
                <Button
                  onClick={() => setShowPaymentModal(true)}
                  className="btn-primary flex-1"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay & Activate Contract
                </Button>
                <Button
                  variant="secondary"
                  className="text-black"
                  style={{ color: '#000000' }}
                  onClick={() => {
                    // Save draft via API
                    apiRequest("POST", "/api/admin/contracts/draft", formData)
                      .then(() => {
                        toast({
                          title: "Draft Saved",
                          description: "Contract has been saved as draft successfully.",
                        });
                      })
                      .catch(error => {
                        toast({
                          title: "Error",
                          description: error.message || "Failed to save draft. Please try again.",
                          variant: "destructive",
                        });
                      });
                  }}
                >
                  <Save className="w-4 h-4 mr-2 text-black" />
                  <span className="text-black">Save as Draft</span>
                </Button>
              </div>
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
            onClick={() => setLocation("/admin/contracts")}
            className="text-black"
            style={{ color: '#000000' }}
          >
            <ArrowLeft className="w-4 h-4 text-black" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white">Create Contract</h1>
            <p className="text-white/80 mt-2">Set up a new employment agreement</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="card-glass">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center gap-3 ${index < steps.length - 1 ? 'flex-1' : ''}`}>
                  <div className={`w-10 h-10 flex items-center justify-center border-2 ${
                    currentStep >= step.id 
                      ? 'border-red-500 bg-red-500/20 text-red-400' 
                      : 'border-white/20 bg-black/20 text-white/40'
                  }`}>
                    <span>{step.icon}</span>
                  </div>
                  <div>
                    <p className={`font-medium ${currentStep >= step.id ? 'text-white' : 'text-white/40'}`}>
                      {step.title}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-full h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-red-500' : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="card-glass">
          {renderStepContent()}
          
          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <Button
              variant="secondary"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="text-black"
              style={{ color: '#000000' }}
            >
              <span className="text-black">Previous</span>
            </Button>
            
            {currentStep < 5 ? (
              <Button
                onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
                className="btn-primary"
              >
                Next
              </Button>
            ) : null}
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="card-glass max-w-lg w-full mx-4">
              <h3 className="text-xl font-semibold text-white mb-4">Complete Payment</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-black/20 border border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="text-white">Contract Fee</span>
                    <span className="text-white font-semibold">{getTierPrice(formData.tier)}</span>
                  </div>
                  <p className="text-white/60 text-sm mt-1">{formData.tier.toUpperCase()} Tier</p>
                </div>
                
                {/* Payment Methods */}
                <div className="space-y-3">
                  <p className="text-white/80 text-sm font-medium">Select Payment Method</p>
                  
                  {/* UPI */}
                  <div 
                    className="p-4 bg-black/20 border border-white/20 hover:border-white/40 cursor-pointer transition-colors"
                    onClick={() => setSelectedPaymentMethod("upi")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">UPI</p>
                          <p className="text-white/60 text-sm">Pay using Google Pay, PhonePe, Paytm</p>
                        </div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        className="w-4 h-4" 
                        checked={selectedPaymentMethod === "upi"}
                        onChange={() => setSelectedPaymentMethod("upi")}
                      />
                    </div>
                  </div>
                  
                  {/* Credit Card */}
                  <div 
                    className="p-4 bg-black/20 border border-white/20 hover:border-white/40 cursor-pointer transition-colors"
                    onClick={() => setSelectedPaymentMethod("credit")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Credit Card</p>
                          <p className="text-white/60 text-sm">Visa, Mastercard, American Express</p>
                        </div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        className="w-4 h-4" 
                        checked={selectedPaymentMethod === "credit"}
                        onChange={() => setSelectedPaymentMethod("credit")}
                      />
                    </div>
                  </div>
                  
                  {/* Debit Card */}
                  <div 
                    className="p-4 bg-black/20 border border-white/20 hover:border-white/40 cursor-pointer transition-colors"
                    onClick={() => setSelectedPaymentMethod("debit")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Debit Card</p>
                          <p className="text-white/60 text-sm">All major debit cards accepted</p>
                        </div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        className="w-4 h-4" 
                        checked={selectedPaymentMethod === "debit"}
                        onChange={() => setSelectedPaymentMethod("debit")}
                      />
                    </div>
                  </div>
                  
                  {/* Internet Banking */}
                  <div 
                    className="p-4 bg-black/20 border border-white/20 hover:border-white/40 cursor-pointer transition-colors"
                    onClick={() => setSelectedPaymentMethod("banking")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Internet Banking</p>
                          <p className="text-white/60 text-sm">All major banks supported</p>
                        </div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        className="w-4 h-4" 
                        checked={selectedPaymentMethod === "banking"}
                        onChange={() => setSelectedPaymentMethod("banking")}
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button onClick={handlePaymentSuccess} className="btn-primary flex-1">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Proceed to Pay
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setShowPaymentModal(false)}
                    className="text-black"
                    style={{ color: '#000000' }}
                  >
                    <span className="text-black">Cancel</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}