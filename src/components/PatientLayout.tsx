import { type ReactNode } from 'react';
import { Home, CalendarDays, Route, HelpCircle, User, Bell, LogOut, HeartHandshake } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { Badge } from './ui';
import { LogoWordmark } from './Logo';

export type PatientTab = 'home' | 'appointments' | 'journey' | 'help' | 'profile';

const navItems: { id: PatientTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'journey', label: 'Journey', icon: Route },
  { id: 'help', label: 'Help', icon: HelpCircle },
  { id: 'profile', label: 'Profile', icon: User },
];

export function PatientLayout({
  active,
  onNavigate,
  onOpenNotifications,
  onGetAssistance,
  unreadCount,
  children,
}: {
  active: PatientTab;
  onNavigate: (tab: PatientTab) => void;
  onOpenNotifications: () => void;
  onGetAssistance: () => void;
  unreadCount: number;
  children: ReactNode;
}) {
  const { state, dispatch } = useStore();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-slate-100 fixed h-screen">
        <div className="px-6 py-5 border-b border-slate-100">
          <LogoWordmark size="md" showTagline />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active === item.id ? 'bg-teal-50 text-teal-700' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-2">
          <button
            onClick={onGetAssistance}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 px-3 py-3 text-sm font-bold text-white shadow-soft transition-all hover:scale-[1.02] active:scale-95"
          >
            <HeartHandshake className="h-4 w-4" />
            GET ASSISTANCE
          </button>
        </div>
        <div className="px-3 pb-4">
          <div className="rounded-xl bg-slate-50 p-3 mb-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-500 text-white font-bold text-sm">
                {state.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700 truncate">{state.patientName}</p>
                <p className="text-xs text-slate-400">Patient</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => dispatch({ type: 'LOGOUT' })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LogoWordmark size="sm" />
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onGetAssistance} className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-soft transition-all hover:scale-105 active:scale-95">
              <HeartHandshake className="h-4 w-4" />
              GET ASSISTANCE
            </button>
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
            <p className="text-xs text-slate-400 font-medium">Welcome back,</p>
            <p className="font-bold text-slate-800">{state.patientName}</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onGetAssistance} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-soft transition-all hover:scale-105 active:scale-95">
              <HeartHandshake className="h-4 w-4" />
              GET ASSISTANCE
            </button>
            <button onClick={onOpenNotifications} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{unreadCount}</span>}
            </button>
            <Badge color="teal" pulse>DEMO MODE</Badge>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 pb-24 lg:pb-8 max-w-5xl w-full mx-auto">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-100 px-2 py-2 flex items-center justify-around safe-area">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all ${
                active === item.id ? 'text-teal-600' : 'text-slate-400'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export { navItems as patientNavItems };
