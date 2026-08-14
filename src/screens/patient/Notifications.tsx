import { useStore } from '@/store/StoreContext';
import { Card, Button, SectionHeader, EmptyState } from '@/components/ui';
import { Bell, Calendar, FlaskConical, Clock, HeartPulse, AlertTriangle, Route, CheckCheck } from 'lucide-react';
import type { PatientScreen } from '../PatientApp';

const iconMap: Record<string, typeof Bell> = {
  appointment: Calendar,
  test: FlaskConical,
  queue: Clock,
  navigator: HeartPulse,
  reminder: Bell,
  journey: Route,
  emergency: AlertTriangle,
};

const colorMap: Record<string, string> = {
  appointment: 'bg-teal-50 text-teal-600',
  test: 'bg-blue-50 text-blue-600',
  queue: 'bg-amber-50 text-amber-600',
  navigator: 'bg-violet-50 text-violet-600',
  reminder: 'bg-blue-50 text-blue-600',
  journey: 'bg-teal-50 text-teal-600',
  emergency: 'bg-rose-50 text-rose-600',
};

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} hr ago`;
  return `${Math.floor(hr / 24)} day ago`;
}

export function Notifications({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const { state, dispatch } = useStore();
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <SectionHeader title="Notifications" subtitle={`${unread} unread of ${state.notifications.length} total`} icon={<Bell className="h-5 w-5" />} />
        {unread > 0 && (
          <Button size="sm" variant="ghost" onClick={() => dispatch({ type: 'MARK_ALL_NOTIFICATIONS_READ' })}>
            <CheckCheck className="h-4 w-4" /> Mark all read
          </Button>
        )}
      </div>

      {state.notifications.length === 0 ? (
        <Card><EmptyState icon={<Bell className="h-7 w-7" />} title="No notifications" body="You'll see updates about your appointments, tests, and assistance here." /></Card>
      ) : (
        <div className="space-y-2">
          {state.notifications.map((n) => {
            const Icon = iconMap[n.type] || Bell;
            return (
              <Card key={n.id} onClick={() => { dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id }); if (n.action) onNavigate(n.action as PatientScreen); }} className={`p-4 ${!n.read ? 'ring-teal-200 bg-teal-50/30' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${colorMap[n.type] || 'bg-slate-50 text-slate-400'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-bold ${!n.read ? 'text-slate-800' : 'text-slate-500'}`}>{n.title}</p>
                      {!n.read && <span className="h-2 w-2 rounded-full bg-teal-500 shrink-0" />}
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">{n.body}</p>
                    <p className="text-xs text-slate-400 mt-1">{timeAgo(n.createdAt)}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
