import { useState } from "react";
import { useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft,
  Building,
  Phone,
  Mail,
  Globe,
  MapPin,
  Calendar,
  DollarSign,
  Target,
  TrendingUp,
  FileText,
  Upload,
  Download,
  MessageSquare,
  Edit3,
  CheckCircle,
  Clock,
  AlertTriangle,
  Plus,
  Eye,
  Link as LinkIcon,
  X,
  ExternalLink,
  AlertCircle,
  Printer,
  Star,
  Users
} from "lucide-react";
import { Link as RouterLink } from "wouter";

export default function SponsorshipDetailsPage() {
  const [match, params] = useRoute("/admin/sponsorship-details/:id");
  const [activeTab, setActiveTab] = useState("overview");
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [isDocumentDialogOpen, setIsDocumentDialogOpen] = useState(false);
  const [isLinkSubmissionOpen, setIsLinkSubmissionOpen] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<any>(null);
  const [isVerificationDialogOpen, setIsVerificationDialogOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  
  // Mock data for the sponsorship
  const sponsorship = {
    id: params?.id || "1",
    sponsor: "TechGaming Corp",
    logo: "TC",
    contactPerson: "Sarah Johnson",
    email: "sarah.johnson@techgaming.com",
    phone: "+1 (555) 123-4567",
    website: "https://techgaming.com",
    address: "123 Tech Street, San Francisco, CA 94105",
    dealValue: 50000,
    monthlyPayment: 4167,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "active",
    category: "Hardware",
    priority: "high",
    progress: 75,
    description: "Strategic partnership with TechGaming Corp for gaming hardware sponsorship, including peripherals, equipment, and tournament support.",
    deliverables: [
      "Monthly content creation (4 videos)",
      "Tournament equipment usage",
      "Social media promotion (weekly posts)",
      "Product review streams",
      "Event appearances (2 per quarter)"
    ],
    terms: {
      exclusivity: "Gaming peripherals only",
      territory: "North America",
      duration: "12 months",
      renewal: "Auto-renewal with 30-day notice",
      paymentTerms: "Net 30"
    },
    milestones: [
      { 
        id: 1, 
        title: "Contract Signing", 
        date: "2024-01-01", 
        status: "completed", 
        progress: 100,
        submittedLinks: [
          { url: "https://docusign.com/contract-123", title: "Signed Contract Document", submittedAt: "2024-01-01", status: "approved", type: "document" }
        ],
        documents: [
          { id: 1, name: "Contract_Signed.pdf", type: "pdf", size: "2.1 MB", uploadDate: "2024-01-01", status: "approved" }
        ]
      },
      { 
        id: 2, 
        title: "Q1 Content Delivery", 
        date: "2024-03-31", 
        status: "completed", 
        progress: 100,
        submittedLinks: [
          { url: "https://youtube.com/watch?v=abc123", title: "Gaming Setup Review", submittedAt: "2024-02-15", status: "approved", type: "link" },
          { url: "https://twitter.com/gamer/status/123", title: "Product Announcement Tweet", submittedAt: "2024-03-01", status: "approved", type: "link" },
          { url: "https://twitch.tv/stream/456", title: "Live Stream with Products", submittedAt: "2024-03-25", status: "pending", type: "link" }
        ],
        documents: [
          { id: 1, name: "Content_Performance_Report.pdf", type: "pdf", size: "1.8 MB", uploadDate: "2024-03-30", status: "approved" },
          { id: 2, name: "Social_Media_Analytics.pdf", type: "pdf", size: "2.4 MB", uploadDate: "2024-03-31", status: "approved" }
        ]
      },
      { 
        id: 3, 
        title: "Mid-Year Review", 
        date: "2024-06-30", 
        status: "completed", 
        progress: 100,
        submittedLinks: [
          { url: "https://analytics.example.com/report", title: "Performance Analytics Report", submittedAt: "2024-06-30", status: "approved", type: "link" }
        ],
        documents: [
          { id: 1, name: "Mid_Year_Review.pdf", type: "pdf", size: "3.2 MB", uploadDate: "2024-06-30", status: "approved" }
        ]
      },
      { 
        id: 4, 
        title: "Q3 Tournament Participation", 
        date: "2024-09-30", 
        status: "in_progress", 
        progress: 60,
        submittedLinks: [
          { url: "https://tournament.com/team-profile", title: "Team Registration", submittedAt: "2024-07-15" },
          { url: "https://instagram.com/post/789", title: "Tournament Preparation Post", submittedAt: "2024-08-20" }
        ]
      },
      { 
        id: 5, 
        title: "Annual Review", 
        date: "2024-12-31", 
        status: "pending", 
        progress: 0,
        submittedLinks: []
      }
    ]
  };

  const documents = [
    {
      id: 1,
      name: "Sponsorship Agreement 2024",
      type: "contract",
      uploadDate: "2024-01-01",
      size: "2.4 MB",
      url: "#"
    },
    {
      id: 2,
      name: "Q1 Performance Report",
      type: "report",
      uploadDate: "2024-04-01",
      size: "1.8 MB",
      url: "#"
    },
    {
      id: 3,
      name: "Brand Guidelines",
      type: "guidelines",
      uploadDate: "2024-01-15",
      size: "5.2 MB",
      url: "#"
    }
  ];

  const notes = [
    {
      id: 1,
      type: "meeting",
      title: "Q2 Review Meeting",
      content: "Discussed performance metrics and upcoming campaigns. Sponsor satisfied with content quality and engagement rates.",
      author: "Marketing Team",
      date: "2024-06-15",
      private: false
    },
    {
      id: 2,
      type: "communication",
      title: "Payment Confirmation",
      content: "Confirmed receipt of Q2 payment. All deliverables on track for Q3.",
      author: "Finance Team",
      date: "2024-06-30",
      private: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'in_progress': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'pending': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'in_progress': return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'pending': return <AlertTriangle className="w-5 h-5 text-gray-400" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Print Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @media print {
            body { background: white !important; color: black !important; }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            .glass-card { background: white !important; border: 1px solid #ccc !important; }
            .text-white { color: black !important; }
            .text-secondary { color: #666 !important; }
            .bg-gradient-to-br { background: white !important; }
            .print-header { 
              display: flex !important; 
              justify-content: space-between !important; 
              align-items: center !important; 
              margin-bottom: 20px !important; 
              border-bottom: 2px solid #000 !important; 
              padding-bottom: 15px !important;
            }
            .print-logo { width: 100px !important; height: auto !important; }
            .print-brand-logo { width: 80px !important; height: auto !important; }
            .print-title { 
              font-size: 24px !important; 
              font-weight: bold !important; 
              text-align: center !important; 
              margin: 0 !important;
            }
            .print-section { 
              page-break-inside: avoid !important; 
              margin-bottom: 20px !important; 
            }
            .print-milestone { 
              border: 1px solid #ddd !important; 
              padding: 10px !important; 
              margin-bottom: 10px !important; 
            }
            .print-link { 
              background: #f5f5f5 !important; 
              padding: 5px !important; 
              margin: 2px 0 !important; 
              border-left: 3px solid #007bff !important;
            }
          }
        `
      }} />
      
      <AdminLayout>
        {/* Print Header - Only visible when printing */}
        <div className="print-only hidden">
          <div className="print-header">
            <div className="flex items-center space-x-4">
              <svg className="print-logo w-16 h-16" viewBox="0 0 100 100" fill="none">
                <rect width="100" height="100" rx="20" fill="#8B5CF6"/>
                <text x="50" y="35" textAnchor="middle" className="text-white text-2xl font-bold">GT</text>
                <text x="50" y="65" textAnchor="middle" className="text-white text-xs">PAY NOW</text>
              </svg>
              <div>
                <h1 className="text-xl font-bold">Gamers Tag</h1>
                <p className="text-sm text-gray-600">Professional Gaming Financial Platform</p>
              </div>
            </div>
            <div className="print-title">
              SPONSORSHIP AGREEMENT REPORT
            </div>
            <div className="flex items-center space-x-4">
              <div className="print-brand-logo">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                  <Building className="w-8 h-8 text-gray-500" />
                </div>
              </div>
              <div className="text-right">
                <h2 className="font-bold">{sponsorship.sponsor}</h2>
                <p className="text-sm text-gray-600">Sponsor</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center space-x-4 no-print">
          <RouterLink href="/admin/sponsorships">
            <Button variant="ghost" size="sm" className="glass">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </RouterLink>
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-16 h-16 glass-accent rounded-xl flex items-center justify-center">
                <Building className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">{sponsorship.sponsor}</h1>
                <div className="flex items-center space-x-3 mt-2">
                  <Badge className={getStatusColor(sponsorship.status)}>
                    {sponsorship.status.charAt(0).toUpperCase() + sponsorship.status.slice(1)}
                  </Badge>
                  <Badge variant="outline" className="text-blue-400 border-blue-400">
                    {sponsorship.category}
                  </Badge>
                  <span className="text-secondary">Contract: SP-{sponsorship.id}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="glass" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" className="glass">
              <MessageSquare className="w-4 h-4 mr-2" />
              Contact
            </Button>
            <Button variant="outline" className="glass">
              <Edit3 className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 glass-strong rounded-xl">
                  <DollarSign className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <p className="text-secondary text-sm">Total Value</p>
                  <p className="text-2xl font-bold text-white">${sponsorship.dealValue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 glass-strong rounded-xl">
                  <Calendar className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-secondary text-sm">Monthly Payment</p>
                  <p className="text-2xl font-bold text-white">${sponsorship.monthlyPayment.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 glass-strong rounded-xl">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-secondary text-sm">Progress</p>
                  <p className="text-2xl font-bold text-white">{sponsorship.progress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 glass-strong rounded-xl">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-secondary text-sm">Performance</p>
                  <p className="text-2xl font-bold text-white">Excellent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="glass w-full justify-start">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress & Milestones</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="notes">Notes & Updates</TabsTrigger>
            <TabsTrigger value="contact">Contact Info</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-card border-glass">
                <CardHeader>
                  <CardTitle className="text-white">Contract Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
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
                    <Label className="text-secondary">Description</Label>
                    <p className="text-white mt-1">{sponsorship.description}</p>
                  </div>
                  <div>
                    <Label className="text-secondary">Contract Progress</Label>
                    <div className="mt-2">
                      <Progress value={sponsorship.progress} className="h-2 glass" />
                      <p className="text-sm text-secondary mt-1">{sponsorship.progress}% Complete</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-glass">
                <CardHeader>
                  <CardTitle className="text-white">Terms & Conditions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(sponsorship.terms).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                      <span className="text-white">{value}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white">Deliverables</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sponsorship.deliverables.map((deliverable, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 glass rounded-lg">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-white">{deliverable}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white">Milestones & Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sponsorship.milestones.map((milestone) => (
                  <div key={milestone.id} className="p-4 glass rounded-lg">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex-shrink-0">
                        {getMilestoneIcon(milestone.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium">{milestone.title}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(milestone.status)}>
                              {milestone.status.replace('_', ' ')}
                            </Badge>
                            {milestone.status !== 'completed' && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="glass"
                                onClick={() => {
                                  setSelectedMilestone(milestone);
                                  setIsLinkSubmissionOpen(true);
                                }}
                              >
                                <Upload className="w-3 h-3 mr-1" />
                                Upload Goal
                              </Button>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-secondary">
                          <span>Due: {new Date(milestone.date).toLocaleDateString()}</span>
                          <span>Progress: {milestone.progress}%</span>
                          <span>Links: {milestone.submittedLinks?.length || 0}</span>
                        </div>
                        {milestone.progress > 0 && (
                          <Progress value={milestone.progress} className="h-1 mt-2" />
                        )}
                      </div>
                    </div>
                    
                    {/* Submitted Links */}
                    {milestone.submittedLinks && milestone.submittedLinks.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <h5 className="text-white text-sm font-medium">Submitted Links:</h5>
                        <div className="space-y-2">
                          {milestone.submittedLinks.map((link, index) => (
                            <div key={index} className="flex items-center justify-between p-3 glass-strong rounded-lg">
                              <div className="flex items-center space-x-3">
                                <LinkIcon className="w-4 h-4 text-blue-400" />
                                <div>
                                  <p className="text-white text-sm font-medium">{link.title}</p>
                                  <p className="text-secondary text-xs">
                                    Submitted: {new Date(link.submittedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className={`${
                                  link.status === 'approved' ? 'bg-green-500/20 text-green-300' :
                                  link.status === 'pending' ? 'bg-yellow-500/20 text-yellow-300' :
                                  'bg-red-500/20 text-red-300'
                                } text-xs`}>
                                  {link.status}
                                </Badge>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass"
                                  onClick={() => window.open(link.url, '_blank')}
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass text-green-400 hover:text-green-300"
                                  onClick={() => {
                                    setSelectedSubmission({ ...link, milestoneId: milestone.id });
                                    setIsVerificationDialogOpen(true);
                                  }}
                                >
                                  <CheckCircle className="w-3 h-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass text-red-400 hover:text-red-300"
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Uploaded Documents */}
                    {milestone.documents && milestone.documents.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <h5 className="text-white text-sm font-medium">Uploaded Documents:</h5>
                        <div className="space-y-2">
                          {milestone.documents.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 glass-strong rounded-lg">
                              <div className="flex items-center space-x-3">
                                <FileText className="w-4 h-4 text-red-400" />
                                <div>
                                  <p className="text-white text-sm font-medium">{doc.name}</p>
                                  <p className="text-secondary text-xs">
                                    {doc.size} • Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className={`${
                                  doc.status === 'approved' ? 'bg-green-500/20 text-green-300' :
                                  doc.status === 'pending' ? 'bg-yellow-500/20 text-yellow-300' :
                                  'bg-red-500/20 text-red-300'
                                } text-xs`}>
                                  {doc.status}
                                </Badge>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass"
                                  onClick={() => window.open(`/documents/${doc.id}`, '_blank')}
                                >
                                  <Download className="w-3 h-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass text-green-400 hover:text-green-300"
                                  onClick={() => {
                                    setSelectedSubmission({ ...doc, milestoneId: milestone.id, type: 'document' });
                                    setIsVerificationDialogOpen(true);
                                  }}
                                >
                                  <CheckCircle className="w-3 h-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="glass text-red-400 hover:text-red-300"
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Link Submission Modal */}
            <Dialog open={isLinkSubmissionOpen} onOpenChange={setIsLinkSubmissionOpen}>
              <DialogContent className="glass-card border-glass max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-white">
                    Upload Goal Details for: {selectedMilestone?.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Tabs defaultValue="links" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 glass">
                      <TabsTrigger value="links">Add Links</TabsTrigger>
                      <TabsTrigger value="documents">Upload Documents</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="links" className="space-y-4">
                      <div className="p-4 glass rounded-lg">
                    <p className="text-secondary text-sm mb-2">
                      Due Date: {selectedMilestone && new Date(selectedMilestone.date).toLocaleDateString()}
                    </p>
                    <p className="text-secondary text-sm">
                      Current Progress: {selectedMilestone?.progress || 0}%
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white">Link Title</Label>
                      <Input className="glass" placeholder="e.g., YouTube Video - Product Review" />
                    </div>
                    
                    <div>
                      <Label className="text-white">Link URL</Label>
                      <Input className="glass" placeholder="https://..." />
                    </div>
                    
                    <div>
                      <Label className="text-white">Description (Optional)</Label>
                      <Textarea className="glass" placeholder="Brief description of the link content" rows={3} />
                    </div>
                  </div>
                  
                  <div className="border-t border-glass pt-4">
                    <h4 className="text-white font-medium mb-3">Add Another Link</h4>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <Input className="glass" placeholder="Link Title" />
                        <Input className="glass" placeholder="Link URL" />
                      </div>
                      <Button variant="outline" size="sm" className="glass">
                        <Plus className="w-3 h-3 mr-1" />
                        Add More Links
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-glass">
                    <p className="text-secondary text-sm">
                      Note: Links will be reviewed and approved by the sponsor
                    </p>
                    <div className="flex space-x-2">
                      <Button variant="outline" onClick={() => setIsLinkSubmissionOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="glass-accent">
                        Submit Links
                      </Button>
                    </div>
                  </div>
                    </TabsContent>
                    
                    <TabsContent value="documents" className="space-y-4">
                      <div className="p-4 glass rounded-lg">
                        <h4 className="text-white font-medium mb-4">Upload PDF Documents</h4>
                        <div className="border-2 border-dashed border-glass rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-secondary mx-auto mb-2" />
                          <p className="text-secondary mb-2">Drop files here or click to browse</p>
                          <p className="text-xs text-secondary">Supports PDF files up to 10MB</p>
                          <Input type="file" accept=".pdf" className="hidden" />
                          <Button variant="outline" className="mt-2">
                            Browse Files
                          </Button>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-glass">
                    <p className="text-secondary text-sm">
                      Documents and links will be reviewed by the sponsor
                    </p>
                    <div className="flex space-x-2">
                      <Button variant="outline" onClick={() => setIsLinkSubmissionOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="glass-accent">
                        Submit Goal Details
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Documents</h3>
              <Dialog open={isDocumentDialogOpen} onOpenChange={setIsDocumentDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="glass-accent">
                    <Plus className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-glass">
                  <DialogHeader>
                    <DialogTitle className="text-white">Upload Document</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white">Document Name</Label>
                      <Input className="glass" placeholder="Enter document name" />
                    </div>
                    <div>
                      <Label className="text-white">Document Type</Label>
                      <Select>
                        <SelectTrigger className="glass">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="report">Report</SelectItem>
                          <SelectItem value="guidelines">Guidelines</SelectItem>
                          <SelectItem value="invoice">Invoice</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-white">File Upload</Label>
                      <div className="border-2 border-dashed border-glass rounded-lg p-6 text-center glass">
                        <Upload className="w-8 h-8 text-muted mx-auto mb-2" />
                        <p className="text-secondary">Drag and drop file here or click to browse</p>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsDocumentDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="glass-accent">
                        Upload
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.map((doc) => (
                <Card key={doc.id} className="glass-card border-glass hover:border-primary/30 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 glass-accent rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium text-sm">{doc.name}</h4>
                          <p className="text-secondary text-xs">{doc.type}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-secondary mb-3">
                      <p>Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}</p>
                      <p>Size: {doc.size}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="glass flex-1">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm" className="glass">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Updates & Notes</h3>
              <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="glass-accent">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Note
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-glass">
                  <DialogHeader>
                    <DialogTitle className="text-white">Add Update Note</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white">Note Title</Label>
                      <Input className="glass" placeholder="Enter note title" />
                    </div>
                    <div>
                      <Label className="text-white">Note Type</Label>
                      <Select>
                        <SelectTrigger className="glass">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="meeting">Meeting</SelectItem>
                          <SelectItem value="communication">Communication</SelectItem>
                          <SelectItem value="milestone">Milestone</SelectItem>
                          <SelectItem value="issue">Issue</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-white">Content</Label>
                      <Textarea className="glass" placeholder="Enter note content" rows={4} />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsNoteDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button className="glass-accent">
                        Save Note
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {notes.map((note) => (
                <Card key={note.id} className="glass-card border-glass">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-white font-medium">{note.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {note.type}
                          </Badge>
                          <span className="text-secondary text-xs">
                            by {note.author} • {new Date(note.date).toLocaleDateString()}
                          </span>
                          {note.private && (
                            <Badge variant="outline" className="text-xs text-orange-400">
                              Private
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary text-sm">{note.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-6">
            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-blue-400" />
                      <div>
                        <Label className="text-secondary">Primary Contact</Label>
                        <p className="text-white">{sponsorship.contactPerson}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-emerald-400" />
                      <div>
                        <Label className="text-secondary">Email</Label>
                        <p className="text-white">{sponsorship.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blue-400" />
                      <div>
                        <Label className="text-secondary">Phone</Label>
                        <p className="text-white">{sponsorship.phone}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-orange-400" />
                      <div>
                        <Label className="text-secondary">Website</Label>
                        <p className="text-white">{sponsorship.website}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-red-400" />
                      <div>
                        <Label className="text-secondary">Address</Label>
                        <p className="text-white">{sponsorship.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-4">
                  <Button className="glass-accent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="glass">
                    <Phone className="w-4 h-4 mr-2" />
                    Schedule Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        
        {/* Verification Dialog */}
        <Dialog open={isVerificationDialogOpen} onOpenChange={setIsVerificationDialogOpen}>
          <DialogContent className="glass-card border-glass max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white">
                Verify Submission
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 glass rounded-lg">
                <h4 className="text-white font-medium mb-2">
                  {selectedSubmission?.type === 'document' ? 'Document' : 'Link'}: {selectedSubmission?.title || selectedSubmission?.name}
                </h4>
                <p className="text-secondary text-sm">
                  Review and verify this submission for milestone completion.
                </p>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label className="text-white">Feedback (Optional)</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Add feedback or comments..." 
                    rows={3}
                  />
                </div>
              </div>
              
              <div className="flex justify-between space-x-3">
                <Button 
                  variant="outline" 
                  className="flex-1 text-red-400 border-red-400/30 hover:bg-red-400/10"
                  onClick={() => {
                    // Handle rejection
                    setIsVerificationDialogOpen(false);
                  }}
                >
                  <X className="w-4 h-4 mr-2" />
                  Decline
                </Button>
                <Button 
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => {
                    // Handle approval
                    setIsVerificationDialogOpen(false);
                  }}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        
        </div>
      </AdminLayout>
      
      {/* Print Styles for Branded Templates */}
      <style jsx>{`
        @media print {
          @page {
            margin: 0.5in;
          }
          .no-print {
            display: none !important;
          }
          .print-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border-bottom: 2px solid #000;
            padding-bottom: 10px;
          }
          .print-logo {
            font-size: 24px;
            font-weight: bold;
          }
          .print-content {
            font-family: Arial, sans-serif;
            color: #000;
            background: white;
          }
          .milestone-item {
            page-break-inside: avoid;
            margin-bottom: 15px;
            padding: 10px;
            border: 1px solid #ccc;
          }
        }
      `}</style>
    </>
  );
}