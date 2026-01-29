import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, ArrowUp, RefreshCw, Gift, History, Eye } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";

interface WalletManagementProps {
  user?: User;
}

export default function WalletManagement({ user }: WalletManagementProps) {
  const [addFundsAmount, setAddFundsAmount] = useState("");
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addFundsMutation = useMutation({
    mutationFn: async (amount: string) => {
      return apiRequest("POST", "/api/wallet/add-funds", { amount });
    },
    onSuccess: () => {
      toast({
        title: "Funds Added",
        description: "Your wallet has been topped up successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setAddFundsAmount("");
      setIsAddFundsOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Add Funds",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleAddFunds = () => {
    if (!addFundsAmount || parseFloat(addFundsAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount",
        variant: "destructive",
      });
      return;
    }
    
    addFundsMutation.mutate(addFundsAmount);
  };

  const quickActions = [
    { icon: RefreshCw, label: "Transfer to Developer", color: "neon-blue" },
    { icon: Gift, label: "Send Gift Card", color: "neon-purple" },
    { icon: History, label: "Transaction History", color: "neon-green" },
  ];

  return (
    <Card className="bg-game-card border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">Wallet Management</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-game-accent/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300">Available Balance</span>
            <Eye className="w-4 h-4 text-gray-400 cursor-pointer hover:text-neon-blue transition-colors" />
          </div>
          <p className="text-3xl font-bold neon-green">${user?.balance || "0.00"}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Dialog open={isAddFundsOpen} onOpenChange={setIsAddFundsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-neon-blue hover:bg-blue-400 text-game-dark font-semibold">
                <Plus className="w-4 h-4 mr-2" />
                Add Funds
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-game-card border-gray-700">
              <DialogHeader>
                <DialogTitle className="text-white">Add Funds to Wallet</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Amount (USD)</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={addFundsAmount}
                    onChange={(e) => setAddFundsAmount(e.target.value)}
                    className="bg-game-accent border-gray-600 text-white"
                  />
                </div>
                <Button
                  onClick={handleAddFunds}
                  disabled={addFundsMutation.isPending}
                  className="w-full bg-neon-blue hover:bg-blue-400 text-game-dark font-semibold"
                >
                  {addFundsMutation.isPending ? "Processing..." : "Add Funds"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            className="bg-game-accent hover:bg-game-accent/80 text-white font-semibold border-gray-600"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Withdraw
          </Button>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start px-4 py-2 hover:bg-game-accent transition-colors"
              >
                <action.icon className={`w-4 h-4 mr-3 ${action.color}`} />
                <span className="text-gray-300">{action.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
