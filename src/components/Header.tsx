import { Search, Bell, Building2, SlidersHorizontal } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  unreadNotifications: number;
  onNotificationClick: () => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  unreadNotifications,
  onNotificationClick,
}: HeaderProps) {
  return (
    <header id="header" className="fixed top-0 right-0 left-64 h-16 bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center px-8 z-40 shadow-sm transition-all duration-300">
      {/* Search Input Block */}
      <div className="flex items-center bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant w-96 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
        <Search className="w-5 h-5 text-on-surface-variant/70" />
        <input
          id="global-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm w-full ml-2 text-on-surface placeholder:text-on-surface-variant/50"
          placeholder="Search fleet, model, or vehicle ID..."
        />
      </div>

      {/* Quick Utilities & Profiles */}
      <div className="flex items-center gap-6">
        {/* Notifications Trigger */}
        <button
          id="btn-notifications-trigger"
          onClick={onNotificationClick}
          className="relative hover:bg-surface-container-high rounded-full p-2.5 transition-all text-on-surface-variant hover:text-on-surface"
          aria-label="View notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadNotifications > 0 && (
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-error rounded-full ring-2 ring-surface-container-lowest animate-pulse"></span>
          )}
        </button>

        {/* Business/Hub indicator */}
        <button
          id="btn-business-hub"
          className="hover:bg-surface-container-high rounded-full p-2.5 transition-all text-on-surface-variant hover:text-on-surface"
          aria-label="Terminal details"
        >
          <Building2 className="w-5 h-5" />
        </button>

        {/* User profile details */}
        <div className="flex items-center gap-3 pl-4 border-l border-outline-variant">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-on-surface leading-tight">Alex Rivera</p>
            <p className="text-[11px] font-medium text-on-surface-variant/70">Fleet Manager</p>
          </div>
          <img
            id="user-profile-avatar"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-container/35 shadow-sm"
            alt="Alex Rivera, Fleet Manager Portrait"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG9fpcbmQ8_h0knmw8KoWPnaDRbsf0MXuxXagONJM8Jdq_1LWPqKKcmk3nHeeJal353Mh1-FRLF4JKgeSz0KbCt324Z8zCc0skUZ0ofa9VzM1kaiw21PH5KREKCgGp3wTCXFMojLKh9GoE45AnRGoesVydZlrmDf4_fb558Pki3JFO-nDslwQSr8DrSyaN2c8Rl7ixHBhQoOvpnGVpHWW-1AiMiSEmWPt2QyGxWlODKTQZnRBmvEg"
          />
        </div>
      </div>
    </header>
  );
}
