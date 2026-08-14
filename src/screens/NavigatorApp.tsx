import { useState } from 'react';
import { NavigatorLayout, type NavTab } from '@/components/NavigatorLayout';
import { useStore } from '@/store/StoreContext';
import { NavigatorDashboard } from './navigator/NavigatorDashboard';
import { NavigatorPatients } from './navigator/NavigatorPatients';
import { NavigatorAssignments } from './navigator/NavigatorAssignments';
import { NavigatorBeds } from './navigator/NavigatorBeds';
import { NavigatorResources } from './navigator/NavigatorResources';
import { NavigatorStaff } from './navigator/NavigatorStaff';
import { NavigatorInsurance } from './navigator/NavigatorInsurance';
import { NavigatorEmergency } from './navigator/NavigatorEmergency';
import { NavigatorBottlenecks } from './navigator/NavigatorBottlenecks';
import { NavigatorAnalytics } from './navigator/NavigatorAnalytics';
import { Notifications } from './patient/Notifications';
import { Modal } from '@/components/ui';
import type { PatientScreen } from './PatientApp';

export function NavigatorApp() {
  const { state } = useStore();
  const [tab, setTab] = useState<NavTab>('dashboard');
  const [showNotifs, setShowNotifs] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const renderTab = () => {
    switch (tab) {
      case 'dashboard': return <NavigatorDashboard onNavigate={setTab} />;
      case 'patients': return <NavigatorPatients />;
      case 'assignments': return <NavigatorAssignments />;
      case 'beds': return <NavigatorBeds />;
      case 'resources': return <NavigatorResources />;
      case 'staff': return <NavigatorStaff />;
      case 'insurance': return <NavigatorInsurance />;
      case 'emergency': return <NavigatorEmergency />;
      case 'bottlenecks': return <NavigatorBottlenecks />;
      case 'analytics': return <NavigatorAnalytics />;
      default: return <NavigatorDashboard onNavigate={setTab} />;
    }
  };

  return (
    <>
      <NavigatorLayout active={tab} onNavigate={setTab} onOpenNotifications={() => setShowNotifs(true)} unreadCount={unreadCount}>
        {renderTab()}
      </NavigatorLayout>
      <Modal open={showNotifs} onClose={() => setShowNotifs(false)} title="Notifications">
        <Notifications onNavigate={(_s: PatientScreen) => setShowNotifs(false)} />
      </Modal>
    </>
  );
}
