import { useStore } from '@/store/StoreContext';
import { Card, Badge, Button, SectionHeader, EmptyState } from '@/components/ui';
import { HelpCircle, HeartPulse, Clock, CheckCircle2, Phone } from 'lucide-react';
import type { PatientScreen } from '../PatientApp';

export function Help({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const { state } = useStore();
  const requests = state.assistanceRequests;

  const statusBadge = (status: string): { color: 'teal' | 'blue' | 'yellow' | 'green'; pulse?: boolean } => {
    if (status === 'new') return { color: 'yellow', pulse: true };
    if (status === 'assigned') return { color: 'blue' };
    if (status === 'in-progress') return { color: 'teal', pulse: true };
    return { color: 'green' };
  };

  const statusLabel: Record<string, string> = {
    new: 'Waiting',
    assigned: 'Navigator Assigned',
    'in-progress': 'In Progress',
    completed: 'Completed',
  };

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Help" subtitle="Get assistance during your visit" icon={<HelpCircle className="h-5 w-5" />} />

      <Card className="p-5 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold text-slate-800">Need help during your hospital visit?</p>
            <p className="text-sm text-slate-500">Request a Care Navigator to assist you</p>
          </div>
        </div>
        <Button onClick={() => onNavigate('assistance')} className="w-full">Request Assistance</Button>
      </Card>

      <div>
        <SectionHeader title="Assistance History" subtitle={`${requests.length} requests`} icon={<Clock className="h-5 w-5" />} />
        {requests.length === 0 ? (
          <Card><EmptyState icon={<HeartPulse className="h-7 w-7" />} title="No assistance requests yet" body="Request a care navigator to get help during your visit." /></Card>
        ) : (
          <div className="space-y-3">
            {requests.map((r) => {
              const sb = statusBadge(r.status);
              return (
                <Card key={r.id} className="p-4">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="font-bold text-slate-800">{r.assistanceType}</p>
                      <p className="text-sm text-slate-500">Navigator: {r.navigatorName || 'Not assigned yet'}</p>
                      <p className="text-xs text-slate-400 mt-1">Location: {r.location} · {r.time}</p>
                    </div>
                    <Badge color={sb.color} pulse={sb.pulse}>{statusLabel[r.status]}</Badge>
                  </div>
                  {r.status === 'completed' && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-emerald-600 font-medium">
                      <CheckCircle2 className="h-4 w-4" /> Assistance completed successfully
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <Card className="p-4 bg-rose-50 border-rose-200">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500 text-white">
            <Phone className="h-5 w-5" />
          </div>
          <div>
            <p className="font-bold text-rose-800 text-sm">Emergency: Call Hospital Helpline</p>
            <p className="text-xs text-rose-600">LifeLinkPlus does not replace emergency services. For medical emergencies, contact hospital staff immediately.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
