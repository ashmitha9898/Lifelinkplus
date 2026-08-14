import type { AppState } from './types';

export const DOCTORS = [
  { id: 'd1', name: 'Dr. Priya Kumar', specialty: 'Cardiology', fee: 500, rating: 4.9, experience: 12, avatarColor: 'from-teal-400 to-teal-600', initials: 'PK', available: true },
  { id: 'd2', name: 'Dr. Arun Menon', specialty: 'General Medicine', fee: 400, rating: 4.7, experience: 9, avatarColor: 'from-blue-400 to-blue-600', initials: 'AM', available: true },
  { id: 'd3', name: 'Dr. Kavya Rao', specialty: 'Dermatology', fee: 450, rating: 4.8, experience: 7, avatarColor: 'from-teal-400 to-blue-500', initials: 'KR', available: true },
  { id: 'd4', name: 'Dr. Rahul Sharma', specialty: 'Orthopedics', fee: 500, rating: 4.6, experience: 10, avatarColor: 'from-blue-400 to-teal-500', initials: 'RS', available: true },
  { id: 'd5', name: 'Dr. Meera Iyer', specialty: 'ENT', fee: 400, rating: 4.8, experience: 8, avatarColor: 'from-teal-500 to-blue-500', initials: 'MI', available: true },
];

export const NAVIGATORS = [
  { id: 'n1', name: 'Anitha R.', gender: 'Female', languages: ['Tamil', 'English'], experience: 4, rating: 4.8, fee: 300, initials: 'AR', avatarColor: 'from-teal-400 to-teal-600', available: true },
  { id: 'n2', name: 'Karthik S.', gender: 'Male', languages: ['English', 'Hindi'], experience: 3, rating: 4.7, fee: 250, initials: 'KS', avatarColor: 'from-blue-400 to-blue-600', available: true },
  { id: 'n3', name: 'Meena P.', gender: 'Female', languages: ['Tamil', 'English', 'Hindi'], experience: 5, rating: 4.9, fee: 350, initials: 'MP', avatarColor: 'from-teal-400 to-blue-500', available: true },
];

export const SYMPTOM_SPECIALTY: Record<string, string> = {
  'Fever': 'General Medicine',
  'Running Nose': 'ENT',
  'Throat Pain': 'ENT',
  'Headache': 'General Medicine',
  'Cough': 'General Medicine',
  'Body Pain': 'General Medicine',
  'Stomach Pain': 'General Medicine',
  'Vomiting': 'General Medicine',
  'Diarrhea': 'General Medicine',
  'Joint Pain': 'Orthopedics',
  'Back Pain': 'Orthopedics',
  'Eye Problem': 'Ophthalmology',
  'Ear Problem': 'ENT',
  'Dental Pain': 'Dentistry',
  'Skin Problem': 'Dermatology',
  'Breathing Difficulty': 'Cardiology',
  'Chest Discomfort': 'Cardiology',
  'Dizziness': 'General Medicine',
  'Allergy': 'Dermatology',
  'Fatigue': 'General Medicine',
};

export const TEST_INFO: Record<string, { fee: number; location: string; prep: string[] }> = {
  'Blood Test': { fee: 300, location: 'Laboratory 2', prep: ['Fast for 8 hours before test', 'Drink water as normal', 'Bring previous reports'] },
  'X-Ray': { fee: 500, location: 'Radiology', prep: ['Remove metal objects', 'Wear loose clothing', 'Bring previous scans'] },
  'CT Scan': { fee: 2500, location: 'Radiology', prep: ['Fast for 4 hours before scan', 'Inform about allergies', 'Bring doctor\'s prescription'] },
  'MRI': { fee: 5000, location: 'Radiology', prep: ['Remove all metal items', 'Wear loose clothing', 'Inform about implants'] },
  'Ultrasound': { fee: 1200, location: 'Radiology', prep: ['Full bladder required', 'Drink 1L water 1 hour before', 'Do not empty bladder'] },
  'ECG': { fee: 400, location: 'Cardiology', prep: ['No caffeine 2 hours before', 'Wear loose upper clothing', 'Avoid lotion on chest'] },
};

