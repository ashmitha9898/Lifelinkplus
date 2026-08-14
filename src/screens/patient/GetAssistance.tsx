import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Avatar, Badge, SectionHeader } from '@/components/ui';
import { NAVIGATORS } from '@/store/demoData';
import { genId } from '@/store/reducer';
import {
  HeartPulse, Star, CheckCircle2, ChevronRight, ChevronLeft, CreditCard, Clock,
  Languages, Navigation, Calendar, FlaskConical, Users, Clock3
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { AssistanceType, AssistanceRequest } from '@/store/types';

type Step = 'type' | 'navigator' | 'time' | 'payment' | 'confirmed';

const assistanceOptions: { type: AssistanceType; icon: LucideIcon; desc: string }[] = [
  { type: 'Navigation', icon: Navigation, desc: 'Help finding departments, rooms and hospital facilities.' },
  { type: 'Appointment Help', icon: Calendar, desc: 'Help with appointments, check-in and coordination.' },
  { type: 'Test/Scan Help', icon: FlaskConical, desc: 'Help with tests, scans, preparation and finding the correct department.' },
  { type: 'Elderly Support', icon: Users, desc: 'Help elderly patients move through their hospital journey.' },
  { type: 'Queue Assistance', icon: Clock3, desc: 'Help with queues, waiting areas and next-step coordination.' },
];

const locations = ['Main Entrance', 'Reception', 'Radiology', 'Laboratory', 'Pharmacy', 'Cardiology', 'Emergency'];
const times = ['ASAP (Now)', 'In 30 min', 'In 1 hour', 'In 2 hours', 'Today, 3:00 PM', 'Today, 5:00 PM'];

export function GetAssistance({ onDone }: { onDone: () => void }) {
  const { state, dispatch } = useStore();
  const [step, setStep] = useState<Step>('type');
  const [navId, setNavId] = useState('');
  const [language, setLanguage] = useState('English');
  const [genderPref, setGenderPref] = useState('No Preference');
  const [assistanceType, setAssistanceType] = useState<AssistanceType>('Navigation');
  const [location, setLocation] = useState('Main Entrance');
  const [time, setTime] = useState('ASAP (Now)');
  const [paying, setPaying] = useState(false);

  const navigator = NAVIGATORS.find((n) => n.id === navId);
  const stepOrder: Step[] = ['type', 'navigator', 'time', 'payment', 'confirmed'];
  const stepIdx = stepOrder.indexOf(step);

  const filteredNavs = NAVIGATORS.filter((n) => {
    if (genderPref !== 'No Preference' && n.gender !== genderPref) return false;
    if (language !== 'English' && !n.languages.includes(language)) return false;
    return true;
  });

  const confirm = () => {
    if (!navigator) return;
    setPaying(true);
    setTimeout(() => {
      const req: AssistanceRequest = {
        id: genId('ar'),
        patientName: state.patientName,
        navigatorName: navigator.name,
        navigatorId: navigator.id,
        language,
        genderPreference: genderPref,
        assistanceType,
        location,
        status: 'new',
        fee: navigator.fee,
        time,
        createdAt: Date.now(),
        history: [{ status: 'new', at: Date.now() }],
      };
      dispatch({ type: 'ADD_ASSISTANCE_REQUEST', request: req });
      setPaying(false);
      setStep('confirmed');
    }, 1500);
  };

  if (step === 'confirmed' && navigator) {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-scale-in">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-800">Care Navigator Assigned</h2>
        <p className="text-slate-500 mt-1 text-center max-w-xs">
          Your request for {assistanceType} has been sent. {navigator.name} will assist you.
        </p>
        <Card className="mt-6 p-5 w-full max-w-sm">
          <div className="flex items-center gap-3 mb-4">
            <Avatar initials={navigator.initials} color={navigator.avatarColor} size="lg" />
            <div>
              <p className="font-bold text-slate-800">{navigator.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold"><Star className="h-3 w-3 fill-current" /> {navigator.rating}</span>
                <span className="text-xs text-slate-400">· {navigator.experience} yrs</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{navigator.languages.join(' • ')}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm border-t border-slate-100 pt-3">
            <div className="flex justify-between"><span className="text-slate-400">Assistance</span><span className="font-semibold text-slate-700">{assistanceType}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="font-semibold text-slate-700">{location}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Time</span><span className="font-semibold text-slate-700">{time}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Fee Paid</span><span className="font-semibold text-teal-600">₹{navigator.fee}</span></div>
          </div>
        </Card>
        <p className="mt-4 text-xs text-slate-400">Request sent to Care Navigator Dashboard. Status will update as your navigator accepts and assists.</p>
        <Button onClick={onDone} className="mt-6">Done</Button>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="GET ASSISTANCE" subtitle="Book a Care Navigator for guidance, navigation and support" icon={<HeartPulse className="h-5 w-5" />} />

      <Card className="p-5 bg-gradient-to-br from-teal-50 via-white to-blue-50 border-teal-200 overflow-hidden relative">
        <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-teal-100/40 blur-2xl" />
        <div className="relative flex flex-col sm:flex-row items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft shrink-0">
            <HeartPulse className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg font-bold text-slate-800">Need help during your hospital visit?</h3>
            <p className="text-sm text-slate-600 mt-1">Book a Care Navigator for guidance, navigation and support throughout your hospital journey.</p>
            <div className="flex items-center gap-2 mt-3">
              <Badge color="teal" pulse>BOOK A CARE NAVIGATOR</Badge>
              <span className="text-xs text-slate-400">Select assistance type below</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-1.5">
        {stepOrder.slice(0, 4).map((s, i) => (
          <div key={s} className="flex-1"><div className={`h-1.5 rounded-full transition-all ${i <= stepIdx ? 'bg-teal-500' : 'bg-slate-200'}`} /></div>
        ))}
      </div>

      {/* Step 1: What do you need help with? */}
      {step === 'type' && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-sm font-semibold text-slate-600">What do you need help with?</p>
          <div className="space-y-3">
            {assistanceOptions.map((opt) => (
              <button
                key={opt.type}
                onClick={() => { setAssistanceType(opt.type); setStep('navigator'); }}
                className={`group flex items-start gap-4 rounded-2xl p-4 text-left transition-all card-lift w-full ${
                  assistanceType === opt.type ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-soft ring-2 ring-teal-400' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 transition-all ${
                  assistanceType === opt.type ? 'bg-white/20 text-white' : 'bg-teal-50 text-teal-600 group-hover:scale-110'
                }`}>
                  <opt.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">{opt.type}</p>
                  <p className={`text-xs mt-0.5 ${assistanceType === opt.type ? 'text-white/80' : 'text-slate-500'}`}>{opt.desc}</p>
                </div>
                <ChevronRight className={`h-5 w-5 shrink-0 ${assistanceType === opt.type ? 'text-white/60' : 'text-slate-300'}`} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Navigator selection with filters */}
      {step === 'navigator' && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 bg-teal-50 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white">
              {assistanceOptions.find((o) => o.type === assistanceType)?.icon && (() => {
                const Icon = assistanceOptions.find((o) => o.type === assistanceType)!.icon;
                return <Icon className="h-5 w-5" />;
              })()}
            </div>
            <div><p className="font-bold text-slate-800 text-sm">{assistanceType}</p><p className="text-xs text-slate-500">Selected assistance type</p></div>
          </Card>

          <Card className="p-4">
            <p className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2"><Languages className="h-4 w-4" /> Preferences</p>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-400 mb-1.5">Language</p>
                <div className="flex gap-2 flex-wrap">
                  {['English', 'Tamil', 'Hindi'].map((l) => (
                    <button key={l} onClick={() => setLanguage(l)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${language === l ? 'bg-teal-500 text-white' : 'bg-slate-50 text-slate-500 ring-1 ring-slate-100'}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1.5">Gender Preference</p>
                <div className="flex gap-2 flex-wrap">
                  {['No Preference', 'Male', 'Female'].map((g) => (
                    <button key={g} onClick={() => setGenderPref(g)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${genderPref === g ? 'bg-teal-500 text-white' : 'bg-slate-50 text-slate-500 ring-1 ring-slate-100'}`}>{g}</button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div>
            <p className="text-xs text-slate-400 mb-1.5">Your location</p>
            <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none">
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <p className="text-sm font-semibold text-slate-600">Available Care Navigators</p>
          <div className="space-y-3">
            {filteredNavs.map((n) => (
              <Card key={n.id} onClick={() => { setNavId(n.id); setStep('time'); }} className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar initials={n.initials} color={n.avatarColor} />
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{n.name}</p>
                    <p className="text-xs text-slate-500">{n.gender} · {n.languages.join(' • ')}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold"><Star className="h-3 w-3 fill-current" /> {n.rating}</span>
                      <span className="text-xs text-slate-400">{n.experience} years</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-teal-600">₹{n.fee}<span className="text-xs font-normal text-slate-400">/hr</span></p>
                    <ChevronRight className="h-4 w-4 text-slate-300 ml-auto" />
                  </div>
                </div>
              </Card>
            ))}
            {filteredNavs.length === 0 && (
              <Card className="p-6 text-center"><p className="text-sm text-slate-400">No navigators match your preferences. Try adjusting filters.</p></Card>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep('type')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {/* Step 3: Time */}
      {step === 'time' && navigator && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-4 flex items-center gap-3 bg-teal-50">
            <Avatar initials={navigator.initials} color={navigator.avatarColor} size="sm" />
            <div><p className="font-bold text-slate-800 text-sm">{navigator.name}</p><p className="text-xs text-slate-500">{assistanceType} · {location}</p></div>
          </Card>
          <p className="text-sm font-semibold text-slate-600 flex items-center gap-2"><Clock className="h-4 w-4" /> When do you need assistance?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {times.map((t) => (
              <button key={t} onClick={() => { setTime(t); setStep('payment'); }} className={`rounded-xl p-3 text-sm font-semibold transition-all ${time === t ? 'bg-teal-500 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'}`}>{t}</button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep('navigator')}><ChevronLeft className="h-4 w-4" /> Back</Button>
        </div>
      )}

      {/* Step 4: Payment */}
      {step === 'payment' && navigator && (
        <div className="space-y-4 animate-fade-in">
          <Card className="p-5">
            <p className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2"><CreditCard className="h-4 w-4" /> Mock Payment</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Navigator</span><span className="font-semibold text-slate-700">{navigator.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Assistance</span><span className="font-semibold text-slate-700">{assistanceType}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="font-semibold text-slate-700">{location}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Time</span><span className="font-semibold text-slate-700">{time}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-2"><span className="font-bold text-slate-700">Total</span><span className="font-bold text-teal-600">₹{navigator.fee}</span></div>
            </div>
            <div className="mt-4 rounded-xl border-2 border-dashed border-slate-200 p-4 text-center">
              <CreditCard className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">Demo payment — no real charge</p>
            </div>
          </Card>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('time')}><ChevronLeft className="h-4 w-4" /> Back</Button>
            <Button onClick={confirm} disabled={paying} className="flex-1">{paying ? 'Processing...' : `Pay ₹${navigator.fee} & Confirm`}</Button>
          </div>
        </div>
      )}
    </div>
  );
}
