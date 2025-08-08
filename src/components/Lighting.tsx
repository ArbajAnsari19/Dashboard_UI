import React, { useState } from "react";
import MainLayout from "./mainLayout";
import LampDemo from "./lamp-demo";
import MiddleSection from "./ui/middle-section";
import BottomSection from "./ui/bottom-section";

interface KPICardData {
  title: string;
  value: string;
  status: 'GOOD' | 'WARNING' | 'CRITICAL';
  change: string;
  changeType: 'increase' | 'decrease';
  description: string;
  whyItMatters: string;
  calculation: string;
}

interface KPICardProps extends KPICardData {
  onCardClick: () => void;
}

const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  status, 
  change, 
  changeType, 
  onCardClick 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'GOOD':
        return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'WARNING':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400';
      case 'CRITICAL':
        return 'bg-red-500/20 border-red-500/30 text-red-400';
      default:
        return 'bg-gray-500/20 border-gray-500/30 text-gray-400';
    }
  };

  return (
    <div 
      className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 cursor-pointer group"
      onClick={onCardClick}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white group-hover:text-white/90 transition-colors">
          {title}
        </h3>
        <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>
      <div className="space-y-3">
        <div className="text-3xl font-bold text-white">{value}</div>
        <div className={`text-sm ${changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
          {changeType === 'increase' ? '+' : ''}{change} from last period
        </div>
      </div>
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  whyItMatters: string;
  calculation: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, description, whyItMatters, calculation }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <button 
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
            <p className="text-white/80">{description}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Why It Matters</h3>
            <p className="text-white/80">{whyItMatters}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">How It's Calculated</h3>
            <p className="text-white/80">{calculation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Lighting: React.FC = React.memo(() => {
  const [selectedKPI, setSelectedKPI] = useState<KPICardData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const kpiData: KPICardData[] = [
    {
      title: "Occupied Minutes with Lights ON (%)",
      value: "86.15%",
      status: "GOOD",
      change: "+2.3%",
      changeType: "increase",
      description: "Percentage of time when lights are on during occupied periods. This metric measures how well the lighting system responds to occupancy.",
      whyItMatters: "High values indicate efficient lighting that automatically turns on when spaces are occupied, improving user experience while maintaining energy efficiency.",
      calculation: "Total minutes with lights ON during occupied periods ÷ Total occupied minutes × 100"
    },
    {
      title: "Vacant Minutes with Lights ON (%)",
      value: "22.67%",
      status: "WARNING",
      change: "-1.2%",
      changeType: "decrease",
      description: "Percentage of time when lights remain on during vacant periods. This indicates energy waste when spaces are unoccupied.",
      whyItMatters: "Lower values are better as they indicate the system efficiently turns off lights when spaces are vacant, reducing energy consumption and costs.",
      calculation: "Total minutes with lights ON during vacant periods ÷ Total vacant minutes × 100"
    },
    {
      title: "Average Illuminance (Occupied)",
      value: "366.85 lux",
      status: "WARNING",
      change: "+0.8%",
      changeType: "increase",
      description: "Average light level in occupied spaces measured in lux. This indicates whether lighting provides adequate illumination for tasks.",
      whyItMatters: "Proper illuminance levels are crucial for productivity, safety, and comfort. Values should meet industry standards for different space types.",
      calculation: "Sum of all illuminance readings in occupied spaces ÷ Number of readings taken"
    },
    {
      title: "% Spaces Meeting Illuminance Target",
      value: "84.73%",
      status: "WARNING",
      change: "+1.5%",
      changeType: "increase",
      description: "Percentage of spaces that meet the target illuminance levels for their designated use and occupancy type.",
      whyItMatters: "This metric ensures that lighting systems provide adequate illumination across all spaces, meeting safety and productivity requirements.",
      calculation: "Number of spaces meeting target ÷ Total number of spaces × 100"
    },
    {
      title: "Lighting Response Time",
      value: "5.58 s",
      status: "WARNING",
      change: "-0.3s",
      changeType: "decrease",
      description: "Average time it takes for lighting systems to respond to occupancy changes or manual controls.",
      whyItMatters: "Faster response times improve user experience and energy efficiency by quickly adapting to occupancy changes.",
      calculation: "Sum of all response times ÷ Number of lighting events"
    },
    {
      title: "Lighting Device Health",
      value: "95.85%",
      status: "GOOD",
      change: "+0.2%",
      changeType: "increase",
      description: "Percentage of lighting devices operating within normal parameters and responding to controls as expected.",
      whyItMatters: "High device health ensures reliable lighting operation, reduces maintenance needs, and prevents system failures.",
      calculation: "Number of healthy devices ÷ Total number of devices × 100"
    }
  ];

  const handleCardClick = (kpi: KPICardData) => {
    setSelectedKPI(kpi);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedKPI(null);
  };

  return (
    <>
      <MainLayout>
        <div className="h-full relative overflow-hidden bg-cover bg-center bg-no-repeat">
          <div className="relative z-10 h-full">
            <div className="h-full overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              {/* Lamp Effect Header */}
              <div className="relative h-[300px] bg-transparent overflow-hidden">
                <LampDemo 
                  title=" Lighting vs Occupancy Dashboard"
                  subtitle="Comprehensive lighting performance and occupancy analytics"
                />
              </div>

              {/* KPI Cards Row */}
              <div className="px-6 relative z-10 -mt-12">
                <div className="grid grid-cols-3 gap-6 mb-12">
                  {kpiData.map((kpi, index) => (
                    <KPICard
                      key={index}
                      {...kpi}
                      onCardClick={() => handleCardClick(kpi)}
                    />
                  ))}
                </div>
              </div>

              {/* Middle Section */}
              <div className="px-6 relative z-10 mb-12">
                <MiddleSection />
              </div>

              {/* Bottom Section */}
              <div className="px-6 relative z-10 mb-12">
                <BottomSection />
              </div>
            </div>
          </div>
        </div>
      </MainLayout>

      {/* Modal */}
      {selectedKPI && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={selectedKPI.title}
          description={selectedKPI.description}
          whyItMatters={selectedKPI.whyItMatters}
          calculation={selectedKPI.calculation}
        />
      )}
    </>
  );
});

Lighting.displayName = "Lighting";

export default Lighting;




