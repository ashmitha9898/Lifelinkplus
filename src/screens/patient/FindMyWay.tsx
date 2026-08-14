import { useState, useEffect } from 'react';
import { Card, Button, Badge, SectionHeader } from '@/components/ui';
import { HOSPITAL_DESTINATIONS } from '@/store/demoData';
import {
  MapPin, Heart, Scan, FlaskConical, Pill, Receipt, Siren, ConciergeBell, BedSingle,
  Navigation, Footprints, CheckCircle2, ArrowRight, Clock, HeartHandshake
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Heart, Scan, FlaskConical, Pill, Receipt, Siren, ConciergeBell, BedSingle,
};

const routeSteps: Record<string, { label: string; icon: string }[]> = {
  cardiology: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Lift', icon: 'lift' },
    { label: '2nd Floor', icon: 'floor' },
    { label: 'Cardiology', icon: 'heart' },
  ],
  radiology: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Lift', icon: 'lift' },
    { label: '2nd Floor', icon: 'lift' },
    { label: 'Radiology', icon: 'scan' },
  ],
  laboratory: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Corridor B', icon: 'walk' },
    { label: '1st Floor', icon: 'floor' },
    { label: 'Laboratory', icon: 'lab' },
  ],
  pharmacy: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Ground Floor', icon: 'floor' },
    { label: 'Pharmacy', icon: 'pill' },
  ],
  billing: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Ground Floor', icon: 'floor' },
    { label: 'Billing Counter', icon: 'receipt' },
  ],
  emergency: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Emergency Wing', icon: 'walk' },
    { label: 'Emergency', icon: 'siren' },
  ],
  reception: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Reception', icon: 'bell' },
  ],
  rooms: [
    { label: 'Main Entrance', icon: 'entrance' },
    { label: 'Lift', icon: 'lift' },
    { label: '3rd Floor', icon: 'floor' },
    { label: 'Rooms', icon: 'bed' },
  ],
};

