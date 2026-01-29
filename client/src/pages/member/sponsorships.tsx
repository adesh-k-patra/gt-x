import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Award,
  DollarSign,
  Calendar,
  Target,
  TrendingUp,
  Upload,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  FileText,
  MessageSquare,
  Eye,
  Search,
  Filter,
  BarChart,
  AlertCircle
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function MemberSponsorshipsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("active");
  const [showSubmitProofModal, setShowSubmitProofModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [proofType, setProofType] = useState("screenshot");
  const [proofLink, setProofLink] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofNotes, setProofNotes] = useState("");

  // Sample sponsorship data
  const sponsorships = [
    {
      id: 1,
      sponsor: "Nike Gaming",
      logo: "👟",
      type: "Brand Ambassador",
      status: "active",
      value: "$50,000/year",
      startDate: "2025-01-01",
      endDate: "2025-12-31",
      totalGoals: 12,
      completedGoals: 7,
      goals: [
        {
          id: 1,
          name: "Social Media Posts",
          description: "Post gaming content featuring Nike gear",
          target: "20 posts/month",
          current: 15,
          total: 20,
          deadline: "2025-06-30",
          status: "in_progress",
          reward: "$1,000"
        },
        {
          id: 2,
          name: "Event Appearance",
          description: "Attend Gaming Expo 2025 wearing Nike apparel",
          status: "pending_approval",
          submittedDate: "2025-06-25",
          proof: "Event photos and attendance confirmation",
          reward: "$2,500"
        },
        {
          id: 3,
          name: "Q1 2025 Performance",
          description: "Achieve social media engagement targets",
          status: "completed",
          completedDate: "2025-03-31",
          reward: "$5,000",
          result: "Target exceeded by 120%"
        }
      ]
    },
    {
      id: 2,
      sponsor: "Razer",
      logo: "🎮",
      type: "Equipment Sponsorship",
      status: "active",
      value: "$30,000/year",
      startDate: "2025-02-01",
      endDate: "2026-01-31",
      totalGoals: 8,
      completedGoals: 4,
      goals: [
        {
          id: 4,
          name: "Streaming Hours",
          description: "Stream using Razer equipment",
          target: "100 hours/month",
          current: 82,
          total: 100,
          deadline: "2025-06-30",
          status: "in_progress",
          reward: "$1,500"
        },
        {
          id: 5,
          name: "Product Review",
          description: "Create video review of new Razer headset",
          status: "completed",
          completedDate: "2025-06-15",
          reward: "$2,500",
          result: "Video reached 50K views"
        }
      ]
    },
    {
      id: 3,
      sponsor: "Red Bull Gaming",
      logo: "🔴",
      type: "Energy Partner",
      status: "ended",
      value: "$25,000/year",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      totalGoals: 10,
      completedGoals: 10,
      goals: []
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "ended":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getGoalStatusColor = (status: string) => {
    switch (status) {
      case "in_progress":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "pending_approval":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "completed":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const handleSubmitProof = (goal: any) => {
    setSelectedGoal(goal);
    setShowSubmitProofModal(true);
    // Reset form
    setProofType("screenshot");
    setProofLink("");
    setProofFile(null);
    setProofNotes("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFile(file);
    }
  };

  const handleProofSubmit = () => {
    const proofData = {
      goalId: selectedGoal?.id,
      type: proofType,
      link: proofType === "link" || proofType === "video" ? proofLink : undefined,
      file: proofType === "screenshot" || proofType === "document" ? proofFile : undefined,
      notes: proofNotes,
      submittedAt: new Date().toISOString()
    };

    // Submit proof via API
    apiRequest("POST", `/api/member/sponsorships/${selectedGoal?.id}/proof`, proofData)
      .then(() => {
        // Close modal and show success message
        setShowSubmitProofModal(false);
        
        // Show success toast
        toast({
          title: "Proof Submitted Successfully",
          description: `Your ${proofType} proof for "${selectedGoal?.name}" has been submitted for review.`,
        });
        
        // Reset form
        setProofType("screenshot");
        setProofFile(null);
        setProofLink("");
        setProofNotes("");
      })
      .catch(error => {
        toast({
          title: "Error",
          description: error.message || "Failed to submit proof. Please try again.",
          variant: "destructive",
        });
      });
  };

  const filteredSponsorships = sponsorships.filter(sponsorship => {
    const matchesSearch = sponsorship.sponsor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sponsorship.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "all" || sponsorship.status === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">My Sponsorships</h1>
            <p className="text-gray-400 mt-2">
              Manage your sponsorship goals and track performance
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="glass border-glass text-white">
              <BarChart className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Active Sponsorships</p>
                  <p className="text-2xl font-bold text-white">2</p>
                </div>
                <Award className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Value</p>
                  <p className="text-2xl font-bold text-white">$80,000</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Goals Completed</p>
                  <p className="text-2xl font-bold text-white">21/30</p>
                </div>
                <Target className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Success Rate</p>
                  <p className="text-2xl font-bold text-white">92%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Tabs */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search sponsorships..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass border-glass text-white placeholder-gray-400"
            />
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="glass border-glass">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="ended">Ended</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Sponsorships List */}
        <div className="space-y-6">
          {filteredSponsorships.map((sponsorship) => (
            <Card key={sponsorship.id} className="glass-card border-glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center text-3xl">
                      {sponsorship.logo}
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl">{sponsorship.sponsor}</CardTitle>
                      <p className="text-gray-400">{sponsorship.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge className={getStatusColor(sponsorship.status)}>
                      {sponsorship.status.charAt(0).toUpperCase() + sponsorship.status.slice(1)}
                    </Badge>
                    <div className="text-right">
                      <p className="text-white font-semibold">{sponsorship.value}</p>
                      <p className="text-gray-400 text-sm">
                        {new Date(sponsorship.startDate).toLocaleDateString()} - {new Date(sponsorship.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              {sponsorship.status === "active" && (
                <CardContent className="space-y-4">
                  {/* Progress Overview */}
                  <div className="bg-black/20 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">Overall Progress</span>
                      <span className="text-white">{sponsorship.completedGoals}/{sponsorship.totalGoals} goals</span>
                    </div>
                    <Progress 
                      value={(sponsorship.completedGoals / sponsorship.totalGoals) * 100} 
                      className="h-2"
                    />
                  </div>

                  {/* Active Goals */}
                  {sponsorship.goals.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-white font-semibold">Current Goals</h4>
                      
                      {sponsorship.goals.map((goal) => (
                        <div key={goal.id} className="bg-black/20 p-4 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-medium">{goal.name}</span>
                            <Badge className={`${getGoalStatusColor(goal.status)} text-xs`}>
                              {goal.status.replace('_', ' ').toUpperCase()}
                            </Badge>
                          </div>
                          
                          <p className="text-gray-400 text-sm mb-3">{goal.description}</p>
                          
                          {goal.status === "in_progress" && (
                            <>
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-gray-400">Progress: {goal.current}/{goal.total}</span>
                                <span className="text-green-400">{goal.reward}</span>
                              </div>
                              <Progress value={((goal.current || 0) / (goal.total || 1)) * 100} className="h-2 mb-3" />
                              <Button 
                                size="sm" 
                                className="w-full btn-primary"
                                onClick={() => handleSubmitProof(goal)}
                              >
                                <Upload className="w-4 h-4 mr-2" />
                                Submit Proof
                              </Button>
                            </>
                          )}
                          
                          {goal.status === "pending_approval" && (
                            <div className="flex items-center justify-between">
                              <div className="text-sm">
                                <p className="text-yellow-400">Submitted: {goal.submittedDate}</p>
                                <p className="text-gray-400">Proof: {goal.proof}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                                <Button size="sm" className="btn-decline">
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </div>
                            </div>
                          )}
                          
                          {goal.status === "completed" && (
                            <div className="flex items-center justify-between text-sm">
                              <div>
                                <p className="text-green-400">Completed: {goal.completedDate}</p>
                                <p className="text-gray-400">Result: {goal.result}</p>
                              </div>
                              <span className="text-green-400 font-semibold">{goal.reward} earned</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Submit Proof Modal */}
        <Dialog open={showSubmitProofModal} onOpenChange={setShowSubmitProofModal}>
          <DialogContent className="glass-modal max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white">Submit Goal Proof</DialogTitle>
              <DialogDescription className="text-gray-400">
                Upload evidence to verify goal completion
              </DialogDescription>
            </DialogHeader>
            
            {selectedGoal && (
              <div className="space-y-4">
                <div className="bg-black/20 p-4 rounded-lg">
                  <h4 className="text-white font-medium">{selectedGoal.name}</h4>
                  <p className="text-gray-400 text-sm mt-1">{selectedGoal.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-gray-400 text-sm">Progress: {selectedGoal.current}/{selectedGoal.total}</span>
                    <span className="text-green-400">{selectedGoal.reward}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">
                      Proof Type
                    </label>
                    <select 
                      className="w-full glass border-glass text-white p-2 rounded-lg"
                      value={proofType}
                      onChange={(e) => setProofType(e.target.value)}
                    >
                      <option value="screenshot">Screenshot</option>
                      <option value="link">Link</option>
                      <option value="document">Document</option>
                      <option value="video">Video (Link)</option>
                    </select>
                  </div>
                  
                  {/* File Upload for Screenshot/Document */}
                  {(proofType === "screenshot" || proofType === "document") && (
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">
                        Upload {proofType === "screenshot" ? "Screenshot" : "Document"}
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          accept={proofType === "screenshot" ? "image/*" : ".pdf,.doc,.docx"}
                          className="hidden"
                          id="file-upload"
                        />
                        <label 
                          htmlFor="file-upload"
                          className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center block cursor-pointer hover:border-white/40 transition-colors"
                        >
                          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                          {proofFile ? (
                            <div>
                              <p className="text-white font-medium">{proofFile.name}</p>
                              <p className="text-gray-400 text-sm mt-1">Click to change file</p>
                            </div>
                          ) : (
                            <>
                              <p className="text-gray-400">Click to upload or drag and drop</p>
                              <p className="text-gray-500 text-sm mt-1">
                                {proofType === "screenshot" ? "PNG, JPG up to 10MB" : "PDF, DOC, DOCX up to 10MB"}
                              </p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>
                  )}
                  
                  {/* Link Input for Link/Video */}
                  {(proofType === "link" || proofType === "video") && (
                    <div>
                      <label className="text-white text-sm font-medium mb-2 block">
                        {proofType === "video" ? "Video URL" : "Link URL"}
                      </label>
                      <Input
                        type="url"
                        value={proofLink}
                        onChange={(e) => setProofLink(e.target.value)}
                        placeholder={proofType === "video" ? "https://youtube.com/watch?v=..." : "https://example.com/proof"}
                        className="w-full glass border-glass text-white"
                      />
                      {proofType === "video" && (
                        <p className="text-gray-400 text-sm mt-1">
                          Supported: YouTube, Vimeo, Twitch clips
                        </p>
                      )}
                    </div>
                  )}
                  
                  <div>
                    <label className="text-white text-sm font-medium mb-2 block">
                      Additional Notes
                    </label>
                    <textarea
                      className="w-full glass border-glass text-white p-3 rounded-lg h-24"
                      placeholder="Add any relevant information..."
                      value={proofNotes}
                      onChange={(e) => setProofNotes(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-end space-x-3 pt-4">
                  <Button variant="outline" className="glass border-glass text-white" onClick={() => setShowSubmitProofModal(false)}>
                    Cancel
                  </Button>
                  <Button 
                    className="btn-primary" 
                    onClick={handleProofSubmit}
                    disabled={
                      (proofType === "screenshot" || proofType === "document") && !proofFile ||
                      (proofType === "link" || proofType === "video") && !proofLink
                    }
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Submit Proof
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MemberLayout>
  );
}