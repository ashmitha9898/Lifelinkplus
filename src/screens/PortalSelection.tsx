import { Heart, Stethoscope, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { Logo } from '@/components/Logo';

export function PortalSelection() {
  const { dispatch } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-50 via-white to-blue-50 bg-grid relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10">
        {/* Logo */}
        <div className="mb-8 text-center animate-fade-in">
          <div className="flex justify-center mb-4">
            <Logo size="xl" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            LifeLink<span className="text-gradient">Plus</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg font-semibold text-teal-600">
            Connecting Every Step of Care
          </p>
          <p className="mt-1 text-sm text-slate-400">Your hospital journey, connected.</p>
        </div>

        {/* Portal cards */}
        <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 animate-scale-in">
          <button
            onClick={() => dispatch({ type: 'SET_PORTAL', portal: 'patient' })}
            className="group relative overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-card ring-1 ring-slate-100 text-left card-lift hover:shadow-soft transition-all"
          >
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-teal-100/50 blur-2xl -translate-y-8 translate-x-8" />
            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-soft mb-4">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-800 mb-1">Patient / Family</h3>
              <p className="text-sm text-slate-500 mb-4">Book appointments, track your journey, find your way, and get assistance.</p>
              <div className="inline-flex items-center gap-1.5 text-teal-600 font-semibold text-sm group-hover:gap-2.5 transition-all">
                Continue <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </button>

          <button
            onClick={() => dispatch({ type: 'SET_PORTAL', portal: 'navigator' })}
            className="group relative overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-card ring-1 ring-slate-100 text-left card-lift hover:shadow-soft transition-all"
          >
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-blue-100/50 blur-2xl -translate-y-8 translate-x-8" />
            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-soft mb-4">
                <Stethoscope className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-800 mb-1">Care Navigator</h3>
              <p className="text-sm text-slate-500 mb-4">Coordinate patients, manage resources, and assist throughout the hospital.</p>
              <div className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm group-hover:gap-2.5 transition-all">
                Continue <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </button>
        </div>

        <p className="mt-8 text-xs text-slate-400 font-medium">LifeLink Demo Hospital · Demo Mode</p>
      </div>
    </div>
  );
}
