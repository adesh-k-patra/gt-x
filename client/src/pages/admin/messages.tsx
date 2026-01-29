import { useState, useRef, useEffect } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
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
  Sparkles
} from "lucide-react";

export default function EnhancedMessagesPage() {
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

  // Enhanced Conversations Data with more details
  const conversations = {
    all: [
      {
        id: 1,
        type: "direct",
        name: "Alex Chen",
        avatar: "https://i.pravatar.cc/150?u=alex",
        lastMessage: "Great performance in yesterday's match! 🎮",
        timestamp: "2 min ago",
        unread: 2,
        status: "online",
        role: "Team Captain",
        pinned: true,
        typing: false,
        lastSeen: "Active now"
      },
      {
        id: 2,
        type: "group",
        name: "Team GT Red",
        avatar: null,
        avatarGradient: "from-red-500 to-orange-500",
        lastMessage: "Tournament briefing at 3 PM - don't be late!",
        lastMessageSender: "Sarah Johnson",
        timestamp: "15 min ago",
        unread: 5,
        members: 12,
        pinned: true,
        typing: true,
        typingUsers: ["Mike Roberts", "Emma Wilson"]
      },
      {
        id: 3,
        type: "channel",
        name: "#announcements",
        lastMessage: "🎉 New sponsorship deal confirmed with Razer!",
        lastMessageSender: "System",
        timestamp: "1 hour ago",
        unread: 0,
        members: 156,
        isPublic: true,
        description: "Official team announcements"
      },
      {
        id: 4,
        type: "direct",
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/150?u=sarah",
        lastMessage: "Contract documents attached 📎",
        timestamp: "3 hours ago",
        unread: 0,
        status: "away",
        role: "Manager",
        hasAttachment: true,
        lastSeen: "Away for 30 min"
      }
    ],
    teams: [
      {
        id: 5,
        type: "group",
        name: "Valorant Squad",
        avatar: null,
        avatarGradient: "from-blue-600 to-red-600",
        lastMessage: "Practice session moved to 5 PM",
        lastMessageSender: "Coach Mike",
        timestamp: "30 min ago",
        unread: 3,
        members: 8,
        typing: false
      }
    ],
    direct: [
      {
        id: 6,
        type: "direct",
        name: "Mike Roberts",
        avatar: "https://i.pravatar.cc/150?u=mike",
        lastMessage: "Thanks for the feedback!",
        timestamp: "Yesterday",
        unread: 0,
        status: "offline",
        role: "Coach",
        lastSeen: "Last seen 2 hours ago"
      }
    ]
  };

  // Enhanced messages with more features
  const messages = [
    {
      id: 1,
      sender: "Alex Chen",
      avatar: "https://i.pravatar.cc/150?u=alex",
      content: "Hey team, great job on the tournament yesterday! 🏆",
      timestamp: "10:30 AM",
      status: "read",
      reactions: [
        { emoji: "🎉", users: ["Sarah Johnson", "Mike Roberts", "Emma Wilson"] },
        { emoji: "👍", users: ["James Taylor", "Lisa Anderson"] },
        { emoji: "🔥", users: ["Tom Brown"] }
      ],
      isMe: false,
      edited: false
    },
    {
      id: 2,
      sender: "You",
      content: "Thanks! The strategies we practiced really paid off. Everyone played their roles perfectly.",
      timestamp: "10:32 AM",
      status: "read",
      reactions: [
        { emoji: "💯", users: ["Alex Chen"] }
      ],
      isMe: true,
      edited: true,
      editedAt: "10:33 AM"
    },
    {
      id: 3,
      sender: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?u=sarah",
      content: "Absolutely! The coordination was on point. I've attached the performance analysis.",
      timestamp: "10:35 AM",
      status: "read",
      isMe: false,
      attachment: {
        name: "Tournament_Analysis_Q1_2025.pdf",
        size: "2.4 MB",
        type: "pdf",
        preview: null
      },
      edited: false
    },
    {
      id: 4,
      sender: "Alex Chen",
      avatar: "https://i.pravatar.cc/150?u=alex",
      content: "Just reviewed the analysis. Our KD ratio improved by 35% compared to last month! 📈",
      timestamp: "10:45 AM",
      status: "delivered",
      isMe: false,
      replyTo: {
        sender: "Sarah Johnson",
        content: "I've attached the performance analysis."
      }
    },
    {
      id: 5,
      sender: "System",
      content: "📸 Alex Chen shared 5 photos from yesterday's tournament",
      timestamp: "10:50 AM",
      isSystem: true,
      images: [
        "https://images.unsplash.com/photo-1542751371-adc38448a05e",
        "https://images.unsplash.com/photo-1552820728-8b83bb6b773f",
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc",
        "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba",
        "https://images.unsplash.com/photo-1549305978-6f4b2f5ad56a"
      ]
    }
  ];

  // Status color helper
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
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

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulated emoji reactions
  const quickEmojis = ["❤️", "👍", "😂", "😮", "😢", "🎉"];

  return (
    <AdminLayout>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              Messages
            </h1>
            <p className="text-gray-400 mt-2">Connect with your team in real-time</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
              12 Online
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              5 Unread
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
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all duration-300"
                  onClick={() => setShowNewMessage(true)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  New Chat
                </Button>
              </div>
              
              {/* Search with animation */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 bg-white/5 border-white/10 focus:border-blue-600/50 focus:bg-white/10 transition-all duration-300 placeholder:text-gray-500 rounded-xl"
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
                  <TabsTrigger value="teams" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-white">
                    Teams
                  </TabsTrigger>
                  <TabsTrigger value="direct" className="data-[state=active]:bg-blue-600/20 data-[state=active]:text-white">
                    Direct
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
                            : "border-transparent hover:bg-gray-800/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        {/* Pinned indicator */}
                        {conv.pinned && (
                          <Pin className="absolute top-2 right-2 w-3 h-3 text-blue-600" />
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
                                  conv.avatarGradient ? `bg-gray-700` : "bg-blue-600"
                                )}>
                                  {conv.type === 'channel' ? <Hash className="w-6 h-6" /> : conv.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            {conv.status && (
                              <div className={cn(
                                "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-black",
                                getStatusColor(conv.status)
                              )} />
                            )}
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-white truncate flex items-center gap-2">
                                {conv.name}
                                {conv.type === 'channel' && conv.isPublic && (
                                  <Globe className="w-3 h-3 text-gray-400" />
                                )}
                                {conv.role && (
                                  <span className="text-xs text-gray-400 font-normal">• {conv.role}</span>
                                )}
                              </h4>
                              <span className="text-xs text-gray-400 whitespace-nowrap">{conv.timestamp}</span>
                            </div>
                            
                            {/* Last message or typing indicator */}
                            {conv.typing ? (
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-blue-600 italic">
                                  {conv.type === 'group' 
                                    ? `${conv.typingUsers?.join(', ')} typing` 
                                    : 'typing'}
                                </span>
                                <div className="flex gap-1">
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-300 truncate">
                                  {conv.lastMessageSender && (
                                    <span className="text-gray-500">{conv.lastMessageSender}: </span>
                                  )}
                                  {conv.lastMessage}
                                </p>
                                {conv.unread > 0 && (
                                  <Badge className="ml-2 bg-blue-600/20 text-blue-600 border-blue-600/30 text-xs px-2 py-0.5">
                                    {conv.unread}
                                  </Badge>
                                )}
                              </div>
                            )}
                            
                            {/* Additional info */}
                            {(conv.members || conv.lastSeen) && (
                              <div className="flex items-center gap-3 mt-1">
                                {conv.members && (
                                  <span className="text-xs text-gray-500 flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    {conv.members} members
                                  </span>
                                )}
                                {conv.lastSeen && (
                                  <span className="text-xs text-gray-500">{conv.lastSeen}</span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="teams" className="m-0 h-full">
                  <div className="space-y-1">
                    {conversations.teams.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "relative p-4 cursor-pointer transition-all duration-200",
                          "hover:bg-white/5 border-l-4",
                          selectedConversation?.id === conv.id 
                            ? "bg-blue-600/10 border-blue-600" 
                            : "border-transparent hover:bg-gray-800/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        <div className="flex items-start gap-3">
                          <Avatar className="w-12 h-12 border-2 border-white/10">
                            <AvatarFallback className={cn(
                              "text-white font-semibold bg-gradient-to-br",
                              conv.avatarGradient || "from-blue-600 to-red-600"
                            )}>
                              {conv.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-white truncate">{conv.name}</h4>
                              <span className="text-xs text-gray-400">{conv.timestamp}</span>
                            </div>
                            <p className="text-sm text-gray-300 truncate">
                              <span className="text-gray-500">{conv.lastMessageSender}: </span>
                              {conv.lastMessage}
                            </p>
                            <span className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                              <Users className="w-3 h-3" />
                              {conv.members} members
                            </span>
                          </div>
                          
                          {conv.unread > 0 && (
                            <Badge className="bg-blue-600/20 text-blue-600 border-blue-600/30 text-xs">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="direct" className="m-0 h-full">
                  <div className="space-y-1">
                    {conversations.direct.map((conv) => (
                      <div
                        key={conv.id}
                        className={cn(
                          "relative p-4 cursor-pointer transition-all duration-200",
                          "hover:bg-white/5 border-l-4",
                          selectedConversation?.id === conv.id 
                            ? "bg-blue-600/10 border-blue-600" 
                            : "border-transparent hover:bg-gray-800/50"
                        )}
                        onClick={() => setSelectedConversation(conv)}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <Avatar className="w-12 h-12 border-2 border-white/10">
                              <AvatarImage src={conv.avatar} />
                              <AvatarFallback className="bg-blue-600 text-white">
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
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">{conv.role}</span>
                              <span className="text-xs text-gray-500">• {conv.lastSeen}</span>
                            </div>
                          </div>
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
                            : "bg-blue-600"
                        )}>
                          {selectedConversation.type === 'channel' 
                            ? <Hash className="w-7 h-7" /> 
                            : selectedConversation.name.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    {selectedConversation.status && (
                      <div className={cn(
                        "absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-black",
                        getStatusColor(selectedConversation.status)
                      )} />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                      {selectedConversation.name}
                      {selectedConversation.type === 'channel' && selectedConversation.isPublic && (
                        <Globe className="w-5 h-5 text-gray-400" />
                      )}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                      {selectedConversation.type === 'direct' && (
                        <>
                          <span>{selectedConversation.role}</span>
                          <span>•</span>
                          <span>{selectedConversation.lastSeen || 'Active now'}</span>
                        </>
                      )}
                      {selectedConversation.type !== 'direct' && (
                        <>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {selectedConversation.members || 0} members
                          </span>
                          {selectedConversation.description && (
                            <>
                              <span>•</span>
                              <span>{selectedConversation.description}</span>
                            </>
                          )}
                        </>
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
                    <Pin className="w-5 h-5" />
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
                    <Avatar className="w-10 h-10 border-2 border-white/10">
                      <AvatarImage src={message.avatar} />
                      <AvatarFallback className="bg-blue-600 text-white">
                        {message.sender.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  {message.isSystem ? (
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-gray-400">
                      <AlertCircle className="w-4 h-4" />
                      {message.content}
                    </div>
                  ) : (
                    <div className={cn(
                      "max-w-[70%] space-y-2",
                      message.isMe && "items-end"
                    )}>
                      {/* Reply indicator */}
                      {message.replyTo && (
                        <div className="flex items-start gap-2 px-3 py-2 bg-white/5 rounded-lg border-l-2 border-blue-600 mb-2">
                          <Reply className="w-4 h-4 text-blue-600 mt-0.5" />
                          <div className="text-sm">
                            <p className="text-blue-600 font-medium">{message.replyTo.sender}</p>
                            <p className="text-gray-400 truncate">{message.replyTo.content}</p>
                          </div>
                        </div>
                      )}
                      
                      {/* Message bubble */}
                      <div className={cn(
                        "relative rounded-lg px-4 py-3 transition-all duration-200",
                        message.isMe 
                          ? "bg-blue-600 text-white shadow-md" 
                          : "bg-gray-800 text-gray-100 hover:bg-gray-700"
                      )}>
                        {/* Sender name for group chats */}
                        {!message.isMe && selectedConversation.type !== 'direct' && (
                          <p className="text-xs text-blue-600 font-medium mb-1">{message.sender}</p>
                        )}
                        
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        
                        {/* Attachment */}
                        {message.attachment && (
                          <div className="mt-3 p-3 bg-black/20 rounded-lg flex items-center gap-3 group cursor-pointer hover:bg-black/30 transition-colors">
                            <File className="w-10 h-10 text-blue-600" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{message.attachment.name}</p>
                              <p className="text-xs text-gray-400">{message.attachment.size}</p>
                            </div>
                            <Download className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                          </div>
                        )}
                        
                        {/* Images */}
                        {message.images && (
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {message.images.slice(0, 4).map((img, idx) => (
                              <div key={idx} className="relative group cursor-pointer">
                                <img 
                                  src={img} 
                                  alt="" 
                                  className="w-full h-32 object-cover rounded-lg"
                                />
                                {idx === 3 && message.images.length > 4 && (
                                  <div className="absolute inset-0 bg-black/70 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-semibold">+{message.images.length - 4}</span>
                                  </div>
                                )}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-lg transition-colors" />
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Message info */}
                        <div className={cn(
                          "flex items-center gap-2 mt-2",
                          message.isMe ? "justify-end" : "justify-start"
                        )}>
                          <span className="text-xs opacity-70">{message.timestamp}</span>
                          {message.edited && (
                            <span className="text-xs opacity-50">(edited)</span>
                          )}
                          {message.isMe && (
                            <span className="ml-1">{getMessageStatusIcon(message.status)}</span>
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
                            <button className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded transition-colors">
                              <MoreVertical className="w-4 h-4" />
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
                          <button className="w-7 h-7 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-full transition-colors">
                            <Plus className="w-3 h-3 text-gray-400" />
                          </button>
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
                    <AvatarFallback className="bg-blue-600 text-white">
                      AC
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
                    <Reply className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-blue-600 font-medium">Replying to {replyTo.sender}</p>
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
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        // Send message
                      }
                    }}
                    placeholder="Type a message..."
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-600 focus:bg-gray-700 transition-all resize-none placeholder:text-gray-400 text-white"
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
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all duration-200"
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
              <div className="w-24 h-24 mx-auto bg-gray-800 rounded-full flex items-center justify-center">
                <MessageSquare className="w-12 h-12 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-2">Select a conversation</h3>
                <p className="text-gray-400 max-w-sm mx-auto">
                  Choose a conversation from the list to start messaging or create a new chat to connect with your team
                </p>
              </div>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all duration-200"
                onClick={() => setShowNewMessage(true)}
              >
                <Plus className="w-5 h-5 mr-2" />
                Start New Chat
              </Button>
            </div>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}