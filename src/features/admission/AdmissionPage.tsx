import { ArrowLeft, ArrowRight, Check, FloppyDisk } from '@phosphor-icons/react'
import { FormEvent, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FormField,
  SelectField,
  TextAreaField,
} from '../../components/FormField'
import { usePrototypeStore } from '../../store/usePrototypeStore'

type Field = {
  key: string
  label: string
  type?: string
  required?: boolean
  wide?: boolean
  options?: string[]
}
const steps: Array<{ title: string; hint: string; fields: Field[] }> = [
  {
    title: 'Patient identity & contact',
    hint: 'Start with the details used throughout this fictional record.',
    fields: [
      { key: 'firstName', label: 'First name', required: true },
      { key: 'lastName', label: 'Last name', required: true },
      { key: 'dob', label: 'Date of birth', type: 'date', required: true },
      {
        key: 'gender',
        label: 'Gender',
        options: ['Female', 'Male', 'Nonbinary', 'Prefer not to say'],
      },
      { key: 'phone', label: 'Phone', type: 'tel' },
      { key: 'address', label: 'Home address', wide: true, required: true },
    ],
  },
  {
    title: 'Emergency contact & representative',
    hint: 'Who should be contacted about this fictional care episode?',
    fields: [
      { key: 'emergencyName', label: 'Contact name', required: true },
      { key: 'emergencyRelationship', label: 'Relationship', required: true },
      {
        key: 'emergencyPhone',
        label: 'Contact phone',
        type: 'tel',
        required: true,
      },
    ],
  },
  {
    title: 'Referral & hospital transition',
    hint: 'Capture the reason for the transition home.',
    fields: [
      { key: 'referralFacility', label: 'Referring facility', required: true },
      {
        key: 'hospitalDischargeDate',
        label: 'Hospital discharge date',
        type: 'date',
      },
      {
        key: 'transitionReason',
        label: 'Reason for transition',
        wide: true,
        required: true,
      },
    ],
  },
  {
    title: 'Insurance summary',
    hint: 'Prototype fields only—no eligibility or billing integration.',
    fields: [
      { key: 'payer', label: 'Fictional payer', required: true },
      { key: 'memberId', label: 'Fictional member ID', required: true },
    ],
  },
  {
    title: 'Diagnoses, history & allergies',
    hint: 'Use representative information only.',
    fields: [
      { key: 'primaryDiagnosis', label: 'Primary diagnosis', required: true },
      { key: 'medicalHistory', label: 'Relevant history', wide: true },
      { key: 'allergies', label: 'Allergies', wide: true, required: true },
    ],
  },
  {
    title: 'Medication reconciliation',
    hint: 'Demonstrate one medication entry for the prototype.',
    fields: [
      { key: 'medication', label: 'Medication', required: true },
      { key: 'dosage', label: 'Dose & frequency', required: true },
      { key: 'medicationNotes', label: 'Reconciliation notes', wide: true },
    ],
  },
  {
    title: 'Initial condition & vital signs',
    hint: 'Record a small representative set of observations.',
    fields: [
      { key: 'bloodPressure', label: 'Blood pressure', required: true },
      { key: 'pulse', label: 'Pulse', type: 'number' },
      { key: 'pain', label: 'Pain (0–10)', type: 'number' },
      { key: 'conditionNotes', label: 'Initial condition', wide: true },
    ],
  },
  {
    title: 'Home safety & caregiver support',
    hint: 'Capture what may affect a safe transition home.',
    fields: [
      { key: 'homeType', label: 'Home setting', required: true },
      { key: 'safetyRisks', label: 'Safety risks', wide: true },
      {
        key: 'caregiverSupport',
        label: 'Caregiver support',
        wide: true,
        required: true,
      },
    ],
  },
  {
    title: 'Review & complete',
    hint: 'Confirm the fictional record before completing admission.',
    fields: [],
  },
]

