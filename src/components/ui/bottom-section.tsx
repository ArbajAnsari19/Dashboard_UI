import React, { useState, useMemo } from "react";
import { 
  AreaChart, 
  Area, 
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { cn } from "../../utils/cn";
import { ChevronUp, ChevronDown, Clock, AlertTriangle, Lightbulb, Wifi, CheckCircle, FileText } from "lucide-react";

// Types
interface SpaceData {
  spaceName: string;
  floor: string;
  vacantLightsOnMinutes: number;
  wastedKwh: number;
  occupiedWithLightsOnPct: number;
  trendData: number[];
}

interface AlertData {
  timestamp: string;
  spaceName: string;
  alertType: "Vacant Lights On" | "Insufficient Lux" | "Device Offline";
  severity: "GOOD" | "WARNING" | "CRITICAL";
  message: string;
}

interface BottomSectionProps {
  className?: string;
}

// Mock data
const spacesData: SpaceData[] = [
  {
    spaceName: "Conference Room A",
    floor: "1st Floor",
    vacantLightsOnMinutes: 156,
    wastedKwh: 2.34,
    occupiedWithLightsOnPct: 92.5,
    trendData: [85, 78, 92, 88, 95, 91, 89]
  },
  {
    spaceName: "Open Office",
    floor: "2nd Floor",
    vacantLightsOnMinutes: 234,
    wastedKwh: 3.51,
    occupiedWithLightsOnPct: 87.2,
    trendData: [82, 85, 79, 88, 84, 90, 87]
  },
  {
    spaceName: "Break Room",
    floor: "1st Floor",
    vacantLightsOnMinutes: 89,
    wastedKwh: 1.34,
    occupiedWithLightsOnPct: 94.1,
    trendData: [91, 93, 88, 95, 92, 89, 94]
  },
  {
    spaceName: "Meeting Room 3",
    floor: "3rd Floor",
    vacantLightsOnMinutes: 123,
    wastedKwh: 1.85,
    occupiedWithLightsOnPct: 89.7,
    trendData: [86, 88, 92, 85, 90, 87, 89]
  },
  {
    spaceName: "Kitchen",
    floor: "1st Floor",
    vacantLightsOnMinutes: 67,
    wastedKwh: 1.01,
    occupiedWithLightsOnPct: 96.3,
    trendData: [94, 96, 93, 97, 95, 98, 96]
  },
  {
    spaceName: "Lobby",
    floor: "Ground Floor",
    vacantLightsOnMinutes: 198,
    wastedKwh: 2.97,
    occupiedWithLightsOnPct: 83.4,
    trendData: [80, 82, 85, 78, 86, 84, 83]
  }
];

const alertsData: AlertData[] = [
  {
    timestamp: "2024-01-15T14:30:00Z",
    spaceName: "Conference Room A",
    alertType: "Vacant Lights On",
    severity: "WARNING",
    message: "Lights have been on for 45 minutes while space is vacant"
  },
  {
    timestamp: "2024-01-15T13:15:00Z",
    spaceName: "Open Office",
    alertType: "Insufficient Lux",
    severity: "CRITICAL",
    message: "Average illuminance below 300 lux for 2 hours"
  },
  {
    timestamp: "2024-01-15T12:45:00Z",
    spaceName: "Meeting Room 3",
    alertType: "Device Offline",
    severity: "CRITICAL",
    message: "Lighting controller not responding for 30 minutes"
  },
  {
    timestamp: "2024-01-15T11:20:00Z",
    spaceName: "Break Room",
    alertType: "Vacant Lights On",
    severity: "GOOD",
    message: "Lights automatically turned off after 5 minutes of vacancy"
  },
  {
    timestamp: "2024-01-15T10:05:00Z",
    spaceName: "Kitchen",
    alertType: "Insufficient Lux",
    severity: "WARNING",
    message: "Illuminance levels below target for 1 hour"
  }
];

// Utility functions
const formatRelativeTime = (timestamp: string) => {
  const now = new Date();
  const time = new Date(timestamp);
  const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "GOOD":
      return "from-cyan-500 to-cyan-300";
    case "WARNING":
      return "from-amber-500 to-amber-300";
    case "CRITICAL":
      return "from-rose-500 to-rose-300";
    default:
      return "from-gray-500 to-gray-300";
  }
};

