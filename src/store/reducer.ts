import type { AppState } from './types';
import { createInitialState } from './demoData';

export type Action =
  | { type: 'SET_PORTAL'; portal: AppState['portal'] }
  | { type: 'PATIENT_LOGIN'; name: string }
  | { type: 'NAVIGATOR_LOGIN'; navigatorId: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_OTP'; sent: boolean; otp: string }
  | { type: 'ADD_APPOINTMENT'; appointment: import('./types').Appointment }
  | { type: 'ADD_TEST_BOOKING'; booking: import('./types').TestBooking }
  | { type: 'ADD_ASSISTANCE_REQUEST'; request: import('./types').AssistanceRequest }
  | { type: 'UPDATE_ASSISTANCE_STATUS'; id: string; status: import('./types').AssistanceStatus; note?: string }
  | { type: 'ADD_FAMILY_MEMBER'; member: import('./types').FamilyMember }
  | { type: 'ADD_NOTIFICATION'; notification: import('./types').NotificationItem }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'MARK_ALL_NOTIFICATIONS_READ' }
  | { type: 'REFRESH_QUEUE' }
  | { type: 'UPDATE_BED_STATUS'; id: string; status: import('./types').BedRoom['status'] }
  | { type: 'UPDATE_EMERGENCY_STATUS'; id: string; status: import('./types').EmergencyCase['status'] }
  | { type: 'RESET' };

let idCounter = 1000;
export function genId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_PORTAL':
      return { ...state, portal: action.portal };

    case 'PATIENT_LOGIN':
      return { ...state, portal: 'patient', patientName: action.name || 'Ravi Kumar', otpSent: false, demoOtp: '' };

    case 'NAVIGATOR_LOGIN':
      return { ...state, portal: 'navigator', navigatorId: action.navigatorId || 'n1', otpSent: false, demoOtp: '' };

    case 'LOGOUT':
      return { ...state, portal: null, otpSent: false, demoOtp: '' };

    case 'SET_OTP':
      return { ...state, otpSent: action.sent, demoOtp: action.otp };

    case 'ADD_APPOINTMENT': {
      const appt = action.appointment;
      return {
        ...state,
        appointments: [appt, ...state.appointments],
        journey: [
          ...state.journey,
          {
            id: appt.id,
            time: appt.time,
            title: 'Doctor Appointment',
            detail: `${appt.doctorName} — ${appt.specialty}`,
            location: appt.room || 'TBD',
            status: 'upcoming',
            type: 'appointment',
          },
        ],
        notifications: [
          { id: genId('nt'), title: 'Appointment Confirmed', body: `Your appointment with ${appt.doctorName} on ${appt.date} at ${appt.time} is confirmed.`, type: 'appointment', read: false, createdAt: Date.now(), action: 'appointments' },
          ...state.notifications,
        ],
      };
    }

    case 'ADD_TEST_BOOKING': {
      const tb = action.booking;
      const isScan = ['CT Scan', 'MRI', 'Ultrasound', 'X-Ray'].includes(tb.testType);
      return {
        ...state,
        testBookings: [tb, ...state.testBookings],
        journey: [
          ...state.journey,
          {
            id: tb.id,
            time: tb.time,
            title: isScan ? tb.testType : tb.testType,
            detail: tb.location,
            location: tb.location,
            status: 'upcoming',
            type: isScan ? 'scan' : 'test',
          },
        ],
        notifications: [
          { id: genId('nt'), title: `${tb.testType} Booked`, body: `Your ${tb.testType} is scheduled on ${tb.date} at ${tb.time} in ${tb.location}.`, type: 'test', read: false, createdAt: Date.now(), action: 'tests' },
          ...state.notifications,
        ],
      };
    }

    case 'ADD_ASSISTANCE_REQUEST': {
      const req = action.request;
      return {
        ...state,
        assistanceRequests: [req, ...state.assistanceRequests],
        notifications: [
          { id: genId('nt'), title: 'Care Navigator Requested', body: `Your request for ${req.assistanceType} has been sent. Waiting for navigator assignment.`, type: 'navigator', read: false, createdAt: Date.now(), action: 'assistance' },
          ...state.notifications,
        ],
      };
    }

    case 'UPDATE_ASSISTANCE_STATUS': {
      const { id, status, note } = action;
      let updatedReq: import('./types').AssistanceRequest | null = null;
      const assistanceRequests = state.assistanceRequests.map((r) => {
        if (r.id === id) {
          updatedReq = { ...r, status, history: [...r.history, { status, at: Date.now(), note }] };
          return updatedReq;
        }
        return r;
      });
      if (!updatedReq) return state;
      const req = updatedReq as import('./types').AssistanceRequest;
      let notifications = state.notifications;
      if (status === 'assigned') {
        notifications = [
          { id: genId('nt'), title: 'Care Navigator Assigned', body: `${req.navigatorName} has been assigned to assist you.`, type: 'navigator', read: false, createdAt: Date.now(), action: 'assistance' },
          ...notifications,
        ];
      } else if (status === 'in-progress') {
        notifications = [
          { id: genId('nt'), title: 'Navigator is assisting you', body: `${req.navigatorName} is now assisting you with ${req.assistanceType}.`, type: 'navigator', read: false, createdAt: Date.now(), action: 'assistance' },
          ...notifications,
        ];
      } else if (status === 'completed') {
        notifications = [
          { id: genId('nt'), title: 'Assistance Completed', body: `${req.navigatorName} has completed your assistance. Thank you for using LifeLinkPlus.`, type: 'navigator', read: false, createdAt: Date.now(), action: 'assistance' },
          ...notifications,
        ];
      }
      return { ...state, assistanceRequests, notifications };
    }

    case 'ADD_FAMILY_MEMBER':
      return { ...state, familyMembers: [...state.familyMembers, action.member] };

    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications] };

    case 'MARK_NOTIFICATION_READ':
      return { ...state, notifications: state.notifications.map((n) => (n.id === action.id ? { ...n, read: true } : n)) };

    case 'MARK_ALL_NOTIFICATIONS_READ':
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) };

    case 'REFRESH_QUEUE': {
      const newPos = Math.max(1, state.queue.position - 1);
      const newTotal = Math.max(state.queue.serving + 1, state.queue.total - 1);
      const newWait = Math.max(0, state.queue.estimatedWait - 4);
      const newServing = state.queue.serving + 1;
      return {
        ...state,
        queue: { position: newPos, total: newTotal, serving: newServing, estimatedWait: newWait },
        journey: state.journey.map((j) =>
          j.type === 'queue' ? { ...j, detail: `Position ${newPos} / ${newTotal}` } : j
        ),
        notifications: [
          { id: genId('nt'), title: 'Queue Updated', body: `Your queue position is now ${newPos} / ${newTotal}. Estimated wait: ${newWait} min.`, type: 'queue', read: false, createdAt: Date.now(), action: 'queue' },
          ...state.notifications,
        ],
      };
    }

    case 'UPDATE_BED_STATUS':
      return {
        ...state,
        beds: state.beds.map((b) => (b.id === action.id ? { ...b, status: action.status, patient: action.status === 'Available' ? undefined : b.patient } : b)),
      };

    case 'UPDATE_EMERGENCY_STATUS':
      return {
        ...state,
        emergencies: state.emergencies.map((e) => (e.id === action.id ? { ...e, status: action.status } : e)),
      };

    case 'RESET':
      return createInitialState();

    default:
      return state;
  }
}
