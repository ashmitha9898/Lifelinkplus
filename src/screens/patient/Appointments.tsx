import { useStore } from '@/store/StoreContext';
import { Card, Badge, Button, SectionHeader, EmptyState } from '@/components/ui';
import { Calendar, Clock, MapPin, FlaskConical } from 'lucide-react';
import type { PatientScreen } from '../PatientApp';

export function Appointments({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const { state } = useStore();

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <SectionHeader title="Appointments" subtitle={`${state.appointments.length} appointments`} icon={<Calendar className="h-5 w-5" />} />
        <Button size="sm" onClick={() => onNavigate('book-appointment')}>Book New</Button>
      </div>

      {state.appointments.length === 0 ? (
        <Card><EmptyState icon={<Calendar className="h-7 w-7" />} title="No appointments yet" body="Book your first appointment to get started." /></Card>
      ) : (
        <div className="space-y-3">
          {state.appointments.map((a) => (
            <Card key={a.id} className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shrink-0">
                  <Calendar className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <p className="font-bold text-slate-800">{a.doctorName}</p>
                    <Badge color={a.status === 'confirmed' ? 'green' : 'gray'}>{a.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500">{a.specialty}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {a.date} · {a.time}</span>
                    {a.room && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {a.room}</span>}
                    <span className="font-bold text-teal-600">₹{a.fee}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {state.testBookings.length > 0 && (
        <div>
          <SectionHeader title="Tests & Scans" subtitle={`${state.testBookings.length} booked`} icon={<FlaskConical className="h-5 w-5" />} />
          <div className="space-y-3">
            {state.testBookings.map((t) => (
              <Card key={t.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 text-white shrink-0">
                    <FlaskConical className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <p className="font-bold text-slate-800">{t.testType}</p>
                      <Badge color={t.status === 'confirmed' ? 'green' : 'gray'}>{t.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t.date} · {t.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {t.location}</span>
                      <span className="font-bold text-teal-600">₹{t.fee}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