const getSeverityTextColor = (severity: string) => {
  switch (severity) {
    case "GOOD":
      return "text-cyan-400";
    case "WARNING":
      return "text-amber-400";
    case "CRITICAL":
      return "text-rose-400";
    default:
      return "text-gray-400";
  }
};

const getAlertIcon = (alertType: string) => {
  switch (alertType) {
    case "Vacant Lights On":
      return <Lightbulb className="w-4 h-4" />;
    case "Insufficient Lux":
      return <AlertTriangle className="w-4 h-4" />;
    case "Device Offline":
      return <Wifi className="w-4 h-4" />;
    default:
      return <AlertTriangle className="w-4 h-4" />;
  }
};

// Mini Sparkline Component
const MiniSparkline: React.FC<{ data: number[]; severity: string }> = ({ data, severity }) => {
  const chartData = data.map((value, index) => ({ value, index }));
  const gradientId = `sparkline-${severity}-${Math.random()}`;
  
  return (
    <div className="w-16 h-8">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <Area
            type="monotone"
            dataKey="value"
            stroke={`url(#${gradientId})`}
            fill={`url(#${gradientId})`}
            fillOpacity={0.3}
            strokeWidth={1.5}
          />
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={severity === "GOOD" ? "#06b6d4" : severity === "WARNING" ? "#f59e0b" : "#f43f5e"} />
              <stop offset="100%" stopColor={severity === "GOOD" ? "#22d3ee" : severity === "WARNING" ? "#fbbf24" : "#fb7185"} />
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// Sortable Table Header Component
const SortableHeader: React.FC<{
  label: string;
  sortKey: string;
  currentSort: { key: string; direction: 'asc' | 'desc' };
  onSort: (key: string) => void;
}> = ({ label, sortKey, currentSort, onSort }) => {
  const isActive = currentSort.key === sortKey;
  
  return (
    <button
      onClick={() => onSort(sortKey)}
      className="flex items-center gap-1 text-left font-medium text-white/80 hover:text-white transition-colors"
    >
      {label}
      {isActive ? (
        currentSort.direction === 'asc' ? (
          <ChevronUp className="w-3 h-3" />
        ) : (
          <ChevronDown className="w-3 h-3" />
        )
      ) : (
        <div className="w-3 h-3" />
      )}
    </button>
  );
};

// Space Detail Modal Component
const SpaceDetailModal: React.FC<{
  space: SpaceData | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ space, isOpen, onClose }) => {
  if (!isOpen || !space) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">{space.spaceName}</h2>
          <button 
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Daily Breakdown</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/60">Vacant Lights On:</span>
                  <span className="text-white">{space.vacantLightsOnMinutes} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Wasted Energy:</span>
                  <span className="text-white">{space.wastedKwh} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Occupancy with Lights:</span>
                  <span className="text-white">{space.occupiedWithLightsOnPct}%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Lux Compliance Rate</h3>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Average Compliance:</span>
                <span className="text-cyan-400 font-medium">94.2%</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Response Times</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/60">Average Response:</span>
                  <span className="text-white">3.2s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Peak Response:</span>
                  <span className="text-white">8.1s</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">Trend Analysis</h3>
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={space.trendData.map((value, index) => ({ value, day: index + 1 }))}>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="url(#trendGradient)"
                      fill="url(#trendGradient)"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#22d3ee" />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-white/5 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-2">Insights</h3>
          <p className="text-white/80">
            {space.spaceName} had {space.vacantLightsOnMinutes} minutes of vacant lights on this week, 
            costing {space.wastedKwh} kWh. The space shows {space.occupiedWithLightsOnPct}% occupancy 
            with lights on, indicating good lighting responsiveness.
          </p>
        </div>
      </div>
    </div>
  );
};

