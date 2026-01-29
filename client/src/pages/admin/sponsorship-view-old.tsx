import { useState } from "react";
import { useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter, DialogBody } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft,
  Edit3,
  FileText,
  Upload,
  Download,
  MessageSquare,
  Calendar,
  DollarSign,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  Building,
  Mail,
  Phone,
  Globe,
  Plus,
  Trash2,
  ExternalLink,
  Flag,
  Users,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";

export default function SponsorshipViewPage() {
  const [, params] = useRoute("/admin/sponsorship/:id");
  const sponsorshipId = params?.id;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDocumentDialogOpen, setIsDocumentDialogOpen] = useState(false);
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [isProgressDialogOpen, setIsProgressDialogOpen] = useState(false);

  // Mock data - in real app this would come from API
  const sponsorship = {
    id: parseInt(sponsorshipId || "1"),
    sponsorName: "GameTech Industries",
    brandContact: "Sarah Johnson",
    brandEmail: "sarah@gametech.com",
    brandPhone: "+1 (555) 123-4567",
    brandWebsite: "https://gametech.com",
    contractId: "GTI-2024-001",
    totalAmount: 75000,
    monthlyPayment: 6250,
    currency: "USD",
    startDate: "2024-01-15",
    endDate: "2024-12-15",
    status: "active",
    category: "Hardware",
    priority: "high",
    progressPercentage: 78,
    description: "Comprehensive gaming hardware sponsorship including peripherals and streaming equipment. This partnership focuses on product placement, content creation, and tournament participation.",
    goals: [
      "Monthly streaming minimum 100 hours",
      "Tournament participation (minimum 3 events)",
      "Social media promotion (weekly posts)",
      "Product review videos (monthly)",
      "Unboxing content for new releases",
      "Community engagement events"
    ],
    deliverables: [
      "Twitch overlay integration",
      "YouTube content creation",
      "Event appearances",
      "Social media campaigns",
      "Product demonstrations",
      "Brand testimonials"
    ],
    paymentTerms: "Monthly payment on 1st of each month via wire transfer. 50% upfront, remaining distributed monthly.",
    createdAt: "2024-01-10",
    lastUpdate: "2024-06-20"
  };

  const documents = [
    {
      id: 1,
      fileName: "Master_Agreement_GTI_2024.pdf",
      documentType: "contract",
      description: "Primary sponsorship agreement with terms and conditions",
      uploadedBy: "John Doe",
      uploadedAt: "2024-01-10",
      fileSize: "2.4 MB",
      fileUrl: "#"
    },
    {
      id: 2,
      fileName: "Amendment_01_Payment_Terms.pdf",
      documentType: "amendment",
      description: "Updated payment schedule and bonus structure",
      uploadedBy: "Sarah Johnson",
      uploadedAt: "2024-03-15",
      fileSize: "856 KB",
      fileUrl: "#"
    },
    {
      id: 3,
      fileName: "Q1_Performance_Report.pdf",
      documentType: "report",
      description: "First quarter deliverables and performance metrics",
      uploadedBy: "Marketing Team",
      uploadedAt: "2024-04-01",
      fileSize: "1.8 MB",
      fileUrl: "#"
    },
    {
      id: 4,
      fileName: "Tournament_Footage_Highlights.mp4",
      documentType: "media",
      description: "Video highlights from major tournament appearances",
      uploadedBy: "Content Team",
      uploadedAt: "2024-05-20",
      fileSize: "145 MB",
      documentLink: "https://drive.google.com/file/d/example"
    },
    {
      id: 5,
      fileName: "Streaming_Analytics_May.pdf",
      documentType: "proof",
      description: "Monthly streaming hours and engagement metrics",
      uploadedBy: "Analytics Team",
      uploadedAt: "2024-06-01",
      fileSize: "1.2 MB",
      fileUrl: "#"
    }
  ];

  const notes = [
    {
      id: 1,
      noteType: "milestone",
      content: "Successfully completed Q1 tournament requirements. Exceeded minimum participation by appearing in 5 events instead of required 3.",
      authorName: "Tournament Manager",
      isPrivate: false,
      createdAt: "2024-04-05"
    },
    {
      id: 2,
      noteType: "brand_note",
      content: "Brand is very satisfied with social media performance. Requesting additional Instagram content for upcoming product launch.",
      authorName: "Sarah Johnson",
      isPrivate: false,
      createdAt: "2024-05-10"
    },
    {
      id: 3,
      noteType: "team_note",
      content: "Need to schedule product review video for new gaming headset. Coordinating with content team for next week.",
      authorName: "Content Manager",
      isPrivate: true,
      createdAt: "2024-06-15"
    },
    {
      id: 4,
      noteType: "general",
      content: "Contract renewal discussions initiated. Brand interested in extending partnership for another year with increased budget.",
      authorName: "Business Development",
      isPrivate: false,
      createdAt: "2024-06-20"
    }
  ];

  const progressTracking = [
    {
      id: 1,
      goalIndex: 0,
      goalDescription: "Monthly streaming minimum 100 hours",
      progressPercentage: 85,
      status: "in_progress",
      dueDate: "2024-06-30",
      notes: "On track, currently at 85 hours for June",
      lastUpdated: "2024-06-25"
    },
    {
      id: 2,
      goalIndex: 1,
      goalDescription: "Tournament participation (minimum 3 events)",
      progressPercentage: 100,
      status: "completed",
      completedDate: "2024-05-15",
      notes: "Exceeded requirement with 5 tournament participations",
      lastUpdated: "2024-05-15"
    },
    {
      id: 3,
      goalIndex: 2,
      goalDescription: "Social media promotion (weekly posts)",
      progressPercentage: 92,
      status: "in_progress",
      dueDate: "2024-12-31",
      notes: "Consistent posting schedule maintained",
      lastUpdated: "2024-06-23"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'ended': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'negotiation': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getProgressStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-400';
      case 'in_progress': return 'text-blue-400';
      case 'pending': return 'text-yellow-400';
      case 'overdue': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'contract': return <FileText className="w-5 h-5 text-blue-400" />;
      case 'amendment': return <Edit3 className="w-5 h-5 text-yellow-400" />;
      case 'report': return <TrendingUp className="w-5 h-5 text-green-400" />;
      case 'media': return <Upload className="w-5 h-5 text-purple-400" />;
      case 'proof': return <CheckCircle className="w-5 h-5 text-cyan-400" />;
      default: return <FileText className="w-5 h-5 text-gray-400" />;
    }
  };

  const getNoteTypeColor = (type: string) => {
    switch (type) {
      case 'milestone': return 'bg-emerald-500/20 text-emerald-400';
      case 'brand_note': return 'bg-blue-500/20 text-blue-400';
      case 'team_note': return 'bg-purple-500/20 text-purple-400';
      case 'general': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/admin/our-sponsorship">
              <Button variant="ghost" size="sm" className="glass">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Sponsorships
              </Button>
            </Link>
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{sponsorship.sponsorName}</h1>
                <Badge className={getStatusColor(sponsorship.status)}>
                  {sponsorship.status.charAt(0).toUpperCase() + sponsorship.status.slice(1)}
                </Badge>
                {sponsorship.priority === 'high' && (
                  <Flag className="w-5 h-5 text-red-400" />
                )}
              </div>
              <p className="text-secondary">Contract: {sponsorship.contractId}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" className="glass">
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Contract
            </Button>
            <Button className="glass-accent">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Total Value</p>
                  <p className="text-2xl font-bold text-white">
                    ${sponsorship.totalAmount.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Monthly Payment</p>
                  <p className="text-2xl font-bold text-white">
                    ${sponsorship.monthlyPayment.toLocaleString()}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Progress</p>
                  <p className="text-2xl font-bold text-white">{sponsorship.progressPercentage}%</p>
                </div>
                <Target className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary text-sm">Days Remaining</p>
                  <p className="text-2xl font-bold text-white">
                    {Math.ceil((new Date(sponsorship.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="glass">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress Tracking</TabsTrigger>
            <TabsTrigger value="documents">Documents ({documents.length})</TabsTrigger>
            <TabsTrigger value="notes">Updates ({notes.length})</TabsTrigger>
            <TabsTrigger value="contact">Contact Info</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Contract Details */}
              <Card className="glass-card border-glass">
                <CardHeader>
                  <CardTitle className="text-white">Contract Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-secondary">Description</Label>
                    <p className="text-white mt-1">{sponsorship.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-secondary">Start Date</Label>
                      <p className="text-white">{new Date(sponsorship.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-secondary">End Date</Label>
                      <p className="text-white">{new Date(sponsorship.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-secondary">Payment Terms</Label>
                    <p className="text-white mt-1">{sponsorship.paymentTerms}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-secondary">Category</Label>
                      <Badge variant="outline" className="mt-1">{sponsorship.category}</Badge>
                    </div>
                    <div>
                      <Label className="text-secondary">Priority</Label>
                      <div className="flex items-center mt-1">
                        {sponsorship.priority === 'high' && <AlertCircle className="w-4 h-4 text-red-400 mr-1" />}
                        {sponsorship.priority === 'medium' && <Clock className="w-4 h-4 text-yellow-400 mr-1" />}
                        {sponsorship.priority === 'low' && <CheckCircle className="w-4 h-4 text-green-400 mr-1" />}
                        <span className="text-white capitalize">{sponsorship.priority}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Goals & Deliverables */}
              <Card className="glass-card border-glass">
                <CardHeader>
                  <CardTitle className="text-white">Goals & Deliverables</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-secondary">Key Goals</Label>
                    <div className="space-y-2 mt-2">
                      {sponsorship.goals.map((goal, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span className="text-white text-sm">{goal}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-secondary">Deliverables</Label>
                    <div className="space-y-2 mt-2">
                      {sponsorship.deliverables.map((deliverable, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-blue-400" />
                          <span className="text-white text-sm">{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <Card className="glass-card border-glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Progress Tracking</CardTitle>
                <Dialog open={isProgressDialogOpen} onOpenChange={setIsProgressDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="glass-accent">
                      <Plus className="w-4 h-4 mr-2" />
                      Update Progress
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle className="flex items-center">
                        <Target className="w-5 h-5 text-green-400 mr-3" />
                        Update Goal Progress
                      </DialogTitle>
                      <DialogDescription>
                        Track progress for sponsorship goals and milestones
                      </DialogDescription>
                    </DialogHeader>
                    <DialogBody>
                      <div>
                        <Label className="text-white">Select Goal</Label>
                        <Select>
                          <SelectTrigger className="glass">
                            <SelectValue placeholder="Choose goal to update" />
                          </SelectTrigger>
                          <SelectContent>
                            {sponsorship.goals.map((goal, index) => (
                              <SelectItem key={index} value={index.toString()}>{goal}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white">Progress Percentage</Label>
                        <Input className="glass" type="number" min="0" max="100" placeholder="85" />
                      </div>
                      <div>
                        <Label className="text-white">Status</Label>
                        <Select>
                          <SelectTrigger className="glass">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="in_progress">In Progress</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="overdue">Overdue</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white">Update Notes</Label>
                        <Textarea className="glass" placeholder="Progress details and notes..." />
                      </div>
                    </DialogBody>
                    <DialogFooter>
                      <Button 
                        variant="outline" 
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                        onClick={() => setIsProgressDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="bg-green-600 hover:bg-green-700 text-white">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Update Progress
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {progressTracking.map((progress) => (
                    <div key={progress.id} className="glass-strong p-4 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-white font-medium">{progress.goalDescription}</h4>
                        <Badge className={`${getProgressStatusColor(progress.status)} bg-current/20`}>
                          {progress.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-secondary text-sm">Progress</span>
                            <span className="text-white text-sm font-medium">{progress.progressPercentage}%</span>
                          </div>
                          <Progress value={progress.progressPercentage} className="h-2" />
                        </div>
                        {progress.notes && (
                          <p className="text-secondary text-sm">{progress.notes}</p>
                        )}
                        <div className="flex items-center justify-between text-xs text-secondary">
                          <span>Last updated: {new Date(progress.lastUpdated).toLocaleDateString()}</span>
                          {progress.dueDate && (
                            <span>Due: {new Date(progress.dueDate).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card className="glass-card border-glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Documents</CardTitle>
                <Dialog open={isDocumentDialogOpen} onOpenChange={setIsDocumentDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="glass-accent">
                      <Plus className="w-4 h-4 mr-2" />
                      Upload Document
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center">
                        <Upload className="w-5 h-5 text-blue-400 mr-3" />
                        Upload New Document
                      </DialogTitle>
                      <DialogDescription>
                        Add a document related to this sponsorship
                      </DialogDescription>
                    </DialogHeader>
                    <DialogBody>
                      <div>
                        <Label className="text-white">Document Type</Label>
                        <Select>
                          <SelectTrigger className="glass">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contract">Contract</SelectItem>
                            <SelectItem value="amendment">Amendment</SelectItem>
                            <SelectItem value="deliverable">Deliverable</SelectItem>
                            <SelectItem value="report">Report</SelectItem>
                            <SelectItem value="media">Media</SelectItem>
                            <SelectItem value="proof">Proof</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white">Upload Method</Label>
                        <div className="space-y-3 mt-2">
                          <Button variant="outline" className="glass w-full">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload File
                          </Button>
                          <div className="flex items-center space-x-2">
                            <hr className="flex-1 border-gray-600" />
                            <span className="text-secondary text-sm">or</span>
                            <hr className="flex-1 border-gray-600" />
                          </div>
                          <Input className="glass" placeholder="Paste document link" />
                        </div>
                      </div>
                      <div>
                        <Label className="text-white">Description</Label>
                        <Textarea className="glass" placeholder="Document description or notes" />
                      </div>
                    </DialogBody>
                    <DialogFooter>
                      <Button 
                        variant="outline" 
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                        onClick={() => setIsDocumentDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documents.map((doc) => (
                    <div key={doc.id} className="glass-strong p-4 rounded-xl">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="mt-1">
                            {getDocumentIcon(doc.documentType)}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-medium">{doc.fileName}</h4>
                            <p className="text-secondary text-sm mt-1">{doc.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-secondary">
                              <span>Uploaded by {doc.uploadedBy}</span>
                              <span>•</span>
                              <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                              <span>•</span>
                              <span>{doc.fileSize}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {doc.documentLink ? (
                            <Button variant="ghost" size="sm" className="glass">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button variant="ghost" size="sm" className="glass">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" className="glass text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notes">
            <Card className="glass-card border-glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Update Notes</CardTitle>
                <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="glass-accent">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Note
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center">
                        <FileText className="w-5 h-5 text-blue-400 mr-3" />
                        Add Update Note
                      </DialogTitle>
                      <DialogDescription>
                        Add a new note or milestone update for this sponsorship
                      </DialogDescription>
                    </DialogHeader>
                    <DialogBody>
                      <div>
                        <Label className="text-white">Note Type</Label>
                        <Select>
                          <SelectTrigger className="glass">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="team_note">Team Note</SelectItem>
                            <SelectItem value="brand_note">Brand Note</SelectItem>
                            <SelectItem value="milestone">Milestone</SelectItem>
                            <SelectItem value="general">General Update</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-white">Note Content</Label>
                        <Textarea className="glass" placeholder="Enter your update note..." rows={4} />
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="private" className="rounded" />
                        <Label htmlFor="private" className="text-white text-sm">Mark as private (internal only)</Label>
                      </div>
                    </DialogBody>
                    <DialogFooter>
                      <Button 
                        variant="outline" 
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20"
                        onClick={() => setIsNoteDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Note
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notes.map((note) => (
                    <div key={note.id} className="glass-strong p-4 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Badge className={getNoteTypeColor(note.noteType)}>
                            {note.noteType.replace('_', ' ')}
                          </Badge>
                          {note.isPrivate && (
                            <Badge variant="outline" className="text-yellow-400 border-yellow-400/30">
                              Private
                            </Badge>
                          )}
                        </div>
                        <span className="text-secondary text-xs">
                          {new Date(note.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-white mb-3">{note.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-secondary text-sm">By {note.authorName}</span>
                        <Button variant="ghost" size="sm" className="glass text-red-400">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white">Brand Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-white font-medium">{sponsorship.brandContact}</p>
                        <p className="text-secondary text-sm">Primary Contact</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-green-400" />
                      <div>
                        <p className="text-white">{sponsorship.brandEmail}</p>
                        <p className="text-secondary text-sm">Email Address</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-purple-400" />
                      <div>
                        <p className="text-white">{sponsorship.brandPhone}</p>
                        <p className="text-secondary text-sm">Phone Number</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-cyan-400" />
                      <div>
                        <a href={sponsorship.brandWebsite} target="_blank" rel="noopener noreferrer" 
                           className="text-blue-400 hover:text-blue-300">
                          {sponsorship.brandWebsite}
                        </a>
                        <p className="text-secondary text-sm">Website</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass-strong p-4 rounded-xl">
                    <h4 className="text-white font-medium mb-3">Communication Log</h4>
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="text-white">Last email: June 20, 2024</p>
                        <p className="text-secondary">Re: Q2 Performance Review</p>
                      </div>
                      <div className="text-sm">
                        <p className="text-white">Last call: June 15, 2024</p>
                        <p className="text-secondary">Contract renewal discussion</p>
                      </div>
                      <div className="text-sm">
                        <p className="text-white">Last meeting: May 30, 2024</p>
                        <p className="text-secondary">Quarterly business review</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}