export const HOSPITAL_DESTINATIONS = [
  { id: 'cardiology', name: 'Cardiology', icon: 'Heart', floor: '2nd Floor', distance: '120 m', time: '2 min' },
  { id: 'radiology', name: 'Radiology', icon: 'Scan', floor: '2nd Floor', distance: '120 m', time: '2 min' },
  { id: 'laboratory', name: 'Laboratory', icon: 'FlaskConical', floor: '1st Floor', distance: '80 m', time: '1 min' },
  { id: 'pharmacy', name: 'Pharmacy', icon: 'Pill', floor: 'Ground Floor', distance: '40 m', time: '1 min' },
  { id: 'billing', name: 'Billing', icon: 'Receipt', floor: 'Ground Floor', distance: '50 m', time: '1 min' },
  { id: 'emergency', name: 'Emergency', icon: 'Siren', floor: 'Ground Floor', distance: '60 m', time: '1 min' },
  { id: 'reception', name: 'Reception', icon: 'ConciergeBell', floor: 'Ground Floor', distance: '20 m', time: '30 sec' },
  { id: 'rooms', name: 'Rooms', icon: 'BedSingle', floor: '3rd Floor', distance: '150 m', time: '3 min' },
];

export function createInitialState(): AppState {
  const now = Date.now();
  return {
    portal: null,
    patientName: '',
    navigatorId: '',
    otpSent: false,
    demoOtp: '',
    journey: [
      { id: 'j1', time: '09:00 AM', title: 'Doctor Appointment', detail: 'Dr. Priya Kumar — Cardiology', location: 'Room 204', status: 'done', type: 'appointment' },
      { id: 'j2', time: '10:15 AM', title: 'Blood Test', detail: 'Laboratory 2', location: 'Lab 2', status: 'done', type: 'test' },
      { id: 'j3', time: '11:30 AM', title: 'CT Scan', detail: 'Radiology', location: 'Radiology', status: 'active', type: 'scan' },
      { id: 'j4', time: '12:15 PM', title: 'Queue', detail: 'Position 8 / 25', location: 'Billing', status: 'upcoming', type: 'queue' },
      { id: 'j5', time: '01:00 PM', title: 'Pharmacy', detail: 'Prescription Ready', location: 'Pharmacy', status: 'upcoming', type: 'pharmacy' },
    ],
    appointments: [
      { id: 'a1', doctorName: 'Dr. Priya Kumar', specialty: 'Cardiology', date: 'Today', time: '09:00 AM', room: 'Room 204', fee: 500, status: 'confirmed', patientName: 'Ravi Kumar', createdAt: now - 86400000 },
    ],
    testBookings: [
      { id: 't1', testType: 'Blood Test', date: 'Today', time: '10:15 AM', location: 'Laboratory 2', fee: 300, status: 'confirmed', patientName: 'Ravi Kumar', createdAt: now - 86400000 },
      { id: 't2', testType: 'CT Scan', date: 'Today', time: '11:30 AM', location: 'Radiology', fee: 2500, status: 'confirmed', patientName: 'Ravi Kumar', createdAt: now - 86400000 },
    ],
    assistanceRequests: [],
    familyMembers: [
      { id: 'f1', name: 'Lakshmi Kumar', relation: 'Spouse', age: 48 },
      { id: 'f2', name: 'Raj Kumar', relation: 'Father', age: 72 },
    ],
    notifications: [
      { id: 'n1', title: 'Appointment Reminder', body: 'Your appointment with Dr. Priya Kumar is at 09:00 AM, Room 204.', type: 'reminder', read: false, createdAt: now - 3600000, action: 'appointments' },
      { id: 'n2', title: 'CT Scan Booked', body: 'Your CT Scan is scheduled at 11:30 AM in Radiology.', type: 'test', read: false, createdAt: now - 7200000, action: 'tests' },
      { id: 'n3', title: 'Queue Updated', body: 'Your queue position is 8 / 25. Estimated wait: 20 min.', type: 'queue', read: false, createdAt: now - 1800000, action: 'queue' },
      { id: 'n4', title: 'Prescription Ready', body: 'Your prescription is ready for pickup at Pharmacy.', type: 'journey', read: true, createdAt: now - 9000000, action: 'journey' },
    ],
    beds: [
      { id: 'b1', room: '201', bed: '01', status: 'Occupied', patient: 'Suresh Patel' },
      { id: 'b2', room: '202', bed: '01', status: 'Available' },
      { id: 'b3', room: '203', bed: '02', status: 'Reserved', patient: 'Reserved for Ravi Kumar' },
      { id: 'b4', room: '204', bed: '01', status: 'Occupied', patient: 'Meena Krishnan' },
      { id: 'b5', room: '205', bed: '01', status: 'Cleaning' },
      { id: 'b6', room: '206', bed: '01', status: 'Available' },
    ],
    resources: [
      { id: 'r1', name: 'ICU Beds', category: 'Beds', status: 'Limited', total: 12, used: 10 },
      { id: 'r2', name: 'General Beds', category: 'Beds', status: 'Available', total: 80, used: 45 },
      { id: 'r3', name: 'Private Rooms', category: 'Rooms', status: 'In Use', total: 20, used: 14 },
      { id: 'r4', name: 'Ventilators', category: 'Equipment', status: 'Available', total: 8, used: 3 },
      { id: 'r5', name: 'X-Ray Machine', category: 'Equipment', status: 'In Use', total: 2, used: 2 },
      { id: 'r6', name: 'MRI Scanner', category: 'Equipment', status: 'Available', total: 1, used: 0 },
      { id: 'r7', name: 'Cardiology', category: 'Departments', status: 'In Use', total: 1, used: 1 },
      { id: 'r8', name: 'Radiology', category: 'Departments', status: 'In Use', total: 1, used: 1 },
      { id: 'r9', name: 'Laboratory', category: 'Departments', status: 'Available', total: 1, used: 0 },
    ],
    staff: [
      { id: 's1', name: 'Dr. Priya Kumar', department: 'Cardiology', shift: 'Morning', availability: 'Busy', assignment: 'Room 204', initials: 'PK', avatarColor: 'from-teal-400 to-teal-600' },
      { id: 's2', name: 'Dr. Arun Menon', department: 'General Medicine', shift: 'Morning', availability: 'Available', assignment: 'OPD 3', initials: 'AM', avatarColor: 'from-blue-400 to-blue-600' },
      { id: 's3', name: 'Nurse Priya', department: 'Emergency', shift: 'Morning', availability: 'Busy', assignment: 'Emergency Bay 2', initials: 'NP', avatarColor: 'from-teal-400 to-blue-500' },
      { id: 's4', name: 'Nurse Rekha', department: 'ICU', shift: 'Morning', availability: 'Available', assignment: 'ICU Bed 4', initials: 'NR', avatarColor: 'from-blue-400 to-teal-500' },
      { id: 's5', name: 'Tech Suresh', department: 'Radiology', shift: 'Morning', availability: 'Busy', assignment: 'CT Scan', initials: 'TS', avatarColor: 'from-teal-500 to-blue-500' },
      { id: 's6', name: 'Dr. Kavya Rao', department: 'Dermatology', shift: 'Evening', availability: 'Off Duty', assignment: '—', initials: 'KR', avatarColor: 'from-teal-400 to-blue-500' },
    ],
    insurance: [
      { id: 'i1', provider: 'Star Health', policy: 'SHP-2024-88423', patient: 'Ravi Kumar', verificationStatus: 'Verified', documents: 3 },
      { id: 'i2', provider: 'HDFC ERGO', policy: 'HE-2023-44129', patient: 'Suresh Patel', verificationStatus: 'Pending', documents: 2 },
      { id: 'i3', provider: 'ICICI Lombard', policy: 'IL-2024-77210', patient: 'Meena Krishnan', verificationStatus: 'Needs Documents', documents: 0 },
    ],
    emergencies: [
      { id: 'e1', patient: 'Ravi Kumar', department: 'Emergency Department', need: 'Nurse Required', assigned: 'Nurse Priya', status: 'In Progress', priority: 'URGENT' },
    ],
    bottlenecks: [
      { id: 'bt1', area: 'Radiology', issue: '35 min delay', delay: '35 min', severity: 'High' },
      { id: 'bt2', area: 'Cardiology', issue: 'High patient volume', delay: '20 min', severity: 'High' },
      { id: 'bt3', area: 'Laboratory', issue: 'Long queue', delay: '15 min', severity: 'Medium' },
      { id: 'bt4', area: 'Beds', issue: 'Limited availability', delay: '—', severity: 'Medium' },
    ],
    queue: { position: 8, total: 25, serving: 7, estimatedWait: 20 },
  };
}
