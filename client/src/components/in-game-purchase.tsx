import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gem, Coins, Trophy, Wallet, CreditCard } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { GameItem } from "@shared/schema";

const itemIcons = {
  gem: Gem,
  coins: Coins,
  trophy: Trophy,
};

export default function InGamePurchase() {
  const [selectedItem, setSelectedItem] = useState<GameItem | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>("wallet");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: gameItems, isLoading } = useQuery<GameItem[]>({
    queryKey: ["/api/game-items"],
  });

  const purchaseMutation = useMutation({
    mutationFn: async (data: { itemId: number; paymentMethod: string }) => {
      return apiRequest("POST", "/api/purchase", data);
    },
    onSuccess: () => {
      toast({
        title: "Purchase Successful",
        description: "Your item has been added to your inventory!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setSelectedItem(null);
    },
    onError: (error: any) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handlePurchase = () => {
    if (!selectedItem) return;
    
    purchaseMutation.mutate({
      itemId: selectedItem.id,
      paymentMethod,
    });
  };

  if (isLoading) {
    return (
      <Card className="bg-game-card border-gray-700">
        <CardContent className="p-6">
          <div className="animate-pulse">Loading game items...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-game-card border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-white">In-Game Purchase</CardTitle>
          <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/30">
            Live Demo
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Game Item Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Select Item</h3>
            {gameItems?.map((item) => {
              const IconComponent = itemIcons[item.icon as keyof typeof itemIcons] || Gem;
              const isSelected = selectedItem?.id === item.id;
              
              return (
                <div
                  key={item.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    isSelected
                      ? "border-neon-blue bg-blue-500/10"
                      : "border-gray-600 hover:border-neon-blue"
                  }`}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-700/20 rounded-lg flex items-center justify-center">
                      <IconComponent className="neon-purple w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="neon-blue font-bold">${item.price}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Payment Method Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Payment Method</h3>
            <div className="space-y-3">
              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  paymentMethod === "wallet"
                    ? "bg-blue-500/10 border-neon-blue"
                    : "border-gray-600 hover:border-neon-blue"
                }`}
                onClick={() => setPaymentMethod("wallet")}
              >
                <div className="flex items-center space-x-3">
                  <Wallet className="neon-blue w-5 h-5" />
                  <span className="text-white">GamePay Wallet</span>
                  {paymentMethod === "wallet" && (
                    <div className="w-4 h-4 bg-green-500 rounded-full ml-auto" />
                  )}
                </div>
              </div>

              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  paymentMethod === "card"
                    ? "bg-blue-500/10 border-neon-blue"
                    : "border-gray-600 hover:border-neon-blue"
                }`}
                onClick={() => setPaymentMethod("card")}
              >
                <div className="flex items-center space-x-3">
                  <CreditCard className="neon-blue w-5 h-5" />
                  <span className="text-gray-300">Credit Card ****1234</span>
                  {paymentMethod === "card" && (
                    <div className="w-4 h-4 bg-green-500 rounded-full ml-auto" />
                  )}
                </div>
              </div>
            </div>

            <Button
              className="w-full bg-neon-blue hover:bg-blue-400 text-game-dark font-semibold"
              onClick={handlePurchase}
              disabled={!selectedItem || purchaseMutation.isPending}
            >
              {purchaseMutation.isPending
                ? "Processing..."
                : `Complete Purchase - $${selectedItem?.price || "0.00"}`}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
