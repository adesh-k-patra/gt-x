import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const data = [
  { name: 'Jan', value: 4000, revenue: 2400, expenses: 1600 },
  { name: 'Feb', value: 3000, revenue: 1398, expenses: 1800 },
  { name: 'Mar', value: 2000, revenue: 9800, expenses: 2200 },
  { name: 'Apr', value: 2780, revenue: 3908, expenses: 2000 },
  { name: 'May', value: 1890, revenue: 4800, expenses: 2181 },
  { name: 'Jun', value: 2390, revenue: 3800, expenses: 2500 },
];

const pieData = [
  { name: 'Gaming', value: 400, color: '#ff0505' },
  { name: 'Esports', value: 300, color: '#ffffff' },
  { name: 'Streaming', value: 200, color: '#16a34a' },
  { name: 'Other', value: 100, color: '#9CA3AF' },
];

interface EnhancedChartProps {
  type: 'area' | 'bar' | 'pie' | 'line';
  title: string;
  height?: number;
}

export default function EnhancedChart({ type, title, height = 300 }: EnhancedChartProps) {
  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff0505" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ff0505" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#E5E7EB" />
            <YAxis stroke="#E5E7EB" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.9)', 
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                backdropFilter: 'blur(20px)',
                color: '#ffffff'
              }} 
            />
            <Area type="monotone" dataKey="value" stroke="#ff0505" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#E5E7EB" />
            <YAxis stroke="#E5E7EB" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.9)', 
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                backdropFilter: 'blur(20px)',
                color: '#ffffff'
              }} 
            />
            <Bar dataKey="revenue" fill="#ff0505" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={2}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.9)', 
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                backdropFilter: 'blur(20px)',
                color: '#ffffff'
              }} 
            />
          </PieChart>
        );
      
      case 'line':
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#E5E7EB" />
            <YAxis stroke="#E5E7EB" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.9)', 
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                backdropFilter: 'blur(20px)',
                color: '#ffffff'
              }} 
            />
            <Line type="monotone" dataKey="value" stroke="#ff0505" strokeWidth={3} dot={{ fill: '#ff0505', strokeWidth: 2, r: 6 }} />
          </LineChart>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="glass-card dashboard-3d">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="chart-3d">
        <ResponsiveContainer width="100%" height={height}>
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
}