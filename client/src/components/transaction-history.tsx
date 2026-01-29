import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Transaction } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

export default function TransactionHistory() {
  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/20 text-green-500">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500/20 text-yellow-500">Pending</Badge>;
      case "failed":
        return <Badge className="bg-red-500/20 text-red-500">Failed</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-500">{status}</Badge>;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "purchase":
      case "deposit":
        return <ArrowDown className="neon-green w-4 h-4" />;
      case "payout":
      case "withdrawal":
        return <ArrowUp className="text-yellow-500 w-4 h-4" />;
      default:
        return <ArrowDown className="neon-green w-4 h-4" />;
    }
  };

  const getAmountColor = (type: string) => {
    switch (type) {
      case "purchase":
      case "deposit":
        return "neon-green";
      case "payout":
      case "withdrawal":
        return "text-yellow-500";
      default:
        return "neon-green";
    }
  };

  const getAmountSign = (type: string) => {
    switch (type) {
      case "purchase":
      case "deposit":
        return "+";
      case "payout":
      case "withdrawal":
        return "-";
      default:
        return "+";
    }
  };

  if (isLoading) {
    return (
      <Card className="bg-game-card border-gray-700">
        <CardContent className="p-6">
          <div className="animate-pulse">Loading transactions...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-game-card border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-white">Recent Transactions</CardTitle>
          <Button variant="ghost" className="neon-blue hover:text-blue-400">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 text-gray-400 font-medium">Type</th>
                <th className="text-left py-3 text-gray-400 font-medium">Description</th>
                <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 text-gray-400 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {transactions?.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="hover:bg-game-accent/50 transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      {getTransactionIcon(transaction.type)}
                      <span className="text-white capitalize">{transaction.type}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-300">{transaction.description}</td>
                  <td className={`py-4 font-semibold ${getAmountColor(transaction.type)}`}>
                    {getAmountSign(transaction.type)}${transaction.amount}
                  </td>
                  <td className="py-4">{getStatusBadge(transaction.status)}</td>
                  <td className="py-4 text-gray-400">
                    {formatDistanceToNow(new Date(transaction.createdAt), { addSuffix: true })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
