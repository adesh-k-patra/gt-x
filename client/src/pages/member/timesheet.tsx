import { useState, useEffect } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { 
  Clock, 
  LogIn, 
  LogOut, 
  Coffee,
  Timer,
  Calendar,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award
} from "lucide-react";

export default function TimesheetPage() {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [checkedInTime, setCheckedInTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState("00:00:00");
  const [selectedWeek, setSelectedWeek] = useState("current");
  
  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (isCheckedIn && checkedInTime) {
        const elapsed = new Date().getTime() - checkedInTime.getTime();
        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor((elapsed % 3600000) / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        setElapsedTime(
          `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isCheckedIn, checkedInTime]);

  // Handle check in/out
  const handleCheckInOut = () => {
    if (!isCheckedIn) {
      setCheckedInTime(new Date());
      setIsCheckedIn(true);
    } else {
      setIsCheckedIn(false);
      setCheckedInTime(null);
      setElapsedTime("00:00:00");
    }
  };

  // Weekly hours data
  const weeklyData = [
    { day: "M", hours: 8.5, overtime: 0.5 },
    { day: "T", hours: 7, overtime: 0 },
    { day: "W", hours: 9, overtime: 1 },
    { day: "T", hours: 8, overtime: 0 },
    { day: "F", hours: 4, overtime: 0 },
    { day: "S", hours: 0, overtime: 0 },
    { day: "S", hours: 0, overtime: 0 }
  ];

  // Timesheet entries
  const timesheetEntries = [
    {
      name: "Joshua Kanatt",
      entries: {
        mon: { checkIn: "9:00 AM", checkOut: "5:30 PM", total: "8h 30m" },
        tue: { checkIn: "9:30 AM", checkOut: "5:00 PM", total: "7h 30m" },
        wed: { checkIn: "8:45 AM", checkOut: "6:00 PM", total: "9h 15m" },
        thu: { checkIn: "9:00 AM", checkOut: "5:00 PM", total: "8h 0m" },
        fri: { checkIn: "9:00 AM", checkOut: "1:00 PM", total: "4h 0m" },
        sat: { checkIn: "-", checkOut: "-", total: "-" },
        sun: { checkIn: "-", checkOut: "-", total: "-" }
      },
      totalHours: "37h 15m"
    },
    {
      name: "Sakshi Dhoni",
      entries: {
        mon: { checkIn: "-", checkOut: "-", total: "-" },
        tue: { checkIn: "-", checkOut: "-", total: "-" },
        wed: { checkIn: "10:00 AM", checkOut: "2:00 PM", total: "4h 0m", break: "1h 30m" },
        thu: { checkIn: "11:30 AM", checkOut: "5:00 PM", total: "5h 30m", break: "1h 59m" },
        fri: { checkIn: "-", checkOut: "-", total: "-" },
        sat: { checkIn: "-", checkOut: "-", total: "-" },
        sun: { checkIn: "-", checkOut: "-", total: "-" }
      },
      totalHours: "6h 0m"
    }
  ];

  return (
    <MemberLayout>
      <div className="space-y-6">
        {/* Header with greeting */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Hello Joshua</h1>
            <p className="text-gray-400">Here's what's happening at GAMERS TAG</p>
          </div>
          
          {/* Who's in/out widget */}
          <Card className="glass-card w-64">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-400">Who's in/out</CardTitle>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">0</p>
                  <p className="text-xs text-gray-500">IN</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">0</p>
                  <p className="text-xs text-gray-500">BREAK</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-500">3</p>
                  <p className="text-xs text-gray-500">OUT</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Input
                placeholder="Search members..."
                className="glass h-8 text-sm"
              />
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-xs text-white">
                    JK
                  </div>
                  <span className="text-sm text-white">Joshua Kanatt</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-xs text-white">
                    SD
                  </div>
                  <span className="text-sm text-white">Sakshi Dhoni</span>
                  <span className="text-xs text-gray-500 ml-auto">9:38 pm last Thursday GMT+5:30</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Check in/out and stats row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Check in/out card */}
          <Card className="glass-card lg:col-span-1">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                {isCheckedIn ? (
                  <div className="text-green-400 mb-2">
                    <Timer className="w-12 h-12 mx-auto mb-2 animate-pulse" />
                    <p className="text-sm">Currently Working</p>
                  </div>
                ) : (
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                )}
              </div>
              
              <div className="text-3xl font-mono font-bold text-white mb-4">
                {isCheckedIn ? elapsedTime : "00:00:00"}
              </div>
              
              <Button
                onClick={handleCheckInOut}
                className={`w-full ${
                  isCheckedIn 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-green-500 hover:bg-green-600'
                } text-white`}
              >
                {isCheckedIn ? (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Check Out
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    Check In
                  </>
                )}
              </Button>
              
              {isCheckedIn && checkedInTime && (
                <p className="text-xs text-gray-400 mt-2">
                  Checked in at {checkedInTime.toLocaleTimeString()}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Tracked hours */}
          <Card className="glass-card">
            <CardContent className="p-6">
              <h3 className="text-sm text-gray-400 mb-2">WORKED HOURS</h3>
              <p className="text-3xl font-bold text-white">6h 0m</p>
              <p className="text-sm text-gray-500 mt-1">Today</p>
            </CardContent>
          </Card>

          {/* Breaks */}
          <Card className="glass-card">
            <CardContent className="p-6">
              <h3 className="text-sm text-gray-400 mb-2">BREAKS</h3>
              <p className="text-3xl font-bold text-white">0h 35m</p>
              <p className="text-sm text-gray-500 mt-1">2 breaks taken</p>
            </CardContent>
          </Card>

          {/* Overtime */}
          <Card className="glass-card">
            <CardContent className="p-6">
              <h3 className="text-sm text-gray-400 mb-2">OVERTIME HOURS</h3>
              <p className="text-3xl font-bold text-white">0h 0m</p>
              <p className="text-sm text-gray-500 mt-1">This week</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly chart and upcoming */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly hours chart */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg text-white">TRACKED HOURS</CardTitle>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-400">Does not include manually</span>
                <Button
                  variant="link"
                  className="text-blue-400 hover:text-blue-300 p-0 h-auto"
                >
                  Go to timesheets
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid #333',
                        borderRadius: '0px'
                      }} 
                    />
                    <Bar dataKey="hours" stackId="a" fill="#10B981" />
                    <Bar dataKey="overtime" stackId="a" fill="#F59E0B" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming holidays */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg text-white">UPCOMING HOLIDAYS AND TIME OFF</CardTitle>
              <Button
                variant="link"
                className="text-blue-400 hover:text-blue-300 p-0 h-auto"
              >
                Go to holidays
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-[200px]">
                <div className="text-center">
                  <img 
                    src="/placeholder-illustration.png" 
                    alt="No holidays"
                    className="w-32 h-32 mx-auto mb-4 opacity-50"
                  />
                  <p className="text-gray-400">No upcoming holidays</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timesheet table */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <CardTitle className="text-xl text-white">Weekly Timesheets</CardTitle>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="hover-scale">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="text-sm text-gray-400">Jun 23 - Jun 29</span>
                  <Button size="icon" variant="ghost" className="hover-scale">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[140px] glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Members</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" className="glass hover-glow">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-4 text-gray-400 font-medium">Member</th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>M</div>
                      <div className="text-xs">23</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>T</div>
                      <div className="text-xs">24</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>W</div>
                      <div className="text-xs">25</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>T</div>
                      <div className="text-xs">26</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>F</div>
                      <div className="text-xs">27</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>S</div>
                      <div className="text-xs">28</div>
                    </th>
                    <th className="text-center p-4 text-gray-400 font-medium min-w-[100px]">
                      <div>S</div>
                      <div className="text-xs">29</div>
                    </th>
                    <th className="text-right p-4 text-gray-400 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {timesheetEntries.map((entry, index) => (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-medium">
                            {entry.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-white font-medium">{entry.name}</span>
                        </div>
                      </td>
                      <td className="text-center p-4 text-white">
                        {entry.entries.mon.checkIn !== '-' ? (
                          <div className="text-xs">
                            <div>{entry.entries.mon.checkIn}</div>
                            <div className="text-gray-400">to</div>
                            <div>{entry.entries.mon.checkOut}</div>
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                      <td className="text-center p-4 text-white">
                        {entry.entries.tue.checkIn !== '-' ? (
                          <div className="text-xs">
                            <div>{entry.entries.tue.checkIn}</div>
                            <div className="text-gray-400">to</div>
                            <div>{entry.entries.tue.checkOut}</div>
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                      <td className="text-center p-4 text-white">
                        {entry.entries.wed.checkIn !== '-' ? (
                          <div className="text-xs">
                            <div>{entry.entries.wed.checkIn}</div>
                            {entry.entries.wed.break && (
                              <div className="text-orange-400 mt-1">Break: {entry.entries.wed.break}</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                      <td className="text-center p-4 text-white">
                        {entry.entries.thu.checkIn !== '-' ? (
                          <div className="text-xs">
                            <div>{entry.entries.thu.checkIn}</div>
                            {entry.entries.thu.break && (
                              <div className="text-orange-400 mt-1">Break: {entry.entries.thu.break}</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                      <td className="text-center p-4 text-white">
                        {entry.entries.fri.checkIn !== '-' ? (
                          <div className="text-xs">
                            <div>{entry.entries.fri.checkIn}</div>
                            <div className="text-gray-400">to</div>
                            <div>{entry.entries.fri.checkOut}</div>
                          </div>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                      <td className="text-center p-4 text-gray-500">-</td>
                      <td className="text-center p-4 text-gray-500">-</td>
                      <td className="text-right p-4 text-white font-medium">{entry.totalHours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MemberLayout>
  );
}