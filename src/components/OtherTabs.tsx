import { useState } from 'react';
import { 
  LineChart, 
  BarChart2, 
  Settings, 
  ShieldCheck, 
  Zap, 
  Truck, 
  Coins, 
  Warehouse, 
  Container, 
  BellRing,
  HelpCircle,
  Database,
  Sliders
} from 'lucide-react';

/* ============================================================================
   TAB: PROCUREMENT ADVISOR
   ============================================================================ */
export function ProcurementAdvisorTab() {
  const [dieselPrice, setDieselPrice] = useState(4.20);
  const [elecPrice, setElecPrice] = useState(0.12);
  const [milesPerDay, setMilesPerDay] = useState(250);

  // Math savings
  const dieselCostPerMile = 0.15 * dieselPrice; // ~6.5 mpg
  const elecCostPerMile = 1.2 * elecPrice; // ~1.2 kWh per mile
  const dailySavings = milesPerDay * (dieselCostPerMile - elecCostPerMile);
  const annualSavings = dailySavings * 260; // 5 days/week work year

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">Procurement Advisor</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          Smart procurement, EV vs. Diesel TCO (Total Cost of Ownership) comparison calculators, and asset purchase forecasting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost comparison calculator */}
        <div className="bg-white border border-outline-variant rounded-2xl p-6 space-y-5 shadow-xs">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-2 border-b border-outline-variant/30 pb-3">
            <Coins className="w-4.5 h-4.5 text-primary" />
            TCO Interactive Fuel & Power Savings Calculator
          </h3>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Diesel Cost (per gallon)
              </label>
              <input 
                type="number" 
                step="0.05"
                value={dieselPrice} 
                onChange={(e) => setDieselPrice(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Electricity Cost (per kWh)
              </label>
              <input 
                type="number" 
                step="0.01"
                value={elecPrice} 
                onChange={(e) => setElecPrice(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Avg. Daily Route Mileage (per semi)
              </label>
              <input 
                type="number" 
                value={milesPerDay} 
                onChange={(e) => setMilesPerDay(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none"
              />
            </div>
          </div>

          <div className="bg-primary/5 rounded-xl p-4 space-y-2 border border-primary/20">
            <div className="flex justify-between text-xs font-semibold text-on-surface">
              <span>Estimated Daily Savings (per truck):</span>
              <span className="text-secondary font-bold">${dailySavings.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-on-surface">
              <span>Estimated Annual Savings (per truck):</span>
              <span className="text-secondary font-black">${annualSavings.toLocaleString(undefined, {maximumFractionDigits: 0})} / year</span>
            </div>
          </div>
        </div>

        {/* Fleet Expansion recommendations */}
        <div className="bg-white border border-outline-variant rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-2 border-b border-outline-variant/30 pb-3">
            <Truck className="w-4.5 h-4.5 text-secondary" />
            Recommended Acquisitions
          </h3>

          <div className="space-y-3.5">
            <div className="p-4 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-all">
              <div className="flex justify-between">
                <span className="text-xs font-bold text-on-surface">Tesla Semi Heavy-Duty</span>
                <span className="text-xs font-bold text-secondary">98% Match</span>
              </div>
              <p className="text-[11px] text-on-surface-variant/75 mt-1">Best suited for regional haulage (&gt;300 mi routes). Low thermal degradation score logged.</p>
            </div>

            <div className="p-4 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low transition-all">
              <div className="flex justify-between">
                <span className="text-xs font-bold text-on-surface">Rivian EDV 500 Cargo</span>
                <span className="text-xs font-bold text-secondary">94% Match</span>
              </div>
              <p className="text-[11px] text-on-surface-variant/75 mt-1">Best suited for dense last-mile urban logistics. Highly responsive regenerative braking.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: SUPPLY CHAIN
   ============================================================================ */
export function SupplyChainTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">Supply Chain Registers</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          Battery critical minerals tracker, cobalt & lithium delivery status, and manufacturer warranties logistics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-outline-variant rounded-2xl p-5 shadow-xs space-y-3">
          <h4 className="text-xs font-extrabold text-on-surface-variant/80 uppercase tracking-wider">Lithium (Li-Fe PO4) Delivery</h4>
          <div className="flex justify-between items-center text-sm font-black">
            <span>Shipment #L-102</span>
            <span className="text-secondary">On-Time (Oceania)</span>
          </div>
          <div className="w-full bg-outline-variant/35 h-1.5 rounded-full overflow-hidden">
            <div className="bg-secondary h-full" style={{ width: '75%' }} />
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-2xl p-5 shadow-xs space-y-3">
          <h4 className="text-xs font-extrabold text-on-surface-variant/80 uppercase tracking-wider">Cobalt Free Cells (LFP)</h4>
          <div className="flex justify-between items-center text-sm font-black">
            <span>Battery Pack Gen 4</span>
            <span className="text-primary">In Transit</span>
          </div>
          <div className="w-full bg-outline-variant/35 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: '45%' }} />
          </div>
        </div>

        <div className="bg-white border border-outline-variant rounded-2xl p-5 shadow-xs space-y-3">
          <h4 className="text-xs font-extrabold text-on-surface-variant/80 uppercase tracking-wider">Depot Spare Tires inventory</h4>
          <div className="flex justify-between items-center text-sm font-black">
            <span>Heavy duty Michelin 22"</span>
            <span className="text-tertiary">Low Stock (12 units)</span>
          </div>
          <div className="w-full bg-outline-variant/35 h-1.5 rounded-full overflow-hidden">
            <div className="bg-tertiary h-full" style={{ width: '15%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: ANALYTICS
   ============================================================================ */
export function AnalyticsTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">Fleet Analytics</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          Predictive performance analytics, cell degradation curves, and fleet-wide efficiency distributions.
        </p>
      </div>

      <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-on-surface">Historical Battery Degradation Curve (12-Month)</h3>
        {/* Mock Line Chart */}
        <div className="h-44 flex items-end gap-1.5 border-b border-l border-outline-variant/65 p-2 font-mono text-[9px]">
          {/* Grid lines or simulated graph lines */}
          <div className="flex-1 text-center font-bold text-primary flex flex-col justify-end h-full">
            <div className="h-[98%] w-full bg-primary/20 rounded-t border-t border-primary" />
            <span className="mt-2 text-[9px]">Jan</span>
          </div>
          <div className="flex-1 text-center font-bold text-primary flex flex-col justify-end h-full">
            <div className="h-[96%] w-full bg-primary/25 rounded-t border-t border-primary" />
            <span className="mt-2 text-[9px]">Mar</span>
          </div>
          <div className="flex-1 text-center font-bold text-primary flex flex-col justify-end h-full">
            <div className="h-[95%] w-full bg-primary/30 rounded-t border-t border-primary" />
            <span className="mt-2 text-[9px]">Jun</span>
          </div>
          <div className="flex-1 text-center font-bold text-primary flex flex-col justify-end h-full">
            <div className="h-[94%] w-full bg-primary/35 rounded-t border-t border-primary" />
            <span className="mt-2 text-[9px]">Sep</span>
          </div>
          <div className="flex-1 text-center font-bold text-primary flex flex-col justify-end h-full">
            <div className="h-[92%] w-full bg-primary-container rounded-t border-t border-primary" />
            <span className="mt-2 text-[9px]">Dec</span>
          </div>
        </div>
        <p className="text-xs text-on-surface-variant/70 leading-normal font-semibold">
          *Overall fleet degradation averages 1.8% annually, well below our warranty ceiling of 3.2% per 100,000 km.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: NOTIFICATIONS
   ============================================================================ */
export function NotificationsTab() {
  const notifications = [
    { id: 1, type: 'Alert', text: 'EV-084 logged critical thermal alert (45°C) on battery Cell Bank 2.', date: 'Just now', unread: true },
    { id: 2, type: 'Grid', text: 'Depot Substation 4 load balancing optimization activated for Level 2 night charging.', date: '2 hours ago', unread: true },
    { id: 3, type: 'Maintenance', text: 'EV-204 scheduled predicted maintenance date is set for Oct 12, 2024.', date: '1 day ago', unread: false },
    { id: 4, type: 'System', text: 'Global Logistics Corp account subscription renewed successfully.', date: '3 days ago', unread: false },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">System Notifications</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          Active system notifications logs, thermal warning events, and dispatch alarms.
        </p>
      </div>

      <div className="bg-white border border-outline-variant rounded-2xl shadow-xs overflow-hidden divide-y divide-outline-variant/40">
        {notifications.map((notif) => (
          <div key={notif.id} className={`p-5 flex items-start gap-4 hover:bg-surface-container-low/30 transition-colors ${
            notif.unread ? 'bg-primary-container/5 border-l-4 border-l-primary' : ''
          }`}>
            <div className={`p-2 rounded-xl text-white ${notif.unread ? 'bg-primary' : 'bg-outline-variant/70'}`}>
              <BellRing className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-on-surface">{notif.type} Event</span>
                <span className="text-[10px] text-on-surface-variant/60 font-semibold">{notif.date}</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1">{notif.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   TAB: SETTINGS
   ============================================================================ */
export function SettingsTab() {
  const [useMetric, setUseMetric] = useState(true);
  const [smartBalance, setSmartBalance] = useState(true);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-primary">Settings & Preferences</h2>
        <p className="text-sm font-medium text-on-surface-variant/70 mt-1">
          Configure telemetry dimensions, smart-grid API authorization tokens, and platform dashboard rules.
        </p>
      </div>

      <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-on-surface border-b border-outline-variant/30 pb-3 flex items-center gap-2">
          <Settings className="w-4.5 h-4.5 text-primary" />
          General OS Preferences
        </h3>

        <div className="space-y-5">
          {/* Units */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-on-surface">Measurement Systems</p>
              <p className="text-[10px] text-on-surface-variant/70 mt-0.5">Toggle metric (km/Celsius) vs. imperial (mi/Fahrenheit) telemetry layouts.</p>
            </div>
            <button 
              onClick={() => setUseMetric(!useMetric)}
              className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                useMetric ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-outline-variant text-on-surface'
              }`}
            >
              {useMetric ? 'Metric (km/°C)' : 'Imperial (mi/°F)'}
            </button>
          </div>

          {/* Smart Balance */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-on-surface">Auto Smart Charging</p>
              <p className="text-[10px] text-on-surface-variant/70 mt-0.5">Enable auto peak grid current limiting across connected depot charging bays.</p>
            </div>
            <button 
              onClick={() => setSmartBalance(!smartBalance)}
              className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                smartBalance ? 'bg-secondary/15 border-secondary text-secondary' : 'bg-white border-outline-variant text-on-surface'
              }`}
            >
              {smartBalance ? 'Enabled (Active)' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
