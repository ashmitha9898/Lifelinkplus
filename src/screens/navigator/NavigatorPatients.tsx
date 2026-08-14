import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader, Modal } from '@/components/ui';
import { Users, Stethoscope, Activity, ChevronRight } from 'lucide-react';
import type { JourneyStep } from '@/store/types';

const demoPatients = [
  { id: 'p1', name: 'Ravi Kumar', department: 'Radiology', test: 'CT Scan', status: 'Waiting', next: 'Billing', assistance: 'None' as const },
  { id: 'p2', name: 'Suresh Patel', department: 'Cardiology', test: 'ECG', status: 'In Progress', next: 'Pharmacy', assistance: 'None' as const },
  { id: 'p3', name: 'Meena Krishnan', department: 'General Medicine', test: 'Blood Test', status: 'Waiting', next: 'Laboratory', assistance: 'Assigned' as const },
  { id: 'p4', name: 'Lakshmi Nair', department: 'Orthopedics', test: 'X-Ray', status: 'Completed', next: 'Follow-up', assistance: 'Completed' as const },
];

export function NavigatorPatients() {
  const { state } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  const selectedPatient = demoPatients.find((p) => p.id === selected);

  const statusColor = (s: string): 'yellow' | 'blue' | 'green' | 'gray' => {
    if (s === 'Waiting') return 'yellow';
    if (s === 'In Progress') return 'blue';
    if (s === 'Completed') return 'green';
    return 'gray';
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Patients" subtitle={`${demoPatients.length} active patients`} icon={<Users className="h-5 w-5" />} />

      <div className="space-y-3">
        {demoPatients.map((p) => (
          <Card key={p.id} onClick={() => setSelected(p.id)} className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-teal-500 text-white font-bold text-sm">
                {p.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800">{p.name}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                  <span className="flex items-center gap-1"><Stethoscope className="h-3 w-3" /> {p.department}</span>
                  <span className="flex items-center gap-1"><Activity className="h-3 w-3" /> {p.test}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color={statusColor(p.status)} pulse={p.status === 'Waiting'}>{p.status}</Badge>
                {p.assistance !== 'None' && <Badge color={p.assistance === 'Completed' ? 'green' : 'teal'}>Assistance: {p.assistance}</Badge>}
              </div>
              <ChevronRight className="h-5 w-5 text-slate-300" />
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selectedPatient?.name}>
        {selectedPatient && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Department</p><p className="font-semibold text-slate-700 text-sm">{selectedPatient.department}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Current Test</p><p className="font-semibold text-slate-700 text-sm">{selectedPatient.test}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Next Step</p><p className="font-semibold text-slate-700 text-sm">{selectedPatient.next}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Assistance</p><p className="font-semibold text-slate-700 text-sm">{selectedPatient.assistance}</p></div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-600 mb-3">Care Journey</p>
              <div className="relative pl-6">
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-teal-400 to-blue-500 rounded-full" />
                <div className="space-y-3">
                  {state.journey.map((step: JourneyStep) => (
                    <div key={step.id} className="relative flex items-start gap-3">
                      <div className={`absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white ${step.status === 'done' ? 'bg-teal-500' : step.status === 'active' ? 'bg-blue-500' : 'bg-slate-200'}`}>
                        <div className={`h-2 w-2 rounded-full ${step.status === 'done' || step.status === 'active' ? 'bg-white' : 'bg-slate-400'}`} />
                      </div>
                      <div className="pt-0.5">
                        <p className="text-xs font-bold text-slate-400">{step.time}</p>
                        <p className="text-sm font-semibold text-slate-700">{step.title}</p>
                        <p className="text-xs text-slate-500">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
