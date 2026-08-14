import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader, ProgressBar } from '@/components/ui';
import { Boxes } from 'lucide-react';
import type { Resource } from '@/store/types';

const statusColor: Record<Resource['status'], 'green' | 'yellow' | 'blue' | 'red'> = {
  Available: 'green',
  Limited: 'yellow',
  'In Use': 'blue',
  Unavailable: 'red',
};

const categories: Resource['category'][] = ['Beds', 'Rooms', 'Equipment', 'Departments'];

export function NavigatorResources() {
  const { state } = useStore();

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Resources" subtitle="Hospital resource availability" icon={<Boxes className="h-5 w-5" />} />

      {categories.map((cat) => {
        const items = state.resources.filter((r) => r.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat}>
            <p className="text-sm font-bold text-slate-600 mb-2">{cat}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((r) => (
                <Card key={r.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-slate-800 text-sm">{r.name}</p>
                    <Badge color={statusColor[r.status]}>{r.status}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <ProgressBar value={r.used} max={r.total} color={r.status === 'Unavailable' ? 'blue' : 'teal'} />
                    <span className="text-xs font-bold text-slate-500 shrink-0">{r.used}/{r.total}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
