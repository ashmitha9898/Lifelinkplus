import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Avatar, Badge, SectionHeader } from '@/components/ui';
import { DOCTORS } from '@/store/demoData';
import { genId } from '@/store/reducer';
import { CalendarPlus, CheckCircle2, ChevronRight, ChevronLeft, CreditCard, Calendar, Clock, Star } from 'lucide-react';
import type { Appointment } from '@/store/types';

type Step = 'doctor' | 'date' | 'time' | 'review' | 'payment' | 'confirmed';

const dates = ['Today', 'Tomorrow', 'Wed, Aug 14', 'Thu, Aug 15', 'Fri, Aug 16', 'Sat, Aug 17'];
const times = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'];

export function BookAppointment({ onDone }: { onDone: () => void }) {
  const { state, dispatch } = useStore();
  const [step, setStep] = useState<Step>('doctor');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [paying, setPaying] = useState(false);

  const doctor = DOCTORS.find((d) => d.id === doctorId);
  const stepOrder: Step[] = ['doctor', 'date', 'time', 'review', 'payment', 'confirmed'];
  const stepIdx = stepOrder.indexOf(step);

  const confirm = () => {
    if (!doctor) return;
    setPaying(true);
    setTimeout(() => {
      const appt: Appointment = {
        id: genId('appt'),
        doctorName: doctor.name,
        specialty: doctor.specialty,
        date,
        time,
        room: 'TBD',
        fee: doctor.fee,
        status: 'confirmed',
        patientName: state.patientName,
        createdAt: Date.now(),
      };
      dispatch({ type: 'ADD_APPOINTMENT', appointment: appt });
      setPaying(false);
      setStep('confirmed');
    }, 1500);
  };

  if (step === 'confirmed') {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-scale-in">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-800">Appointment Confirmed</h2>
        <p className="text-slate-500 mt-1 text-center max-w-xs">
          Your appointment with {doctor?.name} on {date} at {time} has been confirmed.
        </p>
        <Card className="mt-6 p-5 w-full max-w-sm">
          <div className="flex items-center gap-3">
            <Avatar initials={doctor?.initials || ''} color={doctor?.avatarColor || ''} />
            <div>
              <p className="font-bold text-slate-800">{doctor?.name}</p>
              <p className="text-sm text-slate-500">{doctor?.specialty}</p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Date</span><span className="font-semibold text-slate-700">{date}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Time</span><span className="font-semibold text-slate-700">{time}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Fee Paid</span><span className="font-semibold text-slate-700">₹{doctor?.fee}</span></div>
          </div>
        </Card>
        <p className="mt-4 text-xs text-slate-400">Added to your Care Journey, Appointments & Notifications</p>
        <Button onClick={onDone} className="mt-6">Done</Button>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Book Appointment" subtitle="Choose your doctor and time" icon={<CalendarPlus className="h-5 w-5" />} />

      {/* Step indicator */}
      <div className="flex items-center gap-1.5">
        {stepOrder.slice(0, 5).map((s, i) => (
          <div key={s} className="flex-1">
            <div className={`h-1.5 rounded-full transition-all ${i <= stepIdx ? 'bg-teal-500' : 'bg-slate-200'}`} />
          </div>
        ))}
      </div>

      {/* Doctor selection */}
      {step === 'doctor' && (
        <div className="space-y-3 animate-fade-in">
          {DOCTORS.map((d) => (
            <Card key={d.id} onClick={() => { setDoctorId(d.id); setStep('date'); }} className="p-4">
              <div className="flex items-center gap-3">
                <Avatar initials={d.initials} color={d.avatarColor} />
                <div className="flex-1">
                  <p className="font-bold text-slate-800">{d.name}</p>
                  <p className="text-sm text-slate-500">{d.specialty}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold"><Star className="h-3 w-3 fill-current" /> {d.rating}</span>
                    <span className="text-xs text-slate-400">{d.experience} yrs exp</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-teal-600">₹{d.fee}</p>
                  <Badge color="green">Available</Badge>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-300" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Date selection */}
      {step === 'date' && doctor && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 flex items-center gap-3 bg-teal-50">
            <Avatar initials={doctor.initials} color={doctor.avatarColor} size="sm" />
            <div><p className="font-bold text-slate-800 text-sm">{doctor.name}</p><p className="text-xs text-slate-500">{doctor.specialty} · ₹{doctor.fee}</p></div>
          </Card>
          <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Calendar className="h-4 w-4" /> Select Date</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {dates.map((d) => (
              <button key={d} onClick={() => { setDate(d); setStep('time'); }} className={`rounded-xl p-3 text-sm font-semibold transition-all card-lift ${date === d ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>
                {d}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep('doctor')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {/* Time selection */}
      {step === 'time' && doctor && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 flex items-center gap-3 bg-teal-50">
            <Avatar initials={doctor.initials} color={doctor.avatarColor} size="sm" />
            <div><p className="font-bold text-slate-800 text-sm">{doctor.name}</p><p className="text-xs text-slate-500">{date} · ₹{doctor.fee}</p></div>
          </Card>
          <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Clock className="h-4 w-4" /> Select Time</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {times.map((t) => (
              <button key={t} onClick={() => { setTime(t); setStep('review'); }} className={`rounded-xl p-2.5 text-sm font-semibold transition-all card-lift ${time === t ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>
                {t}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep('date')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {/* Review */}
      {step === 'review' && doctor && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <p className="text-sm font-semibold text-slate-600 mb-3">Review your appointment</p>
            <div className="flex items-center gap-3 mb-4">
              <Avatar initials={doctor.initials} color={doctor.avatarColor} />
              <div><p className="font-bold text-slate-800">{doctor.name}</p><p className="text-sm text-slate-500">{doctor.specialty}</p></div>
            </div>
            <div className="space-y-2 text-sm border-t border-slate-100 pt-3">
              <div className="flex justify-between"><span className="text-slate-400">Patient</span><span className="font-semibold text-slate-700">{state.patientName}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Date</span><span className="font-semibold text-slate-700">{date}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Time</span><span className="font-semibold text-slate-700">{time}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Consultation Fee</span><span className="font-semibold text-teal-600">₹{doctor.fee}</span></div>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('time')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={() => setStep('payment')} className="flex-1">Proceed to Payment <ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
      )}

      {/* Payment */}
      {step === 'payment' && doctor && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <p className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2"><CreditCard className="h-4 w-4" /> Mock Payment</p>
            <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Consultation Fee</span><span className="font-semibold text-slate-700">₹{doctor.fee}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Platform Fee</span><span className="font-semibold text-slate-700">₹0</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Total</span><span className="font-bold text-teal-600">₹{doctor.fee}</span></div>
            </div>
            <div className="mt-4 rounded-xl border-2 border-dashed border-slate-200 p-4 text-center">
              <CreditCard className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">Demo payment — no real charge</p>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('review')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={confirm} disabled={paying} className="flex-1">
              {paying ? 'Processing...' : `Pay ₹${doctor.fee} & Confirm`}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
