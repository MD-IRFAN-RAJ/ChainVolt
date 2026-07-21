import { useState, FormEvent } from 'react';
import { X, Plus, Info } from 'lucide-react';
import { Vehicle, VehicleStatus } from '../types';

interface ProvisionModalProps {
  onClose: () => void;
  onProvision: (vehicle: Vehicle) => void;
}

export default function ProvisionModal({ onClose, onProvision }: ProvisionModalProps) {
  const [id, setId] = useState('');
  const [model, setModel] = useState('Tesla Semi v2.1');
  const [status, setStatus] = useState<VehicleStatus>('Active');
  const [soc, setSoc] = useState(100);
  const [batteryHealth, setBatteryHealth] = useState(100);
  const [payload, setPayload] = useState(1.5);
  const [error, setError] = useState('');

  const models = [
    'Tesla Semi v2.1',
    'Rivian EDV 500',
    'Volvo VNR Electric',
    'Freightliner eCascadia',
    'BYD T9 Heavy Duty',
    'Nikola Tre BEV'
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!id.trim()) {
      setError('Vehicle ID is required.');
      return;
    }

    if (!id.toUpperCase().startsWith('EV-') || id.length < 5) {
      setError('Vehicle ID must follow the pattern: EV-XXX (e.g., EV-501)');
      return;
    }

    // Generate random VIN for consistency
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let randomVin = '1VJ3E1EA1JF';
    for (let i = 0; i < 6; i++) {
      randomVin += numbers[Math.floor(Math.random() * 10)];
    }

    const newVehicle: Vehicle = {
      id: id.toUpperCase().trim(),
      model,
      vin: randomVin,
      soc: Math.max(0, Math.min(100, soc)),
      batteryHealth: Math.max(0, Math.min(100, batteryHealth)),
      estRemainingLife: `${(8.5 - (100 - batteryHealth) * 0.15).toFixed(1)} Years`,
      distanceToday: 0,
      payload: Math.max(0, payload),
      status,
      chargeCycles: Math.round((100 - batteryHealth) * 6),
      predictedMaintenance: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      tempTrend: [22, 23, 24, 25, 24, 26, 28, 29, 29, 28, 27, 26],
      tempStatus: 'Normal (29°C)',
      efficiencyRating: Math.round(75 + Math.random() * 20),
      batteryCondition: batteryHealth >= 90 ? 'OPTIMAL PERFORMANCE' : 'GOOD CONDITION',
      chargerStrategy: 'Standard fleet charging profile applied. Smart charging active during peak-off cycles.'
    };

    onProvision(newVehicle);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      {/* Modal Dialog Card */}
      <div 
        id="provision-modal-card"
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-outline-variant overflow-hidden flex flex-col transform transition-all duration-300 animate-in fade-in zoom-in-95"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Plus className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-on-surface">Provision Fleet Vehicle</h3>
          </div>
          <button 
            id="btn-close-provision-modal"
            onClick={onClose}
            className="p-1.5 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1">
          {error && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-xl flex items-center gap-2 text-xs font-bold text-error">
              <Info className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Vehicle ID */}
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Vehicle Roster ID
            </label>
            <input
              type="text"
              placeholder="e.g. EV-501"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all uppercase"
            />
            <p className="text-[10px] text-on-surface-variant/70 leading-normal font-medium">
              Must match the standard fleet naming convention starting with EV-.
            </p>
          </div>

          {/* Model Selection */}
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Vehicle Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            >
              {models.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Grid for SOC & Battery Health */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Starting SOC (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={soc}
                onChange={(e) => setSoc(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Battery Health (%)
              </label>
              <input
                type="number"
                min="50"
                max="100"
                value={batteryHealth}
                onChange={(e) => setBatteryHealth(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>
          </div>

          {/* Grid for Payload & Starting Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Payload (Tons)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={payload}
                onChange={(e) => setPayload(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Roster Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as VehicleStatus)}
                className="w-full px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              >
                <option value="Active">Active</option>
                <option value="Idle">Idle</option>
                <option value="Charging">Charging</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex gap-3 border-t border-outline-variant">
            <button
              id="btn-provision-cancel"
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-outline-variant hover:bg-surface-container rounded-xl text-xs font-bold text-on-surface transition-all"
            >
              Cancel
            </button>
            <button
              id="btn-provision-submit"
              type="submit"
              className="flex-1 py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl text-xs font-bold transition-all shadow-md"
            >
              Add to Fleet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
