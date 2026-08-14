import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader } from '@/components/ui';
import { BedDouble, RotateCcw } from 'lucide-react';
import type { BedRoom } from '@/store/types';

const statusColor: Record<BedRoom['status'], 'green' | 'blue' | 'yellow' | 'gray'> = {
  Available: 'green',
  Occupied: 'gray',
  Reserved: 'yellow',
  Cleaning: 'blue',
};

const cycleOrder: BedRoom['status'][] = ['Available', 'Reserved', 'Occupied', 'Cleaning'];

export function NavigatorBeds() {
  const { state, dispatch } = useStore();

  const cycle = (bed: BedRoom) => {
    const idx = cycleOrder.indexOf(bed.status);
    const next = cycleOrder[(idx + 1) % cycleOrder.length];
    dispatch({ type: 'UPDATE_BED_STATUS', id: bed.id, status: next });
  };

  const counts = {
    Available: state.beds.filter((b) => b.status === 'Available').length,
    Occupied: state.beds.filter((b) => b.status === 'Occupied').length,
    Reserved: state.beds.filter((b) => b.status === 'Reserved').length,
    Cleaning: state.beds.filter((b) => b.status === 'Cleaning').length,
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Beds & Rooms" subtitle="Manage bed status across the hospital" icon={<BedDouble className="h-5 w-5" />} />

      <div className="grid grid-cols-4 gap-3">
        {(Object.keys(counts) as BedRoom['status'][]).map((s) => (
          <Card key={s} className="p-3 text-center">
            <p className="font-display text-xl font-bold text-slate-800">{counts[s]}</p>
            <Badge color={statusColor[s]}>{s}</Badge>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {state.beds.map((b) => (
          <Card key={b.id} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${b.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : b.status === 'Occupied' ? 'bg-slate-100 text-slate-500' : b.status === 'Reserved' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                  <BedDouble className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">Room {b.room}</p>
                  <p className="text-xs text-slate-500">Bed {b.bed}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={statusColor[b.status]}>{b.status}</Badge>
                {b.patient && <p className="text-xs text-slate-400">{b.patient}</p>}
              </div>
            </div>
            <button onClick={() => cycle(b)} className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700">
              <RotateCcw className="h-3.5 w-3.5" /> Change Status
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
