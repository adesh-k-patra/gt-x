import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AITooltip from '@/components/ui/ai-tooltip';
import AITooltipService from '@/services/ai-tooltip-service';
import { 
  HelpCircle, 
  Search, 
  BookOpen, 
  Video, 
  MessageCircle, 
  Sparkles,
  ChevronRight,
  Clock,
  Users,
  Target,
  DollarSign,
  Settings,
  Zap,
  Shield,
  BarChart,
  FileText,
  Award,
  Lightbulb,
  Play,
  Download,
  ExternalLink,
  Star
} from 'lucide-react';

interface HelpTopic {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  popularity: number;
  icon: any;
  tags: string[];
  content?: string;
  relatedTopics?: string[];
  videoUrl?: string;
  tutorialSteps?: Array<{
    title: string;
    description: string;
    action?: string;
  }>;
}

interface AIHelpCenterProps {
  userRole?: 'admin' | 'member';
  currentPage?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

const AIHelpCenter: React.FC<AIHelpCenterProps> = ({
  userRole = 'admin',
  currentPage = '/dashboard',
  isOpen = true,
  onClose
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState<HelpTopic | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const helpTopics: HelpTopic[] = [
    {
      id: 'dashboard-overview',
      title: 'Dashboard Overview & Navigation',
      description: 'Learn to navigate and maximize your dashboard insights',
      category: 'Getting Started',
      difficulty: 'beginner',
      estimatedTime: '5 min',
      popularity: 98,
      icon: BarChart,
      tags: ['dashboard', 'navigation', 'overview', 'analytics'],
      content: 'Comprehensive guide to understanding your dashboard metrics and navigation.',
      tutorialSteps: [
        {
          title: 'Understanding Key Metrics',
          description: 'Learn what each metric card represents and how to interpret the data',
          action: 'hover-metric-cards'
        },
        {
          title: 'Using Quick Actions',
          description: 'Discover shortcuts for common tasks directly from your dashboard',
          action: 'highlight-quick-actions'
        },
        {
          title: 'Customizing Your View',
          description: 'Personalize your dashboard layout and time periods',
          action: 'show-customization-options'
        }
      ]
    },
    {
      id: 'payroll-management',
      title: 'Payroll Processing & Management',
      description: 'Master efficient payroll processing with automation',
      category: 'Financial Management',
      difficulty: 'intermediate',
      estimatedTime: '12 min',
      popularity: 92,
      icon: DollarSign,
      tags: ['payroll', 'payments', 'automation', 'compliance'],
      content: 'Step-by-step guide to processing payroll efficiently and compliantly.',
      tutorialSteps: [
        {
          title: 'Setting Up Payroll Categories',
          description: 'Configure different payment types and categories for your team',
          action: 'open-payroll-settings'
        },
        {
          title: 'Bulk Payment Processing',
          description: 'Process multiple payments simultaneously to save time',
          action: 'demo-bulk-processing'
        },
        {
          title: 'Automated Tax Calculations',
          description: 'Enable automatic tax withholdings and compliance features',
          action: 'setup-tax-automation'
        }
      ]
    },
    {
      id: 'goal-management',
      title: 'Goal Setting & Performance Tracking',
      description: 'Create and track goals with AI-powered insights',
      category: 'Performance Management',
      difficulty: 'intermediate',
      estimatedTime: '10 min',
      popularity: 89,
      icon: Target,
      tags: ['goals', 'performance', 'tracking', 'ai'],
      content: 'Complete guide to setting up and managing performance goals.',
      tutorialSteps: [
        {
          title: 'Creating SMART Goals',
          description: 'Learn to create Specific, Measurable, Achievable, Relevant, Time-bound goals',
          action: 'demo-goal-creation'
        },
        {
          title: 'Setting Up Progress Tracking',
          description: 'Configure automatic progress tracking and proof submission',
          action: 'setup-tracking'
        },
        {
          title: 'AI Performance Analysis',
          description: 'Leverage AI insights for better goal optimization',
          action: 'show-ai-analysis'
        }
      ]
    },
    {
      id: 'team-management',
      title: 'Team Management & Collaboration',
      description: 'Organize and manage your team effectively',
      category: 'Team Operations',
      difficulty: 'beginner',
      estimatedTime: '8 min',
      popularity: 95,
      icon: Users,
      tags: ['team', 'collaboration', 'management', 'roles'],
      content: 'Essential guide to managing team members and permissions.',
      tutorialSteps: [
        {
          title: 'Adding Team Members',
          description: 'Invite and onboard new team members with proper role assignments',
          action: 'demo-member-addition'
        },
        {
          title: 'Role-Based Permissions',
          description: 'Set up secure access controls based on team member roles',
          action: 'configure-permissions'
        },
        {
          title: 'Performance Monitoring',
          description: 'Track team performance and identify improvement opportunities',
          action: 'show-performance-dashboard'
        }
      ]
    }
  ];

  const categories = ['All', 'Getting Started', 'Financial Management', 'Performance Management', 'Team Operations', 'Legal & Contracts', 'Revenue Generation', 'AI & Automation', 'Security'];

  const filteredTopics = helpTopics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const loadAISuggestions = async () => {
    setIsLoadingSuggestions(true);
    
    try {
      const aiService = AITooltipService.getInstance();
      
      // Generate contextual suggestions based on current page and user role
      const suggestions = await Promise.all([
        aiService.generateContextualInsight('dashboard-overview', {
          role: userRole,
          currentPage,
          recentActions: [],
          userData: {},
          teamData: {},
          performanceMetrics: {}
        }),
        aiService.generateContextualInsight('payroll-management', {
          role: userRole,
          currentPage,
          recentActions: [],
          userData: {},
          teamData: {},
          performanceMetrics: {}
        })
      ]);

      setAiSuggestions(suggestions);
    } catch (error) {
      console.error('Failed to load AI suggestions:', error);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  useEffect(() => {
    loadAISuggestions();
  }, [userRole, currentPage]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400 bg-green-500/10';
      case 'intermediate': return 'text-yellow-400 bg-yellow-500/10';
      case 'advanced': return 'text-red-400 bg-red-500/10';
      default: return 'text-gray-400 bg-gray-500/10';
    }
  };

  const startTutorial = (topic: HelpTopic) => {
    setSelectedTopic(topic);
    console.log('Starting tutorial for:', topic.title);
  };

  if (!isOpen) return null;

  return (
    <div className="w-full max-w-6xl mx-auto bg-gray-900/95 backdrop-blur-sm border border-white/10 rounded-lg">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">AI Help Center</h2>
              <p className="text-gray-400">Intelligent assistance tailored to your role and needs</p>
            </div>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </Button>
          )}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-800 border-gray-700 text-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category.toLowerCase() ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.toLowerCase())}
                className={`text-xs ${
                  selectedCategory === category.toLowerCase()
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <Tabs defaultValue="topics" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-800 border border-gray-700">
            <TabsTrigger value="topics" className="text-white">Help Topics</TabsTrigger>
            <TabsTrigger value="ai-suggestions" className="text-white">AI Suggestions</TabsTrigger>
            <TabsTrigger value="tutorials" className="text-white">Interactive Tutorials</TabsTrigger>
          </TabsList>

          <TabsContent value="topics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTopics.map((topic) => (
                <Card key={topic.id} className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-all cursor-pointer group">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                          <topic.icon className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-sm font-medium text-white group-hover:text-purple-300 transition-colors">
                            {topic.title}
                          </CardTitle>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-400">{topic.popularity}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-xs text-gray-400 leading-relaxed">{topic.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge className={`text-xs px-2 py-1 ${getDifficultyColor(topic.difficulty)}`}>
                          {topic.difficulty}
                        </Badge>
                        <div className="flex items-center space-x-1 text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{topic.estimatedTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {topic.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs px-1 py-0 border-gray-600 text-gray-400">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex space-x-2 pt-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs"
                        onClick={() => startTutorial(topic)}
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Start Tutorial
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                      >
                        <BookOpen className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ai-suggestions" className="space-y-4">
            {isLoadingSuggestions ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full" />
                  <span className="text-gray-400">Loading AI suggestions...</span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {aiSuggestions.map((suggestion, index) => (
                  <Card key={index} className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
                    <CardHeader className="pb-2">
                      <div className="flex items-center space-x-3">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        <CardTitle className="text-white">{suggestion.title}</CardTitle>
                        <Badge className="bg-purple-500/20 text-purple-300 text-xs">
                          AI Powered
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-gray-300">{suggestion.description}</p>
                      
                      {suggestion.tips && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-blue-400">Smart Tips:</h4>
                          <ul className="space-y-1">
                            {suggestion.tips.slice(0, 3).map((tip: string, tipIndex: number) => (
                              <li key={tipIndex} className="flex items-start space-x-2 text-sm text-gray-300">
                                <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {suggestion.quickActions && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {suggestion.quickActions.slice(0, 2).map((action: any, actionIndex: number) => (
                            <Button
                              key={actionIndex}
                              size="sm"
                              variant="outline"
                              className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 text-xs"
                              onClick={() => window.location.href = action.action}
                            >
                              <ChevronRight className="w-3 h-3 mr-1" />
                              {action.label}
                            </Button>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="tutorials" className="space-y-4">
            <div className="text-center py-12">
              <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Interactive Tutorials</h3>
              <p className="text-gray-400 mb-6">Step-by-step guided tutorials with real-time assistance</p>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Play className="w-4 h-4 mr-2" />
                Browse All Tutorials
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AIHelpCenter;