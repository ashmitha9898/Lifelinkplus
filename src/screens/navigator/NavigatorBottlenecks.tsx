import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader } from '@/components/ui';
import { AlertTriangle, TrendingDown } from 'lucide-react';
import type { Bottleneck } from '@/store/types';

const severityColor: Record<Bottleneck['severity'], 'red' | 'yellow' | 'green'> = {
  High: 'red',
  Medium: 'yellow',
  Low: 'green',
};

export function NavigatorBottlenecks() {
  const { state } = useStore();

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Bottlenecks" subtitle="Hospital congestion and delays" icon={<AlertTriangle className="h-5 w-5" />} />

      <div className="space-y-3">
        {state.bottlenecks.map((b: Bottleneck) => (
          <Card key={b.id} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${b.severity === 'High' ? 'bg-rose-50 text-rose-600' : b.severity === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                <TrendingDown className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">{b.area}</p>
                <p className="text-xs text-slate-500">{b.issue}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={severityColor[b.severity]} pulse={b.severity === 'High'}>{b.severity}</Badge>
                {b.delay !== '—' && <p className="text-xs font-bold text-slate-500">{b.delay}</p>}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
