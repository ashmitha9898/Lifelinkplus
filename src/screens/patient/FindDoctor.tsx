import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Avatar, Badge, SectionHeader } from '@/components/ui';
import { DOCTORS, SYMPTOM_SPECIALTY } from '@/store/demoData';
import {
  Stethoscope, Star, ChevronRight, Thermometer, Wind, Brain, Activity,
  Eye, Ear, Bone, HeartPulse, Zap, Beaker, Pill, Scan, Droplet,
  Footprints, Frown, ShieldAlert
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PatientScreen } from '../PatientApp';

const symptomIcons: Record<string, LucideIcon> = {
  'Fever': Thermometer,
  'Running Nose': Wind,
  'Throat Pain': Activity,
  'Headache': Brain,
  'Cough': Wind,
  'Body Pain': Frown,
  'Stomach Pain': Beaker,
  'Vomiting': Droplet,
  'Diarrhea': Droplet,
  'Joint Pain': Bone,
  'Back Pain': Bone,
  'Eye Problem': Eye,
  'Ear Problem': Ear,
  'Dental Pain': Pill,
  'Skin Problem': ShieldAlert,
  'Breathing Difficulty': HeartPulse,
  'Chest Discomfort': HeartPulse,
  'Dizziness': Zap,
  'Allergy': ShieldAlert,
  'Fatigue': Footprints,
};

const symptoms = Object.keys(SYMPTOM_SPECIALTY);

export function FindDoctor({ onNavigate }: { onNavigate: (s: PatientScreen) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [specialty, setSpecialty] = useState('');

  const toggle = (s: string) => {
    const next = selected.includes(s) ? selected.filter((x) => x !== s) : [...selected, s];
    setSelected(next);
    if (next.length > 0) {
      const specs = next.map((x) => SYMPTOM_SPECIALTY[x]);
      const mostCommon = specs.sort((a, b) => specs.filter((v) => v === a).length - specs.filter((v) => v === b).length)[0];
      setSpecialty(mostCommon);
    } else {
      setSpecialty('');
    }
  };

  const matchingDoctors = DOCTORS.filter((d) => d.specialty === specialty);

  return (
    <div className="space-y-5 animate-fade-in max-w-3xl mx-auto">
      <SectionHeader title="Find a Doctor" subtitle="Select your symptoms to find the right specialty" icon={<Stethoscope className="h-5 w-5" />} />

      {/* Symptom cards */}
      <div>
        <p className="text-sm font-semibold text-slate-600 mb-3">Select your symptoms</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {symptoms.map((s) => {
            const active = selected.includes(s);
            const Icon = symptomIcons[s] || Activity;
            return (
              <button
                key={s}
                onClick={() => toggle(s)}
                className={`group flex flex-col items-center gap-2 rounded-2xl p-4 transition-all card-lift text-center ${
                  active ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-soft ring-2 ring-teal-400' : 'bg-white ring-1 ring-slate-100 text-slate-600 hover:bg-teal-50 hover:ring-teal-200'
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
                  active ? 'bg-white/20 text-white' : 'bg-teal-50 text-teal-600 group-hover:scale-110'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold leading-tight">{s}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Specialty suggestion */}
      {specialty && (
        <Card className="p-5 bg-gradient-to-br from-teal-50 to-white animate-scale-in">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500 text-white shadow-soft">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-slate-500 font-medium">Recommended specialty</p>
              <p className="font-display text-lg font-bold text-slate-800">{specialty}</p>
            </div>
            <Badge color="teal" pulse>Match</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-2">This is specialty discovery only — not a medical diagnosis. Please consult a doctor for proper evaluation.</p>
        </Card>
      )}

      {/* Matching doctors */}
      {matchingDoctors.length > 0 && (
        <div className="animate-fade-in">
          <p className="text-sm font-semibold text-slate-600 mb-3">Available {specialty} doctors</p>
          <div className="space-y-3">
            {matchingDoctors.map((d) => (
              <Card key={d.id} className="p-4">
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
                    <p className="font-bold text-teal-600 mb-1">₹{d.fee}</p>
                    <Button size="sm" onClick={() => onNavigate('book-appointment')}>Book</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {selected.length === 0 && (
        <Card className="p-8 text-center">
          <Stethoscope className="h-10 w-10 text-slate-200 mx-auto mb-2" />
          <p className="text-sm text-slate-400">Select one or more symptoms above to find the right medical specialty</p>
        </Card>
      )}
    </div>
  );
}
