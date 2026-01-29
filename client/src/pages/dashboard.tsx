import Navigation from "@/components/navigation";
import QuickStats from "@/components/quick-stats";
import InGamePurchase from "@/components/in-game-purchase";
import TransactionHistory from "@/components/transaction-history";
import WalletManagement from "@/components/wallet-management";
import GlobalPaymentMethods from "@/components/global-payment-methods";
import DeveloperPayouts from "@/components/developer-payouts";
import AnalyticsDashboard from "@/components/analytics-dashboard";
import ApiDocumentation from "@/components/api-documentation";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

export default function Dashboard() {
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  return (
    <div className="min-h-screen bg-game-dark text-gray-200">
      <Navigation user={user} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, <span className="neon-blue">{user?.name || "Player"}</span>
          </h1>
          <p className="text-gray-400">Manage your gaming finances and developer payouts</p>
        </div>

        <QuickStats user={user} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <InGamePurchase />
            <TransactionHistory />
          </div>

          <div className="space-y-8">
            <WalletManagement user={user} />
            <GlobalPaymentMethods />
            <DeveloperPayouts />
          </div>
        </div>

        <AnalyticsDashboard />
        <ApiDocumentation />
      </div>
    </div>
  );
}
