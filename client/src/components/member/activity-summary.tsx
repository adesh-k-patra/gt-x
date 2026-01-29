import { Activity, TrendingUp, Clock, Target, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export default function ActivitySummary() {
  // Mock activity data
  const weeklyData = [
    { day: "Mon", hours: 8.5, earnings: 170 },
    { day: "Tue", hours: 7.2, earnings: 144 },
    { day: "Wed", hours: 9.1, earnings: 182 },
    { day: "Thu", hours: 8.0, earnings: 160 },
    { day: "Fri", hours: 6.5, earnings: 130 },
    { day: "Sat", hours: 4.0, earnings: 80 },
    { day: "Sun", hours: 2.5, earnings: 50 }
  ];

  const monthlyGoals = [
    {
      title: "Training Hours",
      current: 160,
      target: 180,
      percentage: 88.9,
      color: "secondary-green"
    },
    {
      title: "Content Creation",
      current: 12,
      target: 15,
      percentage: 80,
      color: "accent-purple"
    },
    {
      title: "Stream Hours",
      current: 45,
      target: 50,
      percentage: 90,
      color: "primary-blue"
    }
  ];

  const totalHours = weeklyData.reduce((sum, day) => sum + day.hours, 0);
  const totalEarnings = weeklyData.reduce((sum, day) => sum + day.earnings, 0);

  return (
    <div className="card-glass">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 glass-accent rounded-md flex items-center justify-center mr-4">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">Activity Summary</h3>
          <p className="text-white/80 text-sm">This week's performance</p>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass rounded-md p-4">
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-white/80 text-sm">Total Hours</p>
              <p className="text-white font-semibold">{totalHours.toFixed(1)}h</p>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-md p-4">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-white/80 text-sm">Earnings</p>
              <p className="text-white font-semibold">${totalEarnings}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="glass rounded-md p-4 mb-6">
        <h4 className="text-white font-semibold mb-4">Weekly Hours</h4>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyData}>
              <XAxis 
                dataKey="day" 
                tick={{ fill: '#B4BCD0', fontSize: 12 }}
                axisLine={{ stroke: '#374151' }}
              />
              <YAxis 
                tick={{ fill: '#B4BCD0', fontSize: 12 }}
                axisLine={{ stroke: '#374151' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 20, 33, 0.95)', 
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                  backdropFilter: 'blur(10px)'
                }}
                formatter={(value, name) => [
                  name === 'hours' ? `${value}h` : `$${value}`,
                  name === 'hours' ? 'Hours' : 'Earnings'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="hours"
                stroke="#00D4FF"
                strokeWidth={2}
                dot={{ fill: "#00D4FF", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#00D4FF", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Goals */}
      <div>
        <div className="flex items-center mb-4">
          <Target className="w-5 h-5 text-red-400 mr-2" />
          <h4 className="text-white font-semibold">Monthly Goals</h4>
        </div>
        
        <div className="space-y-4">
          {monthlyGoals.map((goal, index) => (
            <div key={index} className="glass rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">{goal.title}</span>
                <span className="text-white font-semibold">
                  {goal.current}/{goal.target}
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${goal.percentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-white/60 text-xs">{goal.percentage.toFixed(1)}% complete</span>
                <span className="text-white/60 text-xs">
                  {goal.target - goal.current} remaining
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}