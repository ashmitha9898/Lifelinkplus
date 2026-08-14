import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Badge, Button, SectionHeader, EmptyState, Modal } from '@/components/ui';
import { ClipboardList, MapPin, Languages, Clock, CheckCircle2, Play, UserCheck, Eye } from 'lucide-react';
import type { AssistanceRequest, AssistanceStatus } from '@/store/types';

const statusConfig: Record<AssistanceStatus, { label: string; color: 'yellow' | 'blue' | 'teal' | 'green'; pulse?: boolean }> = {
  new: { label: 'NEW REQUEST', color: 'yellow', pulse: true },
  assigned: { label: 'ASSIGNED', color: 'blue' },
  'in-progress': { label: 'IN PROGRESS', color: 'teal', pulse: true },
  completed: { label: 'COMPLETED', color: 'green' },
};

export function NavigatorAssignments() {
  const { state, dispatch } = useStore();
  const [viewPatient, setViewPatient] = useState<string | null>(null);
  const requests = state.assistanceRequests;

  const updateStatus = (id: string, status: AssistanceStatus) => {
    dispatch({ type: 'UPDATE_ASSISTANCE_STATUS', id, status });
  };

  const viewReq = requests.find((r) => r.id === viewPatient);

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Assignments" subtitle={`${requests.length} assistance requests`} icon={<ClipboardList className="h-5 w-5" />} />

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {(['new', 'assigned', 'in-progress', 'completed'] as AssistanceStatus[]).map((s) => {
          const count = requests.filter((r) => r.status === s).length;
          return (
            <div key={s} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-100 shrink-0">
              <span className="text-xs font-semibold text-slate-500">{statusConfig[s].label}</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500">{count}</span>
            </div>
          );
        })}
      </div>

      {requests.length === 0 ? (
        <Card><EmptyState icon={<ClipboardList className="h-7 w-7" />} title="No assistance requests" body="When patients request a Care Navigator, their requests will appear here for you to accept." /></Card>
      ) : (
        <div className="space-y-3">
          {requests.map((r: AssistanceRequest) => {
            const cfg = statusConfig[r.status];
            return (
              <Card key={r.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge color={cfg.color} pulse={cfg.pulse}>{cfg.label}</Badge>
                  <span className="text-xs text-slate-400">{new Date(r.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-teal-500 text-white font-bold text-xs">
                    {r.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{r.patientName}</p>
                    <p className="text-sm text-slate-500">{r.assistanceType}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 mb-3">
                  <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {r.location}</div>
                  <div className="flex items-center gap-1.5"><Languages className="h-3.5 w-3.5 text-slate-400" /> {r.language}</div>
                  <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-slate-400" /> {r.time}</div>
                  <div className="flex items-center gap-1.5"><UserCheck className="h-3.5 w-3.5 text-slate-400" /> {r.navigatorName || 'Unassigned'}</div>
                </div>

                <div className="flex gap-2 flex-wrap">
                  {r.status === 'new' && (
                    <>
                      <Button size="sm" onClick={() => updateStatus(r.id, 'assigned')}><CheckCircle2 className="h-4 w-4" /> Accept</Button>
                      <Button size="sm" variant="ghost" onClick={() => setViewPatient(r.id)}><Eye className="h-4 w-4" /> View</Button>
                    </>
                  )}
                  {r.status === 'assigned' && (
                    <>
                      <Button size="sm" variant="secondary" onClick={() => updateStatus(r.id, 'in-progress')}><Play className="h-4 w-4" /> Start</Button>
                      <Button size="sm" variant="ghost" onClick={() => setViewPatient(r.id)}><Eye className="h-4 w-4" /> View</Button>
                    </>
                  )}
                  {r.status === 'in-progress' && (
                    <>
                      <Button size="sm" onClick={() => updateStatus(r.id, 'completed')}><CheckCircle2 className="h-4 w-4" /> Complete</Button>
                      <Button size="sm" variant="ghost" onClick={() => setViewPatient(r.id)}><Eye className="h-4 w-4" /> View</Button>
                    </>
                  )}
                  {r.status === 'completed' && (
                    <Button size="sm" variant="ghost" onClick={() => setViewPatient(r.id)}><Eye className="h-4 w-4" /> Details</Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!viewPatient} onClose={() => setViewPatient(null)} title="Patient Details">
        {viewReq && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-teal-500 text-white font-bold">
                {viewReq.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="font-bold text-slate-800">{viewReq.patientName}</p>
                <Badge color={statusConfig[viewReq.status].color} pulse={statusConfig[viewReq.status].pulse}>{statusConfig[viewReq.status].label}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Request</p><p className="font-semibold text-slate-700">{viewReq.assistanceType}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Location</p><p className="font-semibold text-slate-700">{viewReq.location}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Language</p><p className="font-semibold text-slate-700">{viewReq.language}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Time</p><p className="font-semibold text-slate-700">{viewReq.time}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Navigator</p><p className="font-semibold text-slate-700">{viewReq.navigatorName || 'Unassigned'}</p></div>
              <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-400">Fee</p><p className="font-semibold text-slate-700">₹{viewReq.fee}</p></div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-600 mb-2">Status History</p>
              <div className="space-y-2">
                {viewReq.history.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <div className={`h-2 w-2 rounded-full ${h.status === 'new' ? 'bg-amber-400' : h.status === 'assigned' ? 'bg-blue-500' : h.status === 'in-progress' ? 'bg-teal-500' : 'bg-emerald-500'}`} />
                    <span className="font-semibold text-slate-600">{statusConfig[h.status].label}</span>
                    <span className="text-slate-400">{new Date(h.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
