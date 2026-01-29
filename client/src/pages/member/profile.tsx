import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Gamepad2,
  Star,
  Award,
  Edit,
  Save,
  Upload,
  Camera,
  Link as LinkIcon,
  Trophy,
  Target,
  TrendingUp,
  Zap,
  Shield,
  Crown,
  Globe,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  Camera as CameraIcon,
  FileText,
  DollarSign
} from "lucide-react";

export default function MemberProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Alex Chen",
    email: "alex.chen@teamcosmos.gg",
    phone: "+1 (555) 123-4567",
    location: "Los Angeles, CA",
    role: "Pro Player",
    joinDate: "2024-03-15",
    gtId: "GT123456789",
    gamerTag: "AlexChen_Pro",
    title: "Professional Valorant Player",
    bio: "Professional esports player specializing in Valorant. 5+ years of competitive gaming experience with multiple tournament wins.",
    skills: ["Valorant", "CS:GO", "Team Leadership", "Strategy"],
    achievements: [
      "VCT Champions 2024 - 2nd Place",
      "Regional Championship Winner",
      "MVP of the Month - June 2024"
    ]
  });

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save logic would go here
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">My Profile</h1>
            <p className="text-secondary mt-2">Manage your personal information and gaming profile</p>
          </div>
          <div className="flex items-center space-x-4">
            {isEditing ? (
              <>
                <Button variant="outline" className="glass" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button className="glass-accent" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </>
            ) : (
              <Button className="glass-accent" onClick={() => setIsEditing(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture & Basic Info */}
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 glass-accent rounded-full flex items-center justify-center text-4xl font-bold text-white mb-4">
                    AC
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-2 right-2 p-2 glass-strong rounded-full border border-glass">
                      <Camera className="w-4 h-4 text-white" />
                    </button>
                  )}
                </div>
                
                {isEditing ? (
                  <div className="space-y-4">
                    <Input
                      value={profileData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="glass text-center"
                    />
                    <Input
                      value={profileData.gamerTag}
                      onChange={(e) => handleInputChange("gamerTag", e.target.value)}
                      className="glass text-center"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white">{profileData.name}</h2>
                    <p className="text-primary font-semibold">@{profileData.gamerTag}</p>
                    <p className="text-secondary">{profileData.title}</p>
                  </>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Gamepad2 className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-secondary text-sm">GT ID</p>
                    <p className="text-white font-medium">{profileData.gtId}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-success" />
                  <div>
                    <p className="text-secondary text-sm">Role</p>
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {profileData.role}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-secondary text-sm">Joined</p>
                    <p className="text-white font-medium">
                      {new Date(profileData.joinDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact & Personal Info */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-secondary flex items-center mb-2">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Address
                </Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="glass"
                  />
                ) : (
                  <p className="text-white">{profileData.email}</p>
                )}
              </div>
              
              <div>
                <Label className="text-secondary flex items-center mb-2">
                  <Phone className="w-4 h-4 mr-2" />
                  Phone Number
                </Label>
                {isEditing ? (
                  <Input
                    value={profileData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="glass"
                  />
                ) : (
                  <p className="text-white">{profileData.phone}</p>
                )}
              </div>
              
              <div>
                <Label className="text-secondary flex items-center mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </Label>
                {isEditing ? (
                  <Input
                    value={profileData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className="glass"
                  />
                ) : (
                  <p className="text-white">{profileData.location}</p>
                )}
              </div>
              
              <div>
                <Label className="text-secondary mb-2">Bio</Label>
                {isEditing ? (
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    className="glass w-full px-4 py-3 rounded-lg border border-glass bg-transparent text-white resize-none"
                    rows={4}
                  />
                ) : (
                  <p className="text-white">{profileData.bio}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Skills & Achievements */}
          <div className="space-y-8">
            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill, index) => (
                    <Badge key={index} className="bg-accent/20 text-accent border-accent/30">
                      {skill}
                    </Badge>
                  ))}
                  {isEditing && (
                    <Button variant="outline" size="sm" className="glass h-6 text-xs">
                      + Add Skill
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-glass">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {profileData.achievements.map((achievement, index) => (
                    <div key={index} className="glass-strong p-3 rounded-lg border border-glass">
                      <p className="text-white text-sm">{achievement}</p>
                    </div>
                  ))}
                  {isEditing && (
                    <Button variant="outline" size="sm" className="glass w-full">
                      + Add Achievement
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Gaming Stats */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white">Gaming Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="p-4 glass-strong rounded-xl mb-2">
                  <Gamepad2 className="w-8 h-8 text-white mx-auto" />
                </div>
                <p className="text-2xl font-bold text-white">847</p>
                <p className="text-white/80 text-sm">Games Played</p>
              </div>
              
              <div className="text-center">
                <div className="p-4 glass-strong rounded-xl mb-2">
                  <Star className="w-8 h-8 text-yellow-400 mx-auto" />
                </div>
                <p className="text-2xl font-bold text-white">73%</p>
                <p className="text-white/80 text-sm">Win Rate</p>
              </div>
              
              <div className="text-center">
                <div className="p-4 glass-strong rounded-xl mb-2">
                  <Award className="w-8 h-8 text-red-400 mx-auto" />
                </div>
                <p className="text-2xl font-bold text-white">1.34</p>
                <p className="text-white/80 text-sm">K/D Ratio</p>
              </div>
              
              <div className="text-center">
                <div className="p-4 glass-strong rounded-xl mb-2">
                  <LinkIcon className="w-8 h-8 text-purple-400 mx-auto" />
                </div>
                <p className="text-2xl font-bold text-white">156</p>
                <p className="text-white/80 text-sm">Hours Played</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Contracts Section */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                My Contracts
              </CardTitle>
              <Button variant="outline" className="glass" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Active Contract 1 */}
              <div className="glass-strong p-4 rounded-xl border border-glass">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="text-white font-semibold">Team Cosmos Pro Player Contract</h4>
                    <p className="text-secondary text-sm">Full-time Professional Gaming Contract</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <p className="text-muted text-xs">Duration</p>
                    <p className="text-white text-sm font-medium">2 Years</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Value</p>
                    <p className="text-white text-sm font-medium">$150,000/year</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Expires</p>
                    <p className="text-white text-sm font-medium">Dec 31, 2026</p>
                  </div>
                </div>
              </div>

              {/* Active Contract 2 */}
              <div className="glass-strong p-4 rounded-xl border border-glass">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="text-white font-semibold">ProGaming Corp Collaboration</h4>
                    <p className="text-secondary text-sm">Content Creation Partnership</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <p className="text-muted text-xs">Duration</p>
                    <p className="text-white text-sm font-medium">6 Months</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Value</p>
                    <p className="text-white text-sm font-medium">$25,000</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Expires</p>
                    <p className="text-white text-sm font-medium">Jun 30, 2025</p>
                  </div>
                </div>
              </div>

              <div className="text-center py-2">
                <p className="text-secondary text-sm">2 Active Contracts • Total Value: $175,000/year</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* My Sponsorships Section */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center">
                <Award className="w-5 h-5 mr-2" />
                My Sponsorships
              </CardTitle>
              <Button variant="outline" className="glass" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Sponsorship 1 with Goals */}
              <div className="glass-strong p-4 rounded-xl border border-glass">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <span className="text-2xl">👟</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Nike Gaming</h4>
                      <p className="text-secondary text-sm">Brand Ambassador</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                </div>
                
                {/* Sponsor Goals */}
                <div className="space-y-3">
                  <h5 className="text-white text-sm font-semibold mb-2">Active Goals</h5>
                  
                  {/* Active Goal */}
                  <div className="bg-black/20 p-3 rounded-lg border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Social Media Posts</span>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">In Progress</Badge>
                    </div>
                    <div className="text-xs text-gray-400 mb-2">Target: 20 posts/month • Current: 15/20</div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <Button size="sm" className="w-full btn-primary">
                      <Upload className="w-4 h-4 mr-2" />
                      Submit Proof
                    </Button>
                  </div>
                  
                  {/* Pending Goal */}
                  <div className="bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Event Appearance</span>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">Pending Approval</Badge>
                    </div>
                    <div className="text-xs text-gray-400 mb-3">Submitted: Gaming Expo 2025 attendance</div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" className="flex-1 btn-decline">
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                  
                  {/* Ended Goal */}
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600/30 opacity-75">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 text-sm">Q4 2024 Performance</span>
                      <Badge className="bg-gray-600/20 text-gray-400 border-gray-600/30 text-xs">Completed</Badge>
                    </div>
                    <div className="text-xs text-gray-500">Achieved: 100% • Bonus earned: $5,000</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-muted text-xs">Type</p>
                    <p className="text-white text-sm font-medium">Apparel</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Value</p>
                    <p className="text-white text-sm font-medium">$50,000/year</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Progress</p>
                    <p className="text-white text-sm font-medium">3/5 goals</p>
                  </div>
                </div>
              </div>

              {/* Sponsorship 2 with Goals */}
              <div className="glass-strong p-4 rounded-xl border border-glass">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <span className="text-2xl">🎮</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Razer</h4>
                      <p className="text-secondary text-sm">Equipment Sponsorship</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                </div>
                
                {/* Sponsor Goals */}
                <div className="space-y-3">
                  <h5 className="text-white text-sm font-semibold mb-2">Active Goals</h5>
                  
                  {/* Active Goal */}
                  <div className="bg-black/20 p-3 rounded-lg border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">Streaming Hours</span>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">In Progress</Badge>
                    </div>
                    <div className="text-xs text-gray-400 mb-2">Target: 100 hours/month • Current: 82/100</div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                    <Button size="sm" className="w-full btn-primary">
                      <Upload className="w-4 h-4 mr-2" />
                      Submit Proof
                    </Button>
                  </div>
                  
                  {/* Ended Goal */}
                  <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600/30 opacity-75">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 text-sm">Product Review Video</span>
                      <Badge className="bg-gray-600/20 text-gray-400 border-gray-600/30 text-xs">Completed</Badge>
                    </div>
                    <div className="text-xs text-gray-500">Completed on: Jan 15, 2025 • Bonus: $2,500</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-muted text-xs">Type</p>
                    <p className="text-white text-sm font-medium">Equipment</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Value</p>
                    <p className="text-white text-sm font-medium">$30,000/year</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Progress</p>
                    <p className="text-white text-sm font-medium">2/3 goals</p>
                  </div>
                </div>
              </div>

              {/* Sponsorship 3 */}
              <div className="glass-strong p-4 rounded-xl border border-glass">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <span className="text-2xl">🥤</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Monster Energy</h4>
                      <p className="text-secondary text-sm">Energy Drink Partner</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <p className="text-muted text-xs">Type</p>
                    <p className="text-white text-sm font-medium">Beverage</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Value</p>
                    <p className="text-white text-sm font-medium">$40,000/year</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">Status</p>
                    <p className="text-white text-sm font-medium">Under Review</p>
                  </div>
                </div>
              </div>

              <div className="text-center py-2">
                <p className="text-secondary text-sm">2 Active Sponsorships • 1 Pending • Total Value: $80,000/year</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white">Payment Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="glass-strong p-6 rounded-xl border border-glass">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 glass-accent rounded-xl">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Bank Account</h3>
                    <p className="text-secondary">Primary payment method for salary</p>
                    <p className="text-muted text-sm">Account ending in ••••1234</p>
                  </div>
                </div>
                <Button variant="outline" className="glass">
                  Update
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MemberLayout>
  );
}