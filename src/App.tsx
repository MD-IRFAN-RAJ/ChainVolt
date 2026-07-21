import { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Info, 
  AlertOctagon, 
  RefreshCcw, 
  X,
  Plus
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import VehicleDrawer from './components/VehicleDrawer';
import ProvisionModal from './components/ProvisionModal';
import FleetIntelligenceTab from './components/FleetIntelligenceTab';
import DashboardTab from './components/DashboardTab';
import ChargingNetworkTab from './components/ChargingNetworkTab';
import DamageReportsTab from './components/DamageReportsTab';
import { 
  ProcurementAdvisorTab, 
  SupplyChainTab, 
  AnalyticsTab, 
  NotificationsTab, 
  SettingsTab 
} from './components/OtherTabs';

import { Vehicle, FleetStats, ChargerStation, DamageReport, TabType } from './types';
import { 
  INITIAL_VEHICLES, 
  INITIAL_STATS, 
  INITIAL_CHARGERS, 
  INITIAL_REPORTS 
} from './data';

export default function App() {
  // --- Persistent States from LocalStorage ---
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('ev_fleet_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [stats, setStats] = useState<FleetStats>(() => {
    const saved = localStorage.getItem('ev_fleet_stats');
    return saved ? JSON.parse(saved) : INITIAL_STATS;
  });

  const [chargers, setChargers] = useState<ChargerStation[]>(() => {
    const saved = localStorage.getItem('ev_fleet_chargers');
    return saved ? JSON.parse(saved) : INITIAL_CHARGERS;
  });

  const [reports, setReports] = useState<DamageReport[]>(() => {
    const saved = localStorage.getItem('ev_fleet_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  // --- UI States ---
  const [currentTab, setCurrentTab] = useState<TabType>('Fleet Intelligence');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [showProvisionModal, setShowProvisionModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBottomDiagnostics, setShowBottomDiagnostics] = useState(true);

  // --- Sync with LocalStorage on State Alterations ---
  useEffect(() => {
    localStorage.setItem('ev_fleet_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('ev_fleet_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('ev_fleet_chargers', JSON.stringify(chargers));
  }, [chargers]);

  useEffect(() => {
    localStorage.setItem('ev_fleet_reports', JSON.stringify(reports));
  }, [reports]);

  // --- Dynamic calculations ---
  const unreadNotificationsCount = reports.filter(r => r.status === 'Reported').length;

  // Find active selected vehicle safely
  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId) || null;

  // --- Toast helper ---
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // --- Handler: Provision New Vehicle ---
  const handleProvisionVehicle = (newVehicle: Vehicle) => {
    // Avoid collisions
    if (vehicles.some(v => v.id === newVehicle.id)) {
      triggerToast(`Error: A vehicle with ID ${newVehicle.id} already exists in the roster.`);
      return;
    }

    setVehicles(prev => [newVehicle, ...prev]);
    
    // Update stats counts
    setStats(prev => {
      const newTotal = vehicles.length + 1;
      const totalSoc = vehicles.reduce((sum, v) => sum + v.soc, 0) + newVehicle.soc;
      return {
        ...prev,
        avgFleetSoc: totalSoc / newTotal
      };
    });

    triggerToast(`Vehicle ${newVehicle.id} was successfully provisioned & deployed to the fleet!`);
  };

  // --- Handler: Recall Vehicle to Hub ---
  const handleRecallVehicle = (id: string) => {
    setVehicles(prev => prev.map(v => {
      if (v.id === id) {
        return { 
          ...v, 
          status: 'Maintenance',
          predictedMaintenance: 'Immediate required (recalled)'
        };
      }
      return v;
    }));

    // Log a security / maintenance incident automatiquement
    const newReport: DamageReport = {
      id: `REP-${Math.round(1000 + Math.random() * 9000)}`,
      vehicleId: id,
      reporter: 'Hub Dispatcher (Alex Rivera)',
      severity: 'High',
      description: `Emergency recall command triggered. Vehicle directed to main depot diagnostics bay immediately.`,
      date: new Date().toISOString().split('T')[0],
      status: 'Reported'
    };
    setReports(prev => [newReport, ...prev]);

    triggerToast(`Recall command dispatched to ${id}. Status changed to Maintenance.`);
  };

  // --- Handler: Apply Strategy Update ---
  const handleApplyStrategy = (id: string, message: string) => {
    triggerToast(message);
    
    // Slight tweak inside the vehicle to reflect update
    setVehicles(prev => prev.map(v => {
      if (v.id === id) {
        return {
          ...v,
          chargerStrategy: `UPDATED: Charging limit scheduled based on current operational grid requirements.`
        };
      }
      return v;
    }));
  };

  // --- Handler: Connect EV to Charger ---
  const handlePlugVehicle = (vehicleId: string, chargerId: string) => {
    setVehicles(prev => prev.map(v => {
      if (v.id === vehicleId) {
        return { ...v, status: 'Charging' };
      }
      return v;
    }));

    setChargers(prev => prev.map(c => {
      if (c.id === chargerId) {
        return { ...c, status: 'Occupied', occupiedBy: vehicleId };
      }
      return c;
    }));

    triggerToast(`Vehicle ${vehicleId} successfully plugged into ${chargers.find(c => c.id === chargerId)?.name}.`);
  };

  // --- Handler: Disconnect EV from Charger ---
  const handleUnplugVehicle = (chargerId: string) => {
    const charger = chargers.find(c => c.id === chargerId);
    if (!charger || !charger.occupiedBy) return;

    const vehicleId = charger.occupiedBy;

    setVehicles(prev => prev.map(v => {
      if (v.id === vehicleId) {
        // High battery = ready for active routes, otherwise Idle
        return { ...v, status: v.soc >= 80 ? 'Active' : 'Idle' };
      }
      return v;
    }));

    setChargers(prev => prev.map(c => {
      if (c.id === chargerId) {
        return { ...c, status: 'Available', occupiedBy: undefined };
      }
      return c;
    }));

    triggerToast(`Vehicle ${vehicleId} disconnected from charging bay.`);
  };

  // --- Handler: Resolve Incident Report ---
  const handleResolveReport = (id: string) => {
    setReports(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, status: 'Resolved' };
      }
      return r;
    }));
    triggerToast(`Safety incident ${id} marked as resolved.`);
  };

  const handleAddDamageReport = (newReport: DamageReport) => {
    setReports(prev => [newReport, ...prev]);
    triggerToast(`Incident ${newReport.id} logged for ${newReport.vehicleId}.`);
  };

  // --- Live Telemetry Simulation Engine ---
  const handleSimulateTelemetry = () => {
    setVehicles(prev => prev.map(vehicle => {
      if (vehicle.status === 'Active') {
        // SOC slightly drops, mileage rises
        const socDrop = Math.random() > 0.65 ? 1 : 0;
        const newSoc = Math.max(5, vehicle.soc - socDrop);
        const distanceChange = Math.random() > 0.45 ? 1 : 0;
        const newDistance = vehicle.distanceToday + distanceChange;
        
        // Random slight temperature fluctuation
        const currentTemp = Number(vehicle.tempStatus.match(/\d+/)?.[0] || '30');
        const tempChange = Math.round((Math.random() - 0.5) * 2);
        const nextTemp = Math.max(15, Math.min(55, currentTemp + tempChange));
        const newTempTrend = [...vehicle.tempTrend.slice(1), nextTemp];
        const newTempStatus = nextTemp >= 44 
          ? `High (${nextTemp}°C)` 
          : nextTemp >= 38 
            ? `Warm (${nextTemp}°C)` 
            : `Normal (${nextTemp}°C)`;

        return {
          ...vehicle,
          soc: newSoc,
          distanceToday: newDistance,
          tempTrend: newTempTrend,
          tempStatus: newTempStatus
        };
      } else if (vehicle.status === 'Charging') {
        // SOC rises
        const socRise = Math.random() > 0.5 ? 1 : 0;
        const newSoc = Math.min(100, vehicle.soc + socRise);
        
        const currentTemp = Number(vehicle.tempStatus.match(/\d+/)?.[0] || '32');
        const tempChange = Math.round((Math.random() - 0.5) * 2);
        const nextTemp = Math.max(20, Math.min(55, currentTemp + tempChange));
        const newTempTrend = [...vehicle.tempTrend.slice(1), nextTemp];
        const newTempStatus = nextTemp >= 44 
          ? `High (${nextTemp}°C)` 
          : nextTemp >= 38 
            ? `Warm (${nextTemp}°C)` 
            : `Normal (${nextTemp}°C)`;

        return {
          ...vehicle,
          soc: newSoc,
          tempTrend: newTempTrend,
          tempStatus: newTempStatus
        };
      }
      return vehicle;
    }));

    // Recompute total daily distance & avg soc from list
    setStats(prev => {
      const activeList = vehicles;
      const totalSoc = activeList.reduce((sum, v) => sum + v.soc, 0);
      const totalDistance = activeList.reduce((sum, v) => sum + v.distanceToday, 0);
      return {
        ...prev,
        avgFleetSoc: totalSoc / (activeList.length || 1),
        distanceTodayTotal: totalDistance
      };
    });

    triggerToast("Live operational telemetry registers updated.");
  };

  // --- Filtering vehicles for Search ---
  const filteredVehicles = vehicles.filter((v) => {
    const q = searchQuery.toLowerCase().trim();
    return v.id.toLowerCase().includes(q) || v.model.toLowerCase().includes(q);
  });

  return (
    <div className="flex min-h-screen bg-background text-on-surface font-sans">
      {/* 1. Left Navigation Drawer */}
      <Sidebar 
        currentTab={currentTab} 
        onTabChange={(tab) => {
          setCurrentTab(tab);
          // Auto close drawer when tab changes
          setSelectedVehicleId(null);
        }}
        unreadNotifications={unreadNotificationsCount}
      />

      {/* 2. Main workspace area */}
      <div className="ml-64 flex-1 min-h-screen flex flex-col relative">
        {/* Top Header navbar */}
        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          unreadNotifications={unreadNotificationsCount}
          onNotificationClick={() => setCurrentTab('Notifications')}
        />

        {/* Dynamic page contents based on active tab state */}
        <main className="mt-16 p-8 flex-1 flex flex-col pb-24">
          {currentTab === 'Fleet Intelligence' && (
            <FleetIntelligenceTab 
              vehicles={filteredVehicles}
              stats={stats}
              selectedVehicleId={selectedVehicleId}
              onSelectVehicle={(v) => {
                setSelectedVehicleId(selectedVehicleId === v.id ? null : v.id);
              }}
              onOpenProvisionModal={() => setShowProvisionModal(true)}
              onSimulateTelemetry={handleSimulateTelemetry}
            />
          )}

          {currentTab === 'Dashboard' && (
            <DashboardTab 
              vehicles={vehicles}
              stats={stats}
              onNavigateToTab={(tab) => setCurrentTab(tab)}
            />
          )}

          {currentTab === 'Charging Network' && (
            <ChargingNetworkTab 
              vehicles={vehicles}
              chargers={chargers}
              onPlugVehicle={handlePlugVehicle}
              onUnplugVehicle={handleUnplugVehicle}
            />
          )}

          {currentTab === 'Damage Reports' && (
            <DamageReportsTab 
              vehicles={vehicles}
              reports={reports}
              onAddReport={handleAddDamageReport}
              onResolveReport={handleResolveReport}
            />
          )}

          {currentTab === 'Procurement Advisor' && <ProcurementAdvisorTab />}
          {currentTab === 'Supply Chain' && <SupplyChainTab />}
          {currentTab === 'Analytics' && <AnalyticsTab />}
          {currentTab === 'Notifications' && <NotificationsTab />}
          {currentTab === 'Settings' && <SettingsTab />}
        </main>
      </div>

      {/* 3. Detailed Side Drawer (slides over the right side) */}
      {selectedVehicle && (
        <VehicleDrawer 
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicleId(null)}
          onRecall={handleRecallVehicle}
          onApplyStrategy={handleApplyStrategy}
        />
      )}

      {/* 4. Provision Vehicle Modal */}
      {showProvisionModal && (
        <ProvisionModal 
          onClose={() => setShowProvisionModal(false)}
          onProvision={handleProvisionVehicle}
        />
      )}

      {/* 5. Custom Slide-up Floating Success/Action Toast Notification */}
      {toastMessage && (
        <div 
          id="system-toast-container"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-6 py-3.5 rounded-full flex items-center gap-3.5 shadow-2xl border border-outline-variant/30 z-[100] animate-in slide-in-from-bottom-5 duration-200"
        >
          <CheckCircle2 className="w-5 h-5 text-secondary-fixed" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* 6. Static / Closable Bottom System Diagnostics Indicator bar (Matches Mockup) */}
      {showBottomDiagnostics && (
        <div 
          id="bottom-diagnostics-bar"
          className="fixed bottom-6 left-[calc(16rem+2rem)] right-8 pointer-events-none flex justify-center z-40 animate-in slide-in-from-bottom-10"
        >
          <div className="bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-full flex items-center justify-between gap-6 shadow-xl pointer-events-auto border border-outline-variant/30">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-fixed opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary-fixed"></span>
              </span>
              <span className="text-xs font-bold">
                System wide diagnostics: All {vehicles.length} fleet units are registered and critical systems are nominal.
              </span>
            </div>
            <button 
              id="btn-dismiss-diagnostics"
              onClick={() => setShowBottomDiagnostics(false)}
              className="text-primary-fixed-dim hover:text-white text-[10px] font-black uppercase tracking-wider hover:underline transition-colors cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
