export type PatientStatus =
  'new' | 'active' | 'discharge-planning' | 'discharged'
export type DocumentStatus = 'draft' | 'complete'

export interface Patient {
  id: string
  firstName: string
  lastName: string
  dob: string
  gender: string
  phone: string
  address: string
  status: PatientStatus
  primaryDiagnosis: string
  admittedAt?: string
  updatedAt: string
  episode: Episode
}

export interface Admission {
  status: DocumentStatus
  currentStep: number
  updatedAt: string
  data: Record<string, string>
}

export interface CarePlan {
  goals: Array<{ id: string; title: string; detail: string; complete: boolean }>
}

export interface VisitNote {
  id: string
  date: string
  arrivalTime: string
  departureTime: string
  clinician: string
  discipline: string
  bloodPressure: string
  pain: string
  symptoms: string
  treatments: string
  education: string
  progress: string
  followUp: string
  status: DocumentStatus
  updatedAt: string
}

export interface DischargePlan {
  expectedDate: string
  criteria: string
  barriers: string
  readiness: string
  equipment: string
  appointments: string
  instructions: string
  status: DocumentStatus
  updatedAt: string
}

export interface DischargeSummary {
  actualDate: string
  reason: string
  finalCondition: string
  outcomes: string
  instructions: string
  status: DocumentStatus
  updatedAt: string
}

export interface TimelineEvent {
  id: string
  date: string
  time?: string
  title: string
  description: string
  kind: 'admission' | 'visit' | 'planning' | 'discharge'
  status: 'draft' | 'complete' | 'upcoming'
}

export interface Episode {
  id: string
  startDate: string
  admission: Admission
  carePlan: CarePlan
  visits: VisitNote[]
  dischargePlan?: DischargePlan
  dischargeSummary?: DischargeSummary
  timeline: TimelineEvent[]
}

export interface PrototypeData {
  version: 1
  patients: Patient[]
}
