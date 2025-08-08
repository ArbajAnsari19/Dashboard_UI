
import React, { useState, useMemo } from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  ReferenceLine,
  Area,
  AreaChart
} from "recharts";
import { cn } from "../../utils/cn";

// Types
interface TimelineDataPoint {
  timestamp: string;
  occupancyCount: number;
  lightingLevelPct: number;
  illuminanceLux: number;
  lightingPowerKw: number;
}

interface VacantLightsDataPoint {
  date: string;
  vacantLightsOnPct: number;
  wastedKwh: number;
  topOffendingSpaces: string[];
}

interface ChartToggleProps {
  activeMode: string;
  onModeChange: (mode: string) => void;
}

interface MiddleSectionProps {
  className?: string;
}

// Mock data
const timelineData: TimelineDataPoint[] = [
  { timestamp: "00:00", occupancyCount: 12, lightingLevelPct: 85, illuminanceLux: 320, lightingPowerKw: 2.1 },
  { timestamp: "02:00", occupancyCount: 8, lightingLevelPct: 75, illuminanceLux: 280, lightingPowerKw: 1.8 },
  { timestamp: "04:00", occupancyCount: 3, lightingLevelPct: 45, illuminanceLux: 180, lightingPowerKw: 1.2 },
  { timestamp: "06:00", occupancyCount: 5, lightingLevelPct: 60, illuminanceLux: 220, lightingPowerKw: 1.5 },
  { timestamp: "08:00", occupancyCount: 25, lightingLevelPct: 95, illuminanceLux: 450, lightingPowerKw: 3.2 },
  { timestamp: "10:00", occupancyCount: 32, lightingLevelPct: 98, illuminanceLux: 520, lightingPowerKw: 3.8 },
  { timestamp: "12:00", occupancyCount: 28, lightingLevelPct: 92, illuminanceLux: 480, lightingPowerKw: 3.4 },
  { timestamp: "14:00", occupancyCount: 35, lightingLevelPct: 100, illuminanceLux: 580, lightingPowerKw: 4.1 },
  { timestamp: "16:00", occupancyCount: 30, lightingLevelPct: 96, illuminanceLux: 520, lightingPowerKw: 3.6 },
  { timestamp: "18:00", occupancyCount: 22, lightingLevelPct: 88, illuminanceLux: 380, lightingPowerKw: 2.8 },
  { timestamp: "20:00", occupancyCount: 15, lightingLevelPct: 78, illuminanceLux: 320, lightingPowerKw: 2.3 },
  { timestamp: "22:00", occupancyCount: 10, lightingLevelPct: 65, illuminanceLux: 240, lightingPowerKw: 1.7 },
];

const vacantLightsData: VacantLightsDataPoint[] = [
  { date: "2024-01-01", vacantLightsOnPct: 8.5, wastedKwh: 12.3, topOffendingSpaces: ["Conference Room A", "Break Room"] },
  { date: "2024-01-02", vacantLightsOnPct: 12.1, wastedKwh: 18.7, topOffendingSpaces: ["Open Office", "Meeting Room 3"] },
  { date: "2024-01-03", vacantLightsOnPct: 6.2, wastedKwh: 9.1, topOffendingSpaces: ["Kitchen", "Lobby"] },
  { date: "2024-01-04", vacantLightsOnPct: 15.8, wastedKwh: 24.2, topOffendingSpaces: ["Conference Room B", "Open Office"] },
  { date: "2024-01-05", vacantLightsOnPct: 9.3, wastedKwh: 13.8, topOffendingSpaces: ["Break Room", "Meeting Room 1"] },
  { date: "2024-01-06", vacantLightsOnPct: 22.4, wastedKwh: 34.1, topOffendingSpaces: ["Conference Room A", "Open Office"] },
  { date: "2024-01-07", vacantLightsOnPct: 11.7, wastedKwh: 17.9, topOffendingSpaces: ["Kitchen", "Lobby"] },
  { date: "2024-01-08", vacantLightsOnPct: 7.8, wastedKwh: 11.4, topOffendingSpaces: ["Meeting Room 2", "Break Room"] },
  { date: "2024-01-09", vacantLightsOnPct: 18.9, wastedKwh: 28.6, topOffendingSpaces: ["Conference Room B", "Open Office"] },
  { date: "2024-01-10", vacantLightsOnPct: 13.2, wastedKwh: 20.1, topOffendingSpaces: ["Kitchen", "Meeting Room 3"] },
];

