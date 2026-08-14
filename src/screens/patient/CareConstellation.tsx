import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader, Modal } from '@/components/ui';
import {
  Calendar, Stethoscope, Building2, FlaskConical, Scan, BedDouble,
  HeartPulse, Pill, CalendarCheck, User, Activity
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NodeInfo {
  title: string;
  body: string;
  badge?: { text: string; color: 'teal' | 'blue' | 'green' | 'yellow' | 'red' };
}

export function CareConstellation() {
  const { state } = useStore();
  const [selected, setSelected] = useState<string | null>(null);

  const appt = state.appointments[0];
  const test = state.testBookings[0];

  const nodeInfo: Record<string, NodeInfo> = {
    patient: { title: 'Patient', body: `${state.patientName} · LifeLink Demo Hospital`, badge: { text: 'Active', color: 'teal' } },
    appointment: { title: 'Appointment', body: `${appt?.doctorName || 'Dr. Priya Kumar'} — ${appt?.specialty || 'Cardiology'} on ${appt?.date || 'Today'} at ${appt?.time || '09:00 AM'}`, badge: { text: 'Confirmed', color: 'green' } },
    doctor: { title: 'Doctor', body: `${appt?.doctorName || 'Dr. Priya Kumar'} · ${appt?.specialty || 'Cardiology'} · Room 204`, badge: { text: 'Assigned', color: 'blue' } },
    department: { title: 'Department', body: 'Cardiology — 2nd Floor. Current status: High patient volume.', badge: { text: 'In Use', color: 'yellow' } },
    test: { title: 'Test', body: `${test?.testType || 'Blood Test'} — ${test?.location || 'Laboratory 2'} at ${test?.time || '10:15 AM'}`, badge: { text: 'Confirmed', color: 'green' } },
    scan: { title: 'Scan', body: 'CT Scan — Radiology at 11:30 AM. Please arrive 15 minutes early.', badge: { text: 'Confirmed', color: 'green' } },
    bed: { title: 'Bed', body: 'Room 203, Bed 02 — Reserved for Ravi Kumar.', badge: { text: 'Reserved', color: 'yellow' } },
    treatment: { title: 'Treatment', body: 'Treatment plan: Cardiology consultation + CT Scan + follow-up in 2 weeks.', badge: { text: 'In Progress', color: 'blue' } },
    pharmacy: { title: 'Pharmacy', body: 'Prescription ready for pickup at Pharmacy, Ground Floor.', badge: { text: 'Ready', color: 'teal' } },
    followup: { title: 'Follow-up', body: 'Follow-up appointment recommended in 2 weeks with Dr. Priya Kumar.', badge: { text: 'Pending', color: 'yellow' } },
  };

  const nodes: { id: string; label: string; icon: LucideIcon; color: string; angle: number }[] = [
    { id: 'appointment', label: 'Appointment', icon: Calendar, color: 'from-teal-400 to-teal-600', angle: 0 },
    { id: 'doctor', label: 'Doctor', icon: Stethoscope, color: 'from-blue-400 to-blue-600', angle: 40 },
    { id: 'department', label: 'Department', icon: Building2, color: 'from-teal-400 to-blue-500', angle: 80 },
    { id: 'test', label: 'Test', icon: FlaskConical, color: 'from-blue-400 to-teal-500', angle: 120 },
    { id: 'scan', label: 'Scan', icon: Scan, color: 'from-teal-500 to-blue-500', angle: 160 },
    { id: 'bed', label: 'Bed', icon: BedDouble, color: 'from-blue-500 to-teal-600', angle: 200 },
    { id: 'treatment', label: 'Treatment', icon: HeartPulse, color: 'from-teal-400 to-teal-600', angle: 240 },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill, color: 'from-blue-400 to-blue-600', angle: 280 },
    { id: 'followup', label: 'Follow-up', icon: CalendarCheck, color: 'from-teal-400 to-blue-500', angle: 320 },
  ];

  const radius = 130;

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Care Constellation" subtitle="Your connected care network" icon={<Activity className="h-5 w-5" />} />

      <Card className="p-6 sm:p-8 bg-gradient-to-br from-slate-50 to-white">
        <div className="relative w-full max-w-md mx-auto" style={{ aspectRatio: '1', minHeight: '320px' }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
            {nodes.map((node) => {
              const rad = (node.angle - 90) * (Math.PI / 180);
              const x = 200 + Math.cos(rad) * radius;
              const y = 200 + Math.sin(rad) * radius;
              return <line key={node.id} x1="200" y1="200" x2={x} y2={y} stroke="url(#grad)" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />;
            })}
            {nodes.map((node, i) => {
              const next = nodes[(i + 1) % nodes.length];
              const rad1 = (node.angle - 90) * (Math.PI / 180);
              const rad2 = (next.angle - 90) * (Math.PI / 180);
              return <line key={`ring-${node.id}`} x1={200 + Math.cos(rad1) * radius} y1={200 + Math.sin(rad1) * radius} x2={200 + Math.cos(rad2) * radius} y2={200 + Math.sin(rad2) * radius} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 3" />;
            })}
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34c2b8" />
                <stop offset="100%" stopColor="#59b0ff" />
              </linearGradient>
            </defs>
          </svg>

          <button onClick={() => setSelected('patient')} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft group-hover:scale-110 transition-transform">
                <User className="h-9 w-9" />
              </div>
              <div className="absolute inset-0 rounded-full bg-teal-400/30 animate-ping" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-700 whitespace-nowrap">Patient</span>
            </div>
          </button>

          {nodes.map((node) => {
            const rad = (node.angle - 90) * (Math.PI / 180);
            const x = 50 + (Math.cos(rad) * radius / 4);
            const y = 50 + (Math.sin(rad) * radius / 4);
            return (
              <button key={node.id} onClick={() => setSelected(node.id)} className="absolute z-10 group" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${node.color} text-white shadow-soft group-hover:scale-110 transition-transform`}>
                  <node.icon className="h-5 w-5" />
                </div>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-slate-500 whitespace-nowrap">{node.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-center text-sm text-slate-400 mt-6">Tap any node to see details</p>
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? nodeInfo[selected]?.title : ''}>
        {selected && nodeInfo[selected] && (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">{nodeInfo[selected].body}</p>
            {nodeInfo[selected].badge && <Badge color={nodeInfo[selected].badge!.color} pulse>{nodeInfo[selected].badge!.text}</Badge>}
          </div>
        )}
      </Modal>
    </div>
  );
}
