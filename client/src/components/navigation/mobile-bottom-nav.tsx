import { Link, useLocation } from "wouter";
import { 
  Home, 
  DollarSign, 
  Target, 
  FileText, 
  User,
  LayoutDashboard,
  Users,
  CreditCard,
  Bell
} from "lucide-react";
import { useState, useEffect } from "react";

interface NavItem {
  icon: any;
  label: string;
  href: string;
  badge?: number;
}

interface MobileBottomNavProps {
  userRole: 'admin' | 'member';
}

export function MobileBottomNav({ userRole }: MobileBottomNavProps) {
  const [location] = useLocation();
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Hide nav on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const adminNavItems: NavItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: DollarSign, label: 'Payroll', href: '/admin/payroll-new' },
    { icon: Users, label: 'Team', href: '/admin/team' },
    { icon: FileText, label: 'Contracts', href: '/admin/contracts' },
    { icon: User, label: 'Profile', href: '/admin/settings' },
  ];

  const memberNavItems: NavItem[] = [
    { icon: Home, label: 'Home', href: '/member/dashboard' },
    { icon: CreditCard, label: 'Payouts', href: '/member/payouts', badge: 2 },
    { icon: Target, label: 'Goals', href: '/member/my-goals', badge: 3 },
    { icon: Bell, label: 'Alerts', href: '/member/notifications', badge: 5 },
    { icon: User, label: 'Profile', href: '/member/profile' },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : memberNavItems;

  return (
    <div className={`
      fixed bottom-0 left-0 right-0 z-50
      transition-transform duration-300 ease-in-out
      ${showNav ? 'translate-y-0' : 'translate-y-full'}
      md:hidden
    `}>
      {/* Backdrop blur effect */}
      <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md border-t border-gray-800" />
      
      {/* Navigation items */}
      <nav className="relative flex items-center justify-around px-2 py-2 pb-safe">
        {navItems.map((item) => {
          const isActive = location === item.href || location.startsWith(item.href + '/');
          
          return (
            <Link key={item.href} href={item.href} className={`
              flex flex-col items-center justify-center
              min-w-[64px] py-2 px-3
              rounded-lg transition-all duration-200
              ${isActive 
                ? 'text-white bg-[#1e3a5f]' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
              }
            `}>
              <div className="relative">
                <item.icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition-transform`} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-medium">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`
                text-[10px] mt-1 font-medium
                ${isActive ? 'text-white' : 'text-gray-400'}
              `}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}