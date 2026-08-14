import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader, Button } from '@/components/ui';
import {
  CalendarPlus, Stethoscope, FlaskConical, MapPin, Users, Clock,
  HeartPulse, CheckCircle2, Circle, Building2, Navigation,
  HeartHandshake
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PatientScreen } from './PatientApp';

export function PatientHome({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const { state } = useStore();

  const quickActions: { id: PatientScreen; label: string; icon: LucideIcon; color: string }[] = [
    { id: 'book-appointment', label: 'Book Appointment', icon: CalendarPlus, color: 'from-teal-400 to-teal-600' },
    { id: 'find-doctor', label: 'Find a Doctor', icon: Stethoscope, color: 'from-blue-400 to-blue-600' },
    { id: 'tests', label: 'Tests & Scans', icon: FlaskConical, color: 'from-teal-400 to-blue-500' },
    { id: 'find-way', label: 'Find My Way', icon: MapPin, color: 'from-blue-400 to-teal-500' },
    { id: 'queue', label: 'Queue Status', icon: Clock, color: 'from-teal-500 to-blue-500' },
    { id: 'book-family', label: 'Book for Family', icon: Users, color: 'from-blue-500 to-teal-600' },
  ];

  const activeStep = state.journey.find((j) => j.status === 'active');
  const upcomingStep = state.journey.find((j) => j.status === 'upcoming');
  const nextStep = activeStep || upcomingStep;
  const completedCount = state.journey.filter((j) => j.status === 'done').length;
  const progress = (completedCount / state.journey.length) * 100;

  // Map journey step to Find My Way destination
  const journeyToDestination: Record<string, string> = {
    'CT Scan': 'radiology',
    'MRI': 'radiology',
    'X-Ray': 'radiology',
    'Ultrasound': 'radiology',
    'Blood Test': 'laboratory',
    'ECG': 'cardiology',
    'Pharmacy': 'pharmacy',
    'Queue': 'billing',
    'Doctor Appointment': 'cardiology',
  };
  const nextDestId = nextStep ? journeyToDestination[nextStep.title] || '' : '';

  // Count steps away
  const nextStepIndex = state.journey.findIndex((j) => j.id === nextStep?.id);
  const stepsAway = nextStepIndex >= 0 ? nextStepIndex - completedCount : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero greeting */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500 via-teal-600 to-blue-600 p-6 sm:p-8 text-white shadow-soft">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-white/5 blur-3xl" />
        <div className="relative">
          <p className="text-white/70 text-sm font-medium">Good morning,</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-0.5">{state.patientName}</h1>
          <p className="text-white/90 text-sm mt-2 font-semibold">Connecting Every Step of Care</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-sm font-semibold text-white/90">{completedCount}/{state.journey.length}</span>
          </div>
        </div>
      </div>

      {/* Care Journey preview */}
      <div>
        <SectionHeader title="Care Journey" subtitle="Your visit at a glance" icon={<HeartPulse className="h-5 w-5" />} />
        <Card className="p-5">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 journey-line rounded-full" />
            <div className="space-y-4">
              {state.journey.map((step) => (
                <div key={step.id} className="relative flex items-start gap-4">
                  <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
                    step.status === 'done' ? 'bg-teal-500 text-white' :
                    step.status === 'active' ? 'bg-blue-500 text-white' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {step.status === 'done' ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-400">{step.time}</span>
                      {step.status === 'active' && <Badge color="blue" pulse>Now</Badge>}
                      {step.status === 'done' && <Badge color="green">Done</Badge>}
                    </div>
                    <p className="font-semibold text-slate-800 text-sm mt-0.5">{step.title}</p>
                    <p className="text-xs text-slate-500">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* YOUR NEXT STEP */}
      {nextStep && (
        <div>
          <SectionHeader title="Your Next Step" subtitle="What to do next" icon={<Navigation className="h-5 w-5" />} />
          <Card className="p-5 bg-gradient-to-br from-blue-50 to-teal-50 border-teal-200">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-600 text-white shadow-soft shrink-0">
                <Navigation className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge color="blue" pulse>Up Next</Badge>
                  {stepsAway > 0 && <span className="text-xs text-slate-400 font-medium">{stepsAway} step{stepsAway > 1 ? 's' : ''} away</span>}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-800">{nextStep.title}</h3>
                <p className="text-sm text-slate-600">{nextStep.detail}</p>
                <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {nextStep.time}</span>
                  {nextStep.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {nextStep.location}</span>}
                </div>
                {nextDestId && (
                  <Button size="sm" onClick={() => onNavigate('find-way')} className="mt-3">
                    <Navigation className="h-4 w-4" /> Find My Way
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* GET HELP section */}
      <div>
        <Card className="p-6 bg-gradient-to-br from-teal-50 via-white to-blue-50 border-teal-200 overflow-hidden relative">
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-teal-100/40 blur-2xl" />
          <div className="relative flex flex-col sm:flex-row items-start gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft shrink-0">
              <HeartHandshake className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold text-slate-800">Need help during your hospital visit?</h3>
              <p className="text-sm text-slate-600 mt-1">
                Get support from a Care Navigator for navigation, appointments, tests, scans, queues and elderly assistance.
              </p>
              <Button size="lg" onClick={() => onNavigate('assistance')} className="mt-4">
                <HeartHandshake className="h-5 w-5" /> GET HELP
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <div>
        <SectionHeader title="Quick Actions" subtitle="Everything you need, one tap away" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => onNavigate(action.id)}
              className="group flex flex-col items-start gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-slate-100 card-lift hover:shadow-soft transition-all text-left"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${action.color} text-white shadow-soft group-hover:scale-110 transition-transform`}>
                <action.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-slate-700">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hospital info */}
      <Card className="p-5 bg-gradient-to-br from-blue-50 to-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-soft">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold text-slate-800">LifeLink Demo Hospital</p>
            <p className="text-sm text-slate-500">Connecting Every Step of Care</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
