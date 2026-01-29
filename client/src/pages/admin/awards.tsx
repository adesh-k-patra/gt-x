import { useState } from "react";
import { Search, Plus, Trophy, Award, Star, Target, Medal, Gift, Filter, Send, Users, DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AdminAwardsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [awardModalOpen, setAwardModalOpen] = useState(false);
  const [selectedAward, setSelectedAward] = useState<any>(null);
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [cashBonus, setCashBonus] = useState("");
  const [awardReason, setAwardReason] = useState("");

  // Sample awards data
  const awards = [
    {
      id: 1,
      name: "MVP of the Month",
      description: "Awarded to the most valuable player based on performance metrics",
      type: "performance",
      criteria: "Highest K/D ratio, tournament wins, and team contribution",
      cashBonus: 1000,
      recipientsCount: 15,
      lastAwarded: "2025-01-15",
      status: "active"
    },
    {
      id: 2,
      name: "Perfect Attendance",
      description: "100% attendance for training sessions and matches",
      type: "attendance",
      criteria: "No missed sessions in the evaluation period",
      cashBonus: 500,
      recipientsCount: 8,
      lastAwarded: "2025-01-20",
      status: "active"
    },
    {
      id: 3,
      name: "Goal Crusher",
      description: "Exceeded all assigned goals for the quarter",
      type: "goals",
      criteria: "100% goal completion rate with exceptional performance",
      cashBonus: 2000,
      recipientsCount: 5,
      lastAwarded: "2025-01-10",
      status: "active"
    },
    {
      id: 4,
      name: "Rising Star",
      description: "Exceptional improvement and potential shown",
      type: "custom",
      criteria: "Manager discretion based on growth metrics",
      cashBonus: 750,
      recipientsCount: 3,
      lastAwarded: "2025-01-05",
      status: "active"
    }
  ];

  // Sample team members
  const teamMembers = [
    { id: 1, name: "Alex Chen", role: "Player" },
    { id: 2, name: "Sarah Kim", role: "Streamer" },
    { id: 3, name: "Marcus Rodriguez", role: "Player" },
    { id: 4, name: "Emily Foster", role: "Content Creator" },
    { id: 5, name: "James Wilson", role: "Coach" }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "performance":
        return Star;
      case "attendance":
        return Target;
      case "goals":
        return Medal;
      case "custom":
        return Gift;
      default:
        return Trophy;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "performance":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "attendance":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "goals":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "custom":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const handleCreateAward = () => {
    const awardData = {
      name: (document.getElementById('award-name') as HTMLInputElement)?.value,
      description: (document.getElementById('award-description') as HTMLTextAreaElement)?.value,
      type: (document.getElementById('award-type') as HTMLSelectElement)?.value || 'performance',
      criteria: (document.getElementById('award-criteria') as HTMLTextAreaElement)?.value,
      cashBonus: parseFloat((document.getElementById('award-bonus') as HTMLInputElement)?.value) || 0
    };

    if (!awardData.name || !awardData.description) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    apiRequest("POST", "/api/admin/awards/create", awardData)
      .then(() => {
        toast({
          title: "Award Created",
          description: "New award has been created successfully",
        });
        setCreateModalOpen(false);
      })
      .catch(error => {
        toast({
          title: "Creation Failed",
          description: error.message || "Failed to create award",
          variant: "destructive"
        });
      });
  };

  const handleSendAward = () => {
    if (!selectedAward || selectedRecipients.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please select recipients for the award",
        variant: "destructive"
      });
      return;
    }

    const awardPayload = {
      awardId: selectedAward.id,
      recipients: selectedRecipients,
      cashBonus: parseFloat(cashBonus) || selectedAward.cashBonus,
      reason: awardReason || selectedAward.description,
      awardedDate: new Date().toISOString()
    };

    apiRequest("POST", "/api/admin/awards/send", awardPayload)
      .then(() => {
        toast({
          title: "Awards Sent",
          description: `Award sent to ${selectedRecipients.length} recipients`,
        });
        setAwardModalOpen(false);
        setSelectedRecipients([]);
        setCashBonus("");
        setAwardReason("");
      })
      .catch(error => {
        toast({
          title: "Send Failed",
          description: error.message || "Failed to send awards",
          variant: "destructive"
        });
      });
  };

  const filteredAwards = awards.filter(award => {
    const matchesSearch = award.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         award.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || award.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Awards Management</h1>
          <p className="text-gray-400 mt-2">Create and manage awards for your team members</p>
        </div>
        <Button 
          onClick={() => setCreateModalOpen(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Award
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search awards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-[200px] bg-gray-800 border-gray-700 text-white">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="performance">Performance</SelectItem>
            <SelectItem value="attendance">Attendance</SelectItem>
            <SelectItem value="goals">Goals</SelectItem>
            <SelectItem value="custom">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Awards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAwards.map((award) => {
          const Icon = getTypeIcon(award.type);
          
          return (
            <div
              key={award.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:transform hover:scale-105 transition-all cursor-pointer"
              onClick={() => {
                setSelectedAward(award);
                setAwardModalOpen(true);
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center">
                  <Icon className="w-8 h-8 text-blue-400" />
                </div>
                <Badge className={getTypeBadgeColor(award.type)}>
                  {award.type}
                </Badge>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{award.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{award.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Cash Bonus:</span>
                  <span className="text-green-400">${award.cashBonus}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Recipients:</span>
                  <span className="text-white">{award.recipientsCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Last Awarded:</span>
                  <span className="text-gray-400">{award.lastAwarded}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-xs text-gray-500">AI Criteria: {award.criteria}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Award Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Award</DialogTitle>
            <DialogDescription className="text-gray-400">
              Define a new award for your team members
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Award Name</Label>
              <Input 
                id="award-name"
                placeholder="e.g., Player of the Month"
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea 
                id="award-description"
                placeholder="Describe what this award represents..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={3}
              />
            </div>
            <div>
              <Label>Award Type</Label>
              <Select>
                <SelectTrigger id="award-type" className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="performance">Performance</SelectItem>
                  <SelectItem value="attendance">Attendance</SelectItem>
                  <SelectItem value="goals">Goals Completed</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>AI Evaluation Criteria</Label>
              <Textarea 
                id="award-criteria"
                placeholder="Define the criteria for AI to evaluate..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={2}
              />
            </div>
            <div>
              <Label>Cash Bonus per Recipient ($)</Label>
              <Input 
                id="award-bonus"
                type="number"
                placeholder="0"
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div className="flex gap-4 pt-4">
              <Button
                variant="outline"
                onClick={() => setCreateModalOpen(false)}
                className="flex-1 border-gray-700 text-gray-400 hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateAward}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              >
                Create Award
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Award Recipients Modal */}
      <Dialog open={awardModalOpen} onOpenChange={setAwardModalOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Award: {selectedAward?.name}</DialogTitle>
            <DialogDescription className="text-gray-400">
              Select recipients and customize the award
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Select Recipients</Label>
              <div className="grid grid-cols-2 gap-2 mt-2 max-h-40 overflow-y-auto">
                {teamMembers.map((member) => (
                  <label
                    key={member.id}
                    className="flex items-center space-x-2 p-2 rounded bg-gray-800 border border-gray-700 cursor-pointer hover:bg-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRecipients.includes(member.id.toString())}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRecipients([...selectedRecipients, member.id.toString()]);
                        } else {
                          setSelectedRecipients(selectedRecipients.filter(id => id !== member.id.toString()));
                        }
                      }}
                      className="rounded border-gray-600"
                    />
                    <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center text-xs font-medium text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm">{member.name}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <Label>Cash Bonus per Recipient ($)</Label>
              <Input 
                type="number"
                value={cashBonus}
                onChange={(e) => setCashBonus(e.target.value)}
                placeholder={selectedAward?.cashBonus?.toString() || "0"}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            
            <div>
              <Label>Award Reason (Optional)</Label>
              <Textarea 
                value={awardReason}
                onChange={(e) => setAwardReason(e.target.value)}
                placeholder="Add a personalized message..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={3}
              />
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Selected Recipients:</span>
                <span className="text-white">{selectedRecipients.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total Cash Bonus:</span>
                <span className="text-green-400">
                  ${(parseInt(cashBonus || selectedAward?.cashBonus || 0) * selectedRecipients.length).toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="flex gap-4 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setAwardModalOpen(false);
                  setSelectedRecipients([]);
                  setCashBonus("");
                  setAwardReason("");
                }}
                className="flex-1 border-gray-700 text-gray-400 hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendAward}
                disabled={selectedRecipients.length === 0}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Awards
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}