// Main Component
const BottomSection: React.FC<BottomSectionProps> = ({ className }) => {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
    key: 'wastedKwh',
    direction: 'desc'
  });
  const [selectedSpace, setSelectedSpace] = useState<SpaceData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sortedSpaces = useMemo(() => {
    const sorted = [...spacesData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof SpaceData];
      const bValue = b[sortConfig.key as keyof SpaceData];
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc' 
          ? aValue.localeCompare(bValue) 
          : bValue.localeCompare(aValue);
      }
      
      return 0;
    });
    
    return sorted;
  }, [sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleSpaceClick = (space: SpaceData) => {
    setSelectedSpace(space);
    setIsModalOpen(true);
  };

  const getSeverityForSpace = (space: SpaceData) => {
    if (space.wastedKwh > 3) return "CRITICAL";
    if (space.wastedKwh > 1.5) return "WARNING";
    return "GOOD";
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-5 gap-6", className)}>
      {/* Ranked Spaces Table - 60% width on desktop */}
      <div className="lg:col-span-3 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-1">
            Ranked Spaces by Energy Waste
          </h3>
          <p className="text-white/60 text-sm">
            Spaces ranked by highest wasted kWh with trend analysis
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-2">
                  <SortableHeader
                    label="Space"
                    sortKey="spaceName"
                    currentSort={sortConfig}
                    onSort={handleSort}
                  />
                </th>
                <th className="text-left py-3 px-2">
                  <SortableHeader
                    label="Floor"
                    sortKey="floor"
                    currentSort={sortConfig}
                    onSort={handleSort}
                  />
                </th>
                <th className="text-left py-3 px-2">
                  <SortableHeader
                    label="Vacant Lights On (min)"
                    sortKey="vacantLightsOnMinutes"
                    currentSort={sortConfig}
                    onSort={handleSort}
                  />
                </th>
                <th className="text-left py-3 px-2">
                  <SortableHeader
                    label="Wasted kWh"
                    sortKey="wastedKwh"
                    currentSort={sortConfig}
                    onSort={handleSort}
                  />
                </th>
                <th className="text-left py-3 px-2">
                  <SortableHeader
                    label="% Occupied With Lights On"
                    sortKey="occupiedWithLightsOnPct"
                    currentSort={sortConfig}
                    onSort={handleSort}
                  />
                </th>
                <th className="text-right py-3 px-2">
                  <span className="text-white/80 font-medium">Trend</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedSpaces.map((space, index) => {
                const severity = getSeverityForSpace(space);
                return (
                  <tr
                    key={space.spaceName}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                    onClick={() => handleSpaceClick(space)}
                  >
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">{space.spaceName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-white/60">{space.floor}</td>
                    <td className="py-3 px-2 text-white">{space.vacantLightsOnMinutes}</td>
                    <td className="py-3 px-2">
                      <span className={cn("font-medium", getSeverityTextColor(severity))}>
                        {space.wastedKwh}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-white">{space.occupiedWithLightsOnPct}%</td>
                    <td className="py-3 px-2 text-right">
                      <MiniSparkline data={space.trendData} severity={severity} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alerts Panel - 40% width on desktop */}
      <div className="lg:col-span-2 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-1">
            Active Alerts
          </h3>
          <p className="text-white/60 text-sm">
            Real-time lighting and occupancy alerts
          </p>
        </div>
        
        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {alertsData.length > 0 ? (
            alertsData.map((alert, index) => (
              <div
                key={index}
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "p-1 rounded-full bg-gradient-to-r",
                      getSeverityColor(alert.severity)
                    )}>
                      {getAlertIcon(alert.alertType)}
                    </div>
                    <span className="text-white font-medium text-sm">{alert.spaceName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Clock className="w-3 h-3" />
                    {formatRelativeTime(alert.timestamp)}
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r",
                      getSeverityColor(alert.severity)
                    )}>
                      {alert.alertType}
                    </span>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium border",
                      getSeverityColor(alert.severity)
                    )}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm">{alert.message}</p>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-md text-xs font-medium hover:bg-cyan-500/30 transition-colors">
                    <CheckCircle className="w-3 h-3" />
                    Acknowledge
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-amber-500/20 text-amber-400 rounded-md text-xs font-medium hover:bg-amber-500/30 transition-colors">
                    <FileText className="w-3 h-3" />
                    Create Workorder
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white/40" />
              </div>
              <p className="text-white/60 text-sm">No active alerts</p>
              <p className="text-white/40 text-xs mt-1">All systems operating normally</p>
            </div>
          )}
        </div>
      </div>

      {/* Space Detail Modal */}
      <SpaceDetailModal
        space={selectedSpace}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSpace(null);
        }}
      />
    </div>
  );
};

export default BottomSection;
