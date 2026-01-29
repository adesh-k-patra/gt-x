import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  FileText, 
  TrendingUp, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  X,
  LogOut,
  User,
  ChevronDown,
  Wallet,
  Award,
  Clock,
  BarChart3,
  Target,
  Mail,
  UserPlus,
  Zap,
  ArrowUpRight,
  DollarSign,
  Trophy,
  MessageSquare
} from "lucide-react";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { AITriggerButton } from "@/components/ai-command/ai-trigger-button";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, current: true },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3, current: false, description: "Deep insights & metrics" },
  { name: "Treasury", href: "/admin/treasury", icon: DollarSign, current: false, description: "Financial management" },
  { name: "Tournaments", href: "/admin/tournaments", icon: Trophy, current: false, description: "Event management" },
  { name: "Team", href: "/admin/team", icon: Users, current: false },
  { name: "Goals", href: "/admin/goals", icon: Target, current: false, description: "Assign goals to team members" },
  { name: "My Goals", href: "/admin/my-goals", icon: Target, current: false, description: "Goals assigned to me" },
  { name: "Payouts", href: "/admin/payouts", icon: Zap, current: false, description: "Smart instant payouts" },
  { name: "Payroll", href: "/admin/payroll-new", icon: CreditCard, current: false, description: "Manage upcoming payments" },
  { name: "Invoices", href: "/admin/invoices", icon: FileText, current: false },
  { name: "Sponsorships", href: "/admin/sponsorships", icon: Award, current: false },
  { name: "My Sponsors", href: "/admin/my-sponsors", icon: Award, current: false },
  { name: "Contracts", href: "/admin/contracts", icon: FileText, current: false },
  { name: "My Contracts", href: "/admin/my-contracts", icon: FileText, current: false },
  { name: "Awards", href: "/admin/awards", icon: Trophy, current: false, description: "AI-based award system" },
  { name: "Attendance", href: "/admin/attendance", icon: Clock, current: false },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare, current: false },
  { name: "Reports", href: "/admin/reports", icon: BarChart3, current: false },
  { name: "Notifications", href: "/admin/notifications", icon: Bell, current: false },
  { name: "Invites", href: "/admin/invites", icon: UserPlus, current: false },
  { name: "Settings", href: "/admin/settings", icon: Settings, current: false },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications] = useState(3); // Mock notification count

  const currentPath = location;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
        </div>
      )}

      {/* Sidebar - Professional Glassmorphic Design - Hidden on mobile */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 transform transition-all duration-300 ease-in-out
        hidden md:block md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="glass-card h-full flex flex-col border-r border-white/10">
          {/* Logo Section */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 neumorph-card p-2 flex items-center justify-center">
                <img 
                  src="/attached_assets/13455_1750771241314.png" 
                  alt="GT Pay Now" 
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">GT Pay Now</h1>
                <p className="text-xs text-gray-400">Financial Platform</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Organization Info */}
          <div className="p-6 border-b border-white/10">
            <div className="neumorph-card p-4 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <div className="w-14 h-14 glass-card flex items-center justify-center overflow-hidden">
                    <span className="text-xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">TC</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white">Team Cosmos</h3>
                  <p className="text-sm text-gray-400">Pro Esports Organization</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Available Balance</span>
                  <span className="text-lg font-bold text-green-400">$284,792.50</span>
                </div>
                <div className="w-full bg-gray-800 h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-green-400 w-3/4 animate-pulse"></div>
                </div>
                <button className="w-full btn-secondary text-sm py-2 hover:border-red-500/50">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Manage Funds
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto" data-tour="navigation">
            {navigation.map((item, index) => {
              const isActive = currentPath === item.href || currentPath.startsWith(item.href);
              return (
                <Link key={item.name} href={item.href}>
                  <div className={`
                    nav-item group relative flex items-center px-4 py-3 transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-red-500/10 to-transparent border-l-4 border-red-500 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent hover:border-red-500/50'
                    }
                  `}
                  data-tour={
                    item.name === 'Team' ? 'team' :
                    item.name === 'Payroll' ? 'payroll' :
                    item.name === 'Goals' ? 'goals' :
                    undefined
                  }>
                    <div className={`
                      p-2 transition-all duration-200
                      ${isActive ? 'bg-red-500/20' : 'group-hover:bg-white/10'}
                    `}>
                      <item.icon className={`w-5 h-5 ${isActive ? 'text-red-400' : 'group-hover:text-red-400'}`} />
                    </div>
                    <span className="ml-3 font-medium">{item.name}</span>
                    {isActive && (
                      <div className="absolute right-4 w-2 h-2 bg-red-500 animate-pulse"></div>
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Upgrade Banner */}
          <div className="p-6 border-t border-white/10">
            <div className="glass-card p-4 border-red-500/20 hover:border-red-500/40 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-semibold text-white">Upgrade to Pro</h4>
                <Zap className="w-5 h-5 text-yellow-400" />
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Unlock advanced analytics, AI insights, and unlimited team members.
              </p>
              <button className="w-full btn-primary group">
                <span className="mr-2">Upgrade Now</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-72">
        {/* Top bar - World-Class Design */}
        <header className="glass-card sticky top-0 z-30 border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mobile menu button - Hidden since we use bottom nav */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="hidden lg:hidden p-2 neumorph-card hover:shadow-glow transition-all"
            >
              <Menu className="h-5 w-5 text-gray-400" />
            </button>

            {/* Search bar - World-Class Design */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-red-400 transition-colors" />
                <input
                  type="search"
                  placeholder="Search teams, players, transactions..."
                  className="w-full h-10 pl-12 pr-4 glass-card border border-white/10 focus:border-red-500/50 focus:shadow-glow text-white placeholder-gray-400 transition-all duration-200"
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xs text-gray-500">
                  <kbd className="px-2 py-1 glass-card border border-white/10">⌘K</kbd>
                </div>
              </div>
            </div>

            {/* Right side items */}
            <div className="flex items-center space-x-4">
              {/* AI Command Button */}
              <AITriggerButton />
              
              {/* Notifications */}
              <button className="relative p-3 neumorph-card hover:shadow-glow transition-all group">
                <Bell className="h-5 w-5 text-gray-400 group-hover:text-red-400 transition-colors" />
                {notifications > 0 && (
                  <span className="absolute top-2 right-2 flex items-center justify-center h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse">
                    {notifications}
                  </span>
                )}
              </button>

              {/* User dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-3 p-2 neumorph-card hover:shadow-glow transition-all group"
                >
                  <div className="w-10 h-10 glass-card flex items-center justify-center overflow-hidden">
                    <span className="text-lg font-semibold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">SM</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-white">Sarah Morgan</p>
                    <p className="text-xs text-gray-400">Administrator</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-red-400 transition-colors" />
                </button>

                {/* User dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 card-glass border border-accent-red/20 z-50">
                    <div className="py-2">
                      <a href="#" className="flex items-center px-4 py-2 text-secondary hover:bg-primary-red/10 hover:text-primary-red transition-colors">
                        <User className="w-4 h-4 mr-3" />
                        Profile
                      </a>
                      <a href="#" className="flex items-center px-4 py-2 text-secondary hover:bg-primary-red/10 hover:text-primary-red transition-colors">
                        <Settings className="w-4 h-4 mr-3" />
                        Settings
                      </a>
                      <hr className="my-2 border-accent-red/20" />
                      <a href="#" className="flex items-center px-4 py-2 text-neon-red hover:bg-neon-red/10 transition-colors">
                        <LogOut className="w-4 h-4 mr-3" />
                        Sign out
                      </a>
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
      <MobileBottomNav userRole="admin" />
    </div>
  );
}