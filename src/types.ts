export type VehicleStatus = 'Active' | 'Charging' | 'Maintenance' | 'Idle';

export interface Vehicle {
  id: string;
  model: string;
  vin: string;
  soc: number; // 0 to 100
  batteryHealth: number; // 0 to 100
  estRemainingLife: string; // e.g. "6.2 Years"
  distanceToday: number; // km
  payload: number; // Tons
  status: VehicleStatus;
  chargeCycles: number;
  predictedMaintenance: string;
  tempTrend: number[]; // 24h temperature data points
  tempStatus: string; // e.g. "Normal (32°C)"
  efficiencyRating: number; // percentage
  batteryCondition: string; // e.g. "OPTIMAL PERFORMANCE"
  chargerStrategy: string;
}

export interface FleetStats {
  avgFleetSoc: number;
  avgFleetSocChange: string;
  batteryHealthScore: number;
  batteryHealthScoreChange: string;
  distanceTodayTotal: number;
  distanceTodayChange: string;
  chargingEfficiency: number;
  chargingEfficiencyChange: string;
}

export type TabType =
  | 'Dashboard'
  | 'Fleet Intelligence'
  | 'Procurement Advisor'
  | 'Charging Network'
  | 'Supply Chain'
  | 'Damage Reports'
  | 'Analytics'
  | 'Notifications'
  | 'Settings';

export interface DamageReport {
  id: string;
  vehicleId: string;
  reporter: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  date: string;
  status: 'Reported' | 'In Progress' | 'Resolved';
}

export interface ChargerStation {
  id: string;
  name: string;
  location: string;
  type: 'DC Fast' | 'Level 2' | 'Supercharger';
  status: 'Available' | 'Occupied' | 'Offline';
  powerkW: number;
  occupiedBy?: string;
}
