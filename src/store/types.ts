// Shared types for the LifeLinkPlus demo app

export type Portal = 'patient' | 'navigator' | null;

export type JourneyStepStatus = 'done' | 'active' | 'upcoming';

export interface JourneyStep {
  id: string;
  time: string;
  title: string;
  detail: string;
  location?: string;
  status: JourneyStepStatus;
  type: 'appointment' | 'test' | 'scan' | 'queue' | 'pharmacy' | 'billing' | 'navigation' | 'assistance';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  fee: number;
  rating: number;
  experience: number;
  avatarColor: string;
  initials: string;
  available: boolean;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  room?: string;
  fee: number;
  status: 'confirmed' | 'completed' | 'cancelled';
  patientName: string;
  createdAt: number;
}

export type TestType = 'Blood Test' | 'X-Ray' | 'CT Scan' | 'MRI' | 'Ultrasound' | 'ECG';

export interface TestBooking {
  id: string;
  testType: TestType;
  date: string;
  time: string;
  location: string;
  fee: number;
  status: 'confirmed' | 'completed';
  patientName: string;
  createdAt: number;
}

export type AssistanceStatus = 'new' | 'assigned' | 'in-progress' | 'completed';

export type AssistanceType =
  | 'Navigation'
  | 'Appointment Help'
  | 'Test/Scan Help'
  | 'Elderly Support'
  | 'Queue Assistance';

export interface AssistanceRequest {
  id: string;
  patientName: string;
  navigatorName?: string;
  navigatorId?: string;
  language: string;
  genderPreference: string;
  assistanceType: AssistanceType;
  location: string;
  status: AssistanceStatus;
  fee: number;
  time: string;
  createdAt: number;
  history: { status: AssistanceStatus; at: number; note?: string }[];
}

export interface CareNavigator {
  id: string;
  name: string;
  gender: string;
  languages: string[];
  experience: number;
  rating: number;
  fee: number;
  initials: string;
  avatarColor: string;
  available: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type: 'appointment' | 'test' | 'queue' | 'navigator' | 'reminder' | 'journey' | 'emergency';
  read: boolean;
  createdAt: number;
  action?: string;
}

export interface BedRoom {
  id: string;
  room: string;
  bed: string;
  status: 'Occupied' | 'Available' | 'Reserved' | 'Cleaning';
  patient?: string;
}

export interface Resource {
  id: string;
  name: string;
  category: 'Beds' | 'Rooms' | 'Equipment' | 'Departments';
  status: 'Available' | 'Limited' | 'In Use' | 'Unavailable';
  total: number;
  used: number;
}

export interface StaffMember {
  id: string;
  name: string;
  department: string;
  shift: string;
  availability: 'Available' | 'Busy' | 'Off Duty';
  assignment: string;
  initials: string;
  avatarColor: string;
}

export interface InsuranceRecord {
  id: string;
  provider: string;
  policy: string;
  patient: string;
  verificationStatus: 'Verified' | 'Pending' | 'Needs Documents';
  documents: number;
}

export interface EmergencyCase {
  id: string;
  patient: string;
  department: string;
  need: string;
  assigned: string;
  status: 'New' | 'In Progress' | 'Resolved';
  priority: 'URGENT' | 'HIGH' | 'MEDIUM';
}

export interface Bottleneck {
  id: string;
  area: string;
  issue: string;
  delay: string;
  severity: 'High' | 'Medium' | 'Low';
}

export interface QueueState {
  position: number;
  total: number;
  serving: number;
  estimatedWait: number;
}

export interface AppState {
  portal: Portal;
  patientName: string;
  navigatorId: string;
  otpSent: boolean;
  demoOtp: string;
  journey: JourneyStep[];
  appointments: Appointment[];
  testBookings: TestBooking[];
  assistanceRequests: AssistanceRequest[];
  familyMembers: FamilyMember[];
  notifications: NotificationItem[];
  beds: BedRoom[];
  resources: Resource[];
  staff: StaffMember[];
  insurance: InsuranceRecord[];
  emergencies: EmergencyCase[];
  bottlenecks: Bottleneck[];
  queue: QueueState;
}
