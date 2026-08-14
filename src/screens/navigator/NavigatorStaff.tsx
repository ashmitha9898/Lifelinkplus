import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader } from '@/components/ui';
import { UserCog } from 'lucide-react';
import type { StaffMember } from '@/store/types';

const availColor: Record<StaffMember['availability'], 'green' | 'blue' | 'gray'> = {
  Available: 'green',
  Busy: 'blue',
  'Off Duty': 'gray',
};

export function NavigatorStaff() {
  const { state } = useStore();

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Staff" subtitle="Hospital staff and assignments" icon={<UserCog className="h-5 w-5" />} />

      <div className="space-y-3">
        {state.staff.map((s: StaffMember) => (
          <Card key={s.id} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${s.avatarColor} text-white font-bold text-xs`}>
                {s.initials}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">{s.name}</p>
                <p className="text-xs text-slate-500">{s.department} · {s.shift} shift</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={availColor[s.availability]} pulse={s.availability === 'Busy'}>{s.availability}</Badge>
                <p className="text-xs text-slate-400">{s.assignment}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