// Chart Toggle Component
const ChartToggle: React.FC<ChartToggleProps> = ({ activeMode, onModeChange }) => {
  const modes = [
    { key: "lighting-level", label: "Lighting Level (%)" },
    { key: "illuminance", label: "Illuminance (lux)" },
    { key: "power", label: "Power (kW)" }
  ];

  return (
    <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/10">
      {modes.map((mode) => (
        <button
          key={mode.key}
          onClick={() => onModeChange(mode.key)}
          className={cn(
            "px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200",
            activeMode === mode.key
              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
              : "text-white/60 hover:text-white/80 hover:bg-white/5"
          )}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label, mode }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    return (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-3 shadow-xl">
        <p className="text-white font-medium mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-cyan-400 text-sm">
            Occupancy: {data.occupancyCount} people
          </p>
          {mode === "lighting-level" && (
            <p className="text-amber-400 text-sm">
              Lighting Level: {data.lightingLevelPct}%
            </p>
          )}
          {mode === "illuminance" && (
            <p className="text-emerald-400 text-sm">
              Illuminance: {data.illuminanceLux} lux
            </p>
          )}
          {mode === "power" && (
            <p className="text-rose-400 text-sm">
              Power: {data.lightingPowerKw} kW
            </p>
          )}
        </div>
      </div>
    );
  }
  return null;
};

// Vacant Lights Tooltip
const VacantLightsTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    return (
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-3 shadow-xl">
        <p className="text-white font-medium mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-white/80 text-sm">
            Vacant Lights ON: {data.vacantLightsOnPct.toFixed(1)}%
          </p>
          <p className="text-white/80 text-sm">
            Wasted: {data.wastedKwh.toFixed(1)} kWh
          </p>
          <div className="mt-2">
            <p className="text-white/60 text-xs mb-1">Top Offending Spaces:</p>
            {data.topOffendingSpaces.map((space: string, index: number) => (
              <p key={index} className="text-white/70 text-xs">• {space}</p>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Main Component
const MiddleSection: React.FC<MiddleSectionProps> = ({ className }) => {
  const [activeMode, setActiveMode] = useState("lighting-level");

  const getBarColor = (value: number) => {
    if (value < 10) return "from-cyan-500 to-cyan-300";
    if (value < 20) return "from-amber-500 to-amber-300";
    return "from-rose-500 to-rose-300";
  };

  const getStatusColor = (value: number) => {
    if (value < 10) return "text-cyan-400";
    if (value < 20) return "text-amber-400";
    return "text-rose-400";
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-2 gap-6", className)}>
      {/* Multi-Metric Timeline Chart */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">
              Occupancy vs Lighting Metrics
            </h3>
            <p className="text-white/60 text-sm">
              Real-time correlation analysis
            </p>
          </div>
          <ChartToggle activeMode={activeMode} onModeChange={setActiveMode} />
        </div>
        
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timelineData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="timestamp" 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip mode={activeMode} />} />
              
              {/* Occupancy Line */}
              <Line
                type="monotone"
                dataKey="occupancyCount"
                stroke="url(#occupancyGradient)"
                strokeWidth={3}
                dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#06b6d4", strokeWidth: 2 }}
              />
              
              {/* Conditional Lines based on mode */}
              {activeMode === "lighting-level" && (
                <Line
                  type="monotone"
                  dataKey="lightingLevelPct"
                  stroke="url(#lightingLevelGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "#f59e0b", strokeWidth: 2 }}
                />
              )}
              
              {activeMode === "illuminance" && (
                <Line
                  type="monotone"
                  dataKey="illuminanceLux"
                  stroke="url(#illuminanceGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#34d399", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "#34d399", strokeWidth: 2 }}
                />
              )}
              
              {activeMode === "power" && (
                <Line
                  type="monotone"
                  dataKey="lightingPowerKw"
                  stroke="url(#powerGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#f43f5e", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "#f43f5e", strokeWidth: 2 }}
                />
              )}
              
              {/* Gradients */}
              <defs>
                <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
                <linearGradient id="lightingLevelGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
                <linearGradient id="illuminanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#6ee7b7" />
                </linearGradient>
                <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#fb7185" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Vacant Lights Trend Chart */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-1">
            Vacant Lights ON Trend
          </h3>
          <p className="text-white/60 text-sm">
            Daily waste analysis with target compliance
          </p>
        </div>
        
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={vacantLightsData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="date" 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <Tooltip content={<VacantLightsTooltip />} />
              <ReferenceLine y={10} stroke="rgba(255,255,255,0.4)" strokeDasharray="5 5" />
              
              <Bar 
                dataKey="vacantLightsOnPct" 
                fill="url(#barGradient)"
                radius={[4, 4, 0, 0]}
              />
              
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Mini Sparkline for Compliance Time */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Lights Off Compliance Time</span>
            <span className="text-cyan-400 text-sm font-medium">89.2%</span>
          </div>
          <div className="h-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={vacantLightsData.map(d => ({ ...d, compliance: 100 - d.vacantLightsOnPct }))}>
                <Area 
                  type="monotone" 
                  dataKey="compliance" 
                  stroke="url(#complianceGradient)"
                  fill="url(#complianceGradient)"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="complianceGradient" x1="0" y1="0" x2="0" y2="1">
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
  );
};

export default MiddleSection;

