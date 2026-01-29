import { useState } from "react";
import { useLocation } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  ArrowRight,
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
  AlertCircle,
  User,
  Zap,
  MessageSquare,
  UserCheck
} from "lucide-react";

export default function ContractCreateNew() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTier, setSelectedTier] = useState<"normal" | "pro">("normal");
  const [contractType, setContractType] = useState("employment");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");
  
  const [formData, setFormData] = useState<any>({
    // Common fields
    title: "",
    type: "employment",
    tier: "normal",
    recipientId: "",
    recipientName: "",
    startDate: "",
    endDate: "",
    baseSalary: "",
    currency: "USD",
    paymentFrequency: "monthly",
    signingBonus: "",
    performanceBonuses: [{ metric: "", target: "", bonus: "" }],
    expectations: "",
    obligations: "",
    specialConditions: "",
    // Employment specific
    position: "",
    department: "",
    employmentType: "full-time",
    probationPeriod: "3",
    benefits: [],
    workLocation: "hybrid",
    reportingTo: "",
    // Player Transfer specific
    transferFrom: "",
    transferFee: "",
    sellOnClause: "",
    medicalRequired: true,
    previousClub: "",
    internationalClearance: false,
    games: [],
    // Content Creator specific
    contentQuota: "",
    platforms: [],
    exclusivity: false,
    revenueShare: "70",
    contentType: [],
    minimumVideos: "",
    minimumStreams: "",
    // Coaching specific
    coachingRole: "",
    certifications: "",
    teamAssignment: "",
    coachingLevel: "",
    specializations: [],
    // Sponsorship specific
    sponsorName: "",
    sponsorshipType: "brand",
    sponsorshipLevel: "",
    deliverables: [],
    brandUsageRights: "",
    eventAppearances: "",
    socialMediaPosts: "",
    // Consultant specific
    consultingArea: "",
    hoursPerMonth: "",
    deliveryMethod: "remote",
    intellectualProperty: "shared",
    projectScope: "",
    milestones: []
  });

  const contractTypeConfig = {
    employment: {
      icon: Briefcase,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      title: "Employment Contract",
      description: "Full-time or part-time employment agreements for team members"
    },
    player_transfer: {
      icon: Users,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      title: "Player Transfer",
      description: "Transfer agreements for professional esports players"
    },
    content_creator: {
      icon: Video,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      title: "Content Creator",
      description: "Agreements for streamers, video creators, and influencers"
    },
    coaching: {
      icon: Target,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      title: "Coaching Contract",
      description: "Professional coaching and training services"
    },
    sponsorship: {
      icon: Building,
      color: "text-pink-400",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/30",
      title: "Sponsorship Deal",
      description: "Brand partnerships and sponsorship agreements"
    },
    consultant: {
      icon: UserCog,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      title: "Consultant Agreement",
      description: "Consulting services for strategy, analysis, or specialized expertise"
    }
  };

  const steps = [
    { id: 1, title: "Contract Type", icon: FileText },
    { id: 2, title: "Basic Information", icon: User },
    { id: 3, title: "Specific Details", icon: Zap },
    { id: 4, title: "Financial Terms", icon: DollarSign },
    { id: 5, title: "Review & Submit", icon: Check }
  ];

  const getTierFeatures = (tier: string) => {
    if (tier === "pro") {
      return [
        "PDF Upload & E-signatures",
        "Chat & Negotiation",
        "Contract Templates",
        "Advanced Analytics",
        "Priority Support"
      ];
    }
    return [
      "Basic Contract Creation",
      "Standard Templates",
      "Email Notifications"
    ];
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (selectedTier === "pro") {
      setShowPaymentModal(true);
    } else {
      createContract();
    }
  };

  const createContract = () => {
    toast({
      title: "Contract Created",
      description: "Contract has been created successfully and sent for review.",
    });
    setLocation("/admin/contracts");
  };

  const renderContractTypeSelection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Select Contract Type</h2>
        <p className="text-white/60">Choose the type of contract you want to create</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(contractTypeConfig).map(([type, config]) => {
          const Icon = config.icon;
          return (
            <button
              key={type}
              onClick={() => {
                setContractType(type);
                setFormData({ ...formData, type });
              }}
              className={`
                p-6 rounded-lg border-2 text-left transition-all duration-200
                ${contractType === type
                  ? `${config.bgColor} ${config.borderColor} shadow-lg`
                  : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                }
              `}
            >
              <div className={`p-3 rounded-lg ${config.bgColor} w-fit mb-4`}>
                <Icon className={`w-6 h-6 ${config.color}`} />
              </div>
              <h3 className="text-white font-semibold mb-2">{config.title}</h3>
              <p className="text-white/60 text-sm">{config.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderBasicInformation = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Basic Information</h2>
        <p className="text-white/60">Enter the basic contract details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="title" className="text-white">Contract Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Senior Developer Agreement"
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        <div>
          <Label htmlFor="recipient" className="text-white">
            {contractType === 'sponsorship' ? 'Sponsor Company' : 'Recipient Name'}
          </Label>
          <Input
            id="recipient"
            value={formData.recipientName}
            onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
            placeholder={contractType === 'sponsorship' ? 'Company Name' : 'Full Name'}
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        <div>
          <Label htmlFor="startDate" className="text-white">Start Date</Label>
          <Input
            id="startDate"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        <div>
          <Label htmlFor="endDate" className="text-white">End Date</Label>
          <Input
            id="endDate"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="expectations" className="text-white">Expectations</Label>
          <Textarea
            id="expectations"
            value={formData.expectations}
            onChange={(e) => setFormData({ ...formData, expectations: e.target.value })}
            placeholder="Outline the key expectations for this contract"
            className="bg-gray-800 border-gray-700 text-white"
            rows={3}
          />
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="obligations" className="text-white">Obligations</Label>
          <Textarea
            id="obligations"
            value={formData.obligations}
            onChange={(e) => setFormData({ ...formData, obligations: e.target.value })}
            placeholder="List the key obligations and responsibilities"
            className="bg-gray-800 border-gray-700 text-white"
            rows={3}
          />
        </div>
      </div>
    </div>
  );

  const renderSpecificDetails = () => {
    switch (contractType) {
      case 'employment':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Employment Details</h2>
              <p className="text-white/60">Specify employment-specific information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="position" className="text-white">Position/Job Title</Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  placeholder="e.g., Senior Game Developer"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="department" className="text-white">Department</Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData({ ...formData, department: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                    <SelectItem value="esports">Esports</SelectItem>
                    <SelectItem value="content">Content</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="employmentType" className="text-white">Employment Type</Label>
                <Select
                  value={formData.employmentType}
                  onValueChange={(value) => setFormData({ ...formData, employmentType: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="workLocation" className="text-white">Work Location</Label>
                <Select
                  value={formData.workLocation}
                  onValueChange={(value) => setFormData({ ...formData, workLocation: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select location type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="onsite">On-site</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="probation" className="text-white">Probation Period (months)</Label>
                <Input
                  id="probation"
                  type="number"
                  value={formData.probationPeriod}
                  onChange={(e) => setFormData({ ...formData, probationPeriod: e.target.value })}
                  placeholder="3"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="reportingTo" className="text-white">Reporting To</Label>
                <Input
                  id="reportingTo"
                  value={formData.reportingTo}
                  onChange={(e) => setFormData({ ...formData, reportingTo: e.target.value })}
                  placeholder="Manager name or position"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="md:col-span-2">
                <Label className="text-white mb-3 block">Benefits</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Health Insurance', 'Dental', 'Vision', '401k', 'Gym Membership', 'Remote Work', 'Equipment Allowance', 'Training Budget'].map((benefit) => (
                    <div key={benefit} className="flex items-center space-x-2">
                      <Checkbox
                        id={benefit}
                        checked={formData.benefits.includes(benefit)}
                        onCheckedChange={(checked) => {
                          const benefits = checked
                            ? [...formData.benefits, benefit]
                            : formData.benefits.filter((b: string) => b !== benefit);
                          setFormData({ ...formData, benefits });
                        }}
                        className="border-gray-600"
                      />
                      <label htmlFor={benefit} className="text-white text-sm cursor-pointer">
                        {benefit}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'player_transfer':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Player Transfer Details</h2>
              <p className="text-white/60">Specify transfer-specific information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="previousClub" className="text-white">Previous Club/Team</Label>
                <Input
                  id="previousClub"
                  value={formData.previousClub}
                  onChange={(e) => setFormData({ ...formData, previousClub: e.target.value })}
                  placeholder="e.g., Team Liquid"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="transferFee" className="text-white">Transfer Fee</Label>
                <Input
                  id="transferFee"
                  type="number"
                  value={formData.transferFee}
                  onChange={(e) => setFormData({ ...formData, transferFee: e.target.value })}
                  placeholder="0"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="sellOnClause" className="text-white">Sell-on Clause (%)</Label>
                <Input
                  id="sellOnClause"
                  type="number"
                  value={formData.sellOnClause}
                  onChange={(e) => setFormData({ ...formData, sellOnClause: e.target.value })}
                  placeholder="20"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="medical"
                  checked={formData.medicalRequired}
                  onCheckedChange={(checked) => setFormData({ ...formData, medicalRequired: checked })}
                  className="border-gray-600"
                />
                <Label htmlFor="medical" className="text-white cursor-pointer">
                  Medical Examination Required
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="clearance"
                  checked={formData.internationalClearance}
                  onCheckedChange={(checked) => setFormData({ ...formData, internationalClearance: checked })}
                  className="border-gray-600"
                />
                <Label htmlFor="clearance" className="text-white cursor-pointer">
                  International Clearance Required
                </Label>
              </div>

              <div className="md:col-span-2">
                <Label className="text-white mb-3 block">Games</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Valorant', 'CS2', 'League of Legends', 'Overwatch', 'Dota 2', 'Fortnite'].map((game) => (
                    <div key={game} className="flex items-center space-x-2">
                      <Checkbox
                        id={game}
                        checked={formData.games?.includes(game)}
                        onCheckedChange={(checked) => {
                          const games = checked
                            ? [...(formData.games || []), game]
                            : formData.games?.filter((g: string) => g !== game);
                          setFormData({ ...formData, games });
                        }}
                        className="border-gray-600"
                      />
                      <label htmlFor={game} className="text-white text-sm cursor-pointer">
                        {game}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'content_creator':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Content Creator Details</h2>
              <p className="text-white/60">Specify content creation requirements</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="minimumVideos" className="text-white">Minimum Videos/Month</Label>
                <Input
                  id="minimumVideos"
                  type="number"
                  value={formData.minimumVideos}
                  onChange={(e) => setFormData({ ...formData, minimumVideos: e.target.value })}
                  placeholder="8"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="minimumStreams" className="text-white">Minimum Streams/Month</Label>
                <Input
                  id="minimumStreams"
                  type="number"
                  value={formData.minimumStreams}
                  onChange={(e) => setFormData({ ...formData, minimumStreams: e.target.value })}
                  placeholder="12"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="revenueShare" className="text-white">Revenue Share (%)</Label>
                <Input
                  id="revenueShare"
                  type="number"
                  value={formData.revenueShare}
                  onChange={(e) => setFormData({ ...formData, revenueShare: e.target.value })}
                  placeholder="70"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="exclusivity"
                  checked={formData.exclusivity}
                  onCheckedChange={(checked) => setFormData({ ...formData, exclusivity: checked })}
                  className="border-gray-600"
                />
                <Label htmlFor="exclusivity" className="text-white cursor-pointer">
                  Exclusive Content Rights
                </Label>
              </div>

              <div className="md:col-span-2">
                <Label className="text-white mb-3 block">Platforms</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['YouTube', 'Twitch', 'TikTok', 'Instagram', 'Twitter', 'Facebook'].map((platform) => (
                    <div key={platform} className="flex items-center space-x-2">
                      <Checkbox
                        id={platform}
                        checked={formData.platforms?.includes(platform)}
                        onCheckedChange={(checked) => {
                          const platforms = checked
                            ? [...(formData.platforms || []), platform]
                            : formData.platforms?.filter((p: string) => p !== platform);
                          setFormData({ ...formData, platforms });
                        }}
                        className="border-gray-600"
                      />
                      <label htmlFor={platform} className="text-white text-sm cursor-pointer">
                        {platform}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <Label className="text-white mb-3 block">Content Types</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Gaming Videos', 'Live Streams', 'Shorts/Reels', 'Tutorials', 'Reviews', 'Vlogs'].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.contentType?.includes(type)}
                        onCheckedChange={(checked) => {
                          const contentType = checked
                            ? [...(formData.contentType || []), type]
                            : formData.contentType?.filter((t: string) => t !== type);
                          setFormData({ ...formData, contentType });
                        }}
                        className="border-gray-600"
                      />
                      <label htmlFor={type} className="text-white text-sm cursor-pointer">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'coaching':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Coaching Details</h2>
              <p className="text-white/60">Specify coaching responsibilities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="coachingRole" className="text-white">Coaching Role</Label>
                <Select
                  value={formData.coachingRole}
                  onValueChange={(value) => setFormData({ ...formData, coachingRole: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="head-coach">Head Coach</SelectItem>
                    <SelectItem value="assistant-coach">Assistant Coach</SelectItem>
                    <SelectItem value="strategy-coach">Strategy Coach</SelectItem>
                    <SelectItem value="performance-coach">Performance Coach</SelectItem>
                    <SelectItem value="mental-coach">Mental Coach</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="coachingLevel" className="text-white">Coaching Level</Label>
                <Select
                  value={formData.coachingLevel}
                  onValueChange={(value) => setFormData({ ...formData, coachingLevel: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="academy">Academy</SelectItem>
                    <SelectItem value="amateur">Amateur</SelectItem>
                    <SelectItem value="semi-pro">Semi-Professional</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="elite">Elite</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="teamAssignment" className="text-white">Team Assignment</Label>
                <Input
                  id="teamAssignment"
                  value={formData.teamAssignment}
                  onChange={(e) => setFormData({ ...formData, teamAssignment: e.target.value })}
                  placeholder="e.g., Main Roster, Academy Team"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="certifications" className="text-white">Required Certifications</Label>
                <Input
                  id="certifications"
                  value={formData.certifications}
                  onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                  placeholder="e.g., Level 2 Coaching License"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="md:col-span-2">
                <Label className="text-white mb-3 block">Specializations</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Game Strategy', 'Team Building', 'Individual Skill', 'Mental Performance', 'Physical Fitness', 'Analytics'].map((spec) => (
                    <div key={spec} className="flex items-center space-x-2">
                      <Checkbox
                        id={spec}
                        checked={formData.specializations?.includes(spec)}
                        onCheckedChange={(checked) => {
                          const specializations = checked
                            ? [...(formData.specializations || []), spec]
                            : formData.specializations?.filter((s: string) => s !== spec);
                          setFormData({ ...formData, specializations });
                        }}
                        className="border-gray-600"
                      />
                      <label htmlFor={spec} className="text-white text-sm cursor-pointer">
                        {spec}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'sponsorship':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Sponsorship Contract Details</h2>
              <p className="text-white/60">Configure comprehensive sponsorship agreement with goals, deliverables, and guidelines</p>
            </div>

            {/* Sponsor Selection */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-purple-400" />
                  Select Sponsor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Label htmlFor="sponsorName" className="text-white">Sponsor Name</Label>
                    <Input
                      id="sponsorName"
                      value={formData.sponsorName}
                      onChange={(e) => setFormData({ ...formData, sponsorName: e.target.value })}
                      placeholder="e.g., Red Bull Gaming"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sponsorContact" className="text-white">Primary Contact</Label>
                    <Input
                      id="sponsorContact"
                      value={formData.sponsorContact || ''}
                      onChange={(e) => setFormData({ ...formData, sponsorContact: e.target.value })}
                      placeholder="Contact person name"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sponsorEmail" className="text-white">Contact Email</Label>
                    <Input
                      id="sponsorEmail"
                      type="email"
                      value={formData.sponsorEmail || ''}
                      onChange={(e) => setFormData({ ...formData, sponsorEmail: e.target.value })}
                      placeholder="sponsor@example.com"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sponsorship Configuration */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Sponsorship Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="sponsorshipType" className="text-white">Sponsorship Type</Label>
                    <Select
                      value={formData.sponsorshipType}
                      onValueChange={(value) => setFormData({ ...formData, sponsorshipType: value })}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="title">Title Sponsor</SelectItem>
                        <SelectItem value="brand">Brand Partner</SelectItem>
                        <SelectItem value="equipment">Equipment Sponsor</SelectItem>
                        <SelectItem value="event">Event Sponsor</SelectItem>
                        <SelectItem value="media">Media Partner</SelectItem>
                      </SelectContent>
                    </Select>
                      </div>

                  <div>
                    <Label htmlFor="sponsorshipLevel" className="text-white">Sponsorship Level</Label>
                    <Select
                      value={formData.sponsorshipLevel}
                      onValueChange={(value) => setFormData({ ...formData, sponsorshipLevel: value })}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="title">Title</SelectItem>
                        <SelectItem value="diamond">Diamond</SelectItem>
                        <SelectItem value="gold">Gold</SelectItem>
                        <SelectItem value="silver">Silver</SelectItem>
                        <SelectItem value="bronze">Bronze</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="brandUsage" className="text-white">Brand Usage Rights</Label>
                    <Select
                      value={formData.brandUsageRights}
                      onValueChange={(value) => setFormData({ ...formData, brandUsageRights: value })}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue placeholder="Select rights" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="limited">Limited Use</SelectItem>
                        <SelectItem value="full">Full Marketing Rights</SelectItem>
                        <SelectItem value="exclusive">Exclusive Rights</SelectItem>
                        <SelectItem value="cobranding">Co-branding Rights</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="eventAppearances" className="text-white">Event Appearances/Year</Label>
                    <Input
                      id="eventAppearances"
                      type="number"
                      value={formData.eventAppearances}
                      onChange={(e) => setFormData({ ...formData, eventAppearances: e.target.value })}
                      placeholder="12"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="socialPosts" className="text-white">Social Media Posts/Month</Label>
                    <Input
                      id="socialPosts"
                      type="number"
                      value={formData.socialMediaPosts}
                      onChange={(e) => setFormData({ ...formData, socialMediaPosts: e.target.value })}
                      placeholder="4"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Goals & KPIs */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-400" />
                  Sponsorship Goals & KPIs
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="primaryGoals" className="text-white">Primary Goals</Label>
                  <Textarea
                    id="primaryGoals"
                    value={formData.primaryGoals || ''}
                    onChange={(e) => setFormData({ ...formData, primaryGoals: e.target.value })}
                    placeholder="Define the main objectives of this sponsorship (e.g., brand awareness, audience reach, revenue targets)"
                    className="bg-gray-800 border-gray-700 text-white h-24"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="audienceReachTarget" className="text-white">Audience Reach Target</Label>
                    <Input
                      id="audienceReachTarget"
                      value={formData.audienceReachTarget || ''}
                      onChange={(e) => setFormData({ ...formData, audienceReachTarget: e.target.value })}
                      placeholder="e.g., 1M impressions/month"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="engagementTarget" className="text-white">Engagement Target</Label>
                    <Input
                      id="engagementTarget"
                      value={formData.engagementTarget || ''}
                      onChange={(e) => setFormData({ ...formData, engagementTarget: e.target.value })}
                      placeholder="e.g., 15% engagement rate"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                {/* Custom Goals */}
                <div className="space-y-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <Label className="text-white">Custom Goals</Label>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        const customGoals = formData.customGoals || [];
                        setFormData({
                          ...formData,
                          customGoals: [...customGoals, { id: Date.now(), name: '', target: '', measurement: '' }]
                        });
                      }}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Goal
                    </Button>
                  </div>
                  {(formData.customGoals || []).map((goal: any, index: number) => (
                    <div key={goal.id} className="p-4 bg-gray-900/50 border border-gray-700 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-white/80 text-sm">Goal #{index + 1}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const customGoals = formData.customGoals.filter((_: any, i: number) => i !== index);
                            setFormData({ ...formData, customGoals });
                          }}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Input
                          placeholder="Goal name"
                          value={goal.name}
                          onChange={(e) => {
                            const customGoals = [...formData.customGoals];
                            customGoals[index].name = e.target.value;
                            setFormData({ ...formData, customGoals });
                          }}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                        <Input
                          placeholder="Target value"
                          value={goal.target}
                          onChange={(e) => {
                            const customGoals = [...formData.customGoals];
                            customGoals[index].target = e.target.value;
                            setFormData({ ...formData, customGoals });
                          }}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                        <Input
                          placeholder="Measurement method"
                          value={goal.measurement}
                          onChange={(e) => {
                            const customGoals = [...formData.customGoals];
                            customGoals[index].measurement = e.target.value;
                            setFormData({ ...formData, customGoals });
                          }}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Deliverables & Requirements */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  Deliverables & Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-white mb-3 block">Standard Deliverables</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        'Jersey Logo Placement',
                        'Website Banner',
                        'Social Media Promotion',
                        'Video Content Integration',
                        'Event Booth Space',
                        'Product Placement',
                        'Press Release Mentions',
                        'Exclusive Content',
                        'Brand Ambassador Program',
                        'Co-branded Merchandise',
                        'Live Stream Integration',
                        'Tournament Title Rights'
                      ].map((deliverable) => (
                        <div key={deliverable} className="flex items-center space-x-2">
                          <Checkbox
                            id={deliverable}
                            checked={formData.deliverables?.includes(deliverable)}
                            onCheckedChange={(checked) => {
                              const deliverables = checked
                                ? [...(formData.deliverables || []), deliverable]
                                : formData.deliverables?.filter((d: string) => d !== deliverable);
                              setFormData({ ...formData, deliverables });
                            }}
                            className="border-gray-600"
                          />
                          <label htmlFor={deliverable} className="text-white text-sm cursor-pointer">
                            {deliverable}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="customDeliverables" className="text-white">Custom Deliverables</Label>
                    <Textarea
                      id="customDeliverables"
                      value={formData.customDeliverables || ''}
                      onChange={(e) => setFormData({ ...formData, customDeliverables: e.target.value })}
                      placeholder="Add any custom deliverables specific to this sponsorship"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Bonuses */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-yellow-400" />
                  Performance Bonuses & Incentives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="viewMilestoneBonus" className="text-white">View Milestone Bonus</Label>
                      <Input
                        id="viewMilestoneBonus"
                        value={formData.viewMilestoneBonus || ''}
                        onChange={(e) => setFormData({ ...formData, viewMilestoneBonus: e.target.value })}
                        placeholder="e.g., $5,000 per 1M views"
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="tournamentBonus" className="text-white">Tournament Win Bonus</Label>
                      <Input
                        id="tournamentBonus"
                        value={formData.tournamentBonus || ''}
                        onChange={(e) => setFormData({ ...formData, tournamentBonus: e.target.value })}
                        placeholder="e.g., $10,000 per major win"
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="bonusStructure" className="text-white">Additional Bonus Structure</Label>
                    <Textarea
                      id="bonusStructure"
                      value={formData.bonusStructure || ''}
                      onChange={(e) => setFormData({ ...formData, bonusStructure: e.target.value })}
                      placeholder="Define any additional performance-based bonuses or incentives"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guidelines & Compliance */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Brand Guidelines & Compliance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="brandGuidelines" className="text-white">Brand Usage Guidelines</Label>
                    <Textarea
                      id="brandGuidelines"
                      value={formData.brandGuidelines || ''}
                      onChange={(e) => setFormData({ ...formData, brandGuidelines: e.target.value })}
                      placeholder="Specify how the sponsor's brand should be used, color codes, logo placement rules, etc."
                      className="bg-gray-800 border-gray-700 text-white h-24"
                    />
                  </div>
                  <div>
                    <Label htmlFor="restrictions" className="text-white">Restrictions & Exclusions</Label>
                    <Textarea
                      id="restrictions"
                      value={formData.restrictions || ''}
                      onChange={(e) => setFormData({ ...formData, restrictions: e.target.value })}
                      placeholder="List any competitor exclusions, content restrictions, or usage limitations"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="approvalProcess" className="text-white">Approval Process</Label>
                    <Input
                      id="approvalProcess"
                      value={formData.approvalProcess || ''}
                      onChange={(e) => setFormData({ ...formData, approvalProcess: e.target.value })}
                      placeholder="e.g., All content requires 48-hour sponsor approval"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Communication Plan */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                  Communication & Reporting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="reportingFrequency" className="text-white">Reporting Frequency</Label>
                      <Select
                        value={formData.reportingFrequency || 'monthly'}
                        onValueChange={(value) => setFormData({ ...formData, reportingFrequency: value })}
                      >
                        <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="biweekly">Bi-weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="meetingSchedule" className="text-white">Meeting Schedule</Label>
                      <Input
                        id="meetingSchedule"
                        value={formData.meetingSchedule || ''}
                        onChange={(e) => setFormData({ ...formData, meetingSchedule: e.target.value })}
                        placeholder="e.g., Monthly review calls"
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="communicationChannels" className="text-white">Communication Channels</Label>
                    <Input
                      id="communicationChannels"
                      value={formData.communicationChannels || ''}
                      onChange={(e) => setFormData({ ...formData, communicationChannels: e.target.value })}
                      placeholder="e.g., Email, Slack, Microsoft Teams"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Custom Documents */}
            <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Custom Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-white">Additional Sponsorship Documents</Label>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        const customDocuments = formData.customDocuments || [];
                        setFormData({
                          ...formData,
                          customDocuments: [...customDocuments, { id: Date.now(), name: '', description: '', file: null }]
                        });
                      }}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Document
                    </Button>
                  </div>
                  {(formData.customDocuments || []).map((doc: any, index: number) => (
                    <div key={doc.id} className="p-4 bg-gray-900/50 border border-gray-700 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-white/80 text-sm">Document #{index + 1}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const customDocuments = formData.customDocuments.filter((_: any, i: number) => i !== index);
                            setFormData({ ...formData, customDocuments });
                          }}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-3">
                        <Input
                          placeholder="Document name"
                          value={doc.name}
                          onChange={(e) => {
                            const customDocuments = [...formData.customDocuments];
                            customDocuments[index].name = e.target.value;
                            setFormData({ ...formData, customDocuments });
                          }}
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                        <Textarea
                          placeholder="Document description"
                          value={doc.description}
                          onChange={(e) => {
                            const customDocuments = [...formData.customDocuments];
                            customDocuments[index].description = e.target.value;
                            setFormData({ ...formData, customDocuments });
                          }}
                          className="bg-gray-800 border-gray-700 text-white h-20"
                        />
                        <div className="flex items-center gap-3">
                          <Input
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.png"
                            onChange={(e) => {
                              const customDocuments = [...formData.customDocuments];
                              customDocuments[index].file = e.target.files?.[0] || null;
                              setFormData({ ...formData, customDocuments });
                            }}
                            className="bg-gray-800 border-gray-700 text-white file:bg-gray-700 file:text-white file:border-0"
                          />
                          {doc.file && (
                            <span className="text-green-400 text-sm">✓ {doc.file.name}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'consultant':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Consulting Details</h2>
              <p className="text-white/60">Define consulting scope and terms</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="consultingArea" className="text-white">Consulting Area</Label>
                <Select
                  value={formData.consultingArea}
                  onValueChange={(value) => setFormData({ ...formData, consultingArea: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select area" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="strategy">Strategy & Planning</SelectItem>
                    <SelectItem value="performance">Performance Analysis</SelectItem>
                    <SelectItem value="business">Business Development</SelectItem>
                    <SelectItem value="technical">Technical Advisory</SelectItem>
                    <SelectItem value="marketing">Marketing & Branding</SelectItem>
                    <SelectItem value="legal">Legal & Compliance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="hoursPerMonth" className="text-white">Hours per Month</Label>
                <Input
                  id="hoursPerMonth"
                  type="number"
                  value={formData.hoursPerMonth}
                  onChange={(e) => setFormData({ ...formData, hoursPerMonth: e.target.value })}
                  placeholder="40"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="deliveryMethod" className="text-white">Delivery Method</Label>
                <Select
                  value={formData.deliveryMethod}
                  onValueChange={(value) => setFormData({ ...formData, deliveryMethod: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="onsite">On-site</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="ipRights" className="text-white">Intellectual Property</Label>
                <Select
                  value={formData.intellectualProperty}
                  onValueChange={(value) => setFormData({ ...formData, intellectualProperty: value })}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select IP rights" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="client">Client Owns All IP</SelectItem>
                    <SelectItem value="consultant">Consultant Retains IP</SelectItem>
                    <SelectItem value="shared">Shared IP Rights</SelectItem>
                    <SelectItem value="licensed">Licensed to Client</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="projectScope" className="text-white">Project Scope</Label>
                <Textarea
                  id="projectScope"
                  value={formData.projectScope}
                  onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                  placeholder="Describe the consulting project scope and objectives"
                  className="bg-gray-800 border-gray-700 text-white"
                  rows={4}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderFinancialTerms = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Financial Terms</h2>
        <p className="text-white/60">Set up compensation and payment details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="currency" className="text-white">Currency</Label>
          <Select
            value={formData.currency}
            onValueChange={(value) => setFormData({ ...formData, currency: value })}
          >
            <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="USD">USD - US Dollar</SelectItem>
              <SelectItem value="EUR">EUR - Euro</SelectItem>
              <SelectItem value="GBP">GBP - British Pound</SelectItem>
              <SelectItem value="INR">INR - Indian Rupee</SelectItem>
              <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="baseSalary" className="text-white">
            {contractType === 'sponsorship' ? 'Sponsorship Amount' : 'Base Salary/Fee'}
          </Label>
          <Input
            id="baseSalary"
            type="number"
            value={formData.baseSalary}
            onChange={(e) => setFormData({ ...formData, baseSalary: e.target.value })}
            placeholder="50000"
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        <div>
          <Label htmlFor="paymentFrequency" className="text-white">Payment Frequency</Label>
          <Select
            value={formData.paymentFrequency}
            onValueChange={(value) => setFormData({ ...formData, paymentFrequency: value })}
          >
            <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="semi-annual">Semi-Annual</SelectItem>
              <SelectItem value="annual">Annual</SelectItem>
              <SelectItem value="milestone">Per Milestone</SelectItem>
              <SelectItem value="event">Per Event</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="signingBonus" className="text-white">Signing Bonus</Label>
          <Input
            id="signingBonus"
            type="number"
            value={formData.signingBonus}
            onChange={(e) => setFormData({ ...formData, signingBonus: e.target.value })}
            placeholder="0"
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        {formData.paymentFrequency === "event" && (
          <>
            <div>
              <Label htmlFor="eventName" className="text-white">Event Name</Label>
              <Input
                id="eventName"
                value={formData.eventName}
                onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                placeholder="e.g., Valorant Champions 2024"
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div>
              <Label htmlFor="eventLink" className="text-white">Event Link</Label>
              <Input
                id="eventLink"
                value={formData.eventLink}
                onChange={(e) => setFormData({ ...formData, eventLink: e.target.value })}
                placeholder="https://example.com/event"
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <Label className="text-white">Performance Bonuses</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setFormData({
              ...formData,
              performanceBonuses: [...formData.performanceBonuses, { metric: "", target: "", bonus: "" }]
            })}
            className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Bonus
          </Button>
        </div>
        <div className="space-y-3">
          {formData.performanceBonuses.map((bonus: any, index: number) => (
            <div key={index} className="flex gap-3 items-end">
              <div className="flex-1">
                <Label className="text-white text-sm">Metric</Label>
                <Input
                  value={bonus.metric}
                  onChange={(e) => {
                    const updated = [...formData.performanceBonuses];
                    updated[index].metric = e.target.value;
                    setFormData({ ...formData, performanceBonuses: updated });
                  }}
                  placeholder="e.g., Tournament Wins"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div className="flex-1">
                <Label className="text-white text-sm">Target</Label>
                <Input
                  value={bonus.target}
                  onChange={(e) => {
                    const updated = [...formData.performanceBonuses];
                    updated[index].target = e.target.value;
                    setFormData({ ...formData, performanceBonuses: updated });
                  }}
                  placeholder="e.g., 3"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div className="flex-1">
                <Label className="text-white text-sm">Bonus Amount</Label>
                <Input
                  value={bonus.bonus}
                  onChange={(e) => {
                    const updated = [...formData.performanceBonuses];
                    updated[index].bonus = e.target.value;
                    setFormData({ ...formData, performanceBonuses: updated });
                  }}
                  placeholder="e.g., 5000"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  const updated = formData.performanceBonuses.filter((_: any, i: number) => i !== index);
                  setFormData({ ...formData, performanceBonuses: updated });
                }}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReview = () => {
    const config = contractTypeConfig[contractType as keyof typeof contractTypeConfig];
    const Icon = config.icon;

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Review Contract</h2>
          <p className="text-white/60">Review your contract details before submitting</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Icon className={`w-5 h-5 ${config.color}`} />
                Contract Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-white/60 text-sm">Contract Type</p>
                <p className="text-white font-medium">{config.title}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Title</p>
                <p className="text-white font-medium">{formData.title || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Recipient</p>
                <p className="text-white font-medium">{formData.recipientName || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Duration</p>
                <p className="text-white font-medium">
                  {formData.startDate && formData.endDate 
                    ? `${new Date(formData.startDate).toLocaleDateString()} - ${new Date(formData.endDate).toLocaleDateString()}`
                    : 'Not specified'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-400" />
                Financial Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-white/60 text-sm">Base Amount</p>
                <p className="text-white font-medium text-xl">
                  {formData.currency} {formData.baseSalary ? Number(formData.baseSalary).toLocaleString() : '0'}
                </p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Payment Frequency</p>
                <p className="text-white font-medium capitalize">{formData.paymentFrequency}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Signing Bonus</p>
                <p className="text-white font-medium">
                  {formData.currency} {formData.signingBonus ? Number(formData.signingBonus).toLocaleString() : '0'}
                </p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Performance Bonuses</p>
                <p className="text-white font-medium">{formData.performanceBonuses.length} configured</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gray-800/50 backdrop-blur-md border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Billing Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { tier: "normal", price: "₹100", label: "Normal" },
                { tier: "pro", price: "₹500", label: "Pro" }
              ].map((plan) => (
                <button
                  key={plan.tier}
                  onClick={() => setSelectedTier(plan.tier as "normal" | "pro")}
                  className={`
                    p-6 rounded-lg border-2 text-left transition-all
                    ${selectedTier === plan.tier
                      ? 'bg-purple-500/20 border-purple-500 shadow-lg'
                      : 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
                    }
                  `}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-lg font-semibold ${
                      selectedTier === plan.tier ? 'text-purple-400' : 'text-white'
                    }`}>
                      {plan.label}
                    </span>
                    <span className="text-2xl font-bold text-white">{plan.price}</span>
                  </div>
                  <ul className="space-y-2">
                    {getTierFeatures(plan.tier).map((feature: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                        {plan.tier === "pro" ? 
                          <Check className="w-4 h-4 text-green-400" /> : 
                          plan.tier === "normal" && i < 2 ? 
                          <Check className="w-4 h-4 text-green-400" /> : 
                          <AlertCircle className="w-4 h-4 text-gray-500" />
                        }
                        {feature}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin/contracts")}
              className="text-white/60 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-white">Create Contract</h1>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-12 h-12 rounded-full
                    ${currentStep >= step.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-500'
                    }
                  `}>
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`
                      h-1 w-24 mx-2
                      ${currentStep > step.id ? 'bg-purple-600' : 'bg-gray-800'}
                    `} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between max-w-4xl mx-auto mt-2">
            {steps.map((step) => (
              <p key={step.id} className={`
                text-sm
                ${currentStep >= step.id ? 'text-white' : 'text-gray-500'}
              `}>
                {step.title}
              </p>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-4xl mx-auto">
          {currentStep === 1 && renderContractTypeSelection()}
          {currentStep === 2 && renderBasicInformation()}
          {currentStep === 3 && renderSpecificDetails()}
          {currentStep === 4 && renderFinancialTerms()}
          {currentStep === 5 && renderReview()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={handleBack}
              disabled={currentStep === 1}
              variant="outline"
              className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            {currentStep < steps.length ? (
              <Button
                onClick={handleNext}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    toast({
                      title: "Draft Saved",
                      description: "Contract draft has been saved successfully.",
                    });
                  }}
                  variant="outline"
                  className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Draft
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Create Contract
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Complete Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-white/80">Pro tier contract: ₹500</p>
              <div className="space-y-3">
                {['UPI', 'Credit Card', 'Debit Card', 'Internet Banking'].map((method) => (
                  <label key={method} className="flex items-center p-3 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-800">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <span className="text-white">{method}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setShowPaymentModal(false)}
                  variant="outline"
                  className="flex-1 bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    if (selectedPaymentMethod) {
                      createContract();
                      setShowPaymentModal(false);
                    } else {
                      toast({
                        title: "Select Payment Method",
                        description: "Please select a payment method to continue",
                        variant: "destructive",
                      });
                    }
                  }}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Pay ₹500
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  );
}