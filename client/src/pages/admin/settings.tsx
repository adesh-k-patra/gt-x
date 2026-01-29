import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon, 
  Building, 
  CreditCard, 
  Bell,
  Shield,
  Users,
  Mail,
  Globe,
  Save,
  Upload,
  Key,
  Database,
  Smartphone,
  MessageSquare,
  Calendar,
  Lock,
  Palette,
  Volume2,
  FileText,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Plus
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    digest: true,
    inAppAlerts: true,
    paymentAlerts: true,
    contractUpdates: true,
    goalReminders: true
  });

  const [paymentSettings, setPaymentSettings] = useState({
    autoApprove: false,
    maxAmount: 1000,
    currency: "USD",
    paymentMethods: ["bank", "paypal", "crypto"],
    processingFee: 2.5
  });

  const [organizationSettings, setOrganizationSettings] = useState({
    name: "GT Gaming Team",
    email: "admin@gtgaming.com",
    website: "https://gtgaming.com",
    phone: "+1 (555) 123-4567",
    address: "123 Gaming Street, Los Angeles, CA 90001",
    timezone: "America/Los_Angeles",
    language: "en",
    taxId: "XX-XXXXXXX"
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: true,
    sessionTimeout: 30,
    ipWhitelist: false,
    passwordExpiry: 90,
    loginAlerts: true
  });

  const { toast } = useToast();

  const handleSaveSettings = () => {
    const allSettings = {
      notifications,
      paymentSettings,
      organizationSettings,
      securitySettings
    };
    
    apiRequest("POST", "/api/admin/settings", allSettings)
      .then(() => {
        toast({
          title: "Settings Saved",
          description: "Your settings have been updated successfully.",
        });
      })
      .catch(error => {
        toast({
          title: "Save Failed",
          description: error.message || "Failed to save settings. Please try again.",
          variant: "destructive"
        });
      });
  };

  const tabItems = [
    { value: "organization", label: "Organization", icon: Building },
    { value: "notifications", label: "Notifications", icon: Bell },
    { value: "payment", label: "Payment", icon: CreditCard },
    { value: "security", label: "Security", icon: Shield },
    { value: "api", label: "API & Integrations", icon: Key },
    { value: "preferences", label: "Preferences", icon: Palette }
  ];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
              <p className="text-gray-400">Manage your organization preferences and configuration</p>
            </div>
            <Button 
              className="btn-primary rounded-none"
              onClick={handleSaveSettings}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="organization" className="space-y-6">
          <TabsList className="glass-card p-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1 bg-white/5 border border-white/10 rounded-none">
            {tabItems.map((tab) => (
              <TabsTrigger 
                key={tab.value}
                value={tab.value} 
                className="data-[state=active]:bg-red-500 data-[state=active]:text-white rounded-none flex items-center gap-2"
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden md:inline">{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Organization Settings */}
          <TabsContent value="organization" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Building className="w-5 h-5 text-red-400" />
                Organization Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="org-name" className="text-gray-400">Organization Name</Label>
                  <Input
                    id="org-name"
                    value={organizationSettings.name}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, name: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-email" className="text-gray-400">Email Address</Label>
                  <Input
                    id="org-email"
                    type="email"
                    value={organizationSettings.email}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, email: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-website" className="text-gray-400">Website</Label>
                  <Input
                    id="org-website"
                    value={organizationSettings.website}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, website: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-phone" className="text-gray-400">Phone Number</Label>
                  <Input
                    id="org-phone"
                    value={organizationSettings.phone}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, phone: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="org-address" className="text-gray-400">Address</Label>
                  <Input
                    id="org-address"
                    value={organizationSettings.address}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, address: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone" className="text-gray-400">Timezone</Label>
                  <Select 
                    value={organizationSettings.timezone} 
                    onValueChange={(value) => setOrganizationSettings({...organizationSettings, timezone: value})}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-none">
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                      <SelectItem value="Europe/London">GMT (London)</SelectItem>
                      <SelectItem value="Asia/Tokyo">JST (Tokyo)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tax-id" className="text-gray-400">Tax ID</Label>
                  <Input
                    id="tax-id"
                    value={organizationSettings.taxId}
                    onChange={(e) => setOrganizationSettings({...organizationSettings, taxId: e.target.value})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-4">Organization Logo</h3>
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 glass-card bg-white/5 rounded-none flex items-center justify-center">
                  <Building className="w-12 h-12 text-gray-400" />
                </div>
                <div className="space-y-3">
                  <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Logo
                  </Button>
                  <p className="text-sm text-gray-400">Recommended: 200x200px, PNG or JPG</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-red-400" />
                Notification Preferences
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">Email Notifications</p>
                    </div>
                    <p className="text-sm text-gray-400">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">Push Notifications</p>
                    </div>
                    <p className="text-sm text-gray-400">Receive push notifications on your device</p>
                  </div>
                  <Switch
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">SMS Notifications</p>
                    </div>
                    <p className="text-sm text-gray-400">Receive text messages for important alerts</p>
                  </div>
                  <Switch
                    checked={notifications.sms}
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">Weekly Digest</p>
                    </div>
                    <p className="text-sm text-gray-400">Receive weekly summary of activities</p>
                  </div>
                  <Switch
                    checked={notifications.digest}
                    onCheckedChange={(checked) => setNotifications({...notifications, digest: checked})}
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6">Notification Types</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Payment Alerts</span>
                  <Switch
                    checked={notifications.paymentAlerts}
                    onCheckedChange={(checked) => setNotifications({...notifications, paymentAlerts: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Contract Updates</span>
                  <Switch
                    checked={notifications.contractUpdates}
                    onCheckedChange={(checked) => setNotifications({...notifications, contractUpdates: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Goal Reminders</span>
                  <Switch
                    checked={notifications.goalReminders}
                    onCheckedChange={(checked) => setNotifications({...notifications, goalReminders: checked})}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">In-App Alerts</span>
                  <Switch
                    checked={notifications.inAppAlerts}
                    onCheckedChange={(checked) => setNotifications({...notifications, inAppAlerts: checked})}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payment" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-red-400" />
                Payment Configuration
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-white font-medium">Auto-Approve Payments</p>
                    <p className="text-sm text-gray-400">Automatically approve payments below threshold</p>
                  </div>
                  <Switch
                    checked={paymentSettings.autoApprove}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, autoApprove: checked})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="max-amount" className="text-gray-400">Auto-Approval Threshold</Label>
                  <div className="flex gap-3">
                    <Input
                      id="max-amount"
                      type="number"
                      value={paymentSettings.maxAmount}
                      onChange={(e) => setPaymentSettings({...paymentSettings, maxAmount: Number(e.target.value)})}
                      className="bg-white/5 border-white/10 text-white rounded-none"
                    />
                    <Select 
                      value={paymentSettings.currency} 
                      onValueChange={(value) => setPaymentSettings({...paymentSettings, currency: value})}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-none w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="JPY">JPY</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-400">Processing Fee (%)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={paymentSettings.processingFee}
                    onChange={(e) => setPaymentSettings({...paymentSettings, processingFee: Number(e.target.value)})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6">Payment Methods</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2 glass-card bg-green-500/10 rounded-none">
                      <CreditCard className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Bank Transfer</p>
                      <p className="text-sm text-gray-400">Direct bank deposits</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2 glass-card bg-blue-500/10 rounded-none">
                      <CreditCard className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">PayPal</p>
                      <p className="text-sm text-gray-400">PayPal payments</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2 glass-card bg-purple-500/10 rounded-none">
                      <Globe className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Cryptocurrency</p>
                      <p className="text-sm text-gray-400">Bitcoin, Ethereum</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Security Configuration
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">Two-Factor Authentication</p>
                    </div>
                    <p className="text-sm text-gray-400">Require 2FA for all admin accounts</p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactor}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactor: checked})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-400">Session Timeout (minutes)</Label>
                  <Input
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: Number(e.target.value)})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-white font-medium">IP Whitelist</p>
                    <p className="text-sm text-gray-400">Restrict access to specific IP addresses</p>
                  </div>
                  <Switch
                    checked={securitySettings.ipWhitelist}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, ipWhitelist: checked})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-400">Password Expiry (days)</Label>
                  <Input
                    type="number"
                    value={securitySettings.passwordExpiry}
                    onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiry: Number(e.target.value)})}
                    className="bg-white/5 border-white/10 text-white rounded-none"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-white font-medium">Login Alerts</p>
                    <p className="text-sm text-gray-400">Send alerts for suspicious login attempts</p>
                  </div>
                  <Switch
                    checked={securitySettings.loginAlerts}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, loginAlerts: checked})}
                  />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Security Events</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <div>
                      <p className="text-white text-sm">Successful login from Chrome on Windows</p>
                      <p className="text-xs text-gray-400">IP: 192.168.1.1 • 2 hours ago</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                    <div>
                      <p className="text-white text-sm">Password changed</p>
                      <p className="text-xs text-gray-400">5 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* API Settings */}
          <TabsContent value="api" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Key className="w-5 h-5 text-red-400" />
                API Keys
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div>
                    <p className="text-white font-medium">Production API Key</p>
                    <p className="text-sm text-gray-400 font-mono">sk_live_xxxx...xxxx</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white rounded-none">
                      <FileText className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div>
                    <p className="text-white font-medium">Test API Key</p>
                    <p className="text-sm text-gray-400 font-mono">sk_test_xxxx...xxxx</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 rounded-none">Test</Badge>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white rounded-none">
                      <FileText className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <Button className="mt-4 bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Generate New API Key
              </Button>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6">Connected Integrations</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2 glass-card bg-purple-500/10 rounded-none">
                      <Globe className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Discord</p>
                      <p className="text-sm text-gray-400">Team communication</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-none">
                    Configure
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2 glass-card bg-red-500/10 rounded-none">
                      <Globe className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Twitch</p>
                      <p className="text-sm text-gray-400">Streaming platform</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-none">
                    Connect
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Preferences */}
          <TabsContent value="preferences" className="space-y-6">
            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5 text-red-400" />
                Display Preferences
              </h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-gray-400">Theme</Label>
                  <Select defaultValue="dark">
                    <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Dark Mode</SelectItem>
                      <SelectItem value="light">Light Mode</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-gray-400">Language</Label>
                  <Select value={organizationSettings.language} 
                    onValueChange={(value) => setOrganizationSettings({...organizationSettings, language: value})}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white rounded-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="ja">Japanese</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-gray-400" />
                      <p className="text-white font-medium">Sound Effects</p>
                    </div>
                    <p className="text-sm text-gray-400">Play sounds for notifications</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-4">Data & Privacy</h3>
              <div className="space-y-4">
                <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none w-full justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  Export All Data
                </Button>
                <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Activity Log
                </Button>
                <Button variant="outline" className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/20 rounded-none w-full justify-start">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}