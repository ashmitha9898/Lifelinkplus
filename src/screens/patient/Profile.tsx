import { useStore } from '@/store/StoreContext';
import { Card, Badge, Button, SectionHeader } from '@/components/ui';
import { User, Calendar, Heart, Users, RotateCcw, LogOut, Shield, Activity } from 'lucide-react';

export function Profile() {
  const { state, dispatch } = useStore();
  const initials = state.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2);

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Profile" subtitle="Your account and family" icon={<User className="h-5 w-5" />} />

      <Card className="p-6 bg-gradient-to-br from-teal-500 to-blue-600 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm text-white font-bold text-xl">
            {initials}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">{state.patientName}</h2>
            <p className="text-white/80 text-sm">Patient · LifeLink Demo Hospital</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge color="teal" pulse>DEMO MODE</Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <Calendar className="h-6 w-6 text-teal-500 mx-auto mb-1" />
          <p className="font-bold text-slate-800 text-lg">{state.appointments.length}</p>
          <p className="text-xs text-slate-400">Appointments</p>
        </Card>
        <Card className="p-4 text-center">
          <Activity className="h-6 w-6 text-blue-500 mx-auto mb-1" />
          <p className="font-bold text-slate-800 text-lg">{state.testBookings.length}</p>
          <p className="text-xs text-slate-400">Tests & Scans</p>
        </Card>
        <Card className="p-4 text-center">
          <Users className="h-6 w-6 text-teal-500 mx-auto mb-1" />
          <p className="font-bold text-slate-800 text-lg">{state.familyMembers.length}</p>
          <p className="text-xs text-slate-400">Family</p>
        </Card>
      </div>

      <div>
        <SectionHeader title="Family Members" icon={<Heart className="h-5 w-5" />} />
        <div className="space-y-2">
          {state.familyMembers.map((m) => (
            <Card key={m.id} className="p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-500 text-white font-bold text-xs">
                  {m.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 text-sm">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.relation}{m.age ? ` · ${m.age} years` : ''}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <SectionHeader title="Insurance" icon={<Shield className="h-5 w-5" />} />
        <Card className="p-4">
          {state.insurance.filter((i) => i.patient === state.patientName).map((i) => (
            <div key={i.id}>
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-800">{i.provider}</p>
                <Badge color={i.verificationStatus === 'Verified' ? 'green' : i.verificationStatus === 'Pending' ? 'yellow' : 'red'}>{i.verificationStatus}</Badge>
              </div>
              <p className="text-sm text-slate-500 mt-1">Policy: {i.policy}</p>
              <p className="text-xs text-slate-400 mt-1">{i.documents} documents on file</p>
            </div>
          ))}
        </Card>
      </div>

      <div className="space-y-2 pt-2">
        <Button variant="outline" className="w-full" onClick={() => dispatch({ type: 'RESET' })}>
          <RotateCcw className="h-4 w-4" /> Reset Demo
        </Button>
        <Button variant="danger" className="w-full" onClick={() => dispatch({ type: 'LOGOUT' })}>
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </div>
    </div>
  );
}
