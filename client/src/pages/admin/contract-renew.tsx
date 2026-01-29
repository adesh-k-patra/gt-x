import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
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
  FileText,
  Calendar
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
  sponsorshipLevel?: string;
  deliverables?: string[];
  brandUsageRights?: string;
  // Consultant specific
  consultingArea?: string;
  hoursPerMonth?: string;
  deliveryMethod?: string;
  intellectualProperty?: string;
}

export default function ContractRenew() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/admin/contract-renew/:id");
  const contractId = params?.id;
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
    games: []
  });

  // Mock data for existing contract (in real app, fetch from API)
  useEffect(() => {
    if (contractId) {
      // Simulate fetching existing contract data
      let existingContract: any = {
        title: "Professional Gaming Contract - Team Alpha",
        type: "employment",
        tier: "pro" as const,
        memberId: 1,
        memberName: "Alex Chen",
        startDate: "2024-01-01",
        endDate: "2024-12-31",
        baseSalary: "5000",
        currency: "USD",
        paymentFrequency: "monthly",
        eventName: "",
        eventLink: "",
        signingBonus: "10000",
        performanceBonuses: [
          {
            metric: "Tournament Wins",
            threshold: "3",
            amount: "2000",
            type: "bonus"
          },
          {
            metric: "Streaming Hours",
            threshold: "100",
            amount: "500",
            type: "bonus"
          }
        ],
        expectations: "- Participate in all team practices\n- Maintain professional conduct\n- Stream minimum 40 hours per month",
        obligations: "- Attend all scheduled tournaments\n- Represent team brand professionally\n- Complete monthly performance reviews",
        specialConditions: "- Housing allowance included\n- Gaming equipment provided by team\n- Health insurance coverage",
        games: ["Valorant", "CS2"]
      };

      // Calculate new dates for renewal
      const oldEndDate = new Date(existingContract.endDate);
      const today = new Date();
      const newStartDate = oldEndDate > today ? oldEndDate : today;
      
      // Add same duration as original contract
      const oldStartDate = new Date(existingContract.startDate);
      const contractDuration = oldEndDate.getTime() - oldStartDate.getTime();
      const newEndDate = new Date(newStartDate.getTime() + contractDuration);

      // Format dates
      const formatDate = (date: Date) => {
        return date.toISOString().split('T')[0];
      };

      // Add type-specific fields based on contract type
      let typeSpecificData = {};
      if (existingContract.type === 'employment') {
        typeSpecificData = {
          position: "Senior Player",
          department: "Competitive Team",
          employmentType: "full-time",
          probationPeriod: "3 months",
          benefits: ["Health Insurance", "Housing Allowance", "Equipment"]
        };
      } else if (existingContract.type === 'player_transfer') {
        typeSpecificData = {
          transferFrom: "Team Phoenix",
          transferFee: "150000",
          sellOnClause: "20",
          medicalRequired: true
        };
      } else if (existingContract.type === 'content_creator') {
        typeSpecificData = {
          contentQuota: "20 videos per month",
          platforms: ["YouTube", "Twitch", "TikTok"],
          exclusivity: true,
          revenueShare: "70"
        };
      } else if (existingContract.type === 'coaching') {
        typeSpecificData = {
          coachingRole: "Head Coach",
          certifications: "Level 3 Esports Coaching",
          teamAssignment: "Main Roster"
        };
      } else if (existingContract.type === 'sponsorship') {
        typeSpecificData = {
          sponsorName: existingContract.sponsorName || "Red Bull Gaming",
          sponsorContact: existingContract.sponsorContact || "John Smith",
          sponsorEmail: existingContract.sponsorEmail || "john@redbull.com",
          sponsorshipType: existingContract.sponsorshipType || "Title Sponsor",
          sponsorshipLevel: existingContract.sponsorshipLevel || "diamond",
          deliverables: existingContract.deliverables || ["Logo on jerseys", "Social media posts", "Event appearances"],
          customDeliverables: existingContract.customDeliverables || "",
          brandUsageRights: existingContract.brandUsageRights || "Full usage in marketing materials",
          eventAppearances: existingContract.eventAppearances || "12",
          socialMediaPosts: existingContract.socialMediaPosts || "4",
          primaryGoals: existingContract.primaryGoals || "Increase brand awareness and engagement in gaming community",
          audienceReachTarget: existingContract.audienceReachTarget || "1M impressions/month",
          engagementTarget: existingContract.engagementTarget || "15% engagement rate",
          viewMilestoneBonus: existingContract.viewMilestoneBonus || "$5,000 per 1M views",
          tournamentBonus: existingContract.tournamentBonus || "$10,000 per major win",
          bonusStructure: existingContract.bonusStructure || "Additional bonuses for championship wins",
          brandGuidelines: existingContract.brandGuidelines || "Follow Red Bull brand colors and logo placement rules",
          restrictions: existingContract.restrictions || "No competitor sponsorships allowed",
          approvalProcess: existingContract.approvalProcess || "48-hour approval for all content",
          reportingFrequency: existingContract.reportingFrequency || "monthly",
          meetingSchedule: existingContract.meetingSchedule || "Monthly review calls",
          communicationChannels: existingContract.communicationChannels || "Email, Slack"
        };
      } else if (existingContract.type === 'consultant') {
        typeSpecificData = {
          consultingArea: "Strategy & Analytics",
          hoursPerMonth: "40",
          deliveryMethod: "Remote",
          intellectualProperty: "Shared ownership"
        };
      }

      setFormData({
        ...existingContract,
        ...typeSpecificData,
        title: `${existingContract.title} - Renewal`,
        startDate: formatDate(newStartDate),
        endDate: formatDate(newEndDate),
        signingBonus: "" // Usually no signing bonus on renewal
      });
      
      setSelectedTier(existingContract.tier);
    }
  }, [contractId]);

  const contractTypes = [
    { value: "employment", label: "Employment Contract" },
    { value: "player_transfer", label: "Player Transfer" },
    { value: "content_creator", label: "Content Creator" },
    { value: "coaching", label: "Coaching" },
    { value: "sponsorship", label: "Sponsorship" },
    { value: "consultant", label: "Consultant" }
  ];

  const members = [
    { id: 1, name: "Alex Chen", role: "Pro Player", avatar: "/api/placeholder/32/32" },
    { id: 2, name: "Sarah Kim", role: "Content Creator", avatar: "/api/placeholder/32/32" },
    { id: 3, name: "Mike Johnson", role: "Coach", avatar: "/api/placeholder/32/32" }
  ];

  const games = ["Valorant", "CS2", "League of Legends", "Overwatch", "Dota 2", "Fortnite"];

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
        { metric: "", threshold: "", amount: "", type: "bonus" }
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
    
    // Process renewal payment via API
    apiRequest("POST", "/api/admin/contracts/renew/payment", {
      contractId: contractId,
      paymentMethod: selectedPaymentMethod,
      amount: parseFloat(formData.baseSalary) || 0
    })
      .then(() => {
        toast({
          title: "Renewal Successful",
          description: `Contract renewed successfully via ${selectedPaymentMethod.toUpperCase()}.`,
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
          description: error.message || "Failed to process renewal payment. Please try again.",
          variant: "destructive",
        });
      });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Renewal Tier Selection</h3>
              <p className="text-white/60 mb-6">Choose the tier for the renewed contract</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["normal", "pro"].map((tier) => (
                  <div
                    key={tier}
                    onClick={() => setSelectedTier(tier as "normal" | "pro")}
                    className={`p-6 border cursor-pointer transition-all ${
                      selectedTier === tier
                        ? "border-red-500 bg-red-500/10"
                        : "border-white/20 hover:border-white/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {tier === "pro" ? (
                          <Crown className="w-5 h-5 text-yellow-400" />
                        ) : (
                          <Star className="w-5 h-5 text-white/60" />
                        )}
                        <h4 className="text-white font-semibold capitalize">{tier} Tier</h4>
                      </div>
                      <p className="text-xl font-bold text-white">{getTierPrice(tier)}</p>
                    </div>
                    
                    <ul className="space-y-2">
                      {getTierFeatures(tier).map((feature, index) => (
                        <li key={index} className="text-white/60 text-sm flex items-start gap-2">
                          <span className="text-green-400 mt-0.5">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="secondary"
                onClick={() => setLocation("/admin/contracts")}
                className="text-black"
                style={{ color: '#000000' }}
              >
                <span className="text-black">Cancel</span>
              </Button>
              <Button onClick={() => setCurrentStep(2)} className="btn-primary">
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Basic Information</h3>
              <p className="text-white/60 mb-6">Renewal details have been pre-filled from the previous contract</p>
              
              <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-yellow-400 mt-0.5" />
                  <div>
                    <p className="text-yellow-400 font-medium">Contract Renewal</p>
                    <p className="text-white/80 text-sm mt-1">
                      This is a renewal of the existing contract. The start date has been set to begin after the current contract ends.
                    </p>
                  </div>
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
                    placeholder="e.g., Professional Player Contract"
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
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Member
                  </label>
                  <select
                    value={formData.memberId}
                    onChange={(e) => {
                      const memberId = parseInt(e.target.value);
                      const member = members.find(m => m.id === memberId);
                      setFormData(prev => ({ 
                        ...prev, 
                        memberId,
                        memberName: member?.name || ""
                      }));
                    }}
                    className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                  >
                    <option value={0} className="bg-black text-white">Select Member</option>
                    {members.map(member => (
                      <option key={member.id} value={member.id} className="bg-black text-white">
                        {member.name} - {member.role}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Games (Select Multiple)
                  </label>
                  <select
                    multiple
                    value={formData.games}
                    onChange={(e) => {
                      const selected = Array.from(e.target.selectedOptions, option => option.value);
                      setFormData(prev => ({ ...prev, games: selected }));
                    }}
                    className="w-full bg-black/20 border border-white/20 text-white px-3 py-2 min-h-[100px]"
                  >
                    {games.map(game => (
                      <option key={game} value={game} className="bg-black text-white py-1">
                        {game}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contract Duration</h3>
              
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

              {/* Type-specific fields */}
              {formData.type === 'employment' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Employment Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Position</label>
                      <Input
                        value={formData.position || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                        placeholder="e.g., Senior Player"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Department</label>
                      <Input
                        value={formData.department || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                        placeholder="e.g., Competitive Team"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.type === 'player_transfer' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Transfer Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Transfer From</label>
                      <Input
                        value={formData.transferFrom || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, transferFrom: e.target.value }))}
                        placeholder="e.g., Team Phoenix"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Transfer Fee</label>
                      <Input
                        type="number"
                        value={formData.transferFee || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, transferFee: e.target.value }))}
                        placeholder="e.g., 150000"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.type === 'content_creator' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Content Creator Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Content Quota</label>
                      <Input
                        value={formData.contentQuota || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, contentQuota: e.target.value }))}
                        placeholder="e.g., 20 videos per month"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Revenue Share %</label>
                      <Input
                        type="number"
                        value={formData.revenueShare || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, revenueShare: e.target.value }))}
                        placeholder="e.g., 70"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.type === 'coaching' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Coaching Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Coaching Role</label>
                      <Input
                        value={formData.coachingRole || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, coachingRole: e.target.value }))}
                        placeholder="e.g., Head Coach"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Team Assignment</label>
                      <Input
                        value={formData.teamAssignment || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, teamAssignment: e.target.value }))}
                        placeholder="e.g., Main Roster"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.type === 'sponsorship' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Sponsorship Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Sponsor Name</label>
                      <Input
                        value={formData.sponsorName || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, sponsorName: e.target.value }))}
                        placeholder="e.g., Red Bull Gaming"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Sponsorship Type</label>
                      <Input
                        value={formData.sponsorshipType || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, sponsorshipType: e.target.value }))}
                        placeholder="e.g., Title Sponsor"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Sponsorship Level</label>
                      <select
                        value={formData.sponsorshipLevel || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, sponsorshipLevel: e.target.value }))}
                        className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                      >
                        <option value="" className="bg-black text-white">Select Level</option>
                        <option value="title" className="bg-black text-white">Title</option>
                        <option value="diamond" className="bg-black text-white">Diamond</option>
                        <option value="gold" className="bg-black text-white">Gold</option>
                        <option value="silver" className="bg-black text-white">Silver</option>
                        <option value="bronze" className="bg-black text-white">Bronze</option>
                        <option value="custom" className="bg-black text-white">Custom</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {formData.type === 'consultant' && (
                <div className="space-y-6 border-t border-white/10 pt-6">
                  <h4 className="text-white font-medium">Consultant Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Consulting Area</label>
                      <Input
                        value={formData.consultingArea || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, consultingArea: e.target.value }))}
                        placeholder="e.g., Strategy & Analytics"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Hours per Month</label>
                      <Input
                        type="number"
                        value={formData.hoursPerMonth || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, hoursPerMonth: e.target.value }))}
                        placeholder="e.g., 40"
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="secondary"
                onClick={() => setCurrentStep(1)}
                className="text-black"
                style={{ color: '#000000' }}
              >
                <span className="text-black">Back</span>
              </Button>
              <Button onClick={() => setCurrentStep(3)} className="btn-primary">
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white mb-4">Financial Terms</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Base Salary
                </label>
                <Input
                  type="number"
                  value={formData.baseSalary}
                  onChange={(e) => setFormData(prev => ({ ...prev, baseSalary: e.target.value }))}
                  placeholder="e.g., 5000"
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
                placeholder="Usually not applicable for renewals"
                className="bg-black/20 border-white/20 text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">Performance Bonuses</h4>
                <Button
                  size="sm"
                  onClick={addPerformanceBonus}
                  disabled={selectedTier === "normal" && formData.performanceBonuses.length >= 3}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Bonus
                </Button>
              </div>
              
              {selectedTier === "normal" && (
                <p className="text-yellow-400/80 text-sm mb-4">
                  Normal tier limited to 3 performance bonuses
                </p>
              )}
              
              <div className="space-y-4">
                {formData.performanceBonuses.map((bonus, index) => (
                  <div key={index} className="p-4 bg-black/20 border border-white/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Bonus #{index + 1}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removePerformanceBonus(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <Input
                        placeholder="Metric"
                        value={bonus.metric}
                        onChange={(e) => {
                          const updated = [...formData.performanceBonuses];
                          updated[index].metric = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                        }}
                        className="bg-black/20 border-white/20 text-white"
                      />
                      <Input
                        placeholder="Threshold"
                        value={bonus.threshold}
                        onChange={(e) => {
                          const updated = [...formData.performanceBonuses];
                          updated[index].threshold = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                        }}
                        className="bg-black/20 border-white/20 text-white"
                      />
                      <Input
                        placeholder="Amount"
                        type="number"
                        value={bonus.amount}
                        onChange={(e) => {
                          const updated = [...formData.performanceBonuses];
                          updated[index].amount = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                        }}
                        className="bg-black/20 border-white/20 text-white"
                      />
                      <select
                        value={bonus.type}
                        onChange={(e) => {
                          const updated = [...formData.performanceBonuses];
                          updated[index].type = e.target.value;
                          setFormData(prev => ({ ...prev, performanceBonuses: updated }));
                        }}
                        className="bg-black/20 border border-white/20 text-white px-3 py-2"
                      >
                        <option value="bonus" className="bg-black text-white">Bonus</option>
                        <option value="penalty" className="bg-black text-white">Penalty</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="secondary"
                onClick={() => setCurrentStep(2)}
                className="text-black"
                style={{ color: '#000000' }}
              >
                <span className="text-black">Back</span>
              </Button>
              <Button onClick={() => setCurrentStep(4)} className="btn-primary">
                Continue
              </Button>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white mb-4">Terms & Conditions</h3>
            
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Player Expectations
              </label>
              <textarea
                value={formData.expectations}
                onChange={(e) => setFormData(prev => ({ ...prev, expectations: e.target.value }))}
                rows={4}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                placeholder="Define what is expected from the player..."
              />
            </div>
            
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Team Obligations
              </label>
              <textarea
                value={formData.obligations}
                onChange={(e) => setFormData(prev => ({ ...prev, obligations: e.target.value }))}
                rows={4}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                placeholder="Define team obligations..."
              />
            </div>
            
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Special Conditions
              </label>
              <textarea
                value={formData.specialConditions}
                onChange={(e) => setFormData(prev => ({ ...prev, specialConditions: e.target.value }))}
                rows={4}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
                placeholder="Any special conditions or clauses..."
              />
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="secondary"
                onClick={() => setCurrentStep(3)}
                className="text-black"
                style={{ color: '#000000' }}
              >
                <span className="text-black">Back</span>
              </Button>
              <Button onClick={() => setCurrentStep(5)} className="btn-primary">
                Review Contract
              </Button>
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Review & Confirm Renewal</h3>
              <Badge variant={selectedTier === "pro" ? "default" : "secondary"} className="gap-1">
                {selectedTier === "pro" ? <Crown className="w-3 h-3" /> : <Star className="w-3 h-3" />}
                {selectedTier.toUpperCase()} TIER
              </Badge>
            </div>
            
            <div className="bg-yellow-500/10 border border-yellow-500/30 p-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-yellow-400 font-medium">Contract Renewal Summary</p>
                  <p className="text-white/80 text-sm mt-1">
                    Please review all details carefully before proceeding with the renewal.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-white/80 font-medium mb-2">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-white/60">Title:</span> <span className="text-white">{formData.title}</span></p>
                    <p><span className="text-white/60">Type:</span> <span className="text-white">{formData.type}</span></p>
                    <p><span className="text-white/60">Member:</span> <span className="text-white">{formData.memberName}</span></p>
                    <p><span className="text-white/60">Games:</span> <span className="text-white">{formData.games.join(", ")}</span></p>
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

                {/* Type-specific details in summary */}
                {formData.type === 'employment' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Employment Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Position:</span> <span className="text-white">{formData.position || 'N/A'}</span></p>
                      <p><span className="text-white/60">Department:</span> <span className="text-white">{formData.department || 'N/A'}</span></p>
                    </div>
                  </div>
                )}

                {formData.type === 'player_transfer' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Transfer Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Transfer From:</span> <span className="text-white">{formData.transferFrom || 'N/A'}</span></p>
                      <p><span className="text-white/60">Transfer Fee:</span> <span className="text-white">{formData.transferFee || '0'} {formData.currency}</span></p>
                    </div>
                  </div>
                )}

                {formData.type === 'content_creator' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Content Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Content Quota:</span> <span className="text-white">{formData.contentQuota || 'N/A'}</span></p>
                      <p><span className="text-white/60">Revenue Share:</span> <span className="text-white">{formData.revenueShare || '0'}%</span></p>
                    </div>
                  </div>
                )}

                {formData.type === 'coaching' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Coaching Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Role:</span> <span className="text-white">{formData.coachingRole || 'N/A'}</span></p>
                      <p><span className="text-white/60">Team:</span> <span className="text-white">{formData.teamAssignment || 'N/A'}</span></p>
                    </div>
                  </div>
                )}

                {formData.type === 'sponsorship' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Sponsorship Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Sponsor:</span> <span className="text-white">{formData.sponsorName || 'N/A'}</span></p>
                      <p><span className="text-white/60">Type:</span> <span className="text-white">{formData.sponsorshipType || 'N/A'}</span></p>
                      <p><span className="text-white/60">Level:</span> <span className="text-white capitalize">{formData.sponsorshipLevel || 'N/A'}</span></p>
                    </div>
                  </div>
                )}

                {formData.type === 'consultant' && (
                  <div className="mt-4">
                    <h4 className="text-white/80 font-medium mb-2">Consultant Details</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-white/60">Area:</span> <span className="text-white">{formData.consultingArea || 'N/A'}</span></p>
                      <p><span className="text-white/60">Hours/Month:</span> <span className="text-white">{formData.hoursPerMonth || '0'}</span></p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-white/80 font-medium mb-2">Terms Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-white/60">Expectations:</p>
                      <p className="text-white/80 text-xs whitespace-pre-wrap">{formData.expectations.substring(0, 100)}...</p>
                    </div>
                    <div>
                      <p className="text-white/60">Obligations:</p>
                      <p className="text-white/80 text-xs whitespace-pre-wrap">{formData.obligations.substring(0, 100)}...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex gap-3">
                <Button 
                  onClick={() => setShowPaymentModal(true)}
                  className="flex-1 btn-primary"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay & Activate Renewal
                </Button>
                <Button
                  variant="secondary"
                  className="text-black"
                  style={{ color: '#000000' }}
                  onClick={() => {
                    // Save renewal draft via API
                    apiRequest("POST", "/api/admin/contracts/renew/draft", formData)
                      .then(() => {
                        toast({
                          title: "Draft Saved",
                          description: "Contract renewal has been saved as draft successfully.",
                        });
                      })
                      .catch(error => {
                        toast({
                          title: "Error",
                          description: error.message || "Failed to save renewal draft. Please try again.",
                          variant: "destructive",
                        });
                      });
                  }}
                >
                  <Save className="w-4 h-4 mr-2 text-black" />
                  <span className="text-black">Save as Draft</span>
                </Button>
              </div>
              <Button 
                variant="secondary"
                onClick={() => setCurrentStep(4)}
                className="w-full text-black"
                style={{ color: '#000000' }}
              >
                <span className="text-black">Back to Edit</span>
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
            onClick={() => setLocation("/admin/contracts")}
            className="text-black"
            style={{ color: '#000000' }}
          >
            <ArrowLeft className="w-4 h-4 mr-2 text-black" />
            <span className="text-black">Back</span>
          </Button>
          <h1 className="text-2xl font-bold text-white">Renew Contract</h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between max-w-3xl">
          {["Tier", "Basic Info", "Financial", "Terms", "Review"].map((step, index) => (
            <div key={index} className="flex items-center">
              <div
                className={`w-10 h-10 flex items-center justify-center border-2 ${
                  currentStep > index + 1
                    ? "bg-green-500 border-green-500"
                    : currentStep === index + 1
                    ? "bg-red-500 border-red-500"
                    : "bg-transparent border-white/20"
                }`}
              >
                <span className="text-white text-sm font-medium">{index + 1}</span>
              </div>
              {index < 4 && (
                <div
                  className={`w-16 md:w-24 h-0.5 ${
                    currentStep > index + 1 ? "bg-green-500" : "bg-white/20"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-4xl">
          <div className="card-glass">
            {currentStep <= 5 ? (
              renderStepContent()
            ) : null}
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="card-glass max-w-lg w-full mx-4">
              <h3 className="text-xl font-semibold text-white mb-4">Complete Renewal Payment</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-black/20 border border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="text-white">Contract Renewal Fee</span>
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