import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Clock, LogIn, LogOut, Calendar, MapPin } from "lucide-react";

interface CheckInOutCardProps {
  checkedIn: boolean;
  lastCheckIn: string | null;
}

export default function CheckInOutCard({ checkedIn: initialCheckedIn, lastCheckIn }: CheckInOutCardProps) {
  const [checkedIn, setCheckedIn] = useState(initialCheckedIn);
  const [checkInTime, setCheckInTime] = useState<Date | null>(
    lastCheckIn ? new Date(lastCheckIn) : null
  );
  const [notes, setNotes] = useState("");

  const handleCheckInOut = () => {
    if (checkedIn) {
      // Check out
      setCheckedIn(false);
      setCheckInTime(null);
    } else {
      // Check in
      setCheckedIn(true);
      setCheckInTime(new Date());
    }
    setNotes("");
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getWorkingTime = () => {
    if (!checkInTime) return "0h 0m";
    
    const now = new Date();
    const diff = now.getTime() - checkInTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
            checkedIn ? 'bg-secondary-green/20' : 'bg-accent-pink/20'
          }`}>
            <Clock className={`w-6 h-6 ${checkedIn ? 'text-secondary-green' : 'text-accent-pink'}`} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Attendance</h3>
            <p className="text-secondary text-sm">
              {checkedIn ? 'Currently working' : 'Not checked in'}
            </p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${
          checkedIn ? 'bg-secondary-green/20 text-secondary-green' : 'bg-accent-pink/20 text-accent-pink'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            checkedIn ? 'bg-secondary-green animate-glow' : 'bg-accent-pink'
          }`} />
          <span className="text-sm font-medium">
            {checkedIn ? 'Active' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Current Status */}
      {checkedIn && checkInTime && (
        <div className="glass rounded-lg p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <LogIn className="w-5 h-5 text-secondary-green" />
              <div>
                <p className="text-secondary text-sm">Checked In</p>
                <p className="text-white font-semibold">{formatTime(checkInTime)}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-primary-blue" />
              <div>
                <p className="text-secondary text-sm">Working Time</p>
                <p className="text-white font-semibold">{getWorkingTime()}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-accent-purple" />
              <div>
                <p className="text-secondary text-sm">Location</p>
                <p className="text-white font-semibold">Remote</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notes Section */}
      <div className="mb-6">
        <label className="block text-secondary text-sm font-medium mb-2">
          {checkedIn ? 'Check-out Notes (Optional)' : 'Check-in Notes (Optional)'}
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={checkedIn ? 
            'Add any notes about your work session...' : 
            'Add notes about what you plan to work on...'
          }
          className="input-glass w-full h-24 resize-none"
        />
      </div>

      {/* Action Button */}
      <div className="flex items-center justify-between">
        <Button
          onClick={handleCheckInOut}
          className={`flex-1 mr-4 ${
            checkedIn 
              ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 hover:border-red-500/50' 
              : 'btn-primary'
          } transition-all`}
        >
          {checkedIn ? (
            <>
              <LogOut className="w-5 h-5 mr-2" />
              Check Out
            </>
          ) : (
            <>
              <LogIn className="w-5 h-5 mr-2" />
              Check In
            </>
          )}
        </Button>
        
        {checkedIn && (
          <Button 
            variant="ghost" 
            className="text-secondary hover:text-primary-blue"
          >
            Break
          </Button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-primary-blue/20">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-secondary text-sm">This Week</p>
            <p className="text-white font-semibold">32h 15m</p>
          </div>
          <div>
            <p className="text-secondary text-sm">This Month</p>
            <p className="text-white font-semibold">160h 30m</p>
          </div>
        </div>
      </div>
    </div>
  );
}