import { useState, useRef, useEffect } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  MessageSquare, 
  Search, 
  Plus, 
  Send, 
  Paperclip, 
  Smile, 
  MoreVertical,
  Phone,
  Video,
  Pin,
  Settings,
  Users,
  Hash,
  Globe,
  Bell,
  BellOff,
  Archive,
  Trash,
  Star,
  Reply,
  Forward,
  Download,
  Check,
  CheckCheck,
  Clock,
  Image,
  File,
  Mic,
  X,
  Heart,
  ThumbsUp,
  Laugh,
  AlertCircle,
  AtSign,
  Link,
  Code,
  Sparkles,
  Shield,
  Crown,
  Zap,
  Trophy
} from "lucide-react";

interface Message {
  id: number;
  sender: string;
  avatar?: string | null;
  avatarGradient?: string;
  content?: string;
  timestamp: string;
  status?: string;
  isMe?: boolean;
  isOfficial?: boolean;
  isSystem?: boolean;
  attachment?: any;
  reactions?: any[];
  images?: string[];
  replyTo?: any;
  metadata?: {
    action?: string;
    actionLabel?: string;
    actionLink?: string;
    details?: string;
    goalId?: string;
    progress?: number;
    reward?: string;
  };
}

export default function MemberMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isTyping, setIsTyping] = useState(false);
  const [replyTo, setReplyTo] = useState<any>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [hoveredMessage, setHoveredMessage] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Member-specific conversations
  const conversations = {
    all: [
      {
        id: 1,
        type: "direct",
        name: "Team Manager",
        avatar: null,
        avatarGradient: "from-blue-500 to-cyan-500",
        lastMessage: "Your performance bonus has been approved! 🎉",
        timestamp: "5 min ago",
        unread: 1,
        status: "online",
        role: "Manager",
        isOfficial: true,
        badge: "Official"
      },
      {
        id: 2,
        type: "group",
        name: "Valorant Team",
        avatar: null,
        avatarGradient: "from-red-500 to-orange-500",
        lastMessage: "GG everyone! Amazing clutch in round 23 🔥",
        lastMessageSender: "Alex Chen",
        timestamp: "12 min ago",
        unread: 8,
        members: 5,
        pinned: true,
        typing: false
      },
      {
        id: 3,
        type: "direct",
        name: "Coach Mike",
        avatar: "https://i.pravatar.cc/150?u=coach",
        lastMessage: "Let's review your gameplay tomorrow at 2 PM",
        timestamp: "1 hour ago",
        unread: 0,
        status: "away",
        role: "Head Coach",
        lastSeen: "Away for 20 min"
      },
      {
        id: 4,
        type: "channel",
        name: "#team-announcements",
        lastMessage: "🏆 Tournament schedule updated for next week",
        lastMessageSender: "Tournament Admin",
        timestamp: "2 hours ago",
        unread: 0,
        members: 45,
        isPublic: true,
        description: "Official team announcements"
      },
      {
        id: 5,
        type: "direct",
        name: "Brand Partner - Razer",
        avatar: null,
        avatarGradient: "from-green-500 to-emerald-500",
        lastMessage: "Your new gaming gear is ready for pickup! 🎮",
        timestamp: "Yesterday",
        unread: 2,
        status: "online",
        role: "Sponsor Representative",
        isExternal: true,
        badge: "Partner"
      }
    ],
    teammates: [
      {
        id: 6,
        type: "direct",
        name: "Sarah 'Phoenix' Lee",
        avatar: "https://i.pravatar.cc/150?u=sarah",
        lastMessage: "Nice plays today! Want to duo queue later?",
        timestamp: "30 min ago",
        unread: 1,
        status: "online",
        role: "Duelist",
        rank: "Radiant",
        lastSeen: "Active now"
      },
      {
        id: 7,
        type: "direct",
        name: "Marcus 'Omen' Wright",
        avatar: "https://i.pravatar.cc/150?u=marcus",
        lastMessage: "I'll smoke A site, you entry",
        timestamp: "2 hours ago",
        unread: 0,
        status: "in-game",
        role: "Controller",
        rank: "Immortal 3",
        lastSeen: "In a match"
      }
    ],
    support: [
      {
        id: 8,
        type: "direct",
        name: "GT Pay Support",
        avatar: null,
        avatarGradient: "from-blue-600 to-red-600",
        lastMessage: "Your payout request has been processed ✅",
        timestamp: "3 hours ago",
        unread: 0,
        status: "online",
        role: "Support Team",
        isOfficial: true,
        badge: "Support"
      },
      {
        id: 9,
        type: "direct",
        name: "HR Department",
        avatar: null,
        avatarGradient: "from-blue-600 to-red-600",
        lastMessage: "Contract renewal documents are ready",
        timestamp: "Yesterday",
        unread: 1,
        status: "online",
        role: "Human Resources",
        isOfficial: true,
        badge: "HR"
      }
    ]
  };

  // Member-specific messages
  const messages: Message[] = [
    {
      id: 1,
      sender: "Team Manager",
      avatar: null,
      avatarGradient: "from-blue-500 to-cyan-500",
      content: "Great news! Your performance this month has been exceptional 🌟",
      timestamp: "2:30 PM",
      status: "read",
      isMe: false,
      isOfficial: true
    },
    {
      id: 2,
      sender: "Team Manager",
      avatar: null,
      avatarGradient: "from-blue-500 to-cyan-500",
      content: "Based on your recent tournament performance and streaming metrics, I'm happy to inform you that your performance bonus has been approved!",
      timestamp: "2:31 PM",
      status: "read",
      isMe: false,
      isOfficial: true,
      attachment: {
        name: "Performance_Bonus_Q1_2025.pdf",
        size: "245 KB",
        type: "pdf"
      }
    },
    {
      id: 3,
      sender: "You",
      content: "Thank you so much! This means a lot to me. I'll keep working hard to maintain this level of performance! 💪",
      timestamp: "2:35 PM",
      status: "read",
      isMe: true,
      reactions: [
        { emoji: "👏", users: ["Team Manager"] }
      ]
    },
    {
      id: 4,
      sender: "Team Manager",
      avatar: null,
      avatarGradient: "from-blue-500 to-cyan-500",
      content: "Keep up the great work! Also, don't forget about the team meeting tomorrow at 3 PM. We'll be discussing the upcoming tournament strategy.",
      timestamp: "2:36 PM",
      status: "read",
      isMe: false,
      isOfficial: true
    },
    {
      id: 5,
      sender: "System",
      content: "🎯 Goal Update: 'Win 5 Ranked Matches' - Progress: 4/5",
      timestamp: "2:40 PM",
      isSystem: true,
      metadata: {
        goalId: "G-2025-001",
        progress: 80,
        reward: "$500 bonus"
      }
    },
    {
      id: 6,
      sender: "You",
      content: "Just one more match to complete the goal! 🎮",
      timestamp: "2:42 PM",
      status: "delivered",
      isMe: true
    },
    {
      id: 7,
      sender: "Team Manager",
      avatar: null,
      avatarGradient: "from-blue-500 to-cyan-500",
      content: "Your performance bonus has been approved! 🎉",
      timestamp: "2:45 PM",
      status: "delivered",
      isMe: false,
      isOfficial: true
    }
  ];

  // Status color helper
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      case 'in-game': return 'bg-blue-600';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  // Message status icon helper
  const getMessageStatusIcon = (status: string) => {
    switch (status) {
      case 'sent': return <Check className="w-4 h-4 text-gray-400" />;
      case 'delivered': return <CheckCheck className="w-4 h-4 text-gray-400" />;
      case 'read': return <CheckCheck className="w-4 h-4 text-blue-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  // Badge style helper
  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'Official': 
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Partner': 
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Support': 
        return 'bg-blue-600/20 text-blue-600 border-blue-600/30';
      case 'HR': 
        return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
      default: 
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Quick reactions
  const quickEmojis = ["❤️", "👍", "😂", "🔥", "💯", "🎮"];

  return (
    <MemberLayout>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-blue-600 bg-clip-text text-transparent">
              Messages
            </h1>
            <p className="text-gray-400 mt-2">Stay connected with your team and partners</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
              Team Online
            </Badge>
            <Badge className="bg-cyan-500/20 text-blue-400 border-blue-600/30">
              <Trophy className="w-3 h-3 mr-1" />
              Radiant
            </Badge>
          </div>
        </div>
      </div>

      <div className="h-[calc(100vh-12rem)] flex gap-6">
        {/* Enhanced Sidebar */}
        <div className="w-[440px] flex flex-col">
          <Card className="flex-1 bg-black/40 backdrop-blur-2xl border-2 border-white/10 rounded-2xl overflow-hidden">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Conversations</h2>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/25 transition-all duration-300"
                  onClick={() => setShowNewMessage(true)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  New Chat
                </Button>
              </div>
              
              {/* Search */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
                <Input
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 bg-white/5 border-white/10 focus:border-cyan-400/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-500 rounded-xl"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
                <TabsList className="grid w-full grid-cols-3 bg-black/20 border border-white/10 rounded-xl p-1">
                  <TabsTrigger value="all" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-white">
                    All
                  </TabsTrigger>
                  <TabsTrigger value="teammates" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-white">
                    Team
                  </TabsTrigger>
                  <TabsTrigger value="support" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-white">
                    Support
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
              <Tabs value={activeTab} className="h-full">
                <TabsContent value="all" className="m-0 h-full">
                  <div className="space-y-1">
                    {conversations.all.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "relative p-4 cursor-pointer transition-all duration-200",
                          "hover:bg-white/5 border-l-4",
                          selectedConversation?.id === conv.id 
                            ? "bg-blue-600/10 border-blue-600" 
                            : "border-transparent hover:border-blue-600/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        {/* Pinned indicator */}
                        {conv.pinned && (
                          <Pin className="absolute top-2 right-2 w-3 h-3 text-blue-400" />
                        )}
                        
                        <div className="flex items-start gap-3">
                          {/* Avatar with status */}
                          <div className="relative">
                            <Avatar className="w-12 h-12 border-2 border-white/10">
                              {conv.avatar ? (
                                <AvatarImage src={conv.avatar} />
                              ) : (
                                <AvatarFallback className={cn(
                                  "text-white font-semibold",
                                  conv.avatarGradient ? `bg-gradient-to-br ${conv.avatarGradient}` : "bg-gradient-to-br from-cyan-500 to-blue-500"
                                )}>
                                  {conv.type === 'channel' ? <Hash className="w-6 h-6" /> : conv.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            {conv.status && (
                              <div className={cn(
                                "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-black",
                                getStatusColor(conv.status)
                              )} />
                            )}
                            {(conv.isOfficial || conv.isExternal) && (
                              <div className="absolute -top-1 -right-1">
                                {conv.isOfficial && <Shield className="w-4 h-4 text-blue-400" />}
                                {conv.isExternal && <Zap className="w-4 h-4 text-green-400" />}
                              </div>
                            )}
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-white truncate">{conv.name}</h4>
                                {conv.badge && (
                                  <Badge className={cn("text-xs px-2 py-0.5", getBadgeStyle(conv.badge))}>
                                    {conv.badge}
                                  </Badge>
                                )}
                              </div>
                              <span className="text-xs text-gray-400 whitespace-nowrap">{conv.timestamp}</span>
                            </div>
                            
                            {/* Last message */}
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-300 truncate">
                                {conv.lastMessageSender && (
                                  <span className="text-gray-500">{conv.lastMessageSender}: </span>
                                )}
                                {conv.lastMessage}
                              </p>
                              {conv.unread > 0 && (
                                <Badge className="ml-2 bg-cyan-500/20 text-blue-400 border-blue-600/30 text-xs px-2 py-0.5">
                                  {conv.unread}
                                </Badge>
                              )}
                            </div>
                            
                            {/* Additional info */}
                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                              {conv.role && <span>{conv.role}</span>}
                              {(conv as any).rank && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-1">
                                    <Crown className="w-3 h-3" />
                                    {(conv as any).rank}
                                  </span>
                                </>
                              )}
                              {conv.members && (
                                <span className="flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {conv.members}
                                </span>
                              )}
                              {conv.lastSeen && <span>{conv.lastSeen}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="teammates" className="m-0 h-full">
                  <div className="space-y-1">
                    {conversations.teammates.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "relative p-4 cursor-pointer transition-all duration-200",
                          "hover:bg-white/5 border-l-4",
                          selectedConversation?.id === conv.id 
                            ? "bg-blue-600/10 border-blue-600" 
                            : "border-transparent hover:border-blue-600/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <Avatar className="w-12 h-12 border-2 border-white/10">
                              <AvatarImage src={conv.avatar} />
                              <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                                {conv.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className={cn(
                              "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-black",
                              getStatusColor(conv.status)
                            )} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-white truncate">{conv.name}</h4>
                              <span className="text-xs text-gray-400">{conv.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-300 truncate">{conv.lastMessage}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                              <span>{conv.role}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Crown className="w-3 h-3" />
                                {conv.rank}
                              </span>
                              <span>•</span>
                              <span>{conv.lastSeen}</span>
                            </div>
                          </div>
                          
                          {conv.unread > 0 && (
                            <Badge className="bg-cyan-500/20 text-blue-400 border-blue-600/30 text-xs">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="support" className="m-0 h-full">
                  <div className="space-y-1">
                    {conversations.support.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "relative p-4 cursor-pointer transition-all duration-200",
                          "hover:bg-white/5 border-l-4",
                          selectedConversation?.id === conv.id 
                            ? "bg-blue-600/10 border-blue-600" 
                            : "border-transparent hover:border-blue-600/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <Avatar className="w-12 h-12 border-2 border-white/10">
                              <AvatarFallback className={cn(
                                "text-white font-semibold bg-gradient-to-br",
                                conv.avatarGradient || "from-blue-600 to-red-600"
                              )}>
                                {conv.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            {conv.isOfficial && (
                              <Shield className="absolute -top-1 -right-1 w-4 h-4 text-blue-400" />
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-white truncate">{conv.name}</h4>
                                <Badge className={cn("text-xs px-2 py-0.5", getBadgeStyle(conv.badge))}>
                                  {conv.badge}
                                </Badge>
                              </div>
                              <span className="text-xs text-gray-400">{conv.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-300 truncate">{conv.lastMessage}</p>
                            <p className="text-xs text-gray-500 mt-1">{conv.role}</p>
                          </div>
                          
                          {conv.unread > 0 && (
                            <Badge className="bg-cyan-500/20 text-blue-400 border-blue-600/30 text-xs">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </Card>
        </div>

        {/* Enhanced Chat Area */}
        {selectedConversation ? (
          <Card className="flex-1 bg-black/40 backdrop-blur-2xl border-2 border-white/10 rounded-2xl overflow-hidden flex flex-col">
            {/* Chat Header */}
            <div className="p-6 border-b border-white/10 bg-gray-900">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-14 h-14 border-2 border-white/10">
                      {selectedConversation.avatar ? (
                        <AvatarImage src={selectedConversation.avatar} />
                      ) : (
                        <AvatarFallback className={cn(
                          "text-white font-semibold",
                          selectedConversation.avatarGradient 
                            ? `bg-gradient-to-br ${selectedConversation.avatarGradient}` 
                            : "bg-gradient-to-br from-cyan-500 to-blue-500"
                        )}>
                          {selectedConversation.type === 'channel' 
                            ? <Hash className="w-7 h-7" /> 
                            : selectedConversation.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    {selectedConversation.status && (
                      <div className={cn(
                        "absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-black",
                        getStatusColor(selectedConversation.status)
                      )} />
                    )}
                    {(selectedConversation.isOfficial || selectedConversation.isExternal) && (
                      <div className="absolute -top-1 -right-1">
                        {selectedConversation.isOfficial && <Shield className="w-5 h-5 text-blue-400" />}
                        {selectedConversation.isExternal && <Zap className="w-5 h-5 text-green-400" />}
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold text-white">
                        {selectedConversation.name}
                      </h3>
                      {selectedConversation.badge && (
                        <Badge className={cn("text-xs px-2 py-0.5", getBadgeStyle(selectedConversation.badge))}>
                          {selectedConversation.badge}
                        </Badge>
                      )}
                      {selectedConversation.type === 'channel' && selectedConversation.isPublic && (
                        <Globe className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                      {selectedConversation.role && <span>{selectedConversation.role}</span>}
                      {selectedConversation.rank && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Crown className="w-4 h-4" />
                            {selectedConversation.rank}
                          </span>
                        </>
                      )}
                      {selectedConversation.lastSeen && (
                        <>
                          <span>•</span>
                          <span>{selectedConversation.lastSeen}</span>
                        </>
                      )}
                      {selectedConversation.members && (
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {selectedConversation.members} members
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Phone className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Video className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Bell className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Date divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-gray-500 font-medium">Today</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>
              
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-start gap-3 group",
                    message.isMe && "flex-row-reverse",
                    message.isSystem && "justify-center"
                  )}
                  onMouseEnter={() => setHoveredMessage(message.id)}
                  onMouseLeave={() => setHoveredMessage(null)}
                >
                  {!message.isMe && !message.isSystem && (
                    <div className="relative">
                      <Avatar className="w-10 h-10 border-2 border-white/10">
                        {('avatar' in message && message.avatar) ? (
                          <AvatarImage src={message.avatar as string} />
                        ) : (
                          <AvatarFallback className={cn(
                            "text-white font-semibold bg-gradient-to-br",
                            ('avatarGradient' in message && message.avatarGradient) || "from-cyan-500 to-blue-500"
                          )}>
                            {message.sender.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      {('isOfficial' in message && message.isOfficial) && (
                        <Shield className="absolute -top-1 -right-1 w-4 h-4 text-blue-400" />
                      )}
                    </div>
                  )}
                  
                  {message.isSystem ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 rounded-full text-sm text-blue-400 border border-blue-600/20">
                        <Sparkles className="w-4 h-4" />
                        {message.content}
                      </div>
                      {message.metadata && (
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>Goal: {message.metadata.goalId}</span>
                          <span>•</span>
                          <span>Progress: {message.metadata.progress}%</span>
                          <span>•</span>
                          <span className="text-green-400">{message.metadata.reward}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={cn(
                      "max-w-[70%] space-y-2",
                      message.isMe && "items-end"
                    )}>
                      {/* Message bubble */}
                      <div className={cn(
                        "relative rounded-2xl px-4 py-3 transition-all duration-200",
                        message.isMe 
                          ? "bg-blue-600 text-white" 
                          : message.isOfficial
                          ? "bg-gray-800 text-white border border-blue-500/30"
                          : "bg-white/10 text-white hover:bg-white/15"
                      )}>
                        {/* Sender name for non-direct chats */}
                        {!message.isMe && selectedConversation.type !== 'direct' && (
                          <p className="text-xs text-blue-400 font-medium mb-1">{message.sender}</p>
                        )}
                        
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        
                        {/* Attachment */}
                        {message.attachment && (
                          <div className="mt-3 p-3 bg-black/20 rounded-lg flex items-center gap-3 group cursor-pointer hover:bg-black/30 transition-colors">
                            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center">
                              <File className="w-5 h-5 text-blue-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{message.attachment.name}</p>
                              <p className="text-xs text-gray-400">{message.attachment.size}</p>
                            </div>
                            <Download className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                          </div>
                        )}
                        
                        {/* Message info */}
                        <div className={cn(
                          "flex items-center gap-2 mt-2",
                          message.isMe ? "justify-end" : "justify-start"
                        )}>
                          <span className="text-xs opacity-70">{message.timestamp}</span>
                          {message.isMe && (
                            <span className="ml-1">{getMessageStatusIcon(message.status || 'sent')}</span>
                          )}
                        </div>
                        
                        {/* Quick reaction menu */}
                        {hoveredMessage === message.id && !message.isSystem && (
                          <div className={cn(
                            "absolute top-0 flex items-center gap-1 p-1 bg-black/90 rounded-lg shadow-lg",
                            message.isMe ? "-left-2 -translate-x-full" : "-right-2 translate-x-full"
                          )}>
                            {quickEmojis.map((emoji) => (
                              <button
                                key={emoji}
                                className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded transition-colors text-sm"
                              >
                                {emoji}
                              </button>
                            ))}
                            <div className="w-px h-6 bg-white/20 mx-1" />
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded transition-colors">
                              <Reply className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                      
                      {/* Reactions */}
                      {message.reactions && message.reactions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {message.reactions.map((reaction, idx) => (
                            <button
                              key={idx}
                              className="flex items-center gap-1 px-2 py-1 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                            >
                              <span className="text-sm">{reaction.emoji}</span>
                              <span className="text-xs text-gray-400">{reaction.users.length}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 border-2 border-white/10">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                      TM
                    </AvatarFallback>
                  </Avatar>
                  <div className="px-4 py-3 bg-white/10 rounded-2xl">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
            
            {/* Enhanced Input Area */}
            <div className="p-6 border-t border-white/10 bg-gray-900">
              {/* Reply indicator */}
              {replyTo && (
                <div className="flex items-center justify-between mb-3 px-4 py-2 bg-white/5 rounded-lg border-l-2 border-blue-600">
                  <div className="flex items-start gap-2">
                    <Reply className="w-4 h-4 text-blue-400 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-blue-400 font-medium">Replying to {replyTo.sender}</p>
                      <p className="text-gray-400 truncate">{replyTo.content}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setReplyTo(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              
              <div className="flex items-end gap-3">
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Plus className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Paperclip className="w-5 h-5" />
                  </Button>
                </div>
                
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={messageText}
                    onChange={(e) => {
                      setMessageText(e.target.value);
                      // Simulate typing indicator
                      if (e.target.value && !isTyping) {
                        setIsTyping(true);
                        setTimeout(() => setIsTyping(false), 3000);
                      }
                    }}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        // Send message
                        setMessageText("");
                      }
                    }}
                    placeholder="Type a message..."
                    className="w-full px-4 py-3 pr-32 bg-white/10 border border-white/10 rounded-xl focus:border-cyan-400/50 focus:bg-white/15 transition-all resize-none placeholder:text-gray-500"
                    rows={1}
                    style={{ minHeight: '48px', maxHeight: '120px' }}
                  />
                  
                  <div className="absolute right-2 bottom-2 flex items-center gap-1">
                    <Button size="icon" variant="ghost" className="w-8 h-8 hover:bg-white/10 transition-all">
                      <AtSign className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="w-8 h-8 hover:bg-white/10 transition-all">
                      <Smile className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="w-8 h-8 hover:bg-white/10 transition-all">
                      <Code className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="hover:bg-white/10 transition-all">
                    <Mic className="w-5 h-5" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-600/25 transition-all"
                    disabled={!messageText.trim()}
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="flex-1 bg-black/40 backdrop-blur-2xl border-2 border-white/10 rounded-2xl overflow-hidden flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
                <MessageSquare className="w-12 h-12 text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-2">Select a conversation</h3>
                <p className="text-gray-400 max-w-sm mx-auto">
                  Stay connected with your team, managers, and support. Choose a chat to continue the conversation.
                </p>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                  Team Active
                </Badge>
                <Badge className="bg-blue-600/20 text-blue-600 border-blue-600/30">
                  <Trophy className="w-3 h-3 mr-1" />
                  Top Performer
                </Badge>
              </div>
            </div>
          </Card>
        )}
      </div>
    </MemberLayout>
  );
}