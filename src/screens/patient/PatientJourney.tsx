import { useStore } from '@/store/StoreContext';
import { Card, Badge, SectionHeader, Button } from '@/components/ui';
import { CheckCircle2, Circle, Clock, MapPin, HeartPulse, FlaskConical, Pill, Users, Calendar, Scan, CalendarPlus } from 'lucide-react';
import type { PatientScreen } from '../PatientApp';

const stepIcons: Record<string, typeof Clock> = {
  appointment: Calendar,
  test: FlaskConical,
  scan: Scan,
  queue: Clock,
  pharmacy: Pill,
  billing: MapPin,
  navigation: MapPin,
  assistance: Users,
};

export function PatientJourney({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const { state } = useStore();
  const completedCount = state.journey.filter((j) => j.status === 'done').length;
  const progress = (completedCount / state.journey.length) * 100;

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <SectionHeader title="Care Journey" subtitle="Your visit at a glance" icon={<HeartPulse className="h-5 w-5" />} />
      </div>

      {/* Progress card */}
      <Card className="p-5 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="flex items-center justify-between mb-2">
          <p className="font-semibold text-slate-700">Journey Progress</p>
          <span className="text-sm font-bold text-teal-600">{completedCount} of {state.journey.length} steps</span>
        </div>
        <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-gradient-to-r from-teal-400 to-blue-500 rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
      </Card>

      {/* Vertical journey */}
      <Card className="p-5 sm:p-6">
        <div className="relative">
          <div className="absolute left-[23px] top-3 bottom-3 w-1 journey-line rounded-full opacity-30" />
          <div className="space-y-5">
            {state.journey.map((step, idx) => {
              const Icon = stepIcons[step.type] || Clock;
              return (
                <div key={step.id} className="relative flex items-start gap-4">
                  {/* Node */}
                  <div className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-4 ring-white transition-all ${
                    step.status === 'done' ? 'bg-gradient-to-br from-teal-400 to-teal-600 text-white' :
                    step.status === 'active' ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-glow' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {step.status === 'done' ? <CheckCircle2 className="h-6 w-6" /> : <Icon className="h-5 w-5" />}
                    {step.status === 'active' && <div className="absolute inset-0 rounded-full constellation-pulse bg-blue-400/30" />}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 rounded-2xl p-4 transition-all ${
                    step.status === 'active' ? 'bg-blue-50 ring-1 ring-blue-200' :
                    step.status === 'done' ? 'bg-teal-50/50' : 'bg-slate-50/50'
                  }`}>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-400">{step.time}</span>
                          {step.status === 'active' && <Badge color="blue" pulse>Current</Badge>}
                          {step.status === 'done' && <Badge color="green">Completed</Badge>}
                          {step.status === 'upcoming' && <Badge color="gray">Upcoming</Badge>}
                        </div>
                        <h3 className="font-bold text-slate-800 mt-0.5">{step.title}</h3>
                        <p className="text-sm text-slate-500">{step.detail}</p>
                      </div>
                    </div>
                    {step.location && (
                      <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin className="h-3.5 w-3.5" /> {step.location}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Button variant="outline" size="sm" onClick={() => onNavigate('book-appointment')} className="w-full">
          <CalendarPlus className="h-4 w-4" /> Add Appointment
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate('tests')} className="w-full">
          <FlaskConical className="h-4 w-4" /> Book Test
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate('find-way')} className="w-full">
          <MapPin className="h-4 w-4" /> Find Way
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate('assistance')} className="w-full">
          <Users className="h-4 w-4" /> Get Help
        </Button>
      </div>
    </div>
  );
}
