import { useState } from 'react';
import { ArrowLeft, Smartphone, ShieldCheck, KeyRound } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { Button } from '@/components/ui';
import { Logo } from '@/components/Logo';

export function PatientLogin() {
  const { state, dispatch } = useStore();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const sendOtp = () => {
    if (!mobile || mobile.length < 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    const demoOtp = String(Math.floor(1000 + Math.random() * 9000));
    dispatch({ type: 'SET_OTP', sent: true, otp: demoOtp });
  };

  const signIn = () => {
    if (state.otpSent && otp !== state.demoOtp) {
      setError('Incorrect OTP. Check the demo OTP shown above.');
      return;
    }
    dispatch({ type: 'PATIENT_LOGIN', name: name || 'Ravi Kumar' });
  };

  const demoLogin = () => {
    dispatch({ type: 'PATIENT_LOGIN', name: 'Ravi Kumar' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-teal-50 via-white to-blue-50 bg-grid relative overflow-hidden">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <button
        onClick={() => dispatch({ type: 'SET_PORTAL', portal: null })}
        className="relative z-10 flex items-center gap-2 px-4 py-4 text-slate-500 hover:text-slate-700 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-6 animate-fade-in">
            <div className="flex justify-center mb-3">
              <Logo size="lg" />
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-800">Patient / Family Sign In</h1>
            <p className="text-sm text-teal-600 font-semibold mt-1">Connecting Every Step of Care</p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-100 animate-scale-in">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">Mobile Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all"
                  />
                </div>
              </div>

              {state.otpSent && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-semibold text-slate-600 mb-1.5">Enter OTP</label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="4-digit OTP"
                        className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="mt-2 rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-700 font-semibold flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Demo OTP: <span className="font-mono text-base">{state.demoOtp}</span>
                  </div>
                </div>
              )}

              {error && <p className="text-sm text-rose-500 font-medium">{error}</p>}

              <div className="flex gap-3 pt-1">
                <Button variant="outline" onClick={sendOtp} className="flex-1">
                  {state.otpSent ? 'Resend OTP' : 'Send OTP'}
                </Button>
                <Button variant="primary" onClick={signIn} className="flex-1" disabled={!state.otpSent}>
                  Sign In
                </Button>
              </div>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
                <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-slate-400 font-medium">or</span></div>
              </div>

              <Button variant="secondary" onClick={demoLogin} className="w-full">
                Demo Login (Ravi Kumar)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavigatorLogin() {
  const { state, dispatch } = useStore();
  const [navId, setNavId] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const sendOtp = () => {
    if (!mobile || mobile.length < 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    const demoOtp = String(Math.floor(1000 + Math.random() * 9000));
    dispatch({ type: 'SET_OTP', sent: true, otp: demoOtp });
  };

  const signIn = () => {
    if (state.otpSent && otp !== state.demoOtp) {
      setError('Incorrect OTP. Check the demo OTP shown above.');
      return;
    }
    dispatch({ type: 'NAVIGATOR_LOGIN', navigatorId: navId || 'n1' });
  };

  const demoLogin = () => {
    dispatch({ type: 'NAVIGATOR_LOGIN', navigatorId: 'n1' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-teal-50 bg-grid relative overflow-hidden">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />

      <button
        onClick={() => dispatch({ type: 'SET_PORTAL', portal: null })}
        className="relative z-10 flex items-center gap-2 px-4 py-4 text-slate-500 hover:text-slate-700 text-sm font-medium"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-6 animate-fade-in">
            <div className="flex justify-center mb-3">
              <Logo size="lg" />
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-800">Care Navigator Sign In</h1>
            <p className="text-sm text-teal-600 font-semibold mt-1">Connecting Every Step of Care</p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-100 animate-scale-in">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">Navigator ID</label>
                <input
                  type="text"
                  value={navId}
                  onChange={(e) => setNavId(e.target.value)}
                  placeholder="e.g. NAV-001"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1.5">Mobile Number</label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>

              {state.otpSent && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-semibold text-slate-600 mb-1.5">Enter OTP</label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="4-digit OTP"
                      className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                  <div className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700 font-semibold flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> Demo OTP: <span className="font-mono text-base">{state.demoOtp}</span>
                  </div>
                </div>
              )}

              {error && <p className="text-sm text-rose-500 font-medium">{error}</p>}

              <div className="flex gap-3 pt-1">
                <Button variant="outline" onClick={sendOtp} className="flex-1">
                  {state.otpSent ? 'Resend OTP' : 'Send OTP'}
                </Button>
                <Button variant="secondary" onClick={signIn} className="flex-1" disabled={!state.otpSent}>
                  Sign In
                </Button>
              </div>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
                <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-slate-400 font-medium">or</span></div>
              </div>

              <Button variant="primary" onClick={demoLogin} className="w-full">
                Demo Login (Anitha R.)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