export function FindMyWay({ initialDestination = '' }: { initialDestination?: string }) {
  const [selected, setSelected] = useState(initialDestination);
  const [routing, setRouting] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const dest = HOSPITAL_DESTINATIONS.find((d) => d.id === selected);
  const steps = selected ? routeSteps[selected] || [] : [];

  const startRoute = () => {
    setRouting(true);
    setActiveStep(0);
  };

  useEffect(() => {
    if (routing && activeStep >= 0 && activeStep < steps.length - 1) {
      const t = setTimeout(() => setActiveStep((s) => s + 1), 900);
      return () => clearTimeout(t);
    }
    if (routing && activeStep === steps.length - 1) {
      const t = setTimeout(() => setRouting(false), 1200);
      return () => clearTimeout(t);
    }
  }, [routing, activeStep, steps.length]);

  return (
    <div className="space-y-5 animate-fade-in max-w-3xl mx-auto">
      <SectionHeader title="Find My Way" subtitle="Navigate inside the hospital" icon={<MapPin className="h-5 w-5" />} />

      {/* Destination grid */}
      <div>
        <p className="text-sm font-semibold text-slate-600 mb-3">Select destination</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {HOSPITAL_DESTINATIONS.map((d) => {
            const Icon = iconMap[d.icon] || MapPin;
            const active = selected === d.id;
            return (
              <button
                key={d.id}
                onClick={() => { setSelected(d.id); setRouting(false); setActiveStep(-1); }}
                className={`flex flex-col items-center gap-2 rounded-2xl p-4 transition-all card-lift ${
                  active ? 'bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50'
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-semibold text-center">{d.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Route display */}
      {dest && (
        <Card className="p-5 animate-scale-in">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <p className="text-xs text-slate-400 font-medium">Route to</p>
              <p className="font-display text-lg font-bold text-slate-800">{dest.name}</p>
            </div>
            <div className="flex gap-2">
              <Badge color="blue"><Footprints className="h-3 w-3" /> {dest.distance}</Badge>
              <Badge color="teal"><Clock className="h-3 w-3" /> {dest.time}</Badge>
            </div>
          </div>

          {/* Route steps */}
          <div className="relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200 rounded-full" />
            <div className={`absolute left-[19px] top-2 w-0.5 bg-gradient-to-b from-teal-400 to-blue-500 rounded-full transition-all duration-500 ${
              routing ? '' : 'opacity-0'
            }`} style={{ height: routing ? `${(activeStep / (steps.length - 1)) * 100}%` : '0%' }} />
            <div className="space-y-3">
              {steps.map((s, i) => {
                const done = routing && i < activeStep;
                const current = routing && i === activeStep;
                return (
                  <div key={i} className="relative flex items-center gap-4">
                    <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-white transition-all ${
                      done ? 'bg-teal-500 text-white' :
                      current ? 'bg-blue-500 text-white shadow-glow scale-110' :
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {done ? <CheckCircle2 className="h-5 w-5" /> : <span className="text-sm font-bold">{i + 1}</span>}
                      {current && <div className="absolute inset-0 rounded-full constellation-pulse bg-blue-400/30" />}
                    </div>
                    <div className={`flex-1 rounded-xl px-3 py-2 transition-all ${
                      current ? 'bg-blue-50 ring-1 ring-blue-200' : done ? 'bg-teal-50/50' : 'bg-slate-50/50'
                    }`}>
                      <p className={`text-sm font-semibold ${current ? 'text-blue-700' : done ? 'text-teal-700' : 'text-slate-600'}`}>{s.label}</p>
                    </div>
                    {i < steps.length - 1 && <ArrowRight className="absolute -bottom-2 left-5 h-3 w-3 text-slate-300 rotate-90" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            {!routing && activeStep < 0 && (
              <Button onClick={startRoute} className="w-full"><Navigation className="h-4 w-4" /> Start Route</Button>
            )}
            {routing && (
              <Button disabled className="w-full"><Footprints className="h-4 w-4 animate-pulse" /> Navigating... Step {activeStep + 1}/{steps.length}</Button>
            )}
            {!routing && activeStep >= 0 && (
              <div className="text-center">
                <Badge color="green" pulse><CheckCircle2 className="h-3 w-3" /> Route Complete</Badge>
                <Button variant="outline" size="sm" onClick={startRoute} className="mt-2 w-full">Restart Route</Button>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Contextual Get Help */}
      {dest && (
        <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shrink-0">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800 text-sm">Need help getting there?</p>
              <p className="text-xs text-slate-500">A Care Navigator can assist you.</p>
            </div>
            <Button size="sm" onClick={() => { window.dispatchEvent(new CustomEvent('lifelink-get-help')); }}>GET HELP</Button>
          </div>
        </Card>
      )}

      {/* Hospital map illustration */}
      {!dest && (
        <Card className="p-8">
          <div className="flex flex-col items-center text-center">
            <div className="relative w-full max-w-sm h-48 mb-4">
              {/* Simple building illustration */}
              <svg viewBox="0 0 300 200" className="w-full h-full">
                <rect x="40" y="40" width="220" height="140" rx="12" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
                <rect x="60" y="60" width="60" height="50" rx="6" fill="#99f6e4" stroke="#5fdcd0" strokeWidth="1.5" />
                <rect x="130" y="60" width="60" height="50" rx="6" fill="#99f6e4" stroke="#5fdcd0" strokeWidth="1.5" />
                <rect x="200" y="60" width="60" height="50" rx="6" fill="#99f6e4" stroke="#5fdcd0" strokeWidth="1.5" />
                <rect x="60" y="120" width="180" height="40" rx="6" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
                <rect x="135" y="30" width="30" height="20" rx="4" fill="#7dd3fc" />
                <text x="150" y="44" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">H</text>
                <circle cx="150" cy="100" r="8" fill="#1ba89f" className="animate-float" />
              </svg>
            </div>
            <p className="text-sm text-slate-400">Select a destination above to see directions</p>
          </div>
        </Card>
      )}
    </div>
  );
}
