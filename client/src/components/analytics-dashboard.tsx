import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

interface AnalyticsData {
  revenueByMonth: Record<string, number>;
  paymentMethods: Record<string, number>;
}

export default function AnalyticsDashboard() {
  const { data: analytics, isLoading } = useQuery<AnalyticsData>({
    queryKey: ["/api/analytics"],
  });

  // Transform revenue data for chart
  const revenueData = analytics?.revenueByMonth 
    ? Object.entries(analytics.revenueByMonth).map(([month, revenue]) => ({
        month: new Date(month + "-01").toLocaleDateString("en-US", { month: "short" }),
        revenue,
      }))
    : [
        { month: "Jan", revenue: 8500 },
        { month: "Feb", revenue: 9200 },
        { month: "Mar", revenue: 8800 },
        { month: "Apr", revenue: 12450 },
        { month: "May", revenue: 11200 },
        { month: "Jun", revenue: 13800 },
      ];

  // Transform payment methods data for pie chart
  const paymentData = analytics?.paymentMethods
    ? Object.entries(analytics.paymentMethods).map(([method, percentage]) => ({
        name: method.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase()),
        value: percentage,
      }))
    : [
        { name: "Wallet", value: 45 },
        { name: "Credit Card", value: 30 },
        { name: "PayPal", value: 15 },
        { name: "Mobile Wallet", value: 10 },
      ];

  const colors = ["hsl(152, 100%, 50%)", "hsl(195, 100%, 50%)", "hsl(267, 84%, 64%)", "#fbbf24"];

  if (isLoading) {
    return (
      <Card className="mt-8 bg-game-card border-gray-700">
        <CardContent className="p-6">
          <div className="animate-pulse">Loading analytics...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-8 bg-game-card border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">Analytics Dashboard</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Revenue Trends</h3>
            <div className="bg-game-accent/30 rounded-lg p-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                  />
                  <YAxis 
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    axisLine={{ stroke: "#374151" }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(225, 50%, 12%)", 
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      color: "#fff"
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="hsl(195, 100%, 50%)" 
                    strokeWidth={2}
                    dot={{ fill: "hsl(195, 100%, 50%)", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Payment Methods Distribution</h3>
            <div className="bg-game-accent/30 rounded-lg p-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                  >
                    {paymentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(225, 50%, 12%)", 
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      color: "#fff"
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ 
                      paddingTop: "20px",
                      color: "#e2e8f0"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
