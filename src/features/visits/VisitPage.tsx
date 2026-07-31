import { ArrowLeft, CheckCircle, FloppyDisk } from '@phosphor-icons/react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FormField,
  SelectField,
  TextAreaField,
} from '../../components/FormField'
import { usePrototypeStore } from '../../store/usePrototypeStore'
import type { VisitNote } from '../../types'

export function VisitPage() {
  const { id, visitId = 'new' } = useParams()
  const navigate = useNavigate()
  const patient = usePrototypeStore((state) =>
    state.patients.find((item) => item.id === id),
  )
  const saveVisit = usePrototypeStore((state) => state.saveVisit)
  const existing = patient?.episode.visits.find((visit) => visit.id === visitId)
  const [values, setValues] = useState<VisitNote>(
    existing || {
      id:
        visitId === 'new'
          ? `visit-${(patient?.episode.visits.length || 0) + 1}`
          : visitId,
      date: '2026-07-31',
      arrivalTime: '',
      departureTime: '',
      clinician: 'Alex Parker, RN',
      discipline: 'Nursing',
      bloodPressure: '',
      pain: '',
      symptoms: '',
      treatments: '',
      education: '',
      progress: '',
      followUp: '',
      status: 'draft',
      updatedAt: new Date().toISOString(),
    },
  )
  if (!patient || !id)
    return (
      <div className="empty-state">
        <h1>Visit not found</h1>
      </div>
    )
  const set = (key: keyof VisitNote, value: string) =>
    setValues({ ...values, [key]: value })
  const persist = (status: 'draft' | 'complete') => {
    saveVisit(id, { ...values, status, updatedAt: new Date().toISOString() })
    if (status === 'complete') navigate(`/patients/${id}`)
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    persist('complete')
  }
  return (
    <div className="form-page">
      <Link className="back-link" to={`/patients/${id}`}>
        <ArrowLeft /> Back to {patient.firstName}’s record
      </Link>
      <header className="form-header">
        <div>
          <p className="eyebrow">
            Daily care · {existing ? 'Resume draft' : 'New note'}
          </p>
          <h1>Daily visit note</h1>
          <p>
            Document the fictional visit, teaching, and progress toward goals.
          </p>
        </div>
        <span className="save-indicator">
          <FloppyDisk /> Drafts remain on this device
        </span>
      </header>
      <form className="form-card visit-form" onSubmit={submit}>
        <section>
          <h2>Visit details</h2>
          <div className="form-grid">
            <FormField
              label="Visit date"
              type="date"
              required
              value={values.date}
              onChange={(event) => set('date', event.target.value)}
            />
            <FormField
              label="Clinician"
              required
              value={values.clinician}
              onChange={(event) => set('clinician', event.target.value)}
            />
            <FormField
              label="Arrival time"
              type="time"
              required
              value={values.arrivalTime}
              onChange={(event) => set('arrivalTime', event.target.value)}
            />
            <FormField
              label="Departure time"
              type="time"
              required
              value={values.departureTime}
              onChange={(event) => set('departureTime', event.target.value)}
            />
            <SelectField
              label="Discipline"
              options={[
                'Nursing',
                'Physical Therapy',
                'Occupational Therapy',
                'Care Coordination',
              ]}
              value={values.discipline}
              onChange={(event) => set('discipline', event.target.value)}
            />
          </div>
        </section>
        <section>
          <h2>Condition & vital signs</h2>
          <div className="form-grid">
            <FormField
              label="Blood pressure"
              required
              value={values.bloodPressure}
              onChange={(event) => set('bloodPressure', event.target.value)}
            />
            <FormField
              label="Pain (0–10)"
              type="number"
              min="0"
              max="10"
              value={values.pain}
              onChange={(event) => set('pain', event.target.value)}
            />
            <TextAreaField
              label="Symptoms or changes in condition"
              required
              value={values.symptoms}
              onChange={(event) => set('symptoms', event.target.value)}
            />
          </div>
        </section>
        <section>
          <h2>Care delivered</h2>
          <div className="form-grid">
            <TextAreaField
              label="Treatments & medication review"
              required
              value={values.treatments}
              onChange={(event) => set('treatments', event.target.value)}
            />
            <TextAreaField
              label="Education & caregiver instructions"
              value={values.education}
              onChange={(event) => set('education', event.target.value)}
            />
            <TextAreaField
              label="Progress toward goals"
              value={values.progress}
              onChange={(event) => set('progress', event.target.value)}
            />
            <TextAreaField
              label="Follow-up actions"
              value={values.followUp}
              onChange={(event) => set('followUp', event.target.value)}
            />
          </div>
        </section>
        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => navigate(`/patients/${id}`)}
          >
            <ArrowLeft /> Cancel
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => persist('draft')}
          >
            <FloppyDisk /> Save draft
          </button>
          <button className="primary-button">
            <CheckCircle /> Complete visit
          </button>
        </div>
      </form>
    </div>
  )
}
