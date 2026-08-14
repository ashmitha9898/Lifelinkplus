import { useStore } from '@/store/StoreContext';
import { Card, Badge, Button, SectionHeader } from '@/components/ui';
import { Siren, CheckCircle2 } from 'lucide-react';
import type { EmergencyCase } from '@/store/types';

const statusColor: Record<EmergencyCase['status'], 'red' | 'blue' | 'green'> = {
  New: 'red',
  'In Progress': 'blue',
  Resolved: 'green',
};

const priorityColor: Record<EmergencyCase['priority'], 'red' | 'yellow' | 'gray'> = {
  URGENT: 'red',
  HIGH: 'yellow',
  MEDIUM: 'gray',
};

export function NavigatorEmergency() {
  const { state, dispatch } = useStore();

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Emergency" subtitle="Emergency cases and response" icon={<Siren className="h-5 w-5" />} />

      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
        <p className="text-sm text-rose-700 font-medium">
          LifeLinkPlus coordinates emergency response but does not replace emergency services or clinical professionals. Always contact hospital emergency staff for urgent medical situations.
        </p>
      </div>

      <div className="space-y-3">
        {state.emergencies.map((e: EmergencyCase) => (
          <Card key={e.id} className="p-4 border-l-4 border-l-rose-500">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Badge color={priorityColor[e.priority]} pulse={e.priority === 'URGENT'}>{e.priority}</Badge>
                <Badge color={statusColor[e.status]} pulse={e.status === 'In Progress'}>{e.status}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-xs text-slate-400">Patient</p><p className="font-semibold text-slate-700">{e.patient}</p></div>
              <div><p className="text-xs text-slate-400">Department</p><p className="font-semibold text-slate-700">{e.department}</p></div>
              <div><p className="text-xs text-slate-400">Need</p><p className="font-semibold text-slate-700">{e.need}</p></div>
              <div><p className="text-xs text-slate-400">Assigned</p><p className="font-semibold text-slate-700">{e.assigned}</p></div>
            </div>
            {e.status !== 'Resolved' && (
              <Button size="sm" variant="primary" className="mt-3" onClick={() => dispatch({ type: 'UPDATE_EMERGENCY_STATUS', id: e.id, status: 'Resolved' })}>
                <CheckCircle2 className="h-4 w-4" /> Mark Resolved
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
