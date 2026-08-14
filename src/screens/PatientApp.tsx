import { useState, useEffect } from 'react';
import { PatientLayout, type PatientTab } from '@/components/PatientLayout';
import { useStore } from '@/store/StoreContext';
import { LifeLinkAI } from '@/components/LifeLinkAI';
import { PatientHome } from './patient/PatientHome';
import { PatientJourney } from './patient/PatientJourney';
import { BookAppointment } from './patient/BookAppointment';
import { FindDoctor } from './patient/FindDoctor';
import { TestsScans } from './patient/TestsScans';
import { FindMyWay } from './patient/FindMyWay';
import { QueueStatus } from './patient/QueueStatus';
import { GetAssistance } from './patient/GetAssistance';
import { BookForFamily } from './patient/BookForFamily';
import { CareConstellation } from './patient/CareConstellation';
import { Notifications } from './patient/Notifications';
import { Appointments } from './patient/Appointments';
import { Profile } from './patient/Profile';
import { Help } from './patient/Help';
import { Modal } from '@/components/ui';

export type PatientScreen =
  | 'home' | 'appointments' | 'journey' | 'help' | 'profile'
  | 'book-appointment' | 'find-doctor' | 'tests' | 'find-way'
  | 'queue' | 'assistance' | 'book-family' | 'constellation';

export function PatientApp() {
  const { state } = useStore();
  const [screen, setScreen] = useState<PatientScreen>('home');
  const [showNotifs, setShowNotifs] = useState(false);
  const [findWayDest, setFindWayDest] = useState('');

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const goHome = () => setScreen('home');

  // Listen for contextual GET HELP events from FindMyWay, TestsScans, QueueStatus
  useEffect(() => {
    const handler = () => setScreen('assistance');
    window.addEventListener('lifelink-get-help', handler);
    return () => window.removeEventListener('lifelink-get-help', handler);
  }, []);

  // Determine Find My Way preselect from journey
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

  const activeStep = state.journey.find((j) => j.status === 'active');
  const upcomingStep = state.journey.find((j) => j.status === 'upcoming');
  const nextStep = activeStep || upcomingStep;
  const autoDest = nextStep ? journeyToDestination[nextStep.title] || '' : '';

  const navigate = (s: PatientScreen) => {
    if (s === 'find-way') {
      setFindWayDest(autoDest);
    }
    setScreen(s);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'home': return <PatientHome onNavigate={navigate} />;
      case 'journey': return <PatientJourney onNavigate={navigate} />;
      case 'appointments': return <Appointments onNavigate={setScreen} />;
      case 'book-appointment': return <BookAppointment onDone={goHome} />;
      case 'find-doctor': return <FindDoctor onNavigate={setScreen} />;
      case 'tests': return <TestsScans onDone={goHome} />;
      case 'find-way': return <FindMyWay initialDestination={findWayDest} />;
      case 'queue': return <QueueStatus />;
      case 'assistance': return <GetAssistance onDone={goHome} />;
      case 'book-family': return <BookForFamily onDone={goHome} />;
      case 'constellation': return <CareConstellation />;
      case 'help': return <Help onNavigate={setScreen} />;
      case 'profile': return <Profile />;
      default: return <PatientHome onNavigate={navigate} />;
    }
  };

  const activeTab: PatientTab = (() => {
    if (['home', 'book-appointment', 'find-doctor', 'tests', 'find-way', 'queue', 'assistance', 'book-family', 'constellation'].includes(screen)) return 'home';
    if (screen === 'appointments') return 'appointments';
    if (screen === 'journey') return 'journey';
    if (screen === 'help') return 'help';
    if (screen === 'profile') return 'profile';
    return 'home';
  })();

  return (
    <>
      <PatientLayout active={activeTab} onNavigate={(t) => setScreen(t)} onOpenNotifications={() => setShowNotifs(true)} onGetAssistance={() => setScreen('assistance')} unreadCount={unreadCount}>
        {renderScreen()}
      </PatientLayout>
      <LifeLinkAI />
      <Modal open={showNotifs} onClose={() => setShowNotifs(false)} title="Notifications">
        <Notifications onNavigate={(s) => { setShowNotifs(false); setScreen(s); }} />
      </Modal>
    </>
  );
}
