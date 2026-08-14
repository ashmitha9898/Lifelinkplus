import { type ReactNode } from 'react';
import {
  LayoutDashboard, Users, ClipboardList, BedDouble, Boxes, UserCog,
  ShieldCheck, Siren, AlertTriangle, BarChart3, LogOut, Bell
} from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { Badge } from './ui';
import { LogoWordmark } from './Logo';

export type NavTab =
  | 'dashboard' | 'patients' | 'assignments' | 'beds' | 'resources'
  | 'staff' | 'insurance' | 'emergency' | 'bottlenecks' | 'analytics';

const navItems: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'assignments', label: 'Assignments', icon: ClipboardList },
  { id: 'beds', label: 'Beds & Rooms', icon: BedDouble },
  { id: 'resources', label: 'Resources', icon: Boxes },
  { id: 'staff', label: 'Staff', icon: UserCog },
  { id: 'insurance', label: 'Insurance', icon: ShieldCheck },
  { id: 'emergency', label: 'Emergency', icon: Siren },
  { id: 'bottlenecks', label: 'Bottlenecks', icon: AlertTriangle },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function NavigatorLayout({
  active,
  onNavigate,
  onOpenNotifications,
  unreadCount,
  children,
}: {
  active: NavTab;
  onNavigate: (tab: NavTab) => void;
  onOpenNotifications: () => void;
  unreadCount: number;
  children: ReactNode;
}) {
  const { state, dispatch } = useStore();
  const newRequests = state.assistanceRequests.filter((r) => r.status === 'new').length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-slate-100 fixed h-screen overflow-y-auto">
        <div className="px-6 py-5 border-b border-slate-100">
          <LogoWordmark size="md" showTagline />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active === item.id ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.id === 'assignments' && newRequests > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{newRequests}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-4">
          <button
            onClick={() => dispatch({ type: 'LOGOUT' })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoWordmark size="sm" />
            <span className="text-[10px] text-blue-500 font-medium ml-1">CARE CONTROL</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onOpenNotifications} className="relative flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-500">
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{unreadCount}</span>}
            </button>
            <button onClick={() => dispatch({ type: 'LOGOUT' })} className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-rose-500">
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </header>

        {/* Desktop top bar */}
        <header className="hidden lg:flex sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-3.5 items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Care Navigator Portal</p>
            <p className="font-bold text-slate-800">LifeLink Demo Hospital</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onOpenNotifications} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{unreadCount}</span>}
            </button>
            <Badge color="blue" pulse>DEMO MODE</Badge>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 pb-24 lg:pb-8 max-w-6xl w-full mx-auto">
          {children}
        </main>

        {/* Mobile bottom nav - scrollable */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-100 px-1 py-2 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg shrink-0 transition-all ${
                active === item.id ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <div className="relative">
                <item.icon className="h-5 w-5" />
                {item.id === 'assignments' && newRequests > 0 && (
                  <span className="absolute -top-1 -right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-[8px] font-bold text-white">{newRequests}</span>
                )}
              </div>
              <span className="text-[10px] font-semibold whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
