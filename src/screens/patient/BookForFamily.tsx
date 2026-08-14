import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Badge, SectionHeader, Modal } from '@/components/ui';
import { DOCTORS, TEST_INFO } from '@/store/demoData';
import { genId } from '@/store/reducer';
import { Users, UserPlus, ChevronRight, ChevronLeft, CheckCircle2, CreditCard, Calendar, Clock, Heart } from 'lucide-react';
import type { Appointment, TestBooking, TestType, FamilyMember } from '@/store/types';

type Step = 'family' | 'service' | 'slot' | 'payment' | 'confirmed';
const relations = ['Mother', 'Father', 'Child', 'Spouse', 'Other'];
const dates = ['Today', 'Tomorrow', 'Wed, Aug 14', 'Thu, Aug 15', 'Fri, Aug 16'];
const times = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

export function BookForFamily({ onDone }: { onDone: () => void }) {
  const { state, dispatch } = useStore();
  const [step, setStep] = useState<Step>('family');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState('Mother');
  const [newAge, setNewAge] = useState('');
  const [memberId, setMemberId] = useState('');
  const [serviceType, setServiceType] = useState<'doctor' | 'test'>('doctor');
  const [doctorId, setDoctorId] = useState('');
  const [testType, setTestType] = useState<TestType | ''>('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [paying, setPaying] = useState(false);

  const member = state.familyMembers.find((f) => f.id === memberId);
  const doctor = DOCTORS.find((d) => d.id === doctorId);
  const tInfo = testType ? TEST_INFO[testType as string] : null;
  const fee = serviceType === 'doctor' ? doctor?.fee || 0 : tInfo?.fee || 0;

  const addMember = () => {
    if (!newName) return;
    const m: FamilyMember = { id: genId('fm'), name: newName, relation: newRelation, age: newAge ? parseInt(newAge) : undefined };
    dispatch({ type: 'ADD_FAMILY_MEMBER', member: m });
    setNewName(''); setNewAge(''); setShowAdd(false);
  };

  const confirm = () => {
    setPaying(true);
    setTimeout(() => {
      if (serviceType === 'doctor' && doctor) {
        const appt: Appointment = {
          id: genId('appt'), doctorName: doctor.name, specialty: doctor.specialty,
          date, time, fee: doctor.fee, status: 'confirmed', patientName: member?.name || 'Family Member', createdAt: Date.now(),
        };
        dispatch({ type: 'ADD_APPOINTMENT', appointment: appt });
      } else if (serviceType === 'test' && testType && tInfo) {
        const tb: TestBooking = {
          id: genId('tb'), testType: testType as TestType, date, time, location: tInfo.location,
          fee: tInfo.fee, status: 'confirmed', patientName: member?.name || 'Family Member', createdAt: Date.now(),
        };
        dispatch({ type: 'ADD_TEST_BOOKING', booking: tb });
      }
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
        <h2 className="font-display text-2xl font-bold text-slate-800">Booking Confirmed</h2>
        <p className="text-slate-500 mt-1 text-center max-w-xs">
          {serviceType === 'doctor' ? `Appointment with ${doctor?.name}` : testType} for {member?.name} confirmed.
        </p>
        <Button onClick={onDone} className="mt-6">Done</Button>
      </div>
    );
  }

  const stepOrder: Step[] = ['family', 'service', 'slot', 'payment', 'confirmed'];
  const stepIdx = stepOrder.indexOf(step);

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Book for Family" subtitle="Book appointments for your loved ones" icon={<Users className="h-5 w-5" />} />

      <div className="flex items-center gap-1.5">
        {stepOrder.slice(0, 4).map((s, i) => (
          <div key={s} className="flex-1"><div className={`h-1.5 rounded-full transition-all ${i <= stepIdx ? 'bg-teal-500' : 'bg-slate-200'}`} /></div>
        ))}
      </div>

      {step === 'family' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">Select family member</p>
            <Button size="sm" variant="outline" onClick={() => setShowAdd(true)}><UserPlus className="h-4 w-4" /> Add</Button>
          </div>
          <div className="space-y-2">
            {state.familyMembers.map((m) => (
              <Card key={m.id} onClick={() => { setMemberId(m.id); setStep('service'); }} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-500 text-white font-bold text-sm">
                    {m.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{m.name}</p>
                    <p className="text-xs text-slate-500">{m.relation}{m.age ? ` · ${m.age} yrs` : ''}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-300" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {step === 'service' && member && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 bg-teal-50"><p className="font-bold text-slate-800 text-sm">{member.name}</p><p className="text-xs text-slate-500">{member.relation}</p></Card>
          <p className="text-sm font-semibold text-slate-600">What do you want to book?</p>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setServiceType('doctor')} className={`rounded-2xl p-5 text-center transition-all ${serviceType === 'doctor' ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600'}`}>
              <Heart className="h-6 w-6 mx-auto mb-2" /><p className="text-sm font-semibold">Doctor</p>
            </button>
            <button onClick={() => setServiceType('test')} className={`rounded-2xl p-5 text-center transition-all ${serviceType === 'test' ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600'}`}>
              <Calendar className="h-6 w-6 mx-auto mb-2" /><p className="text-sm font-semibold">Test/Scan</p>
            </button>
          </div>

          {serviceType === 'doctor' && (
            <div className="space-y-2 animate-fade-in">
              <p className="text-sm font-semibold text-slate-600">Select doctor</p>
              {DOCTORS.map((d) => (
                <Card key={d.id} onClick={() => { setDoctorId(d.id); setStep('slot'); }} className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-white font-bold text-xs" style={{ background: 'linear-gradient(135deg, #34c2b8, #59b0ff)' }}>{d.initials}</div>
                    <div className="flex-1"><p className="font-semibold text-slate-800 text-sm">{d.name}</p><p className="text-xs text-slate-500">{d.specialty}</p></div>
                    <span className="text-sm font-bold text-teal-600">₹{d.fee}</span>
                    <ChevronRight className="h-4 w-4 text-slate-300" />
                  </div>
                </Card>
              ))}
            </div>
          )}

          {serviceType === 'test' && (
            <div className="space-y-2 animate-fade-in">
              <p className="text-sm font-semibold text-slate-600">Select test</p>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(TEST_INFO) as string[]).map((t) => (
                  <button key={t} onClick={() => { setTestType(t as TestType); setStep('slot'); }} className="rounded-xl p-3 text-sm font-semibold bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50 text-left">
                    {t}<span className="block text-xs text-teal-600 font-bold mt-0.5">₹{TEST_INFO[t].fee}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={() => setStep('family')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {step === 'slot' && member && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 bg-teal-50">
            <p className="font-bold text-slate-800 text-sm">{member.name}</p>
            <p className="text-xs text-slate-500">{serviceType === 'doctor' ? doctor?.name : testType} · ₹{fee}</p>
          </Card>
          <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Calendar className="h-4 w-4" /> Date</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {dates.map((d) => (
              <button key={d} onClick={() => setDate(d)} className={`rounded-xl p-3 text-sm font-semibold transition-all ${date === d ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>{d}</button>
            ))}
          </div>
          {date && (
            <>
              <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Clock className="h-4 w-4" /> Time</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {times.map((t) => (
                  <button key={t} onClick={() => { setTime(t); setStep('payment'); }} className={`rounded-xl p-2.5 text-sm font-semibold transition-all ${time === t ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>{t}</button>
                ))}
              </div>
            </>
          )}
          <Button variant="ghost" size="sm" onClick={() => setStep('service')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {step === 'payment' && member && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <p className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2"><CreditCard className="h-4 w-4" /> Mock Payment</p>
            <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">For</span><span className="font-semibold text-slate-700">{member.name} ({member.relation})</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Service</span><span className="font-semibold text-slate-700">{serviceType === 'doctor' ? doctor?.name : testType}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Date & Time</span><span className="font-semibold text-slate-700">{date}, {time}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Total</span><span className="font-bold text-teal-600">₹{fee}</span></div>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('slot')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={confirm} disabled={paying} className="flex-1">{paying ? 'Processing...' : `Pay ₹${fee} & Confirm`}</Button>
          </div>
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Family Member">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1.5">Name</label>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Enter name" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1.5">Relation</label>
            <div className="flex gap-2 flex-wrap">
              {relations.map((r) => (
                <button key={r} onClick={() => setNewRelation(r)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${newRelation === r ? 'bg-teal-500 text-white' : 'bg-slate-50 text-slate-500 ring-1 ring-slate-100'}`}>{r}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1.5">Age (optional)</label>
            <input value={newAge} onChange={(e) => setNewAge(e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder="Age" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none" />
          </div>
          <Button onClick={addMember} className="w-full" disabled={!newName}>Add Member</Button>
        </div>
      </Modal>
    </div>
  );
}
