import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader } from '@/components/ui';
import { LayoutDashboard, Users, Clock, AlertTriangle, UserCheck, Activity, TrendingUp, ChevronRight } from 'lucide-react';
import type { NavTab } from '@/components/NavigatorLayout';

export function NavigatorDashboard({ onNavigate }: { onNavigate: (tab: NavTab) => void }) {
  const { state } = useStore();

  const assistanceNeeded = state.assistanceRequests.filter((r) => r.status === 'new').length;
  const navAvailable = state.staff.filter((s) => s.availability === 'Available').length;

  const stats: { label: string; value: number; icon: typeof Users; color: string; tab: NavTab }[] = [
    { label: 'Active Patients', value: 12, icon: Users, color: 'from-teal-400 to-teal-600', tab: 'patients' },
    { label: 'Waiting', value: 4, icon: Clock, color: 'from-blue-400 to-blue-600', tab: 'patients' },
    { label: 'Assistance Needed', value: assistanceNeeded, icon: AlertTriangle, color: 'from-amber-400 to-amber-600', tab: 'assignments' },
    { label: 'Delayed', value: 3, icon: Clock, color: 'from-rose-400 to-rose-600', tab: 'bottlenecks' },
    { label: 'Staff Available', value: navAvailable, icon: UserCheck, color: 'from-teal-400 to-blue-500', tab: 'staff' },
  ];

  const recentRequests = state.assistanceRequests.slice(0, 3);

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Care Control" subtitle="Patient assistance & hospital coordination" icon={<LayoutDashboard className="h-5 w-5" />} />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {stats.map((s) => (
          <Card key={s.label} onClick={() => onNavigate(s.tab)} className="p-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-soft mb-2`}>
              <s.icon className="h-5 w-5" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-800">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-800">Recent Assistance Requests</h3>
          <button onClick={() => onNavigate('assignments')} className="text-sm font-semibold text-blue-600 hover:text-blue-700">View all →</button>
        </div>
        {recentRequests.length === 0 ? (
          <Card className="p-6 text-center"><p className="text-sm text-slate-400">No assistance requests yet. Requests from patients will appear here.</p></Card>
        ) : (
          <div className="space-y-2">
            {recentRequests.map((r) => (
              <Card key={r.id} onClick={() => onNavigate('assignments')} className="p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-teal-500 text-white font-bold text-xs">
                    {r.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 text-sm">{r.patientName}</p>
                    <p className="text-xs text-slate-500">{r.assistanceType} · {r.location}</p>
                  </div>
                  <Badge color={r.status === 'new' ? 'yellow' : r.status === 'assigned' ? 'blue' : r.status === 'in-progress' ? 'teal' : 'green'} pulse={r.status === 'new' || r.status === 'in-progress'}>
                    {r.status === 'new' ? 'NEW' : r.status === 'assigned' ? 'Assigned' : r.status === 'in-progress' ? 'In Progress' : 'Completed'}
                  </Badge>
                  <ChevronRight className="h-4 w-4 text-slate-300" />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { tab: 'beds' as NavTab, label: 'Beds & Rooms', icon: Activity },
          { tab: 'emergency' as NavTab, label: 'Emergency', icon: AlertTriangle },
          { tab: 'bottlenecks' as NavTab, label: 'Bottlenecks', icon: TrendingUp },
          { tab: 'analytics' as NavTab, label: 'Analytics', icon: TrendingUp },
        ].map((q) => (
          <Card key={q.label} onClick={() => onNavigate(q.tab)} className="p-4 text-center">
            <q.icon className="h-6 w-6 text-blue-500 mx-auto mb-1" />
            <p className="text-xs font-semibold text-slate-600">{q.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
