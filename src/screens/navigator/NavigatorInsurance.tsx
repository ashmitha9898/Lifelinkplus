import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader } from '@/components/ui';
import { ShieldCheck, FileText } from 'lucide-react';
import type { InsuranceRecord } from '@/store/types';

const statusColor: Record<InsuranceRecord['verificationStatus'], 'green' | 'yellow' | 'red'> = {
  Verified: 'green',
  Pending: 'yellow',
  'Needs Documents': 'red',
};

export function NavigatorInsurance() {
  const { state } = useStore();

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Insurance" subtitle="Insurance verification and documents" icon={<ShieldCheck className="h-5 w-5" />} />

      <div className="space-y-3">
        {state.insurance.map((i: InsuranceRecord) => (
          <Card key={i.id} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-teal-500 text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{i.provider}</p>
                  <p className="text-xs text-slate-500">{i.patient}</p>
                </div>
              </div>
              <Badge color={statusColor[i.verificationStatus]}>{i.verificationStatus}</Badge>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
              <span>Policy: {i.policy}</span>
              <span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> {i.documents} documents</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
