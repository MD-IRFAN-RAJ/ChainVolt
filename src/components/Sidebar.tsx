import { 
  LayoutDashboard, 
  Truck, 
  ShoppingCart, 
  BatteryCharging, 
  Boxes, 
  AlertTriangle, 
  BarChart3, 
  Bell, 
  Settings,
  User
} from 'lucide-react';
import { TabType } from '../types';

interface SidebarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  unreadNotifications: number;
}

export default function Sidebar({ currentTab, onTabChange, unreadNotifications }: SidebarProps) {
  const menuItems = [
    { name: 'Dashboard' as TabType, icon: LayoutDashboard },
    { name: 'Fleet Intelligence' as TabType, icon: Truck },
    { name: 'Procurement Advisor' as TabType, icon: ShoppingCart },
    { name: 'Charging Network' as TabType, icon: BatteryCharging },
    { name: 'Supply Chain' as TabType, icon: Boxes },
    { name: 'Damage Reports' as TabType, icon: AlertTriangle },
    { name: 'Analytics' as TabType, icon: BarChart3 },
    { name: 'Notifications' as TabType, icon: Bell, badge: unreadNotifications },
    { name: 'Settings' as TabType, icon: Settings },
  ];

  return (
    <aside id="sidebar" className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant flex flex-col py-6 px-3 z-50">
      {/* Brand Header */}
      <div className="px-4 mb-8">
        <h1 className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
          <span>EV Intelligence OS</span>
        </h1>
        <p className="text-xs font-semibold text-on-surface-variant/70 mt-1 uppercase tracking-wider">
          Enterprise Fleet Management
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.name;
          return (
            <button
              key={item.name}
              id={`nav-tab-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onTabChange(item.name)}
              className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-150 rounded-xl group ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container font-bold scale-[0.98] shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-on-secondary-container' : 'text-on-surface-variant group-hover:text-on-surface'}`} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              
              {item.badge !== undefined && item.badge > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-error text-on-error rounded-full animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Account Profile Footer */}
      <div className="mt-auto px-4 py-4 flex items-center gap-3 border-t border-outline-variant">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-sm shadow-inner ring-2 ring-primary/10">
          HQ
        </div>
        <div className="overflow-hidden">
          <p className="text-sm font-semibold text-on-surface truncate">Global Logistics Corp</p>
          <p className="text-xs text-on-surface-variant/70 truncate font-medium">Premium Account</p>
        </div>
      </div>
    </aside>
  );
}
