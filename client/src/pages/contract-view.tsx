import React, { useState, useEffect } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import AdminLayout from '@/components/layouts/admin-layout';
import MemberLayout from '@/components/layouts/member-layout';
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  Target, 
  Award, 
  Users, 
  FileText, 
  Download, 
  Eye,
  Edit3,
  MessageSquare,
  Building2,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  TrendingUp,
  Zap,
  Trophy,
  MapPin,
  Phone,
  Mail,
  Globe,
  Plus,
  XCircle,
  Upload,
  Trash2
} from 'lucide-react';

interface ContractDocument {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  status: 'pending' | 'signed' | 'rejected';
  required: boolean;
  signedBy?: string;
  signedAt?: string;
}

interface ContractData {
  id: number;
  title: string;
  type: 'player_transfer' | 'employment' | 'sponsorship' | 'coaching' | 'content_creator';
  status: 'draft' | 'pending' | 'approved' | 'active' | 'expired';
  organization: {
    name: string;
    logo: string;
    banner: string;
    location: string;
    website: string;
    email: string;
    phone: string;
  };
  member: {
    name: string;
    avatar: string;
    role: string;
    gamertag: string;
    level: string;
  };
  details: {
    startDate: string;
    endDate: string;
    baseSalary: number;
    currency: string;
    description: string;
  };
  conditions: string[];
  bonuses: Array<{
    type: string;
    amount: number;
    condition: string;
  }>;
  goals: Array<{
    title: string;
    description: string;
    deadline: string;
    reward: number;
    status: 'pending' | 'completed' | 'failed';
  }>;
  weeklySchedule: Array<{
    day: string;
    activities: string[];
    hours: number;
  }>;
  documents: ContractDocument[];
  signatures: {
    organization: boolean;
    member: boolean;
  };
  createdAt: string;
  lastModified: string;
}

