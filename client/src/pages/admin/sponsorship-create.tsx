import { useState } from "react";
import { useLocation } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft,
  Building,
  DollarSign,
  Calendar,
  Target,
  FileText,
  Plus,
  X,
  Award,
  Crown,
  Star
} from "lucide-react";

interface CustomGoal {
  id: number;
  name: string;
  target: string;
  measurement: string;
}

interface CustomDocument {
  id: number;
  name: string;
  description: string;
  file: File | null;
}

interface CustomDeliverable {
  id: number;
  name: string;
  description: string;
}

export default function SponsorshipCreatePage() {
  const [, setLocation] = useLocation();
  const [sponsorshipLevel, setSponsorshipLevel] = useState("");
  const [customGoals, setCustomGoals] = useState<CustomGoal[]>([]);
  const [customDocuments, setCustomDocuments] = useState<CustomDocument[]>([]);
  const [customDeliverables, setCustomDeliverables] = useState<CustomDeliverable[]>([]);

  const addCustomGoal = () => {
    setCustomGoals([...customGoals, { id: Date.now(), name: "", target: "", measurement: "" }]);
  };

  const removeCustomGoal = (id: number) => {
    setCustomGoals(customGoals.filter(goal => goal.id !== id));
  };

  const updateCustomGoal = (id: number, field: string, value: string) => {
    setCustomGoals(customGoals.map(goal => 
      goal.id === id ? { ...goal, [field]: value } : goal
    ));
  };

  const addCustomDocument = () => {
    setCustomDocuments([...customDocuments, { id: Date.now(), name: "", description: "", file: null }]);
  };

  const removeCustomDocument = (id: number) => {
    setCustomDocuments(customDocuments.filter(doc => doc.id !== id));
  };

  const updateCustomDocument = (id: number, field: string, value: any) => {
    setCustomDocuments(customDocuments.map(doc => 
      doc.id === id ? { ...doc, [field]: value } : doc
    ));
  };

  const addCustomDeliverable = () => {
    setCustomDeliverables([...customDeliverables, { id: Date.now(), name: "", description: "" }]);
  };

  const removeCustomDeliverable = (id: number) => {
    setCustomDeliverables(customDeliverables.filter(deliverable => deliverable.id !== id));
  };

  const updateCustomDeliverable = (id: number, field: string, value: string) => {
    setCustomDeliverables(customDeliverables.map(deliverable => 
      deliverable.id === id ? { ...deliverable, [field]: value } : deliverable
    ));
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/admin/my-sponsors")}
              className="hover:bg-gray-800"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Create Brand Sponsorship</h1>
              <p className="text-white/60 mt-1">Add a new brand sponsor to your team</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Sponsor Information */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-purple-400" />
                Sponsor Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label className="text-white">Sponsor Name *</Label>
                  <Input className="glass" placeholder="e.g., Red Bull Gaming" />
                </div>
                <div>
                  <Label className="text-white">Primary Contact *</Label>
                  <Input className="glass" placeholder="Contact person name" />
                </div>
                <div>
                  <Label className="text-white">Contact Email *</Label>
                  <Input className="glass" type="email" placeholder="sponsor@example.com" />
                </div>
                <div>
                  <Label className="text-white">Contract ID</Label>
                  <Input className="glass" placeholder="e.g., BRAND-2024-001" />
                </div>
                <div>
                  <Label className="text-white">Contact Phone</Label>
                  <Input className="glass" placeholder="+1 234 567 8900" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sponsorship Details */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                Sponsorship Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Sponsorship Category *</Label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="title">Title Sponsor</SelectItem>
                      <SelectItem value="brand">Brand Partner</SelectItem>
                      <SelectItem value="equipment">Equipment Sponsor</SelectItem>
                      <SelectItem value="event">Event Sponsor</SelectItem>
                      <SelectItem value="media">Media Partner</SelectItem>
                      <SelectItem value="beverage">Beverage Partner</SelectItem>
                      <SelectItem value="platform">Platform Partner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-white">Sponsorship Level *</Label>
                  <Select value={sponsorshipLevel} onValueChange={setSponsorshipLevel}>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="title">
                        <span className="flex items-center gap-2">
                          <Crown className="w-4 h-4 text-purple-400" />
                          Title
                        </span>
                      </SelectItem>
                      <SelectItem value="diamond">
                        <span className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-cyan-400" />
                          Diamond
                        </span>
                      </SelectItem>
                      <SelectItem value="gold">
                        <span className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-400" />
                          Gold
                        </span>
                      </SelectItem>
                      <SelectItem value="silver">
                        <span className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-gray-300" />
                          Silver
                        </span>
                      </SelectItem>
                      <SelectItem value="bronze">
                        <span className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-orange-400" />
                          Bronze
                        </span>
                      </SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Label className="text-white">Description</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Describe the sponsorship deal and its strategic importance"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Terms */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-400" />
                Financial Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-white">Total Contract Value *</Label>
                  <Input className="glass" type="number" placeholder="250000" />
                </div>
                <div>
                  <Label className="text-white">Payment Frequency *</Label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                      <SelectItem value="milestone">Per Milestone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-white">Currency</Label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="USD" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label className="text-white">Start Date *</Label>
                  <Input className="glass" type="date" />
                </div>
                <div>
                  <Label className="text-white">End Date *</Label>
                  <Input className="glass" type="date" />
                </div>
              </div>
              <div className="mt-4">
                <Label className="text-white">Payment Terms</Label>
                <Textarea 
                  className="glass" 
                  placeholder="Describe payment schedule, terms, and conditions"
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Goals & KPIs */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Goals & KPIs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-white">Primary Goals</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Define the main objectives of this sponsorship (e.g., brand awareness, audience reach)"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white">Audience Reach Target</Label>
                    <Input className="glass" placeholder="e.g., 1M impressions/month" />
                  </div>
                  <div>
                    <Label className="text-white">Engagement Target</Label>
                    <Input className="glass" placeholder="e.g., 5% engagement rate" />
                  </div>
                </div>

                {/* Custom Goals */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label className="text-white">Custom Goals</Label>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={addCustomGoal}
                      className="glass"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Goal
                    </Button>
                  </div>
                  {customGoals.map((goal) => (
                    <div key={goal.id} className="grid grid-cols-3 gap-2 mb-2">
                      <Input
                        className="glass"
                        placeholder="Goal name"
                        value={goal.name}
                        onChange={(e) => updateCustomGoal(goal.id, 'name', e.target.value)}
                      />
                      <Input
                        className="glass"
                        placeholder="Target value"
                        value={goal.target}
                        onChange={(e) => updateCustomGoal(goal.id, 'target', e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Input
                          className="glass"
                          placeholder="How to measure"
                          value={goal.measurement}
                          onChange={(e) => updateCustomGoal(goal.id, 'measurement', e.target.value)}
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={() => removeCustomGoal(goal.id)}
                          className="hover:bg-red-500/20"
                        >
                          <X className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Deliverables */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-400" />
                Deliverables
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-white mb-2 block">Standard Deliverables</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      'Jersey Logo Placement',
                      'Website Banner',
                      'Social Media Promotion',
                      'Video Content Integration',
                      'Event Booth Space',
                      'Live Stream Integration',
                      'Team Meet & Greet',
                      'Product Placement',
                      'Press Release Mention',
                      'Tournament Title Rights',
                      'Player Appearances',
                      'Exclusive Content Rights'
                    ].map((item) => (
                      <label key={item} className="flex items-center space-x-2 text-white/80">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <Label className="text-white">Custom Deliverables</Label>
                    <Button
                      type="button"
                      onClick={addCustomDeliverable}
                      className="bg-white/10 hover:bg-white/20 text-white border border-white/20 h-8 px-3 text-sm"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add Deliverable
                    </Button>
                  </div>
                  {customDeliverables.length === 0 ? (
                    <div className="text-center py-8 bg-white/5 border border-white/10 rounded-none">
                      <FileText className="w-8 h-8 text-white/40 mx-auto mb-2" />
                      <p className="text-white/60 text-sm">No custom deliverables added</p>
                      <p className="text-white/40 text-xs">Click "Add Deliverable" to create one</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {customDeliverables.map((deliverable) => (
                        <div key={deliverable.id} className="bg-white/5 border border-white/10 p-4 space-y-3 relative group">
                          <Button
                            type="button"
                            onClick={() => removeCustomDeliverable(deliverable.id)}
                            className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                          <div>
                            <Label className="text-white/80 text-sm">Deliverable Name</Label>
                            <Input
                              value={deliverable.name}
                              onChange={(e) => updateCustomDeliverable(deliverable.id, 'name', e.target.value)}
                              placeholder="e.g., Monthly highlight video"
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/30 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-white/80 text-sm">Description</Label>
                            <Textarea
                              value={deliverable.description}
                              onChange={(e) => updateCustomDeliverable(deliverable.id, 'description', e.target.value)}
                              placeholder="Describe the deliverable requirements"
                              className="bg-white/5 border-white/10 text-white placeholder:text-white/30 mt-1"
                              rows={2}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Bonuses */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white">Performance Bonuses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">View Milestone Bonus</Label>
                  <Input className="glass" placeholder="e.g., $5000 per 1M views" />
                </div>
                <div>
                  <Label className="text-white">Tournament Win Bonus</Label>
                  <Input className="glass" placeholder="e.g., $10000 per major win" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Brand Guidelines */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white">Brand Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-white">Brand Usage Rules</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Specify how the brand should be represented"
                    rows={2}
                  />
                </div>
                <div>
                  <Label className="text-white">Restrictions</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Any restrictions or exclusivity clauses"
                    rows={2}
                  />
                </div>
                <div>
                  <Label className="text-white">Approval Process</Label>
                  <Textarea 
                    className="glass" 
                    placeholder="Content approval requirements"
                    rows={2}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Communication Plan */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white">Communication Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Reporting Frequency</Label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-white">Meeting Schedule</Label>
                  <Input className="glass" placeholder="e.g., Monthly review calls" />
                </div>
                <div className="md:col-span-2">
                  <Label className="text-white">Communication Channels</Label>
                  <Input className="glass" placeholder="e.g., Email, Slack, Monthly calls" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Custom Documents */}
          <Card className="glass-card border-glass">
            <CardHeader>
              <CardTitle className="text-white">Custom Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-white/60 text-sm">Upload additional sponsorship-specific documents</p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={addCustomDocument}
                    className="glass"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Document
                  </Button>
                </div>
                {customDocuments.map((doc) => (
                  <div key={doc.id} className="space-y-2 p-4 bg-gray-800/50 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <Input
                        className="glass"
                        placeholder="Document name"
                        value={doc.name}
                        onChange={(e) => updateCustomDocument(doc.id, 'name', e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Input
                          className="glass"
                          type="file"
                          accept=".pdf,.doc,.docx,.jpg,.png"
                          onChange={(e) => updateCustomDocument(doc.id, 'file', e.target.files?.[0])}
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={() => removeCustomDocument(doc.id)}
                          className="hover:bg-red-500/20"
                        >
                          <X className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    </div>
                    <Textarea
                      className="glass"
                      placeholder="Document description"
                      value={doc.description}
                      onChange={(e) => updateCustomDocument(doc.id, 'description', e.target.value)}
                      rows={2}
                    />
                    {doc.file && (
                      <p className="text-green-400 text-sm">
                        ✓ File uploaded: {doc.file.name}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              onClick={() => setLocation("/admin/my-sponsors")}
              className="glass"
            >
              Cancel
            </Button>
            <Button className="glass-accent">
              Create Sponsorship
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}