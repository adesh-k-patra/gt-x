import { useState } from "react";
import { Search, Trophy, Award, Star, Target, Medal, Gift, Calendar, DollarSign, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function MemberAwardsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedAward, setSelectedAward] = useState<any>(null);

  // Sample awards received
  const myAwards = [
    {
      id: 1,
      name: "MVP of the Month",
      description: "Awarded for exceptional performance in January 2025",
      type: "performance",
      awardedBy: "Team Management",
      awardedDate: "2025-01-15",
      cashBonus: 1000,
      status: "claimed",
      reason: "Outstanding K/D ratio of 2.5 and 3 tournament wins this month"
    },
    {
      id: 2,
      name: "Goal Crusher",
      description: "Exceeded all assigned goals for Q4 2024",
      type: "goals",
      awardedBy: "Alex Thompson (Manager)",
      awardedDate: "2025-01-10",
      cashBonus: 2000,
      status: "pending",
      reason: "Completed 100% of assigned goals with exceptional quality"
    },
    {
      id: 3,
      name: "Perfect Attendance",
      description: "100% attendance for December 2024",
      type: "attendance",
      awardedBy: "HR Department",
      awardedDate: "2025-01-05",
      cashBonus: 500,
      status: "claimed",
      reason: "No missed training sessions or matches in December"
    },
    {
      id: 4,
      name: "Rising Star",
      description: "Exceptional improvement and potential",
      type: "custom",
      awardedBy: "Coach Williams",
      awardedDate: "2024-12-20",
      cashBonus: 750,
      status: "claimed",
      reason: "Showed remarkable growth in gameplay and team leadership"
    },
    {
      id: 5,
      name: "Community Champion",
      description: "Outstanding community engagement",
      type: "custom",
      awardedBy: "Marketing Team",
      awardedDate: "2024-12-15",
      cashBonus: 600,
      status: "claimed",
      reason: "Highest fan engagement metrics across all social platforms"
    }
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
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "custom":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "claimed":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const handleClaimBonus = (awardId: number) => {
    toast({
      title: "Bonus Claimed",
      description: "Cash bonus has been added to your next payout",
    });
  };

  const filteredAwards = myAwards.filter(award => {
    const matchesSearch = award.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         award.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || award.status === filterStatus;
    const matchesType = filterType === "all" || award.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate stats
  const totalAwards = myAwards.length;
  const totalEarnings = myAwards.reduce((sum, award) => sum + award.cashBonus, 0);
  const pendingClaims = myAwards.filter(award => award.status === "pending").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">My Awards</h1>
          <p className="text-gray-400 mt-2">View and manage your received awards</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Awards</p>
              <p className="text-2xl font-bold text-white">{totalAwards}</p>
            </div>
            <Trophy className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Earnings</p>
              <p className="text-2xl font-bold text-green-400">${totalEarnings.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending Claims</p>
              <p className="text-2xl font-bold text-yellow-400">{pendingClaims}</p>
            </div>
            <Award className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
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
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full md:w-[200px] bg-gray-800 border-gray-700 text-white">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="claimed">Claimed</SelectItem>
          </SelectContent>
        </Select>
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

      {/* Awards List */}
      <div className="space-y-4">
        {filteredAwards.map((award) => {
          const Icon = getTypeIcon(award.type);
          
          return (
            <div
              key={award.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:transform hover:scale-[1.02] transition-all cursor-pointer"
              onClick={() => {
                setSelectedAward(award);
                setViewModalOpen(true);
              }}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-8 h-8 text-blue-400" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{award.name}</h3>
                      <p className="text-gray-400 text-sm">{award.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getTypeBadgeColor(award.type)}>
                        {award.type}
                      </Badge>
                      <Badge className={getStatusBadgeColor(award.status)}>
                        {award.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-400">{award.awardedDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-500" />
                      <span className="text-green-400">${award.cashBonus}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">By: </span>
                      <span className="text-gray-300">{award.awardedBy}</span>
                    </div>
                  </div>
                  
                  {award.status === "pending" && (
                    <div className="mt-4">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClaimBonus(award.id);
                        }}
                        className="bg-green-500 hover:bg-green-600 text-white"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Claim Bonus
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View Award Modal */}
      <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-blue-400" />
              {selectedAward?.name}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Award Details
            </DialogDescription>
          </DialogHeader>
          
          {selectedAward && (
            <div className="space-y-4">
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">Description</p>
                <p className="text-white">{selectedAward.description}</p>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">Reason for Award</p>
                <p className="text-white">{selectedAward.reason}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Awarded By</p>
                  <p className="text-white font-medium">{selectedAward.awardedBy}</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Award Date</p>
                  <p className="text-white font-medium">{selectedAward.awardedDate}</p>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Cash Bonus</p>
                    <p className="text-green-400 text-2xl font-bold">${selectedAward.cashBonus}</p>
                  </div>
                  <Badge className={getStatusBadgeColor(selectedAward.status)}>
                    {selectedAward.status}
                  </Badge>
                </div>
              </div>
              
              {selectedAward.status === "pending" && (
                <Button
                  onClick={() => {
                    handleClaimBonus(selectedAward.id);
                    setViewModalOpen(false);
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Claim Bonus Now
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}