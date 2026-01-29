import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  FileText, 
  DollarSign, 
  Clock, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  X,
  LogOut,
  User,
  ChevronDown,
  Wallet,
  Calendar,
  TrendingUp,
  Target,
  UserPlus,
  Mail,
  Zap,
  BarChart3,
  Award,
  Trophy,
  MessageSquare
} from "lucide-react";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";

interface MemberLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: "Dashboard", href: "/member/dashboard", icon: LayoutDashboard, current: true },
  { name: "Analytics", href: "/member/analytics", icon: BarChart3, current: false, description: "Personal insights" },
  { name: "Messages", href: "/member/messages", icon: MessageSquare, current: false, description: "Team chat" },
  { name: "My Goals", href: "/member/goals", icon: Target, current: false, description: "Goals assigned to me" },
  { name: "Payouts", href: "/member/payout-requests", icon: Zap, current: false, description: "Request payouts" },
  { name: "Invoices", href: "/member/invoices", icon: FileText, current: false },
  { name: "Payments", href: "/member/payments", icon: DollarSign, current: false },
  { name: "Contracts", href: "/member/offers", icon: Wallet, current: false },
  { name: "My Sponsorships", href: "/member/sponsorships", icon: Award, current: false },
  { name: "My Awards", href: "/member/awards", icon: Trophy, current: false, description: "View your awards" },
  { name: "Activity", href: "/member/activity-log", icon: Clock, current: false },
  { name: "Notifications", href: "/member/notifications", icon: Bell, current: false },
  { name: "Requests", href: "/member/requests", icon: UserPlus, current: false },
  { name: "Profile", href: "/member/profile", icon: User, current: false },
  { name: "Settings", href: "/member/settings", icon: Settings, current: false },
];

export default function MemberLayout({ children }: MemberLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifications] = useState(2); // Mock notification count

  const currentPath = location;

  // Mock user data
  const user = {
    gtId: "GT#42891",
    gamerName: "ProGamer_Alex",
    realName: "Alex Chen",
    profileTitle: "Pro Valorant Player",
    avatar: "AC",
    monthlyEarnings: 3200.00,
    nextPayment: "June 30, 2024"
  };

  return (
    <div className="min-h-screen bg-primary">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        </div>
      )}

      {/* Sidebar - Hidden on mobile */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out
        hidden md:block md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="glass-strong h-full flex flex-col border-r border-primary-blue/20">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-white/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src="/attached_assets/13455_1750771241314.png" 
                  alt="GT Pay Now Logo" 
                  className="w-8 h-8 object-contain filter brightness-0 invert"
                />
              </div>
              <span className="text-xl font-bold text-white">GT Pay Now</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-secondary hover:text-primary-blue transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modern Profile Card */}
          <div className="p-6 border-b border-white/10">
            <div className="bg-gradient-to-br from-red-500/10 to-black/50 border border-red-500/20 backdrop-blur-xl p-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative w-14 h-14 bg-gradient-to-br from-red-500/20 to-white/10 border border-white/30 flex items-center justify-center overflow-hidden">
                  <span className="text-white font-bold text-lg">{user.avatar}</span>
                  <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 border border-white"></div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{user.gamerName}</h3>
                  <p className="text-white/70 text-sm">{user.profileTitle}</p>
                  <p className="text-red-400 text-xs font-mono">{user.gtId}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">This Month</span>
                  <span className="text-red-400 font-bold">
                    ${user.monthlyEarnings.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Next Payment</span>
                  <span className="text-white text-xs">{user.nextPayment}</span>
                </div>
                <div className="w-full bg-white/10 h-1">
                  <div className="bg-red-500 h-1 w-3/4"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Modern Navigation */}
          <nav className="flex-1 p-6 space-y-3">
            {navigation.map((item) => {
              const isActive = currentPath === item.href || currentPath.startsWith(item.href);
              return (
                <Link key={item.name} href={item.href}>
                  <div className={`group flex items-center px-4 py-3 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                    isActive 
                      ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
                      : 'text-white hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20'
                  }`}>
                    <item.icon className={`w-5 h-5 mr-3 transition-transform duration-200 ${
                      isActive ? 'text-white' : 'text-white group-hover:text-white group-hover:scale-110'
                    }`} />
                    <span>{item.name}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-white animate-pulse"></div>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Quick Stats */}
          <div className="p-6 border-t border-primary-blue/20">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-secondary-green" />
                  <span className="text-secondary text-sm">Performance</span>
                </div>
                <span className="text-secondary-green text-sm font-semibold">95.5%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-primary-blue" />
                  <span className="text-secondary text-sm">Attendance</span>
                </div>
                <span className="text-primary-blue text-sm font-semibold">22/23</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-72">
        {/* Top bar */}
        <header className="glass-strong sticky top-0 z-30 border-b border-primary-blue/20">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mobile menu button - Hidden since we use bottom nav */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="hidden lg:hidden text-secondary hover:text-primary-blue transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-2xl mx-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Search payments, invoices, activities..."
                  className="input-glass pl-10 pr-4 py-3 w-full"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-secondary hover:text-primary-blue transition-colors">
                <Bell className="w-6 h-6" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                    {notifications}
                  </span>
                )}
              </button>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-primary-blue/10 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">{user.avatar}</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-white text-sm font-medium">{user.realName}</p>
                    <p className="text-secondary text-xs">Member</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-secondary" />
                </button>

                {/* User dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 card-glass border border-white/20 z-50">
                    <div className="py-2">
                      <Link href="/member/profile">
                        <div className="flex items-center px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                          <User className="w-4 h-4 mr-3" />
                          Profile
                        </div>
                      </Link>
                      <Link href="/member/settings">
                        <div className="flex items-center px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                          <Settings className="w-4 h-4 mr-3" />
                          Settings
                        </div>
                      </Link>
                      <hr className="my-2 border-white/20" />
                      <button className="w-full flex items-center px-4 py-2 text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut className="w-4 h-4 mr-3" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 pb-20 md:pb-6">
          {children}
        </main>
      </div>
      
      {/* Mobile Bottom Navigation */}
      <MobileBottomNav userRole="member" />
    </div>
  );
}