import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  FloppyDisk,
} from '@phosphor-icons/react'
import { FormEvent, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FormField,
  SelectField,
  TextAreaField,
} from '../../components/FormField'
import { usePrototypeStore } from '../../store/usePrototypeStore'
import type { DischargePlan, DischargeSummary } from '../../types'

export function DischargePage() {
  const { id, phase = 'planning' } = useParams()
  const navigate = useNavigate()
  const patient = usePrototypeStore((state) =>
    state.patients.find((item) => item.id === id),
  )
  const savePlan = usePrototypeStore((state) => state.saveDischargePlan)
  const complete = usePrototypeStore((state) => state.completeDischarge)
  const [plan, setPlan] = useState<DischargePlan>(
    patient?.episode.dischargePlan || {
      expectedDate: '',
      criteria: '',
      barriers: '',
      readiness: '',
      equipment: '',
      appointments: '',
      instructions: '',
      status: 'draft',
      updatedAt: new Date().toISOString(),
    },
  )
  const [summary, setSummary] = useState<DischargeSummary>(
    patient?.episode.dischargeSummary || {
      actualDate: '2026-08-07',
      reason: 'Goals met',
      finalCondition: '',
      outcomes: '',
      instructions: '',
      status: 'draft',
      updatedAt: new Date().toISOString(),
    },
  )
  if (!patient || !id)
    return (
      <div className="empty-state">
        <h1>Discharge record not found</h1>
      </div>
    )
  const planning = phase === 'planning'
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (planning) {
      savePlan(id, {
        ...plan,
        status: 'complete',
        updatedAt: new Date().toISOString(),
      })
      navigate(`/patients/${id}/discharge/final`)
    } else {
      complete(id, {
        ...summary,
        status: 'complete',
        updatedAt: new Date().toISOString(),
      })
      navigate(`/patients/${id}`)
    }
  }
  return (
    <div className="form-page">
      <Link className="back-link" to={`/patients/${id}`}>
        <ArrowLeft /> Back to {patient.firstName}’s record
      </Link>
      <header className="form-header">
        <div>
          <p className="eyebrow">
            Discharge · {planning ? 'Planning' : 'Final completion'}
          </p>
          <h1>
            {planning
              ? 'Prepare for a safe transition'
              : 'Complete final discharge'}
          </h1>
          <p>
            {planning
              ? 'Make remaining needs visible before the closing day.'
              : 'Summarize condition, outcomes, and final fictional instructions.'}
          </p>
        </div>
        <div className="phase-switch">
          <span className="complete">1 Planning</span>
          <ArrowRight />
          <span className={!planning ? 'complete' : ''}>2 Final discharge</span>
        </div>
      </header>
      <form className="form-card" onSubmit={submit}>
        {planning ? (
          <div className="form-grid">
            <FormField
              label="Expected discharge date"
              type="date"
              required
              value={plan.expectedDate}
              onChange={(event) =>
                setPlan({ ...plan, expectedDate: event.target.value })
              }
            />
            <SelectField
              label="Patient & caregiver readiness"
              options={[
                'Not ready',
                'Needs support',
                'Ready with follow-up',
                'Ready',
              ]}
              value={plan.readiness}
              onChange={(event) =>
                setPlan({ ...plan, readiness: event.target.value })
              }
            />
            <TextAreaField
              label="Discharge criteria"
              required
              value={plan.criteria}
              onChange={(event) =>
                setPlan({ ...plan, criteria: event.target.value })
              }
            />
            <TextAreaField
              label="Current barriers"
              value={plan.barriers}
              onChange={(event) =>
                setPlan({ ...plan, barriers: event.target.value })
              }
            />
            <TextAreaField
              label="Equipment & remaining needs"
              value={plan.equipment}
              onChange={(event) =>
                setPlan({ ...plan, equipment: event.target.value })
              }
            />
            <TextAreaField
              label="Appointments & referrals"
              value={plan.appointments}
              onChange={(event) =>
                setPlan({ ...plan, appointments: event.target.value })
              }
            />
            <TextAreaField
              label="Medication & warning-sign instructions"
              value={plan.instructions}
              onChange={(event) =>
                setPlan({ ...plan, instructions: event.target.value })
              }
            />
          </div>
        ) : (
          <div className="form-grid">
            <FormField
              label="Actual discharge date"
              type="date"
              required
              value={summary.actualDate}
              onChange={(event) =>
                setSummary({ ...summary, actualDate: event.target.value })
              }
            />
            <SelectField
              label="Discharge reason"
              options={[
                'Goals met',
                'Transferred to another service',
                'Patient request',
                'Other',
              ]}
              value={summary.reason}
              onChange={(event) =>
                setSummary({ ...summary, reason: event.target.value })
              }
            />
            <TextAreaField
              label="Final condition"
              required
              value={summary.finalCondition}
              onChange={(event) =>
                setSummary({ ...summary, finalCondition: event.target.value })
              }
            />
            <TextAreaField
              label="Goal outcomes"
              required
              value={summary.outcomes}
              onChange={(event) =>
                setSummary({ ...summary, outcomes: event.target.value })
              }
            />
            <TextAreaField
              label="Final instructions"
              required
              value={summary.instructions}
              onChange={(event) =>
                setSummary({ ...summary, instructions: event.target.value })
              }
            />
          </div>
        )}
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
            onClick={() =>
              planning &&
              savePlan(id, {
                ...plan,
                status: 'draft',
                updatedAt: new Date().toISOString(),
              })
            }
          >
            <FloppyDisk /> Save draft
          </button>
          <button className="primary-button">
            {planning ? 'Continue to final discharge' : 'Complete discharge'}{' '}
            <CheckCircle />
          </button>
        </div>
      </form>
    </div>
  )
}
