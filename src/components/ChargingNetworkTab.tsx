import { useState, FormEvent } from 'react';
import { 
  Zap, 
  BatteryCharging, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Plug, 
  PowerOff,
  User,
  Info
} from 'lucide-react';
import { Vehicle, ChargerStation } from '../types';

interface ChargingNetworkTabProps {
  vehicles: Vehicle[];
  chargers: ChargerStation[];
  onPlugVehicle: (vehicleId: string, chargerId: string) => void;
  onUnplugVehicle: (chargerId: string) => void;
}

export default function ChargingNetworkTab({
  vehicles,
  chargers,
  onPlugVehicle,
  onUnplugVehicle,
}: ChargingNetworkTabProps) {
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [selectedChargerId, setSelectedChargerId] = useState('');
  const [showPlugForm, setShowPlugForm] = useState(false);

  // Filter idle vehicles which can be plugged in
  const idleVehicles = vehicles.filter(v => v.status === 'Idle');
  // Filter available chargers
  const availableChargers = chargers.filter(c => c.status === 'Available');

  const handlePlugSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedVehicleId || !selectedChargerId) return;

    onPlugVehicle(selectedVehicleId, selectedChargerId);
    setSelectedVehicleId('');
    setSelectedChargerId('');
    setShowPlugForm(false);
  };

  // Peak power calculation based on charger occupancy
  const totalPowerAvailable = chargers.reduce((sum, c) => sum + c.powerkW, 0);
  const activeDraw = chargers
    .filter(c => c.status === 'Occupied')
    .reduce((sum, c) => sum + c.powerkW, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Charging Network Grid</h2>
          <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
            Depot power grid telemetry, active vehicle charging sessions, and charger maintenance registers.
          </p>
        </div>

        <button
          id="btn-trigger-plug-simulation"
          onClick={() => setShowPlugForm(!showPlugForm)}
          disabled={idleVehicles.length === 0 || availableChargers.length === 0}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-container disabled:bg-outline/20 disabled:text-on-surface-variant/50 text-on-primary font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer select-none"
        >
          <Plug className="w-4 h-4" />
          Connect EV to Charger
        </button>
      </div>

      {/* Grid Load Telemetry Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider">Depot Active Draw</p>
            <p className="text-2xl font-black text-primary mt-1">{activeDraw} kW</p>
          </div>
          <Zap className="w-8 h-8 text-primary opacity-30" />
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider">Depot Safe Capacity</p>
            <p className="text-2xl font-black text-on-surface mt-1">{totalPowerAvailable} kW</p>
          </div>
          <CheckCircle2 className="w-8 h-8 text-secondary opacity-30" />
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider">Available Bays</p>
            <p className="text-2xl font-black text-secondary mt-1">
              {availableChargers.length} / {chargers.length}
            </p>
          </div>
          <BatteryCharging className="w-8 h-8 text-secondary opacity-30" />
        </div>
      </div>

      {/* Interactive Simulation Drawer / Segment */}
      {showPlugForm && (
        <form 
          onSubmit={handlePlugSubmit}
          className="bg-primary-container/10 border border-primary/20 p-5 rounded-2xl space-y-4 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Plug className="w-4.5 h-4.5" />
              Simulate Charger Connection
            </h3>
            <button 
              type="button" 
              onClick={() => setShowPlugForm(false)}
              className="text-xs text-on-surface-variant hover:underline cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Select Idle Vehicle</label>
              <select 
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Choose Idle EV --</option>
                {idleVehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.id} ({v.model} - SOC {v.soc}%)</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Select Available Charger Bay</label>
              <select 
                value={selectedChargerId}
                onChange={(e) => setSelectedChargerId(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Choose Open Bay --</option>
                {availableChargers.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.type} - {c.powerkW}kW)</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-xl shadow transition-all cursor-pointer"
          >
            Connect & Begin Charging
          </button>
        </form>
      )}

      {/* Charging Stations List */}
      <div className="bg-white border border-outline-variant rounded-2xl shadow-xs overflow-hidden">
        <div className="px-6 py-5 border-b border-outline-variant bg-white">
          <h3 className="text-base font-bold text-on-surface">Depot Charger Registry</h3>
          <p className="text-xs text-on-surface-variant/70 font-medium">Real-time occupancy status of individual logistics depot fast charging bays.</p>
        </div>

        <div className="divide-y divide-outline-variant">
          {chargers.map((charger) => {
            const isOccupied = charger.status === 'Occupied';
            const isOffline = charger.status === 'Offline';
            
            return (
              <div 
                key={charger.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-6 gap-4 hover:bg-surface-container-low/30 transition-colors"
              >
                {/* Left Section: Charger Info */}
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-2xl ${
                    isOffline 
                      ? 'bg-outline-variant/30 text-on-surface-variant/50' 
                      : isOccupied 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-secondary/10 text-secondary'
                  }`}>
                    <BatteryCharging className={`w-6 h-6 ${isOccupied ? 'animate-pulse' : ''}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-on-surface">{charger.name}</h4>
                    <p className="text-xs text-on-surface-variant/70 mt-1 leading-relaxed">
                      {charger.location} • <span className="font-mono text-primary font-bold">{charger.powerkW} kW</span> capacity
                    </p>
                  </div>
                </div>

                {/* Middle: Occupancy details */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Status chip */}
                  {charger.status === 'Available' && (
                    <span className="px-3 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-extrabold flex items-center gap-1.5 w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> 
                      Available
                    </span>
                  )}
                  {charger.status === 'Occupied' && (
                    <span className="px-3 py-1 rounded-full bg-primary-container/15 text-primary text-xs font-extrabold flex items-center gap-1.5 w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span> 
                      Charging {charger.occupiedBy}
                    </span>
                  )}
                  {charger.status === 'Offline' && (
                    <span className="px-3 py-1 rounded-full bg-outline-variant/30 text-on-surface-variant/70 text-xs font-extrabold flex items-center gap-1.5 w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span> 
                      Offline Register
                    </span>
                  )}
                </div>

                {/* Right: Unplug actions */}
                <div className="sm:text-right">
                  {isOccupied && (
                    <button
                      id={`btn-unplug-${charger.id}`}
                      onClick={() => onUnplugVehicle(charger.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-error text-error text-xs font-bold rounded-xl hover:bg-error/5 transition-all cursor-pointer"
                    >
                      <PowerOff className="w-3.5 h-3.5" />
                      Disconnect EV
                    </button>
                  )}
                  {isOffline && (
                    <div className="flex items-center gap-1.5 text-xs text-on-surface-variant/70 font-semibold">
                      <AlertTriangle className="w-4 h-4 text-error" />
                      Grid Maintenance
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
