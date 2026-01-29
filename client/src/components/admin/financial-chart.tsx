import { useState } from "react";
import { TrendingUp, BarChart3, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Area, AreaChart } from "recharts";

interface FinancialChartProps {
  period: string;
}

export default function FinancialChart({ period }: FinancialChartProps) {
  const [chartType, setChartType] = useState<"revenue" | "expenses" | "cashflow">("revenue");
  
  // Mock data based on period
  const data = {
    "7d": [
      { name: "Mon", revenue: 2400, expenses: 1800, cashflow: 600 },
      { name: "Tue", revenue: 1398, expenses: 1200, cashflow: 198 },
      { name: "Wed", revenue: 9800, expenses: 2400, cashflow: 7400 },
      { name: "Thu", revenue: 3908, expenses: 2100, cashflow: 1808 },
      { name: "Fri", revenue: 4800, expenses: 2800, cashflow: 2000 },
      { name: "Sat", revenue: 3800, expenses: 1900, cashflow: 1900 },
      { name: "Sun", revenue: 4300, expenses: 2200, cashflow: 2100 },
    ],
    "30d": [
      { name: "Week 1", revenue: 12400, expenses: 8900, cashflow: 3500 },
      { name: "Week 2", revenue: 15600, expenses: 9200, cashflow: 6400 },
      { name: "Week 3", revenue: 18200, expenses: 10100, cashflow: 8100 },
      { name: "Week 4", revenue: 22100, expenses: 11800, cashflow: 10300 },
    ],
    "90d": [
      { name: "Apr", revenue: 45000, expenses: 32000, cashflow: 13000 },
      { name: "May", revenue: 52000, expenses: 35000, cashflow: 17000 },
      { name: "Jun", revenue: 68000, expenses: 38000, cashflow: 30000 },
    ],
    "1y": [
      { name: "Q1", revenue: 120000, expenses: 85000, cashflow: 35000 },
      { name: "Q2", revenue: 145000, expenses: 92000, cashflow: 53000 },
      { name: "Q3", revenue: 165000, expenses: 98000, cashflow: 67000 },
      { name: "Q4", revenue: 189000, expenses: 105000, cashflow: 84000 },
    ]
  };

  const currentData = data[period as keyof typeof data] || data["30d"];
  
  const metrics = {
    revenue: {
      title: "Total Revenue",
      value: currentData.reduce((sum, item) => sum + item.revenue, 0),
      change: 12.5,
      color: "#00D4FF"
    },
    expenses: {
      title: "Total Expenses",
      value: currentData.reduce((sum, item) => sum + item.expenses, 0),
      change: -8.2,
      color: "#F59E0B"
    },
    cashflow: {
      title: "Net Cash Flow",
      value: currentData.reduce((sum, item) => sum + item.cashflow, 0),
      change: 23.1,
      color: "#00FF88"
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const chartConfig = {
    revenue: {
      dataKey: "revenue",
      color: "#00D4FF",
      name: "Revenue"
    },
    expenses: {
      dataKey: "expenses", 
      color: "#F59E0B",
      name: "Expenses"
    },
    cashflow: {
      dataKey: "cashflow",
      color: "#00FF88", 
      name: "Cash Flow"
    }
  };

  const currentMetric = metrics[chartType];
  const currentConfig = chartConfig[chartType];

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-secondary-green/20 rounded-lg flex items-center justify-center mr-4">
            <TrendingUp className="w-6 h-6 text-secondary-green" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Financial Overview</h3>
            <p className="text-secondary text-sm">Performance metrics</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {Object.entries(chartConfig).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setChartType(key as any)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                chartType === key
                  ? 'bg-primary-blue/20 text-primary-blue border border-primary-blue/30'
                  : 'text-secondary hover:text-primary-blue hover:bg-primary-blue/10'
              }`}
            >
              {config.name}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {Object.entries(metrics).map(([key, metric]) => (
          <div key={key} className="glass rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-secondary text-sm">{metric.title}</p>
              <div className={`flex items-center text-sm ${
                metric.change >= 0 ? 'text-secondary-green' : 'text-red-400'
              }`}>
                {metric.change >= 0 ? (
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 mr-1" />
                )}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <p className="text-white font-semibold text-lg">
              {formatCurrency(metric.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-white font-semibold">{currentMetric.title}</h4>
          <div className="flex items-center space-x-2 text-sm text-secondary">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: currentConfig.color }}
            />
            <span>{currentConfig.name}</span>
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "cashflow" ? (
              <AreaChart data={currentData}>
                <defs>
                  <linearGradient id="cashflowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={currentConfig.color} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={currentConfig.color} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                />
                <YAxis 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 20, 33, 0.95)', 
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    backdropFilter: 'blur(10px)'
                  }}
                  formatter={(value) => [formatCurrency(value as number), currentConfig.name]}
                />
                <Area 
                  type="monotone" 
                  dataKey={currentConfig.dataKey}
                  stroke={currentConfig.color}
                  strokeWidth={2}
                  fill="url(#cashflowGradient)"
                />
              </AreaChart>
            ) : chartType === "expenses" ? (
              <BarChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                />
                <YAxis 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 20, 33, 0.95)', 
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    backdropFilter: 'blur(10px)'
                  }}
                  formatter={(value) => [formatCurrency(value as number), currentConfig.name]}
                />
                <Bar 
                  dataKey={currentConfig.dataKey}
                  fill={currentConfig.color}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            ) : (
              <LineChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                />
                <YAxis 
                  tick={{ fill: '#B4BCD0', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 20, 33, 0.95)', 
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '8px',
                    color: '#fff',
                    backdropFilter: 'blur(10px)'
                  }}
                  formatter={(value) => [formatCurrency(value as number), currentConfig.name]}
                />
                <Line 
                  type="monotone" 
                  dataKey={currentConfig.dataKey}
                  stroke={currentConfig.color}
                  strokeWidth={3}
                  dot={{ fill: currentConfig.color, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: currentConfig.color, strokeWidth: 2 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}