export function AdmissionPage() {
  const { id, step = '0' } = useParams()
  const index = Math.min(Number(step), steps.length - 1)
  const navigate = useNavigate()
  const patient = usePrototypeStore((state) =>
    state.patients.find((item) => item.id === id),
  )
  const updateAdmission = usePrototypeStore((state) => state.updateAdmission)
  const [values, setValues] = useState<Record<string, string>>(
    () => patient?.episode.admission.data || {},
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const current = steps[index]
  const progress = ((index + 1) / steps.length) * 100
  const requiredMissing = useMemo(
    () =>
      current.fields.filter(
        (field) => field.required && !values[field.key]?.trim(),
      ),
    [current, values],
  )
  if (!patient || !id)
    return (
      <div className="empty-state">
        <h1>Admission not found</h1>
      </div>
    )

  const save = (complete = false) =>
    updateAdmission(id, index, values, complete)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (requiredMissing.length) {
      setErrors(
        Object.fromEntries(
          requiredMissing.map((field) => [
            field.key,
            'This field is required.',
          ]),
        ),
      )
      return
    }
    setErrors({})
    save(index === steps.length - 1)
    if (index === steps.length - 1) navigate(`/patients/${id}`)
    else navigate(`/patients/${id}/admission/${index + 1}`)
  }
  return (
    <div className="form-page">
      <Link
        className="back-link"
        to={patient.status === 'new' ? '/patients' : `/patients/${id}`}
      >
        <ArrowLeft /> Exit intake
      </Link>
      <header className="form-header">
        <div>
          <p className="eyebrow">
            Admission intake · Step {index + 1} of {steps.length}
          </p>
          <h1>{current.title}</h1>
          <p>{current.hint}</p>
        </div>
        <span className="save-indicator">
          <Check /> Saved in this browser
        </span>
      </header>
      <div
        className="progress-track"
        aria-label={`${Math.round(progress)}% complete`}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      <nav className="step-list" aria-label="Admission steps">
        {steps.map((item, itemIndex) => (
          <button
            key={item.title}
            className={
              itemIndex === index
                ? 'active'
                : itemIndex < index
                  ? 'complete'
                  : ''
            }
            onClick={() => {
              save()
              navigate(`/patients/${id}/admission/${itemIndex}`)
            }}
          >
            <span>{itemIndex < index ? <Check /> : itemIndex + 1}</span>
            <small>{item.title}</small>
          </button>
        ))}
      </nav>
      <form className="form-card" onSubmit={submit} noValidate>
        {index < 8 ? (
          <div className="form-grid">
            {current.fields.map((field) =>
              field.options ? (
                <SelectField
                  key={field.key}
                  label={field.label}
                  options={field.options}
                  value={values[field.key] || ''}
                  onChange={(event) =>
                    setValues({ ...values, [field.key]: event.target.value })
                  }
                />
              ) : field.wide ? (
                <TextAreaField
                  key={field.key}
                  label={field.label}
                  required={field.required}
                  value={values[field.key] || ''}
                  onChange={(event) =>
                    setValues({ ...values, [field.key]: event.target.value })
                  }
                />
              ) : (
                <FormField
                  key={field.key}
                  label={field.label}
                  type={field.type || 'text'}
                  required={field.required}
                  value={values[field.key] || ''}
                  error={errors[field.key]}
                  onChange={(event) =>
                    setValues({ ...values, [field.key]: event.target.value })
                  }
                />
              ),
            )}
          </div>
        ) : (
          <Review
            values={values}
            patientName={`${values.firstName || patient.firstName} ${values.lastName || patient.lastName}`}
          />
        )}
        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              save()
              if (index === 0) navigate('/patients')
              else navigate(`/patients/${id}/admission/${index - 1}`)
            }}
          >
            <ArrowLeft /> Previous
          </button>
          <button type="button" className="text-button" onClick={() => save()}>
            <FloppyDisk /> Save draft
          </button>
          <button className="primary-button">
            {index === 8 ? 'Complete admission' : 'Save & continue'}{' '}
            <ArrowRight />
          </button>
        </div>
      </form>
    </div>
  )
}

function Review({
  values,
  patientName,
}: {
  values: Record<string, string>
  patientName: string
}) {
  const groups = [
    ['Patient', patientName, values.dob, values.phone],
    ['Transition', values.referralFacility, values.transitionReason],
    [
      'Clinical',
      values.primaryDiagnosis,
      values.allergies,
      `${values.medication || ''} ${values.dosage || ''}`,
    ],
    [
      'Home & support',
      values.homeType,
      values.safetyRisks,
      values.caregiverSupport,
    ],
  ]
  return (
    <div className="review-grid">
      {groups.map(([title, ...items]) => (
        <section key={title}>
          <h2>{title}</h2>
          {items.filter(Boolean).map((item) => (
            <p key={item}>{item}</p>
          ))}
        </section>
      ))}
      <aside>
        <strong>Prototype reminder</strong>
        <p>
          This completes a fictional demonstration intake. It is not a clinical
          record.
        </p>
      </aside>
    </div>
  )
}
