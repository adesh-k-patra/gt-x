import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Eye, 
  EyeOff,
  Save,
  Lock,
  Smartphone,
  Mail,
  Globe,
  Palette,
  Moon,
  Sun,
  Monitor,
  Camera,
  CheckCircle,
  AlertCircle,
  Key,
  UserCheck,
  BellRing,
  Volume2,
  MessageSquare,
  DollarSign,
  Building,
  Languages,
  Zap,
  Laptop,
  ShieldCheck
} from "lucide-react";

export default function MemberSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const [profileData, setProfileData] = useState({
    displayName: "ProGamer_Alex",
    email: "alex.chen@example.com",
    phone: "+1 (555) 123-4567",
    bio: "Professional Valorant player for Team Phoenix. Specializing in Controller agents.",
    location: "Los Angeles, CA",
    timezone: "PST"
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    payments: true,
    achievements: true,
    contracts: true,
    goals: true,
    system: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    statsVisible: true,
    achievementsVisible: true,
    contactVisible: false,
    activityStatus: true
  });

  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("en");

  const tabs = [
    { id: "profile", name: "Profile", icon: User, color: "text-blue-400" },
    { id: "notifications", name: "Notifications", icon: Bell, color: "text-yellow-400" },
    { id: "security", name: "Security", icon: Shield, color: "text-green-400" },
    { id: "payments", name: "Payment Methods", icon: CreditCard, color: "text-purple-400" },
    { id: "preferences", name: "Preferences", icon: Palette, color: "text-pink-400" }
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 3000);
    }, 1500);
  };

  const notificationSettings = [
    { id: "email", label: "Email Notifications", description: "Receive updates via email", icon: Mail },
    { id: "push", label: "Push Notifications", description: "Browser push notifications", icon: BellRing },
    { id: "sms", label: "SMS Alerts", description: "Text message notifications", icon: Smartphone },
    { id: "payments", label: "Payment Updates", description: "Payment and payout alerts", icon: DollarSign },
    { id: "achievements", label: "Achievement Alerts", description: "Goal completions and milestones", icon: CheckCircle },
    { id: "contracts", label: "Contract Updates", description: "Contract changes and renewals", icon: UserCheck },
    { id: "goals", label: "Goal Reminders", description: "Deadline and progress reminders", icon: Zap },
    { id: "system", label: "System Messages", description: "Platform updates and maintenance", icon: Monitor }
  ];

  const privacySettings = [
    { id: "profileVisible", label: "Public Profile", description: "Allow others to view your profile" },
    { id: "statsVisible", label: "Show Statistics", description: "Display performance stats publicly" },
    { id: "achievementsVisible", label: "Show Achievements", description: "Display earned badges and milestones" },
    { id: "contactVisible", label: "Show Contact Info", description: "Allow team members to see contact details" },
    { id: "activityStatus", label: "Show Activity Status", description: "Display online/offline status" }
  ];

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-white/70">Manage your account preferences and settings</p>
          </div>
          <Button 
            className="btn-primary hover:shadow-glow" 
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="glass-card border border-white/10 p-1">
          <div className="flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all
                  ${activeTab === tab.id 
                    ? 'bg-red-500 text-white shadow-glow' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : tab.color}`} />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Picture */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Camera className="w-5 h-5 text-blue-400" />
                Profile Picture
              </h3>
              <div className="space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <img
                    src="/api/placeholder/128/128"
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover border-4 border-white/20"
                  />
                  <button className="absolute bottom-0 right-0 p-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors shadow-lg">
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
                <p className="text-white/60 text-sm text-center">
                  Click to upload a new photo<br />
                  JPG, PNG up to 5MB
                </p>
              </div>
            </div>

            {/* Profile Information */}
            <div className="lg:col-span-2 glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                Profile Information
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Display Name</label>
                    <Input
                      value={profileData.displayName}
                      onChange={(e) => setProfileData({...profileData, displayName: e.target.value})}
                      className="input-glass"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Email Address</label>
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="input-glass"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Phone Number</label>
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="input-glass"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Location</label>
                    <Input
                      value={profileData.location}
                      onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                      className="input-glass"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Bio</label>
                  <Textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    className="input-glass min-h-[100px]"
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Timezone</label>
                  <select
                    value={profileData.timezone}
                    onChange={(e) => setProfileData({...profileData, timezone: e.target.value})}
                    className="input-glass w-full"
                  >
                    <option value="PST">Pacific Time (PST)</option>
                    <option value="EST">Eastern Time (EST)</option>
                    <option value="CST">Central Time (CST)</option>
                    <option value="MST">Mountain Time (MST)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-6">
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-yellow-400" />
                Notification Preferences
              </h3>
              <div className="space-y-4">
                {notificationSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 glass-card border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white/5">
                        <setting.icon className="w-5 h-5 text-white/60" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{setting.label}</p>
                        <p className="text-white/60 text-sm">{setting.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications[setting.id as keyof typeof notifications]}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, [setting.id]: checked})
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-yellow-400" />
                Notification Sound
              </h3>
              <div className="flex items-center gap-4">
                <select className="input-glass flex-1">
                  <option>Default Sound</option>
                  <option>Chime</option>
                  <option>Bell</option>
                  <option>Silent</option>
                </select>
                <Button variant="outline" className="glass border border-white/10">
                  Test Sound
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-6">
            {/* Password Change */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Lock className="w-5 h-5 text-green-400" />
                Change Password
              </h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-white/60 text-sm mb-2">Current Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      className="input-glass pr-10"
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">New Password</label>
                  <Input
                    type="password"
                    className="input-glass"
                    placeholder="Enter new password"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Confirm New Password</label>
                  <Input
                    type="password"
                    className="input-glass"
                    placeholder="Confirm new password"
                  />
                </div>
                <Button className="btn-primary">
                  Update Password
                </Button>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                Two-Factor Authentication
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 glass-card border border-green-500/20 bg-green-500/5">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <div>
                      <p className="text-white font-medium">2FA is enabled</p>
                      <p className="text-white/60 text-sm">Your account is secured with two-factor authentication</p>
                    </div>
                  </div>
                  <Button variant="outline" className="glass border border-white/10">
                    Manage
                  </Button>
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                Privacy Settings
              </h3>
              <div className="space-y-4">
                {privacySettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 glass-card border border-white/5">
                    <div>
                      <p className="text-white font-medium">{setting.label}</p>
                      <p className="text-white/60 text-sm">{setting.description}</p>
                    </div>
                    <Switch
                      checked={privacy[setting.id as keyof typeof privacy]}
                      onCheckedChange={(checked) => 
                        setPrivacy({...privacy, [setting.id]: checked})
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "payments" && (
          <div className="space-y-6">
            {/* Payment Methods */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-purple-400" />
                Payment Methods
              </h3>
              <div className="space-y-4">
                {/* Bank Account */}
                <div className="p-4 glass-card border border-white/10 hover:border-purple-500/30 transition-all hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-purple-500/10">
                        <Building className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">Bank Account</p>
                        <p className="text-white/60 text-sm">Chase Bank ••••1234</p>
                        <p className="text-white/40 text-xs">Primary • Added Jan 2024</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        Default
                      </Badge>
                      <Button size="sm" variant="outline" className="glass border border-white/10 hover:bg-white/10">
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>

                {/* UPI ID */}
                <div className="p-4 glass-card border border-white/10 hover:border-blue-500/30 transition-all hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-blue-500/10">
                        <Smartphone className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">UPI ID</p>
                        <p className="text-white/60 text-sm">alexchen@paytm</p>
                        <p className="text-white/40 text-xs">Instant Transfer • Added Feb 2024</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="glass border border-white/10 hover:bg-white/10">
                      Edit
                    </Button>
                  </div>
                </div>

                {/* PayPal */}
                <div className="p-4 glass-card border border-white/10 hover:border-blue-500/30 transition-all hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-blue-500/10">
                        <CreditCard className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">PayPal</p>
                        <p className="text-white/60 text-sm">alex.chen@example.com</p>
                        <p className="text-white/40 text-xs">International • Added Oct 2023</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="glass border border-white/10 hover:bg-white/10">
                      Edit
                    </Button>
                  </div>
                </div>

                <Button className="w-full glass border border-dashed border-white/20 hover:border-purple-500/50 transition-all">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Add Payment Method
                </Button>
              </div>
            </div>

            {/* Tax Information */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-purple-400" />
                Tax Information
              </h3>
              <div className="flex items-center justify-between p-4 glass-card border border-white/5">
                <div>
                  <p className="text-white font-medium">W-9 Form</p>
                  <p className="text-white/60 text-sm">Last updated: January 15, 2025</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                  <Button size="sm" variant="outline" className="glass border border-white/10">
                    Update
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "preferences" && (
          <div className="space-y-6">
            {/* Theme Settings */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5 text-pink-400" />
                Appearance
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 text-sm mb-3">Theme</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "dark", name: "Dark", icon: Moon },
                      { id: "light", name: "Light", icon: Sun },
                      { id: "system", name: "System", icon: Monitor }
                    ].map((themeOption) => (
                      <button
                        key={themeOption.id}
                        onClick={() => setTheme(themeOption.id)}
                        className={`
                          p-4 rounded-lg border transition-all flex flex-col items-center gap-2
                          ${theme === themeOption.id 
                            ? 'glass-card border-red-500 shadow-glow' 
                            : 'glass-card border-white/10 hover:border-white/20'
                          }
                        `}
                      >
                        <themeOption.icon className="w-6 h-6 text-white/60" />
                        <span className="text-white/80 text-sm">{themeOption.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-3">Accent Color</label>
                  <div className="flex gap-3">
                    {["#DC2626", "#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EC4899"].map((color) => (
                      <button
                        key={color}
                        className="w-10 h-10 rounded-lg border-2 border-white/20 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Language & Region */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-pink-400" />
                Language & Region
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-sm mb-2">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="input-glass w-full"
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="jp">日本語</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Date Format</label>
                  <select className="input-glass w-full">
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="glass-card border border-green-500/30 text-white max-w-sm">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-white">Settings Saved!</DialogTitle>
              <DialogDescription className="text-white/60 mt-2">
                Your preferences have been updated successfully.
              </DialogDescription>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MemberLayout>
  );
}