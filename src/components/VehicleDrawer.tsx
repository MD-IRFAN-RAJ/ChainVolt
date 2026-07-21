import { useState } from 'react';
import { 
  X, 
  RefreshCw, 
  Calendar, 
  Lightbulb, 
  AlertOctagon, 
  Gauge, 
  ShieldCheck,
  CheckCircle,
  Truck
} from 'lucide-react';
import { Vehicle } from '../types';

interface VehicleDrawerProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onRecall: (id: string) => void;
  onApplyStrategy: (id: string, message: string) => void;
}

export default function VehicleDrawer({ 
  vehicle, 
  onClose, 
  onRecall, 
  onApplyStrategy 
}: VehicleDrawerProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [showRecallConfirm, setShowRecallConfirm] = useState(false);

  if (!vehicle) return null;

  // Circular gauge config
  const circleRadius = 38;
  const circumference = 2 * Math.PI * circleRadius; // ~238.76

  // Helper for progress stroke calculations
  const getOffset = (val: number) => {
    return circumference - (val / 100) * circumference;
  };

  const handleApplyStrategy = () => {
    setIsApplying(true);
    setTimeout(() => {
      onApplyStrategy(vehicle.id, `Strategy successfully applied to ${vehicle.id}.`);
      setIsApplying(false);
    }, 800);
  };

  const handleRecallConfirm = () => {
    onRecall(vehicle.id);
    setShowRecallConfirm(false);
  };

  // Determine colors based on stats
  const healthColor = vehicle.batteryHealth >= 90 
    ? 'text-secondary' 
    : vehicle.batteryHealth >= 80 
      ? 'text-primary' 
      : 'text-error';

  const efficiencyColor = vehicle.efficiencyRating >= 80 
    ? 'text-primary' 
    : vehicle.efficiencyRating >= 70 
      ? 'text-tertiary' 
      : 'text-error';

  // Hotlinked image from the HTML
  const truckImageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCzJk__0SZT6XLYDxxyho7dmSBtBp6PsOq10tUryjZO8_zfq5DsII0NRse_bmDpeX1qyWIDIjMvICCXOJsAMt3zcItzFq7oKld4_joOatBgdneu1l8IbFr0TwuycQNzecpWV3WOQN56bHKL4yjR6BxP5r8p5nb-BYcjYCb3i1lGO31uANZLlniB4C6klVW4fCMzRh_1k6615oMSg_QXlCReaUUe-l6YxldRPtKqFla1KVWAYb1Vt6E";

  return (
    <>
      {/* Background Dim overlay */}
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-xs z-50 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Panel Container */}
      <aside 
        id="vehicle-drawer"
        className="fixed right-0 top-0 bottom-0 w-[440px] bg-white shadow-2xl border-l border-outline-variant z-[60] flex flex-col transition-transform duration-300 ease-in-out"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-white">
          <div>
            <span className="text-xs font-extrabold text-primary uppercase tracking-wider mb-1 block">
              Vehicle Intelligence
            </span>
            <h3 className="text-xl font-bold text-on-surface">
              {vehicle.id} Detailed View
            </h3>
          </div>
          <button 
            id="btn-close-drawer"
            onClick={onClose}
            className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-on-surface-variant hover:text-on-surface"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Core Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          {/* Vehicle Image Banner with Overlay */}
          <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-inner group bg-slate-900 border border-outline-variant/50">
            <img 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              alt={`${vehicle.model} profile`} 
              referrerPolicy="no-referrer"
              src={truckImageUrl} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-4">
              <div className="text-white">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-secondary-container" />
                  <p className="text-sm font-bold">{vehicle.model}</p>
                </div>
                <p className="text-xs opacity-75 font-mono mt-0.5">VIN: {vehicle.vin}</p>
              </div>
            </div>
          </div>

          {/* Health Scores (Twin Circular Gauges) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Gauge 1: Battery Health */}
            <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col items-center border border-outline-variant/30 text-center">
              <p className="text-xs font-semibold text-on-surface-variant/80 mb-3">Battery Health</p>
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    className="text-outline-variant/20" 
                    cx="48" 
                    cy="48" 
                    fill="transparent" 
                    r={circleRadius} 
                    stroke="currentColor" 
                    strokeWidth="6"
                  />
                  <circle 
                    className={`transition-all duration-500 ${healthColor}`} 
                    cx="48" 
                    cy="48" 
                    fill="transparent" 
                    r={circleRadius} 
                    stroke="currentColor" 
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={getOffset(vehicle.batteryHealth)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-base font-bold text-on-surface">{vehicle.batteryHealth}%</span>
                </div>
              </div>
              <p className={`text-[9px] mt-3 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                vehicle.batteryHealth >= 90 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
              }`}>
                {vehicle.batteryCondition}
              </p>
            </div>

            {/* Gauge 2: Efficiency Rating */}
            <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col items-center border border-outline-variant/30 text-center">
              <p className="text-xs font-semibold text-on-surface-variant/80 mb-3">Efficiency Rating</p>
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    className="text-outline-variant/20" 
                    cx="48" 
                    cy="48" 
                    fill="transparent" 
                    r={circleRadius} 
                    stroke="currentColor" 
                    strokeWidth="6"
                  />
                  <circle 
                    className={`transition-all duration-500 ${efficiencyColor}`} 
                    cx="48" 
                    cy="48" 
                    fill="transparent" 
                    r={circleRadius} 
                    stroke="currentColor" 
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={getOffset(vehicle.efficiencyRating)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-base font-bold text-on-surface">{vehicle.efficiencyRating}%</span>
                </div>
              </div>
              <p className={`text-[9px] mt-3 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                vehicle.efficiencyRating >= 80 ? 'bg-primary/10 text-primary' : 'bg-tertiary/10 text-tertiary'
              }`}>
                HIGH UTILIZATION
              </p>
            </div>
          </div>

          {/* Key Metrics Section */}
          <div className="space-y-1 bg-surface-container-low/40 rounded-2xl p-2 border border-outline-variant/20">
            <div className="flex justify-between items-center py-3 px-3 border-b border-outline-variant/30">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <RefreshCw className="w-4.5 h-4.5 text-on-surface-variant/60 animate-spin-slow" />
                <span className="text-sm font-medium">Charge Cycles</span>
              </div>
              <span className="text-sm font-bold text-on-surface">{vehicle.chargeCycles} Cycles</span>
            </div>
            <div className="flex justify-between items-center py-3 px-3">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <Calendar className="w-4.5 h-4.5 text-on-surface-variant/60" />
                <span className="text-sm font-medium">Predicted Maintenance</span>
              </div>
              <span className={`text-sm font-bold ${
                vehicle.predictedMaintenance.toLowerCase().includes('immediate') ? 'text-error animate-pulse' : 'text-tertiary'
              }`}>{vehicle.predictedMaintenance}</span>
            </div>
          </div>

          {/* Temperature Trend Chart */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/80">
                Temperature Trend (24h)
              </h4>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                vehicle.tempStatus.toLowerCase().includes('high') 
                  ? 'bg-error/15 text-error' 
                  : vehicle.tempStatus.toLowerCase().includes('warm')
                    ? 'bg-tertiary/15 text-tertiary'
                    : 'bg-secondary/15 text-secondary'
              }`}>
                {vehicle.tempStatus}
              </span>
            </div>

            {/* Simulated Column Chart with Interactive Tooltips */}
            <div className="bg-surface-container-low/50 rounded-2xl p-4 border border-outline-variant/20">
              <div className="h-28 w-full flex items-end gap-2.5 px-2">
                {vehicle.tempTrend.map((temp, index) => {
                  const maxTemp = 50; // Reference max temperature
                  const heightPercent = `${Math.min((temp / maxTemp) * 100, 100)}%`;
                  const isHot = temp >= 40;
                  const isWarm = temp >= 35 && temp < 40;
                  const barColor = isHot 
                    ? 'bg-error hover:bg-error/80' 
                    : isWarm
                      ? 'bg-tertiary hover:bg-tertiary/80'
                      : 'bg-primary hover:bg-primary-container';
                  
                  return (
                    <div 
                      key={index}
                      className="flex-1 group relative flex flex-col items-center justify-end h-full"
                    >
                      {/* Bar columns */}
                      <div 
                        style={{ height: heightPercent }}
                        className={`w-full rounded-t-sm transition-all duration-300 ${barColor}`}
                      />
                      {/* Tooltip on Hover */}
                      <div className="absolute bottom-full mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-30">
                        <div className="bg-inverse-surface text-inverse-on-surface text-[10px] font-bold px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap">
                          {temp}°C
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2.5 px-1 text-[10px] text-on-surface-variant/60 font-semibold font-mono">
                <span>00:00</span>
                <span>08:00</span>
                <span>16:00</span>
                <span>23:59</span>
              </div>
            </div>
          </div>

          {/* Strategy Recommendation Panel */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 space-y-3.5 relative overflow-hidden">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                <Lightbulb className="w-5 h-5 fill-primary/10" />
              </div>
              <h4 className="text-sm font-bold text-primary">
                Recommended Charging Strategy
              </h4>
            </div>
            <p className="text-xs text-on-surface/90 leading-relaxed font-medium">
              {vehicle.chargerStrategy}
            </p>
            <button 
              id="btn-apply-strategy"
              onClick={handleApplyStrategy}
              disabled={isApplying}
              className="w-full py-2.5 bg-primary hover:bg-primary-container text-on-primary rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isApplying ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Applying strategy...
                </>
              ) : (
                'Apply Strategy Update'
              )}
            </button>
          </div>
        </div>

        {/* Drawer Sticky Footer with Emergency Recall */}
        <div className="p-6 border-t border-outline-variant bg-surface-container-low">
          {showRecallConfirm ? (
            <div className="space-y-3">
              <p className="text-xs font-bold text-error flex items-center gap-1.5">
                <AlertOctagon className="w-4.5 h-4.5" />
                Are you absolutely sure you want to recall {vehicle.id} to base?
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  id="btn-recall-cancel"
                  onClick={() => setShowRecallConfirm(false)}
                  className="py-2.5 border border-outline-variant hover:bg-surface-container-high rounded-xl text-xs font-bold transition-all text-on-surface"
                >
                  Cancel
                </button>
                <button
                  id="btn-recall-confirm-final"
                  onClick={handleRecallConfirm}
                  className="py-2.5 bg-error hover:bg-error/90 text-on-error rounded-xl text-xs font-bold transition-all"
                >
                  Yes, Recall Now
                </button>
              </div>
            </div>
          ) : (
            <button 
              id="btn-recall-to-hub"
              onClick={() => setShowRecallConfirm(true)}
              disabled={vehicle.status === 'Maintenance'}
              className="w-full py-3 border border-error hover:bg-error/5 text-error rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <AlertOctagon className="w-4.5 h-4.5" />
              {vehicle.status === 'Maintenance' ? 'Vehicle Already in Maintenance' : 'Recall Vehicle to Hub'}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