export default function ContractView() {
  const [, params] = useRoute('/contract/:id');
  const [, setLocation] = useLocation();
  const [contract, setContract] = useState<ContractData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [userRole, setUserRole] = useState<'admin' | 'member'>('admin'); // This would come from auth context
  const [uploadError, setUploadError] = useState<string>('');
  const [uploading, setUploading] = useState<boolean>(false);
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);

  useEffect(() => {
    // Simulate API call to fetch contract data
    setTimeout(() => {
      setContract({
        id: parseInt(params?.id || '1'),
        title: 'Professional Player Contract - Season 2025',
        type: 'employment',
        status: 'pending',
        organization: {
          name: 'Thunder Esports',
          logo: '/api/placeholder/60/60',
          banner: '/api/placeholder/1200/300',
          location: 'Los Angeles, CA',
          website: 'thunderesports.com',
          email: 'contracts@thunderesports.com',
          phone: '+1 (555) 123-4567'
        },
        member: {
          name: 'Alex Chen',
          avatar: '/api/placeholder/80/80',
          role: 'Professional Player',
          gamertag: 'ThunderStrike',
          level: 'Diamond I'
        },
        details: {
          startDate: '2025-01-01',
          endDate: '2025-12-31',
          baseSalary: 85000,
          currency: 'USD',
          description: 'Full-time professional player contract for competitive gaming tournaments and team representation.'
        },
        conditions: [
          'Maintain professional conduct during all team activities and public appearances',
          'Participate in all scheduled practice sessions and team meetings',
          'Stream minimum 20 hours per week on designated platforms',
          'Attend all major tournaments and competitions as team representative',
          'Maintain physical and mental health standards as outlined in team guidelines',
          'Comply with all team rules, regulations, and codes of conduct',
          'Participate in promotional activities and content creation as required'
        ],
        bonuses: [
          { type: 'Tournament Win', amount: 5000, condition: 'Winning major tournament' },
          { type: 'MVP Award', amount: 2500, condition: 'Receiving tournament MVP' },
          { type: 'Streaming Milestone', amount: 1000, condition: 'Reaching 10K concurrent viewers' },
          { type: 'Team Performance', amount: 3000, condition: 'Team ranking top 3 in season' }
        ],
        goals: [
          {
            title: 'Tournament Participation',
            description: 'Participate in at least 8 major tournaments throughout the season',
            deadline: '2025-11-30',
            reward: 2000,
            status: 'pending'
          },
          {
            title: 'Streaming Goals',
            description: 'Maintain consistent streaming schedule with average 500+ viewers',
            deadline: '2025-06-30',
            reward: 1500,
            status: 'pending'
          },
          {
            title: 'Skill Development',
            description: 'Achieve and maintain top 500 ranking in competitive ladder',
            deadline: '2025-03-31',
            reward: 1000,
            status: 'pending'
          }
        ],
        weeklySchedule: [
          { day: 'Monday', activities: ['Team Practice', 'Strategy Review'], hours: 6 },
          { day: 'Tuesday', activities: ['Individual Training', 'Streaming'], hours: 8 },
          { day: 'Wednesday', activities: ['Team Scrimmage', 'VOD Review'], hours: 6 },
          { day: 'Thursday', activities: ['Streaming', 'Content Creation'], hours: 6 },
          { day: 'Friday', activities: ['Team Practice', 'Tournament Prep'], hours: 6 },
          { day: 'Saturday', activities: ['Tournament/Match Day'], hours: 8 },
          { day: 'Sunday', activities: ['Rest Day', 'Light Streaming'], hours: 4 }
        ],
        documents: [
          { id: 1, name: 'Player_Agreement_2025.pdf', type: 'PDF', size: '2.4 MB', uploadedBy: 'Alex Chen', uploadedAt: '2024-12-20', status: 'signed', required: true, signedBy: 'Alex Chen', signedAt: '2024-12-20' },
          { id: 2, name: 'Medical_Clearance.pdf', type: 'PDF', size: '1.1 MB', uploadedBy: 'Alex Chen', uploadedAt: '2024-12-18', status: 'pending', required: true },
          { id: 3, name: 'ID_Verification.jpg', type: 'Image', size: '856 KB', uploadedBy: 'Alex Chen', uploadedAt: '2024-12-18', status: 'signed', required: true, signedBy: 'Alex Chen', signedAt: '2024-12-18' },
          { id: 4, name: 'Banking_Details.pdf', type: 'PDF', size: '645 KB', uploadedBy: 'Alex Chen', uploadedAt: '2024-12-17', status: 'pending', required: true },
          { id: 5, name: 'Emergency_Contact_Form.pdf', type: 'PDF', size: '743 KB', uploadedBy: 'Alex Chen', uploadedAt: '2024-12-17', status: 'signed', required: false, signedBy: 'Alex Chen', signedAt: '2024-12-17' }
        ],
        signatures: {
          organization: false,
          member: true
        },
        createdAt: '2024-12-15',
        lastModified: '2024-12-20'
      });
      setLoading(false);
    }, 1000);
  }, [params?.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'active': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'pending': return 'bg-white/20 text-white border-white/30';
      case 'expired': return 'bg-white/10 text-gray-400 border-white/20';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'active': return <Zap className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'expired': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getGoalStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'failed': return 'bg-white/10 text-gray-400 border-white/20';
      default: return 'bg-white/20 text-white border-white/30';
    }
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case 'signed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'rejected': return 'bg-white/10 text-gray-400 border-white/20';
      default: return 'bg-white/20 text-white border-white/30';
    }
  };

  const getDocumentStatusIcon = (status: string) => {
    switch (status) {
      case 'signed': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    setUploadError('');
    
    try {
      // Validate file
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        throw new Error('File size must be less than 10MB');
      }
      
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Only PDF, JPG, and PNG files are allowed');
      }

      // Simulate upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Add to documents list
      const newDoc: ContractDocument = {
        id: Date.now(),
        name: file.name,
        type: file.type.includes('pdf') ? 'PDF' : 'Image',
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        uploadedBy: contract?.member.name || 'Current User',
        uploadedAt: new Date().toISOString().split('T')[0],
        status: 'pending',
        required: false
      };
      
      if (contract) {
        setContract({
          ...contract,
          documents: [...contract.documents, newDoc]
        });
      }
      
      setShowUploadModal(false);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSignDocument = async (docId: number) => {
    if (!contract) return;
    
    setContract({
      ...contract,
      documents: contract.documents.map(doc => 
        doc.id === docId 
          ? { 
              ...doc, 
              status: 'signed' as const, 
              signedBy: contract.member.name,
              signedAt: new Date().toISOString().split('T')[0]
            }
          : doc
      )
    });
  };

  const Layout = userRole === 'admin' ? AdminLayout : MemberLayout;

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-red-500 border-t-transparent mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading contract details...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!contract) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Contract Not Found</h2>
            <p className="text-gray-400 mb-6">The contract you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => setLocation('/admin/contracts')} className="btn-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Contracts
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Company Banner */}
        <div className="relative h-48 overflow-hidden bg-black border border-white/20">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-black/80"></div>
          <img 
            src={contract.organization.banner} 
            alt="Organization Banner"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          
          {/* Header Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => setLocation(userRole === 'admin' ? '/admin/contracts' : '/member/contracts')}
              className="bg-black/50 border border-white/20 text-white hover:bg-white hover:text-black"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Contracts
            </Button>
            
            <div className="flex items-center space-x-3">
              <Button className="bg-red-500 hover:bg-red-600 text-white">
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat
              </Button>
              <Button className="bg-white hover:bg-gray-100 text-black">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button className="bg-red-500 hover:bg-red-600 text-white">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>

          {/* Contract Title & Status */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-start justify-between">
              <div className="animate-slide-up">
                <h1 className="text-3xl font-bold text-white mb-2">{contract.title}</h1>
                <div className="flex items-center space-x-4">
                  <Badge className={`${getStatusColor(contract.status)} px-3 py-1 border`}>
                    {getStatusIcon(contract.status)}
                    <span className="ml-2 capitalize">{contract.status}</span>
                  </Badge>
                  <span className="text-gray-300">Contract ID: #{contract.id.toString().padStart(6, '0')}</span>
                  <span className="text-gray-300">Created: {new Date(contract.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Organization & Member Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 -mt-8 relative z-10">
          {/* Organization Card */}
          <Card className="bg-black border border-white/20 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
                  <img src={contract.organization.logo} alt="Organization Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{contract.organization.name}</h3>
                  <p className="text-gray-400 flex items-center">
                    <Building2 className="w-4 h-4 mr-1" />
                    Organization
                  </p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-4 h-4 mr-2 text-red-400" />
                  {contract.organization.location}
                </div>
                <div className="flex items-center text-gray-300">
                  <Globe className="w-4 h-4 mr-2 text-red-400" />
                  {contract.organization.website}
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-2 text-red-400" />
                  {contract.organization.email}
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="w-4 h-4 mr-2 text-red-400" />
                  {contract.organization.phone}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Member Card */}
          <Card className="bg-black border border-white/20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
                  <img src={contract.member.avatar} alt="Member Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{contract.member.name}</h3>
                  <p className="text-gray-400 flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {contract.member.role}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-300">
                  <Star className="w-4 h-4 mr-2 text-white" />
                  Gamertag: {contract.member.gamertag}
                </div>
                <div className="flex items-center text-gray-300">
                  <Trophy className="w-4 h-4 mr-2 text-red-400" />
                  Level: {contract.member.level}
                </div>
                <div className="flex items-center text-gray-300">
                  <CheckCircle className="w-4 h-4 mr-2 text-red-400" />
                  Status: {contract.signatures.member ? 'Signed' : 'Pending Signature'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modern Glassmorphic Navigation Tabs */}
        <div className="mb-8 flex justify-center">
          <div className="glass-tab-container bg-white/5 backdrop-blur-lg border border-white/20 p-1.5 inline-flex space-x-1">
            {[
              { id: 'overview', label: 'Overview', icon: <Eye className="w-4 h-4" /> },
              { id: 'conditions', label: 'Conditions', icon: <FileText className="w-4 h-4" /> },
              { id: 'bonuses', label: 'Bonuses', icon: <Award className="w-4 h-4" /> },
              { id: 'goals', label: 'Goals', icon: <Target className="w-4 h-4" /> },
              { id: 'schedule', label: 'Schedule', icon: <Calendar className="w-4 h-4" /> },
              { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`glass-tab-button px-6 py-3 text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'bg-white text-black shadow-lg scale-105 border border-white/30'
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <span className={activeTab === tab.id ? 'text-black' : 'text-current'}>{tab.icon}</span>
                <span className={activeTab === tab.id ? 'text-black' : 'text-current'}>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="pb-12">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
              {/* Contract Details */}
              <Card className="lg:col-span-2 bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-red-400" />
                    Contract Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-gray-400 text-sm">Start Date</label>
                      <p className="text-white font-semibold flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-red-400" />
                        {new Date(contract.details.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm">End Date</label>
                      <p className="text-white font-semibold flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-red-400" />
                        {new Date(contract.details.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm">Base Salary</label>
                      <p className="text-white font-bold text-2xl flex items-center">
                        <DollarSign className="w-5 h-5 mr-1 text-red-400" />
                        {contract.details.baseSalary.toLocaleString()} {contract.details.currency}
                      </p>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm">Contract Duration</label>
                      <p className="text-white font-semibold">
                        {Math.ceil((new Date(contract.details.endDate).getTime() - new Date(contract.details.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))} months
                      </p>
                    </div>
                  </div>
                  
                  <Separator className="bg-white/10" />
                  
                  <div>
                    <label className="text-gray-400 text-sm">Description</label>
                    <p className="text-gray-300 leading-relaxed mt-2">{contract.details.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Signature Status */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="w-5 h-5 mr-2 text-red-400" />
                    Signatures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Organization</p>
                        <p className="text-gray-400 text-sm">{contract.organization.name}</p>
                      </div>
                    </div>
                    {contract.signatures.organization ? (
                      <CheckCircle className="w-6 h-6 text-red-400" />
                    ) : (
                      <Clock className="w-6 h-6 text-white" />
                    )}
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 border border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center">
                        <User className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Member</p>
                        <p className="text-gray-400 text-sm">{contract.member.name}</p>
                      </div>
                    </div>
                    {contract.signatures.member ? (
                      <CheckCircle className="w-6 h-6 text-red-400" />
                    ) : (
                      <Clock className="w-6 h-6 text-white" />
                    )}
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm">Progress</span>
                      <span className="text-white text-sm">
                        {(contract.signatures.organization && contract.signatures.member) ? '100%' : 
                         (contract.signatures.organization || contract.signatures.member) ? '50%' : '0%'}
                      </span>
                    </div>
                    <div className="w-full bg-white/20 h-2">
                      <div 
                        className="bg-red-500 h-2 transition-all duration-500"
                        style={{ 
                          width: `${(contract.signatures.organization && contract.signatures.member) ? 100 : 
                                    (contract.signatures.organization || contract.signatures.member) ? 50 : 0}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'conditions' && (
            <Card className="bg-black border border-white/20 animate-fade-in">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-red-400" />
                  Contract Conditions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contract.conditions.map((condition, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200">
                      <div className="w-6 h-6 bg-red-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-semibold">{index + 1}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{condition}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'bonuses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {contract.bonuses.map((bonus, index) => (
                <Card key={index} className="bg-black border border-white/20 hover:border-red-500/50 transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                          <Award className="w-6 h-6 text-red-400" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{bonus.type}</h3>
                          <p className="text-gray-400 text-sm">Performance Bonus</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-red-400">${bonus.amount.toLocaleString()}</p>
                        <p className="text-gray-400 text-sm">Reward</p>
                      </div>
                    </div>
                    <Separator className="bg-white/10 mb-4" />
                    <p className="text-gray-300 text-sm leading-relaxed">{bonus.condition}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-6 animate-fade-in">
              {contract.goals.map((goal, index) => (
                <Card key={index} className="bg-black border border-white/20">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                          <Target className="w-6 h-6 text-red-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">{goal.title}</h3>
                          <p className="text-gray-300 leading-relaxed mb-3">{goal.description}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center text-gray-400">
                              <Calendar className="w-4 h-4 mr-1" />
                              Due: {new Date(goal.deadline).toLocaleDateString()}
                            </div>
                            <div className="flex items-center text-red-400">
                              <DollarSign className="w-4 h-4 mr-1" />
                              Reward: ${goal.reward.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className={getGoalStatusColor(goal.status)}>
                        {goal.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {goal.status === 'failed' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {goal.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                        <span className="capitalize">{goal.status}</span>
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'schedule' && (
            <Card className="bg-black border border-white/20 animate-fade-in">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-red-400" />
                  Weekly Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contract.weeklySchedule.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">{day.day.slice(0, 3)}</span>
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{day.day}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            {day.activities.map((activity, actIndex) => (
                              <Badge key={actIndex} variant="outline" className="text-xs bg-white/5 text-white border-white/20">
                                {activity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-semibold">{day.hours}h</p>
                        <p className="text-gray-400 text-sm">Duration</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6 animate-fade-in">
              {/* Required Documents Alert */}
              {contract.documents.filter(doc => doc.required && doc.status === 'pending').length > 0 && (
                <div className="bg-red-500/10 border border-red-500/20 p-4">
                  <div className="flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
                    <div>
                      <h4 className="text-red-400 font-medium">Action Required</h4>
                      <p className="text-gray-300 text-sm mt-1">
                        {contract.documents.filter(doc => doc.required && doc.status === 'pending').length} required documents need to be signed before contract activation.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Documents to be Signed */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2 text-red-400" />
                      Documents to be Signed
                      <Badge className="ml-3 bg-red-500/10 text-red-400 border-red-500/20">
                        {contract.documents.filter(doc => doc.required).length} documents
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {contract.documents.filter(doc => doc.required).map((doc, index) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-400" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="text-white font-medium">{doc.name}</h4>
                              <Badge variant="outline" className="text-xs bg-red-500/10 text-red-400 border-red-500/20">
                                Required
                              </Badge>
                              <Badge className={`text-xs ${getDocumentStatusColor(doc.status)}`}>
                                {getDocumentStatusIcon(doc.status)}
                                <span className="ml-1 capitalize">{doc.status}</span>
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                              <span>{doc.type}</span>
                              <span>{doc.size}</span>
                              <span>Uploaded by {doc.uploadedBy}</span>
                              <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                              {doc.signedBy && doc.signedAt && (
                                <span className="text-red-400">Signed by {doc.signedBy} on {new Date(doc.signedAt).toLocaleDateString()}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm" className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white"
                          >
                            <Upload className="w-4 h-4 mr-1" />
                            Upload
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          {doc.status === 'pending' && (
                            <Button 
                              size="sm" 
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleSignDocument(doc.id)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Sign
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Documents to be Viewed */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <Eye className="w-5 h-5 mr-2 text-red-400" />
                      Documents to be Viewed
                      <Badge className="ml-3 bg-red-500/10 text-red-400 border-red-500/20">
                        {contract.documents.filter(doc => !doc.required).length} documents
                      </Badge>
                    </div>
                    <Button 
                      onClick={() => setShowUploadModal(true)}
                      className="bg-red-500 hover:bg-red-600 text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Upload Document
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {contract.documents.filter(doc => !doc.required).map((doc, index) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                            <FileText className="w-6 h-6 text-red-400" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="text-white font-medium">{doc.name}</h4>
                              <Badge className={`text-xs ${getDocumentStatusColor(doc.status)}`}>
                                {getDocumentStatusIcon(doc.status)}
                                <span className="ml-1 capitalize">{doc.status}</span>
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                              <span>{doc.type}</span>
                              <span>{doc.size}</span>
                              <span>Uploaded by {doc.uploadedBy}</span>
                              <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm" className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-white/10 border border-white/20 hover:bg-white hover:text-black text-white"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upload Modal */}
              {showUploadModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-black border border-white/20 max-w-md w-full p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-white">Upload Document</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setShowUploadModal(false);
                          setUploadError('');
                        }}
                        className="text-white hover:bg-white/10"
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="border-2 border-dashed border-white/20 p-8 text-center">
                        <input
                          type="file"
                          id="document-upload"
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              handleFileUpload(file);
                            }
                          }}
                        />
                        <label htmlFor="document-upload" className="cursor-pointer">
                          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-white font-medium mb-2">Click to upload document</p>
                          <p className="text-gray-400 text-sm">PDF, JPG, PNG up to 10MB</p>
                        </label>
                      </div>

                      {uploadError && (
                        <div className="bg-red-500/10 border border-red-500/20 p-3">
                          <div className="flex items-center">
                            <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                            <span className="text-red-400 text-sm">{uploadError}</span>
                          </div>
                        </div>
                      )}

                      {uploading && (
                        <div className="bg-white/5 border border-white/10 p-3">
                          <div className="flex items-center">
                            <div className="animate-spin w-4 h-4 border-2 border-red-500 border-t-transparent mr-2"></div>
                            <span className="text-white text-sm">Uploading document...</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center space-x-3">
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setShowUploadModal(false);
                            setUploadError('');
                          }}
                          className="flex-1 bg-white/10 border border-white/20 text-white hover:bg-white hover:text-black"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-6 animate-fade-in">
              {contract.goals.map((goal, index) => (
                <Card key={index} className="glass-card border-glass">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 glass-accent rounded-full flex items-center justify-center">
                          <Target className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">{goal.title}</h3>
                          <p className="text-gray-300 leading-relaxed mb-3">{goal.description}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center text-gray-400">
                              <Calendar className="w-4 h-4 mr-1" />
                              Due: {new Date(goal.deadline).toLocaleDateString()}
                            </div>
                            <div className="flex items-center text-green-400">
                              <DollarSign className="w-4 h-4 mr-1" />
                              Reward: ${goal.reward.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className={getGoalStatusColor(goal.status)}>
                        {goal.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {goal.status === 'failed' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {goal.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                        <span className="capitalize">{goal.status}</span>
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'schedule' && (
            <Card className="glass-card border-glass animate-fade-in">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-purple-400" />
                  Weekly Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contract.weeklySchedule.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-4 glass rounded-lg hover:bg-white/5 transition-all duration-200">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 glass-accent rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">{day.day.slice(0, 3)}</span>
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{day.day}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            {day.activities.map((activity, actIndex) => (
                              <Badge key={actIndex} variant="outline" className="text-xs">
                                {activity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-semibold">{day.hours}h</p>
                        <p className="text-gray-400 text-sm">Duration</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'documents' && (
            <Card className="glass-card border-glass animate-fade-in">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-green-400" />
                  Contract Documents
                  <Badge className="ml-3 bg-blue-500/10 text-blue-400 border-blue-500/20">
                    {contract.documents.length} files
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {contract.documents.map((doc, index) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 glass rounded-lg hover:bg-white/5 transition-all duration-200">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 glass-accent rounded-full flex items-center justify-center">
                          <FileText className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{doc.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                            <span>{doc.type}</span>
                            <span>{doc.size}</span>
                            <span>Uploaded by {doc.uploadedBy}</span>
                            <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}