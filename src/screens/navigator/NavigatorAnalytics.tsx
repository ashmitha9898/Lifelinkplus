import { Card, SectionHeader, ProgressBar, Badge } from '@/components/ui';
import { BarChart3, TrendingUp, Users, Clock, HeartPulse, Activity, Boxes } from 'lucide-react';

const chartData = [
  { label: 'Patients Handled', value: 248, target: 300, color: 'teal' as const, icon: Users, trend: '+12%' },
  { label: 'Avg Waiting Time', value: 18, target: 30, unit: 'min', color: 'blue' as const, icon: Clock, trend: '-8%' },
  { label: 'Assistance Requests', value: 56, target: 80, color: 'teal' as const, icon: HeartPulse, trend: '+23%' },
  { label: 'Completed Journeys', value: 192, target: 250, color: 'teal' as const, icon: Activity, trend: '+15%' },
  { label: 'Queue Delays', value: 22, target: 40, unit: 'min', color: 'blue' as const, icon: Clock, trend: '-18%' },
  { label: 'Resource Availability', value: 78, target: 100, unit: '%', color: 'teal' as const, icon: Boxes, trend: '+5%' },
];

const weeklyData = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 55 },
  { day: 'Wed', value: 38 },
  { day: 'Thu', value: 67 },
  { day: 'Fri', value: 72 },
  { day: 'Sat', value: 45 },
  { day: 'Sun', value: 28 },
];

const navigatorUtil = [
  { name: 'Anitha R.', util: 82, color: 'from-teal-400 to-teal-600' },
  { name: 'Karthik S.', util: 65, color: 'from-blue-400 to-blue-600' },
  { name: 'Meena P.', util: 91, color: 'from-teal-400 to-blue-500' },
];

export function NavigatorAnalytics() {
  const maxWeekly = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="space-y-5 animate-fade-in">
      <SectionHeader title="Analytics" subtitle="Hospital performance metrics" icon={<BarChart3 className="h-5 w-5" />} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {chartData.map((m) => (
          <Card key={m.label} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${m.color === 'teal' ? 'bg-teal-50 text-teal-600' : 'bg-blue-50 text-blue-600'}`}>
                  <m.icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-slate-600">{m.label}</p>
              </div>
              <Badge color={m.trend.startsWith('+') ? 'green' : 'teal'}>{m.trend}</Badge>
            </div>
            <div className="flex items-end gap-2 mb-2">
              <p className="font-display text-2xl font-bold text-slate-800">{m.value}{m.unit || ''}</p>
              <p className="text-xs text-slate-400 mb-1">/ {m.target}{m.unit || ''}</p>
            </div>
            <ProgressBar value={m.value} max={m.target} color={m.color} />
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <p className="text-sm font-bold text-slate-600 mb-4 flex items-center gap-2"><TrendingUp className="h-4 w-4" /> Patients Handled This Week</p>
        <div className="flex items-end justify-between gap-2 h-40">
          {weeklyData.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1 flex-1">
              <div className="w-full flex items-end justify-center h-full">
                <div className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-teal-500 to-blue-500 transition-all duration-700" style={{ height: `${(d.value / maxWeekly) * 100}%` }}>
                  <span className="block text-center text-xs font-bold text-white pt-1">{d.value}</span>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500">{d.day}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-sm font-bold text-slate-600 mb-4 flex items-center gap-2"><Users className="h-4 w-4" /> Navigator Utilization</p>
        <div className="space-y-3">
          {navigatorUtil.map((n) => (
            <div key={n.name}>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-slate-600">{n.name}</p>
                <p className="text-sm font-bold text-slate-700">{n.util}%</p>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${n.color} transition-all duration-700`} style={{ width: `${n.util}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
