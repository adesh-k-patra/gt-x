import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Payout } from "@shared/schema";

export default function DeveloperPayouts() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: payouts, isLoading } = useQuery<Payout[]>({
    queryKey: ["/api/payouts"],
  });

  const processPayoutMutation = useMutation({
    mutationFn: async (payoutId: number) => {
      return apiRequest("POST", `/api/payouts/${payoutId}/process`, {});
    },
    onSuccess: () => {
      toast({
        title: "Payout Processed",
        description: "The payout has been processed successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/payouts"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Process Payout",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleProcessPayout = (payoutId: number) => {
    processPayoutMutation.mutate(payoutId);
  };

  if (isLoading) {
    return (
      <Card className="bg-game-card border-gray-700">
        <CardContent className="p-6">
          <div className="animate-pulse">Loading payouts...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-game-card border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">Developer Payouts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {payouts?.map((payout) => (
          <div key={payout.id} className="border border-gray-600 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">{payout.recipientName}</span>
              <span className="neon-green font-bold">${payout.amount}</span>
            </div>
            <p className="text-gray-400 text-sm mb-3">{payout.description}</p>
            {payout.status === "pending" ? (
              <Button
                className="w-full bg-neon-green hover:bg-green-400 text-game-dark font-semibold"
                onClick={() => handleProcessPayout(payout.id)}
                disabled={processPayoutMutation.isPending}
              >
                {processPayoutMutation.isPending ? "Processing..." : "Process Payout"}
              </Button>
            ) : (
              <Button
                variant="outline"
                className="w-full bg-green-500/20 text-green-500 font-semibold border-green-500/50"
                disabled
              >
                Completed
              </Button>
            )}
          </div>
        ))}

        <Button
          variant="outline"
          className="w-full bg-game-accent hover:bg-game-accent/80 text-white font-semibold border-gray-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Payout
        </Button>
      </CardContent>
    </Card>
  );
}
