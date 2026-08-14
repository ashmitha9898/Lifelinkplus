import { StoreProvider, useStore } from '@/store/StoreContext';
import { PortalSelection } from '@/screens/PortalSelection';
import { PatientLogin, NavigatorLogin } from '@/screens/Login';
import { PatientApp } from '@/screens/PatientApp';
import { NavigatorApp } from '@/screens/NavigatorApp';

function AppContent() {
  const { state } = useStore();

  if (!state.portal) return <PortalSelection />;
  if (state.portal === 'patient' && !state.patientName) return <PatientLogin />;
  if (state.portal === 'navigator' && !state.navigatorId) return <NavigatorLogin />;
  if (state.portal === 'patient') return <PatientApp />;
  if (state.portal === 'navigator') return <NavigatorApp />;
  return <PortalSelection />;
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
