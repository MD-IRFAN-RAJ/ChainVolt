import { useState, FormEvent } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Plus, 
  X, 
  User, 
  Clock, 
  HeartHandshake,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { Vehicle, DamageReport } from '../types';

interface DamageReportsTabProps {
  vehicles: Vehicle[];
  reports: DamageReport[];
  onAddReport: (report: DamageReport) => void;
  onResolveReport: (id: string) => void;
}

export default function DamageReportsTab({
  vehicles,
  reports,
  onAddReport,
  onResolveReport,
}: DamageReportsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [vehicleId, setVehicleId] = useState('');
  const [reporter, setReporter] = useState('');
  const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!vehicleId || !reporter.trim() || !description.trim()) return;

    const newReport: DamageReport = {
      id: `REP-${Math.round(1000 + Math.random() * 9000)}`,
      vehicleId,
      reporter,
      severity,
      description,
      date: new Date().toISOString().split('T')[0],
      status: 'Reported',
    };

    onAddReport(newReport);
    setVehicleId('');
    setReporter('');
    setSeverity('Medium');
    setDescription('');
    setShowForm(false);
  };

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case 'Critical':
        return 'bg-error-container/40 text-error animate-pulse';
      case 'High':
        return 'bg-error/10 text-error';
      case 'Medium':
        return 'bg-tertiary/15 text-tertiary';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">Safety & Incident Registry</h2>
          <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
            Log, track, and resolve system anomalies, minor structural damage, or critical electrical cells warnings.
          </p>
        </div>

        <button
          id="btn-log-damage-trigger"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-container text-on-primary font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Log Safety Hazard
        </button>
      </div>

      {/* Safety Report Form panel */}
      {showForm && (
        <form 
          onSubmit={handleSubmit}
          className="bg-white border border-outline-variant p-6 rounded-2xl space-y-4 shadow-md animate-in slide-in-from-top-4 duration-200"
        >
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
              <AlertTriangle className="w-4.5 h-4.5 text-error" />
              Log Safety Incident Report
            </h3>
            <button 
              type="button" 
              onClick={() => setShowForm(false)}
              className="text-xs text-on-surface-variant hover:underline cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Target EV Vehicle</label>
              <select 
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Select Vehicle --</option>
                {vehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.id} ({v.model})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Reporter Name</label>
              <input 
                type="text"
                placeholder="e.g. Driver Alex Rivera"
                value={reporter}
                onChange={(e) => setReporter(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Incident Severity</label>
              <select 
                value={severity}
                onChange={(e) => setSeverity(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="Low">Low (Diagnostics / Cosmetic)</option>
                <option value="Medium">Medium (General Squeak / Sensors)</option>
                <option value="High">High (Charge Failure / Degradation)</option>
                <option value="Critical">Critical (Thermal Runaway / Brake Fail)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Detailed Description</label>
            <textarea 
              rows={3}
              placeholder="Provide a thorough diagnostic or physical breakdown of the damage or safety alert..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2.5 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-xl shadow transition-all cursor-pointer"
          >
            Submit Incident Logs
          </button>
        </form>
      )}

      {/* Reports List */}
      <div className="bg-white border border-outline-variant rounded-2xl shadow-xs overflow-hidden">
        <div className="px-6 py-5 border-b border-outline-variant bg-white">
          <h3 className="text-base font-bold text-on-surface">Active Safety Registers</h3>
          <p className="text-xs text-on-surface-variant/70 font-medium">Logged reports currently awaiting depot supervisor review or technical assignment.</p>
        </div>

        <div className="divide-y divide-outline-variant">
          {reports.map((report) => {
            const isResolved = report.status === 'Resolved';
            
            return (
              <div 
                key={report.id}
                className={`p-6 hover:bg-surface-container-low/35 transition-colors ${
                  isResolved ? 'opacity-65' : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  {/* Left block */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-black text-primary font-mono">{report.vehicleId}</span>
                      <span className="text-xs text-on-surface-variant/60 font-medium">•</span>
                      <span className="text-xs font-semibold text-on-surface-variant font-mono">{report.id}</span>
                      <span className="text-xs text-on-surface-variant/60 font-medium">•</span>
                      <span className="text-xs font-medium text-on-surface-variant/70">{report.date}</span>
                      <span className="text-xs text-on-surface-variant/60 font-medium">•</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getSeverityBadge(report.severity)}`}>
                        {report.severity} Severity
                      </span>
                    </div>

                    <p className="text-xs text-on-surface font-medium leading-relaxed">
                      {report.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-[10px] text-on-surface-variant/70 font-semibold">
                      <User className="w-3.5 h-3.5" />
                      <span>Reporter: {report.reporter}</span>
                    </div>
                  </div>

                  {/* Right block: Action status */}
                  <div className="shrink-0 flex items-center gap-3">
                    {isResolved ? (
                      <span className="px-3 py-1 rounded-full bg-secondary-container/40 text-on-secondary-container text-xs font-extrabold flex items-center gap-1.5 w-fit">
                        <CheckCircle2 className="w-4 h-4 text-secondary" />
                        Resolved Safety
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-error-container/30 text-error text-xs font-extrabold flex items-center gap-1.5 w-fit">
                          <Clock className="w-4 h-4 animate-pulse" />
                          {report.status}
                        </span>
                        
                        <button
                          id={`btn-resolve-report-${report.id}`}
                          onClick={() => onResolveReport(report.id)}
                          className="p-1.5 hover:bg-secondary/15 border border-secondary/20 hover:text-secondary text-on-surface-variant rounded-xl transition-all cursor-pointer"
                          title="Mark incident as resolved"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {reports.length === 0 && (
            <div className="p-12 text-center text-xs font-semibold text-on-surface-variant/60">
              No safety hazard reports found. Perfect fleet health scores logged!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
