import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Badge, SectionHeader } from '@/components/ui';
import { TEST_INFO } from '@/store/demoData';
import { genId } from '@/store/reducer';
import { FlaskConical, Droplet, Pill, FileText, Clock, CheckCircle2, ChevronRight, ChevronLeft, CreditCard, Utensils, GlassWater, Scan, Calendar, HeartHandshake } from 'lucide-react';
import type { TestType, TestBooking } from '@/store/types';

const testIcons: Record<string, typeof FlaskConical> = {
  'Blood Test': Droplet,
  'X-Ray': Scan,
  'CT Scan': Scan,
  'MRI': Scan,
  'Ultrasound': FlaskConical,
  'ECG': HeartPulseLine,
};

function HeartPulseLine(props: { className?: string }) {
  return <FlaskConical {...props} />;
}

const dates = ['Today', 'Tomorrow', 'Wed, Aug 14', 'Thu, Aug 15', 'Fri, Aug 16'];
const times = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

type Step = 'select' | 'slot' | 'prep' | 'payment' | 'confirmed';

export function TestsScans({ onDone }: { onDone: () => void }) {
  const { state, dispatch } = useStore();
  const [step, setStep] = useState<Step>('select');
  const [testType, setTestType] = useState<TestType | ''>('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [paying, setPaying] = useState(false);

  const info = testType ? TEST_INFO[testType] : null;
  const stepOrder: Step[] = ['select', 'slot', 'prep', 'payment', 'confirmed'];
  const stepIdx = stepOrder.indexOf(step);

  const confirm = () => {
    if (!testType || !info) return;
    setPaying(true);
    setTimeout(() => {
      const booking: TestBooking = {
        id: genId('tb'),
        testType: testType as TestType,
        date,
        time,
        location: info.location,
        fee: info.fee,
        status: 'confirmed',
        patientName: state.patientName,
        createdAt: Date.now(),
      };
      dispatch({ type: 'ADD_TEST_BOOKING', booking });
      setPaying(false);
      setStep('confirmed');
    }, 1500);
  };

  if (step === 'confirmed' && testType && info) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-scale-in">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-800">{testType} Booked</h2>
        <p className="text-slate-500 mt-1 text-center max-w-xs">Your {testType} is scheduled on {date} at {time} in {info.location}.</p>
        <Card className="mt-6 p-5 w-full max-w-sm">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Test</span><span className="font-semibold text-slate-700">{testType}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Date & Time</span><span className="font-semibold text-slate-700">{date}, {time}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="font-semibold text-slate-700">{info.location}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Fee Paid</span><span className="font-semibold text-teal-600">₹{info.fee}</span></div>
          </div>
        </Card>
        <p className="mt-4 text-xs text-slate-400">Added to your Care Journey, Bookings & Notifications</p>
        <Button onClick={onDone} className="mt-6">Done</Button>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Tests & Scans" subtitle="Book lab tests and scans" icon={<FlaskConical className="h-5 w-5" />} />

      <div className="flex items-center gap-1.5">
        {stepOrder.slice(0, 4).map((s, i) => (
          <div key={s} className="flex-1"><div className={`h-1.5 rounded-full transition-all ${i <= stepIdx ? 'bg-teal-500' : 'bg-slate-200'}`} /></div>
        ))}
      </div>

      {/* Select test */}
      {step === 'select' && (
        <div className="space-y-3 animate-fade-in">
          <p className="text-sm font-semibold text-slate-600">Select a test or scan</p>
          {(Object.keys(TEST_INFO) as TestType[]).map((t) => {
            const Icon = testIcons[t] || FlaskConical;
            return (
              <Card key={t} onClick={() => { setTestType(t); setStep('slot'); }} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 text-white shadow-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{t}</p>
                    <p className="text-xs text-slate-500">{TEST_INFO[t].location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-teal-600">₹{TEST_INFO[t].fee}</p>
                    <ChevronRight className="h-4 w-4 text-slate-300 ml-auto" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Slot selection */}
      {step === 'slot' && testType && info && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 bg-teal-50"><p className="font-bold text-slate-800">{testType}</p><p className="text-xs text-slate-500">{info.location} · ₹{info.fee}</p></Card>
          <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Calendar className="h-4 w-4" /> Select Date</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {dates.map((d) => (
              <button key={d} onClick={() => setDate(d)} className={`rounded-xl p-3 text-sm font-semibold transition-all ${date === d ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>{d}</button>
            ))}
          </div>
          {date && (
            <>
              <p className="text-sm font-semibold text-slate-600 flex items-center gap-2 mt-2"><Clock className="h-4 w-4" /> Select Time</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {times.map((t) => (
                  <button key={t} onClick={() => { setTime(t); setStep('prep'); }} className={`rounded-xl p-2.5 text-sm font-semibold transition-all ${time === t ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>{t}</button>
                ))}
              </div>
            </>
          )}
          <Button variant="ghost" size="sm" onClick={() => setStep('select')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {/* Preparation */}
      {step === 'prep' && testType && info && (
        <div className="space-y-4 animate-fade-in">
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 p-5">
            <p className="font-display font-bold text-slate-800 mb-1">Before Your Test</p>
            <p className="text-sm text-slate-500">Follow these preparation instructions</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: Utensils, label: 'Food', desc: 'Follow hospital instructions' },
              { icon: GlassWater, label: 'Water', desc: 'Follow hospital instructions' },
              { icon: Pill, label: 'Medication', desc: 'Follow healthcare provider instructions' },
              { icon: FileText, label: 'Documents', desc: 'Bring required documents' },
              { icon: Clock, label: 'Arrival', desc: 'Arrive early' },
            ].map((item) => (
              <Card key={item.label} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600 shrink-0">
                    <item.icon className="h-4.5 w-4.5" />
                  </div>
                  <div><p className="font-semibold text-slate-800 text-sm">{item.label}</p><p className="text-xs text-slate-500">{item.desc}</p></div>
                </div>
              </Card>
            ))}
          </div>
          {info.prep.length > 0 && (
            <Card className="p-4">
              <p className="text-sm font-semibold text-slate-700 mb-2">Specific preparation for {testType}:</p>
              <ul className="space-y-1.5">
                {info.prep.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700 font-medium">
            Follow the instructions provided by your hospital or healthcare provider.
          </div>
          {/* Contextual Get Help */}
          <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shrink-0">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">Need help with your test?</p>
                <p className="text-xs text-slate-500">A Care Navigator can assist you.</p>
              </div>
              <Button size="sm" onClick={() => { window.dispatchEvent(new CustomEvent('lifelink-get-help')); }}>GET HELP</Button>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('slot')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={() => setStep('payment')} className="flex-1">Proceed to Payment <ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
      )}

      {/* Payment */}
      {step === 'payment' && testType && info && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <p className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2"><CreditCard className="h-4 w-4" /> Mock Payment</p>
            <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">{testType}</span><span className="font-semibold text-slate-700">₹{info.fee}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Total</span><span className="font-bold text-teal-600">₹{info.fee}</span></div>
            </div>
            <div className="mt-4 rounded-xl border-2 border-dashed border-slate-200 p-4 text-center">
              <CreditCard className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">Demo payment — no real charge</p>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('prep')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={confirm} disabled={paying} className="flex-1">{paying ? 'Processing...' : `Pay ₹${info.fee} & Confirm`}</Button>
          </div>
        </div>
      )}
    </div>
  );
}
