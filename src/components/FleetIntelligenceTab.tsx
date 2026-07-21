import { useState } from 'react';
import { 
  Battery, 
  ShieldAlert, 
  Map, 
  Zap, 
  Download, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Filter, 
  SlidersHorizontal,
  RefreshCcw,
  Gauge,
  Search
} from 'lucide-react';
import { Vehicle, FleetStats, VehicleStatus } from '../types';

interface FleetIntelligenceTabProps {
  vehicles: Vehicle[];
  stats: FleetStats;
  selectedVehicleId: string | null;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onOpenProvisionModal: () => void;
  onSimulateTelemetry: () => void;
}

type HealthFilterType = 'All' | 'LowHealth';

export default function FleetIntelligenceTab({
  vehicles,
  stats,
  selectedVehicleId,
  onSelectVehicle,
  onOpenProvisionModal,
  onSimulateTelemetry
}: FleetIntelligenceTabProps) {
  const [statusFilter, setStatusFilter] = useState<VehicleStatus | 'All'>('All');
  const [healthFilter, setHealthFilter] = useState<HealthFilterType>('All');
  const [sortBy, setSortBy] = useState<'id' | 'soc' | 'health' | 'distance'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Handles state filter tabs
  const handleStatusFilterChange = (status: VehicleStatus | 'All') => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  // Toggle sorting
  const handleSort = (field: 'id' | 'soc' | 'health' | 'distance') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc'); // Default to desc for ease of viewing highest stats
    }
  };

  // Filter and Sort Vehicles
  let processedVehicles = [...vehicles];

  // Apply Status Filter
  if (statusFilter !== 'All') {
    processedVehicles = processedVehicles.filter(v => v.status === statusFilter);
  }

  // Apply Health filter (from clicking stats deck)
  if (healthFilter === 'LowHealth') {
    processedVehicles = processedVehicles.filter(v => v.batteryHealth < 85);
  }

  // Apply sorting
  processedVehicles.sort((a, b) => {
    let valA: any = a[sortBy === 'health' ? 'batteryHealth' : sortBy === 'distance' ? 'distanceToday' : sortBy];
    let valB: any = b[sortBy === 'health' ? 'batteryHealth' : sortBy === 'distance' ? 'distanceToday' : sortBy];

    if (typeof valA === 'string') {
      return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  });

  // Pagination bounds
  const totalItems = processedVehicles.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const paginatedVehicles = processedVehicles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Fleet Intelligence</h2>
          <p className="text-sm font-medium text-on-surface-variant/70 mt-1 leading-relaxed">
            Real-time health monitoring and predictive lifecycle analytics for {vehicles.length} active units.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            id="btn-simulate-telemetry"
            onClick={onSimulateTelemetry}
            className="flex items-center gap-2 px-4 py-2 bg-secondary/10 hover:bg-secondary/15 text-secondary border border-secondary/20 font-semibold text-xs rounded-xl transition-all cursor-pointer shadow-xs"
            title="Simulate some live fluctuations in SOC, temperature, and distance metrics"
          >
            <RefreshCcw className="w-4 h-4 animate-spin-slow" />
            Live Telemetry
          </button>
          
          <button
            id="btn-filter-toggle"
            onClick={() => setHealthFilter(healthFilter === 'All' ? 'LowHealth' : 'All')}
            className={`flex items-center gap-2 px-4 py-2 border font-semibold text-xs rounded-xl transition-all ${
              healthFilter === 'LowHealth'
                ? 'bg-primary/10 border-primary text-primary shadow-sm'
                : 'border-outline hover:bg-surface-container-high text-on-surface'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {healthFilter === 'LowHealth' ? 'Showing Critical Batteries' : 'Filter Batteries'}
          </button>

          <button
            id="btn-provision-vehicle-trigger"
            onClick={onOpenProvisionModal}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-container text-on-primary font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            Provision Vehicle
          </button>
        </div>
      </div>

      {/* Bento-style Stats Cards (Interactive deck) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Avg Fleet SOC */}
        <button
          id="stat-card-soc"
          onClick={() => {
            setStatusFilter('All');
            setHealthFilter('All');
            setSortBy('soc');
            setSortOrder('asc'); // see low SOC first
          }}
          className="bg-surface-container-low/60 hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 text-left transition-all hover:shadow-md cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 bg-primary/10 text-primary rounded-xl group-hover:scale-105 transition-transform">
              <Battery className="w-5 h-5 fill-primary/10" />
            </div>
            <span className="text-xs font-bold text-secondary">{stats.avgFleetSocChange}</span>
          </div>
          <p className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-wider">Avg Fleet SOC</p>
          <p className="text-2xl font-black mt-1 text-on-surface">{stats.avgFleetSoc.toFixed(1)}%</p>
        </button>

        {/* Card 2: Battery Health */}
        <button
          id="stat-card-health"
          onClick={() => {
            setHealthFilter(healthFilter === 'LowHealth' ? 'All' : 'LowHealth');
            setStatusFilter('All');
          }}
          className={`border rounded-2xl p-5 text-left transition-all hover:shadow-md cursor-pointer group ${
            healthFilter === 'LowHealth'
              ? 'bg-error-container/20 border-error/40'
              : 'bg-surface-container-low/60 hover:bg-surface-container-high border-outline-variant'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2 rounded-xl group-hover:scale-105 transition-transform ${
              healthFilter === 'LowHealth' ? 'bg-error/15 text-error' : 'bg-tertiary/10 text-tertiary'
            }`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            <span className={`text-xs font-bold ${healthFilter === 'LowHealth' ? 'text-error animate-pulse' : 'text-error'}`}>
              {healthFilter === 'LowHealth' ? 'Filtering alert units' : stats.batteryHealthScoreChange}
            </span>
          </div>
          <p className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-wider">Battery Health Score</p>
          <p className="text-2xl font-black mt-1 text-on-surface">{stats.batteryHealthScore.toFixed(1)}/100</p>
        </button>

        {/* Card 3: Distance Today */}
        <button
          id="stat-card-distance"
          onClick={() => {
            setStatusFilter('All');
            setHealthFilter('All');
            setSortBy('distance');
            setSortOrder('desc'); // see highest mileage first
          }}
          className="bg-surface-container-low/60 hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 text-left transition-all hover:shadow-md cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 bg-primary/10 text-primary rounded-xl group-hover:scale-105 transition-transform">
              <Map className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-on-surface-variant/60">Sorted by mileage</span>
          </div>
          <p className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-wider">Distance (Today)</p>
          <p className="text-2xl font-black mt-1 text-on-surface">{stats.distanceTodayTotal} km</p>
        </button>

        {/* Card 4: Charging Efficiency */}
        <button
          id="stat-card-efficiency"
          onClick={() => {
            setStatusFilter('Charging');
            setHealthFilter('All');
          }}
          className="bg-surface-container-low/60 hover:bg-surface-container-high border border-outline-variant rounded-2xl p-5 text-left transition-all hover:shadow-md cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="p-2 bg-secondary/10 text-secondary rounded-xl group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 fill-secondary/10" />
            </div>
            <span className="text-xs font-bold text-secondary">{stats.chargingEfficiencyChange}</span>
          </div>
          <p className="text-xs font-extrabold text-on-surface-variant/70 uppercase tracking-wider">Charging Efficiency</p>
          <p className="text-2xl font-black mt-1 text-on-surface">{stats.chargingEfficiency.toFixed(1)}%</p>
        </button>
      </div>

      {/* Main Roster Container Card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm overflow-hidden flex flex-col transition-all duration-300">
        {/* Table Roster Header Controls */}
        <div className="px-6 py-5 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <div>
            <h3 className="text-base font-bold text-on-surface">Active Vehicle Roster</h3>
            <p className="text-xs text-on-surface-variant/70 font-medium">Click on any vehicle row to view telemetry stream & charging strategies</p>
          </div>

          {/* Status Segmented Pill controls */}
          <div className="flex flex-wrap items-center gap-1.5 bg-surface-container-low p-1 rounded-xl w-fit border border-outline-variant/40">
            {(['All', 'Active', 'Charging', 'Maintenance', 'Idle'] as const).map((status) => (
              <button
                key={status}
                id={`filter-pill-${status.toLowerCase()}`}
                onClick={() => handleStatusFilterChange(status)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  statusFilter === status
                    ? 'bg-white text-primary shadow-sm font-extrabold scale-[1.02]'
                    : 'text-on-surface-variant/80 hover:text-on-surface hover:bg-white/45'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Table layout */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/75 border-b border-outline-variant/60">
                <th 
                  onClick={() => handleSort('id')}
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Vehicle ID
                    {sortBy === 'id' && (
                      <span className="text-[10px]">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </th>
                <th 
                  onClick={() => handleSort('soc')}
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    SOC (%)
                    {sortBy === 'soc' && (
                      <span className="text-[10px]">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </th>
                <th 
                  onClick={() => handleSort('health')}
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Battery Health (%)
                    {sortBy === 'health' && (
                      <span className="text-[10px]">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant select-none">
                  Est. Remaining Life
                </th>
                <th 
                  onClick={() => handleSort('distance')}
                  className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant cursor-pointer hover:text-primary transition-colors select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Distance Today
                    {sortBy === 'distance' && (
                      <span className="text-[10px]">{sortOrder === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant select-none">
                  Payload
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant select-none">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant select-none text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {paginatedVehicles.length > 0 ? (
                paginatedVehicles.map((vehicle) => {
                  const isSelected = selectedVehicleId === vehicle.id;
                  
                  // Progress bar color based on SOC value
                  const socBarColor = vehicle.soc >= 60 
                    ? 'bg-secondary' 
                    : vehicle.soc >= 20 
                      ? 'bg-tertiary' 
                      : 'bg-error';

                  return (
                    <tr
                      key={vehicle.id}
                      id={`vehicle-row-${vehicle.id}`}
                      onClick={() => onSelectVehicle(vehicle)}
                      className={`hover:bg-surface-container-high/50 transition-colors cursor-pointer select-none ${
                        isSelected 
                          ? 'bg-primary-container/10 border-l-4 border-l-primary' 
                          : ''
                      }`}
                    >
                      {/* ID */}
                      <td className="px-6 py-4 font-bold text-primary text-sm whitespace-nowrap">
                        {vehicle.id}
                        <span className="block text-[10px] font-medium text-on-surface-variant/60 font-sans mt-0.5">
                          {vehicle.model.split(' ')[0]}
                        </span>
                      </td>

                      {/* SOC Progress */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <div className="w-16 h-2 bg-outline-variant/30 rounded-full overflow-hidden shrink-0">
                            <div 
                              className={`h-full transition-all duration-500 ${socBarColor}`} 
                              style={{ width: `${vehicle.soc}%` }}
                            />
                          </div>
                          <span className="text-xs font-extrabold text-on-surface">{vehicle.soc}%</span>
                        </div>
                      </td>

                      {/* Battery Health */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-xs font-bold ${
                          vehicle.batteryHealth < 80 ? 'text-error font-extrabold' : 'text-on-surface-variant'
                        }`}>
                          {vehicle.batteryHealth.toFixed(1)}%
                        </span>
                      </td>

                      {/* Est Remaining Life */}
                      <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant whitespace-nowrap">
                        {vehicle.estRemainingLife}
                      </td>

                      {/* Distance Today */}
                      <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant whitespace-nowrap">
                        {vehicle.distanceToday} km
                      </td>

                      {/* Payload */}
                      <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant whitespace-nowrap">
                        {vehicle.payload} Tons
                      </td>

                      {/* Status badge */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {vehicle.status === 'Active' && (
                          <span className="px-2.5 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-[11px] font-extrabold flex items-center gap-1.5 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> 
                            Active
                          </span>
                        )}
                        {vehicle.status === 'Charging' && (
                          <span className="px-2.5 py-1 rounded-full bg-primary-container/15 text-primary text-[11px] font-extrabold flex items-center gap-1.5 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span> 
                            Charging
                          </span>
                        )}
                        {vehicle.status === 'Maintenance' && (
                          <span className="px-2.5 py-1 rounded-full bg-error-container/40 text-error text-[11px] font-extrabold flex items-center gap-1.5 w-fit animate-pulse-slow">
                            <span className="w-1.5 h-1.5 rounded-full bg-error"></span> 
                            Maintenance
                          </span>
                        )}
                        {vehicle.status === 'Idle' && (
                          <span className="px-2.5 py-1 rounded-full bg-outline-variant/30 text-on-surface-variant text-[11px] font-extrabold flex items-center gap-1.5 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-outline"></span> 
                            Idle
                          </span>
                        )}
                      </td>

                      {/* Inspect Trigger */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <button 
                          className="text-xs font-bold text-primary hover:underline hover:text-primary-container transition-colors cursor-pointer"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-xs font-semibold text-on-surface-variant/60">
                    No vehicles found matching the active search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Roster Pagination Controls */}
        <div className="px-6 py-4 border-t border-outline-variant/60 flex justify-between items-center bg-white">
          <p className="text-xs font-semibold text-on-surface-variant">
            Showing {(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} vehicles
          </p>
          <div className="flex gap-2">
            <button 
              id="btn-prev-page"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-1 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors disabled:opacity-40 text-on-surface-variant cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              id="btn-next-page"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-1 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors disabled:opacity-40 text-on-surface-variant cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
