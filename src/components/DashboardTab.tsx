import { 
  TrendingUp, 
  Leaf, 
  Activity, 
  Zap, 
  AlertTriangle, 
  CheckCircle,
  Truck
} from 'lucide-react';
import { Vehicle, FleetStats } from '../types';

interface DashboardTabProps {
  vehicles: Vehicle[];
  stats: FleetStats;
  onNavigateToTab: (tab: any) => void;
}

export default function DashboardTab({ vehicles, stats, onNavigateToTab }: DashboardTabProps) {
  // Compute fleet summary state counters
  const total = vehicles.length;
  const activeCount = vehicles.filter(v => v.status === 'Active').length;
  const chargingCount = vehicles.filter(v => v.status === 'Charging').length;
  const maintenanceCount = vehicles.filter(v => v.status === 'Maintenance').length;
  const idleCount = vehicles.filter(v => v.status === 'Idle').length;

  const activePercent = total > 0 ? (activeCount / total) * 100 : 0;
  const chargingPercent = total > 0 ? (chargingCount / total) * 100 : 0;
  const maintenancePercent = total > 0 ? (maintenanceCount / total) * 100 : 0;
  const idlePercent = total > 0 ? (idleCount / total) * 100 : 0;

  // Compute environmental metrics
  const co2SavedToday = Math.round(stats.distanceTodayTotal * 2.31); // approx 2.31 lbs of CO2 saved per km over diesel
  const peakPowerLoad = vehicles.filter(v => v.status === 'Charging').length * 150; // kW approx

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">Fleet Command Overview</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          High-level operational stats, system diagnostics, and sustainability metrics for Global Logistics Corp.
        </p>
      </div>

      {/* Roster Allocation Progress Bar */}
      <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-on-surface">Fleet Allocation State ({total} Total EVs)</h3>
          <span className="text-xs text-on-surface-variant/70 font-semibold">Active: {activeCount} | Charging: {chargingCount} | Idle: {idleCount} | Maintenance: {maintenanceCount}</span>
        </div>
        
        {/* Continuous segmented progress bar */}
        <div className="w-full h-4 bg-outline-variant/20 rounded-full overflow-hidden flex">
          <div style={{ width: `${activePercent}%` }} className="bg-secondary h-full transition-all" title="Active" />
          <div style={{ width: `${chargingPercent}%` }} className="bg-primary h-full transition-all" title="Charging" />
          <div style={{ width: `${idlePercent}%` }} className="bg-outline h-full transition-all" title="Idle" />
          <div style={{ width: `${maintenancePercent}%` }} className="bg-error h-full transition-all animate-pulse" title="Maintenance" />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-secondary shrink-0" />
            <span className="text-xs font-semibold text-on-surface-variant">Active ({activePercent.toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-primary shrink-0" />
            <span className="text-xs font-semibold text-on-surface-variant">Charging ({chargingPercent.toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-outline shrink-0" />
            <span className="text-xs font-semibold text-on-surface-variant">Idle ({idlePercent.toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-error shrink-0 animate-pulse" />
            <span className="text-xs font-semibold text-on-surface-variant">Maintenance ({maintenancePercent.toFixed(0)}%)</span>
          </div>
        </div>
      </div>

      {/* Grid of Key Performance & Sustainability Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Carbon Offset Card */}
        <div className="bg-secondary/5 border border-secondary/20 rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-secondary/10 text-secondary rounded-xl">
              <Leaf className="w-5 h-5 fill-secondary/10" />
            </div>
            <span className="text-[10px] font-extrabold uppercase bg-secondary/15 text-secondary px-2 py-0.5 rounded-full">
              Sustainability
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/80 uppercase tracking-wider">CO₂ Saved (Today)</p>
            <p className="text-3xl font-black mt-1 text-secondary">{co2SavedToday.toLocaleString()} lbs</p>
            <p className="text-xs font-semibold text-on-surface-variant/70 mt-1.5 leading-normal">
              Compared to standard diesel logistics tractor trailers on equivalent routes.
            </p>
          </div>
        </div>

        {/* Peak Power Demand */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase bg-primary/15 text-primary px-2 py-0.5 rounded-full">
              Power Grid
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/80 uppercase tracking-wider">Active Charging Load</p>
            <p className="text-3xl font-black mt-1 text-primary">{peakPowerLoad} kW</p>
            <p className="text-xs font-semibold text-on-surface-variant/70 mt-1.5 leading-normal">
              Active concurrent fast charging bays drawing from smart substation.
            </p>
          </div>
        </div>

        {/* Operations Health */}
        <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase bg-secondary-container/40 text-on-secondary-container px-2 py-0.5 rounded-full">
              Fleet Health
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant/80 uppercase tracking-wider">Fleet Serviceability</p>
            <p className="text-3xl font-black mt-1 text-on-surface">
              {(((total - maintenanceCount) / total) * 100).toFixed(0)}%
            </p>
            <p className="text-xs font-semibold text-on-surface-variant/70 mt-1.5 leading-normal text-on-surface-variant">
              {maintenanceCount} vehicle(s) in active bay maintenance.
            </p>
          </div>
        </div>
      </div>

      {/* AI Intelligence Advisory Panel */}
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <h4 className="text-sm font-bold text-primary">Smart Grid Optimization Notice</h4>
          </div>
          <p className="text-xs font-semibold text-on-surface/90 max-w-2xl leading-relaxed">
            Standard peak grid demand begins in <b>2 hours (07:00 PM)</b>. Our smart scheduling algorithm advises delayed charging profiles for <b>EV-110</b> and <b>EV-057</b> to capitalize on midnight off-peak billing tariffs, potentially saving <b>$142.50</b> tonight.
          </p>
        </div>
        <button
          onClick={() => onNavigateToTab('Fleet Intelligence')}
          className="px-4.5 py-2.5 bg-primary hover:bg-primary-container text-on-primary rounded-xl text-xs font-bold transition-all shadow-md whitespace-nowrap shrink-0"
        >
          Optimize Roster Charging
        </button>
      </div>

      {/* Critical Action / Quick Inspect Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Maintenance / Needs Attention Column */}
        <div className="border border-outline-variant bg-white rounded-2xl p-5 space-y-4 shadow-xs">
          <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 text-error" />
              Critical Roster Alerts
            </h3>
            <span className="text-[10px] font-extrabold bg-error-container text-on-error-container px-2 py-0.5 rounded-full">
              {maintenanceCount} Urgent
            </span>
          </div>

          <div className="space-y-3">
            {vehicles.filter(v => v.status === 'Maintenance').map(vehicle => (
              <div 
                key={vehicle.id}
                onClick={() => onNavigateToTab('Fleet Intelligence')}
                className="flex items-center justify-between p-3.5 hover:bg-surface-container-high/30 rounded-xl border border-outline-variant/20 transition-all cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold text-primary">{vehicle.id}</p>
                  <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{vehicle.model}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-error uppercase">{vehicle.predictedMaintenance}</p>
                  <p className="text-[9px] text-on-surface-variant/80 font-medium mt-0.5">Batt: {vehicle.batteryHealth}%</p>
                </div>
              </div>
            ))}
            {maintenanceCount === 0 && (
              <p className="text-xs font-semibold text-on-surface-variant/60 py-4 text-center">
                All vehicles healthy. Zero current maintenance alerts.
              </p>
            )}
          </div>
        </div>

        {/* Recently Active vehicles list */}
        <div className="border border-outline-variant bg-white rounded-2xl p-5 space-y-4 shadow-xs">
          <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
              <CheckCircle className="w-4.5 h-4.5 text-secondary" />
              Optimal Active Units
            </h3>
            <span className="text-[10px] font-extrabold bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full">
              {activeCount} Operational
            </span>
          </div>

          <div className="space-y-3">
            {vehicles.filter(v => v.status === 'Active').slice(0, 3).map(vehicle => (
              <div 
                key={vehicle.id}
                onClick={() => onNavigateToTab('Fleet Intelligence')}
                className="flex items-center justify-between p-3.5 hover:bg-surface-container-high/30 rounded-xl border border-outline-variant/20 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-secondary" />
                  <div>
                    <p className="text-xs font-bold text-on-surface">{vehicle.id}</p>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{vehicle.model}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-secondary">{vehicle.soc}% SOC</p>
                  <p className="text-[9px] text-on-surface-variant/80 font-medium mt-0.5">{vehicle.distanceToday} km driven today</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
