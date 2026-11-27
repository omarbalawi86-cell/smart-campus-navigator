export type Locale = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type CampusAtmosphere = 'day' | 'sunset' | 'night';

export type CameraPresetKey =
  | 'overview'
  | 'plaza'
  | 'computing'
  | 'medical-east'
  | 'engineering-sports';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type BuildingCategory =
  | 'academic'
  | 'engineering'
  | 'medical'
  | 'services'
  | 'gate'
  | 'sports'
  | 'admin';

export interface Building {
  id: string;
  code: string;
  name: LocalizedText;
  category: BuildingCategory;
  description: LocalizedText;
  position: [number, number, number];
  dimensions: [number, number, number];
  accentColor: string;
  floors: number;
  hours: LocalizedText;
  wheelchairAccessible: boolean;
  landmarks: LocalizedText[];
  graphNodeId: string;
}

export interface Classroom {
  id: string;
  code: string;
  buildingId: string;
  floor: number;
  capacity: number;
  type: 'lecture' | 'lab' | 'auditorium';
  status: 'available' | 'occupied' | 'reserved';
  nextSession: LocalizedText;
  equipment: LocalizedText[];
}

export interface FacilityBooking {
  id: string;
  referenceCode: string;
  buildingId: string;
  facilityCode: string;
  facilityTitle: LocalizedText;
  date: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
}

export interface CampusEvent {
  id: string;
  title: LocalizedText;
  category: 'academic' | 'tech' | 'cultural' | 'sports';
  date: string;
  time: string;
  buildingId: string;
  hall: LocalizedText;
  organizer: LocalizedText;
  seatsRemaining: number;
}

export interface CampusService {
  id: string;
  title: LocalizedText;
  category: 'admissions' | 'library' | 'it' | 'wellness' | 'student-life';
  description: LocalizedText;
  buildingId: string;
  hours: LocalizedText;
  status: 'open' | 'busy' | 'closed';
  portalUrl: string;
}

export interface FaqItem {
  id: string;
  category: 'navigation' | 'academic' | 'facilities' | 'accessibility';
  question: LocalizedText;
  answer: LocalizedText;
  relatedBuildingId?: string;
}

export interface GraphNode {
  id: string;
  position: [number, number, number];
  buildingId?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  distance: number;
  accessible: boolean;
  instruction: LocalizedText;
}

export interface RouteResult {
  originId: string;
  destinationId: string;
  points: [number, number, number][];
  totalDistanceMeters: number;
  estimatedMinutes: number;
  steps: LocalizedText[];
}

export interface StudentProfile {
  id: string;
  studentNumber: string;
  email: string;
  name: LocalizedText;
  faculty: LocalizedText;
  program: LocalizedText;
  academicYear: string;
  scholarshipStatus: LocalizedText;
  gpa: string;
  completedCredits: number;
  totalCredits: number;
  schedule: {
    id: string;
    courseCode: string;
    courseName: LocalizedText;
    time: string;
    days: LocalizedText;
    buildingId: string;
    roomCode: string;
  }[];
  notifications: {
    id: string;
    title: LocalizedText;
    time: LocalizedText;
    unread: boolean;
  }[];
}

export type SisIntegrationMode = 'live-sis' | 'sis-gateway-sandbox';

export interface AuthSessionPayload {
  authenticated: boolean;
  mode: SisIntegrationMode;
  sisPortalUrl: string;
  syncedAt: string | null;
  student: StudentProfile | null;
}

export interface OfficialSourceLink {
  id: string;
  title: LocalizedText;
  url: string;
  authority: LocalizedText;
}

export interface AssistantHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantApiResponse {
  reply: string;
  navigateToBuildingId: string | null;
  sources: OfficialSourceLink[];
  aiProvider: 'gemini' | 'openai-compatible' | 'yarmouk-knowledge-engine';
}
