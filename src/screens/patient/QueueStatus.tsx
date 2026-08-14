import { useState } from 'react';
import { useStore } from '@/store/StoreContext';
import { Card, Button, Badge, SectionHeader, ProgressBar } from '@/components/ui';
import { Clock, Users, RefreshCw, CheckCircle2, UserCheck, HeartHandshake } from 'lucide-react';

export function QueueStatus() {
  const { state, dispatch } = useStore();
  const [refreshing, setRefreshing] = useState(false);
  const q = state.queue;

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      dispatch({ type: 'REFRESH_QUEUE' });
      setRefreshing(false);
    }, 800);
  };

  const isYourTurn = q.position <= 2;
  const progress = ((q.serving) / q.total) * 100;

  return (
    <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
      <SectionHeader title="Queue Status" subtitle="Track your position in real time" icon={<Clock className="h-5 w-5" />} />

      {/* Main queue card */}
      <Card className="p-6 bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/70 text-sm font-medium">Billing Queue</p>
            <p className="font-display text-3xl font-bold mt-1">Position {q.position} / {q.total}</p>
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <Users className="h-8 w-8" />
          </div>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-white/70 text-xs">Estimated wait</p>
            <p className="font-bold text-lg">{q.estimatedWait} min</p>
          </div>
          <div className="text-right">
            <p className="text-white/70 text-xs">Now serving</p>
            <p className="font-bold text-lg">#{q.serving}</p>
          </div>
        </div>
      </Card>

      {/* Status message */}
      {isYourTurn ? (
        <Card className="p-5 bg-emerald-50 border-emerald-200 animate-scale-in">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-emerald-800">Your turn is approaching!</p>
              <p className="text-sm text-emerald-600">Please proceed to the billing counter.</p>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="p-5 bg-blue-50">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-white">
              <UserCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-blue-800">Your turn is approaching</p>
              <p className="text-sm text-blue-600">Estimated {q.estimatedWait} minutes remaining</p>
            </div>
          </div>
        </Card>
      )}

      {/* Queue visualization */}
      <Card className="p-5">
        <p className="text-sm font-semibold text-slate-600 mb-3">Queue Progress</p>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-slate-400">Served</span>
          <ProgressBar value={q.serving} max={q.total} color="teal" />
          <span className="text-sm font-bold text-teal-600">{q.serving}/{q.total}</span>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
          {Array.from({ length: Math.min(q.total, 16) }, (_, i) => {
            const num = i + 1;
            const served = num <= q.serving;
            const isYou = num === q.position + q.serving;
            return (
              <div
                key={num}
                className={`flex h-10 items-center justify-center rounded-lg text-xs font-bold transition-all ${
                  served ? 'bg-teal-100 text-teal-600' :
                  isYou ? 'bg-blue-500 text-white shadow-soft scale-110' :
                  'bg-slate-100 text-slate-400'
                }`}
              >
                {num}
              </div>
            );
          })}
        </div>
        <p className="text-xs text-slate-400 mt-2 text-center">Highlighted number is your position</p>
      </Card>

      <Button onClick={refresh} disabled={refreshing} variant="primary" size="lg" className="w-full">
        <RefreshCw className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} />
        {refreshing ? 'Updating...' : 'Refresh Queue'}
      </Button>

      {/* Contextual Get Help */}
      <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white shrink-0">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-slate-800 text-sm">Need help with your queue?</p>
            <p className="text-xs text-slate-500">A Care Navigator can assist you.</p>
          </div>
          <Button size="sm" onClick={() => { window.dispatchEvent(new CustomEvent('lifelink-get-help')); }}>GET HELP</Button>
        </div>
      </Card>
    </div>
  );
}
