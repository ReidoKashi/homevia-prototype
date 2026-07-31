import { create } from 'zustand'
import { browserRepository } from '../data/repository'
import type {
  DischargePlan,
  DischargeSummary,
  Patient,
  PrototypeData,
  VisitNote,
} from '../types'

type SaveState = 'saved' | 'error'
interface PrototypeStore extends PrototypeData {
  warning?: string
  saveState: SaveState
  resetDemo: () => void
  startPatient: () => string
  updateAdmission: (
    id: string,
    step: number,
    values: Record<string, string>,
    complete?: boolean,
  ) => void
  saveVisit: (patientId: string, visit: VisitNote) => void
  saveDischargePlan: (patientId: string, plan: DischargePlan) => void
  completeDischarge: (patientId: string, summary: DischargeSummary) => void
}

const initial = browserRepository.load()
const persist = (data: PrototypeData): SaveState => {
  try {
    browserRepository.save(data)
    return 'saved'
  } catch {
    return 'error'
  }
}

export const usePrototypeStore = create<PrototypeStore>((set) => ({
  ...initial.data,
  warning: initial.warning,
  saveState: 'saved',
  resetDemo: () =>
    set(() => ({
      ...browserRepository.reset(),
      warning: undefined,
      saveState: 'saved',
    })),
  startPatient: () => {
    const id = `patient-${Date.now()}`
    set((state) => {
      const patient: Patient = {
        id,
        firstName: 'New',
        lastName: 'Patient',
        dob: '',
        gender: '',
        phone: '',
        address: '',
        status: 'new',
        primaryDiagnosis: '',
        updatedAt: new Date().toISOString(),
        episode: {
          id: `HV-${Date.now()}`,
          startDate: '2026-07-31',
          admission: {
            status: 'draft',
            currentStep: 0,
            updatedAt: new Date().toISOString(),
            data: {},
          },
          carePlan: { goals: [] },
          visits: [],
          timeline: [],
        },
      }
      const data = {
        version: 1 as const,
        patients: [patient, ...state.patients],
      }
      return { ...data, saveState: persist(data) }
    })
    return id
  },
  updateAdmission: (id, step, values, complete = false) =>
    set((state) => {
      const patients = state.patients.map((patient) => {
        if (patient.id !== id) return patient
        const merged = { ...patient.episode.admission.data, ...values }
        const updated: Patient = {
          ...patient,
          firstName: merged.firstName || patient.firstName,
          lastName: merged.lastName || patient.lastName,
          dob: merged.dob || patient.dob,
          gender: merged.gender || patient.gender,
          phone: merged.phone || patient.phone,
          address: merged.address || patient.address,
          primaryDiagnosis: merged.primaryDiagnosis || patient.primaryDiagnosis,
          admittedAt: complete ? '2026-07-31' : patient.admittedAt,
          status: complete ? 'active' : patient.status,
          updatedAt: new Date().toISOString(),
          episode: {
            ...patient.episode,
            admission: {
              status: complete ? 'complete' : 'draft',
              currentStep: step,
              data: merged,
              updatedAt: new Date().toISOString(),
            },
            timeline:
              complete &&
              !patient.episode.timeline.some(
                (event) => event.kind === 'admission',
              )
                ? [
                    {
                      id: `admission-${id}`,
                      date: '2026-07-31',
                      title: 'Admission',
                      description:
                        'Admission intake completed for this fictional care episode.',
                      kind: 'admission',
                      status: 'complete',
                    },
                    ...patient.episode.timeline,
                  ]
                : patient.episode.timeline,
          },
        }
        return updated
      })
      const data = { version: 1 as const, patients }
      return { patients, saveState: persist(data) }
    }),
  saveVisit: (patientId, visit) =>
    set((state) => {
      const patients = state.patients.map((patient) =>
        patient.id !== patientId
          ? patient
          : {
              ...patient,
              updatedAt: new Date().toISOString(),
              episode: {
                ...patient.episode,
                visits: [
                  ...patient.episode.visits.filter(
                    (item) => item.id !== visit.id,
                  ),
                  visit,
                ],
                timeline: [
                  ...patient.episode.timeline.filter(
                    (event) => event.id !== `timeline-${visit.id}`,
                  ),
                  {
                    id: `timeline-${visit.id}`,
                    date: visit.date,
                    time: visit.arrivalTime,
                    title: 'Daily Visit',
                    description:
                      visit.symptoms || 'Routine fictional visit documented.',
                    kind: 'visit' as const,
                    status: visit.status,
                  },
                ].sort((a, b) => a.date.localeCompare(b.date)),
              },
            },
      )
      const data = { version: 1 as const, patients }
      return { patients, saveState: persist(data) }
    }),
  saveDischargePlan: (patientId, plan) =>
    set((state) => {
      const patients = state.patients.map((patient) =>
        patient.id !== patientId
          ? patient
          : {
              ...patient,
              status: 'discharge-planning' as const,
              updatedAt: new Date().toISOString(),
              episode: {
                ...patient.episode,
                dischargePlan: plan,
                timeline: [
                  ...patient.episode.timeline.filter(
                    (event) => event.kind !== 'planning',
                  ),
                  {
                    id: `planning-${patientId}`,
                    date: plan.expectedDate,
                    title: 'Discharge Planning',
                    description: plan.criteria,
                    kind: 'planning' as const,
                    status: plan.status,
                  },
                ].sort((a, b) => a.date.localeCompare(b.date)),
              },
            },
      )
      const data = { version: 1 as const, patients }
      return { patients, saveState: persist(data) }
    }),
  completeDischarge: (patientId, summary) =>
    set((state) => {
      const patients = state.patients.map((patient) =>
        patient.id !== patientId
          ? patient
          : {
              ...patient,
              status: 'discharged' as const,
              updatedAt: new Date().toISOString(),
              episode: {
                ...patient.episode,
                dischargeSummary: summary,
                timeline: [
                  ...patient.episode.timeline,
                  {
                    id: `discharge-${patientId}`,
                    date: summary.actualDate,
                    title: 'Final Discharge',
                    description: summary.finalCondition,
                    kind: 'discharge' as const,
                    status: 'complete' as const,
                  },
                ].sort((a, b) => a.date.localeCompare(b.date)),
              },
            },
      )
      const data = { version: 1 as const, patients }
      return { patients, saveState: persist(data) }
    }),
}))
