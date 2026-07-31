import {
  ArrowLeft,
  ArrowRight,
  CaretDown,
  Check,
  FileText,
  Heart,
  Printer,
  ShieldCheck,
  UsersThree,
} from '@phosphor-icons/react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { StatusBadge } from '../../components/StatusBadge'
import { usePrototypeStore } from '../../store/usePrototypeStore'

export function PatientPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const patient = usePrototypeStore((state) =>
    state.patients.find((item) => item.id === id),
  )
  const [goalsOpen, setGoalsOpen] = useState(false)
  const [stepsOpen, setStepsOpen] = useState(false)
  if (!patient)
    return (
      <div className="empty-state">
        <h1>Patient not found</h1>
        <Link to="/patients">Return to patients</Link>
      </div>
    )
  const draftVisit = patient.episode.visits.find(
    (visit) => visit.status === 'draft',
  )
  return (
    <div className="patient-page">
      <Link to="/patients" className="back-link">
        <ArrowLeft /> Back to patients
      </Link>
      <section className="patient-hero">
        <div className="patient-identity">
          <div className="avatar">
            {patient.firstName[0]}
            {patient.lastName[0]}
          </div>
          <div>
            <h1>
              {patient.firstName} {patient.lastName}
            </h1>
            <p>
              {patient.dob
                ? `${new Date().getFullYear() - Number(patient.dob.slice(0, 4))} years old`
                : 'Age not entered'}{' '}
              · {patient.gender || 'Gender not entered'}
            </p>
            <div className="patient-inline">
              <StatusBadge status={patient.status} />
              <span>Episode {patient.episode.id}</span>
            </div>
          </div>
        </div>
        <div className="patient-contact">
          <span>Primary contact</span>
          <strong>
            {patient.episode.admission.data.emergencyName || 'Not entered'}
          </strong>
          <a
            href={`tel:${patient.episode.admission.data.emergencyPhone || ''}`}
          >
            {patient.episode.admission.data.emergencyPhone || 'No phone'}
          </a>
        </div>
        <div className="patient-actions">
          <button
            className="primary-button"
            onClick={() =>
              navigate(
                draftVisit
                  ? `/patients/${patient.id}/visits/${draftVisit.id}`
                  : `/patients/${patient.id}/visits/new`,
              )
            }
          >
            <ArrowRight />{' '}
            {draftVisit ? 'Continue today’s visit' : 'Add daily visit'}
          </button>
          <button
            className="secondary-button"
            onClick={() => navigate(`/print/${patient.id}/episode`)}
          >
            <Printer /> Print packet
          </button>
        </div>
      </section>
      <div className="mobile-summaries">
        <button onClick={() => setGoalsOpen(!goalsOpen)}>
          <span>
            <ShieldCheck /> Care Goals{' '}
            <small>{patient.episode.carePlan.goals.length} goals</small>
          </span>
          <CaretDown />
        </button>
        {goalsOpen && (
          <div>
            {patient.episode.carePlan.goals.map((goal) => (
              <p key={goal.id}>
                <Check /> {goal.title}
              </p>
            ))}
          </div>
        )}
        <button onClick={() => setStepsOpen(!stepsOpen)}>
          <span>
            <FileText /> Outstanding Next Steps{' '}
            <small>
              {patient.episode.dischargePlan?.barriers || 'No barriers entered'}
            </small>
          </span>
          <CaretDown />
        </button>
        {stepsOpen && (
          <div>
            <p>
              {patient.episode.dischargePlan?.equipment ||
                'Review discharge planning'}
            </p>
            <button
              className="secondary-button full"
              onClick={() =>
                navigate(`/patients/${patient.id}/discharge/planning`)
              }
            >
              Discharge planning <ArrowRight />
            </button>
          </div>
        )}
      </div>
      <section className="record-grid">
        <div className="timeline-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Care episode</p>
              <h2>Journey Timeline</h2>
              <p>
                A chronological view of {patient.firstName}’s transition from
                hospital to home.
              </p>
            </div>
            <button
              className="secondary-button compact"
              onClick={() => navigate(`/patients/${patient.id}/visits/new`)}
            >
              Add visit
            </button>
          </div>
          <div className="timeline">
            {patient.episode.timeline.map((event, index) => (
              <article className="timeline-event" key={event.id}>
                <div className="event-date">
                  <strong>
                    {event.date === '2026-07-31'
                      ? 'Today'
                      : new Date(`${event.date}T12:00:00`).toLocaleDateString(
                          'en-US',
                          { month: 'short', day: 'numeric', year: 'numeric' },
                        )}
                  </strong>
                  <span>{event.time}</span>
                </div>
                <div className={`event-dot ${event.status}`}>
                  {event.status === 'complete' ? (
                    <Check weight="bold" />
                  ) : (
                    index + 1
                  )}
                </div>
                <div className="event-copy">
                  <div>
                    <h3>{event.title}</h3>
                    <StatusBadge status={event.status} />
                  </div>
                  <p>{event.description}</p>
                  {event.status === 'draft' && (
                    <button
                      className="text-button"
                      onClick={() =>
                        navigate(`/patients/${patient.id}/visits/visit-draft`)
                      }
                    >
                      Continue today’s visit <ArrowRight />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="care-rail">
          <section>
            <div className="rail-heading">
              <h2>Care Goals</h2>
              <Heart />
            </div>
            {patient.episode.carePlan.goals.map((goal) => (
              <div className="goal" key={goal.id}>
                <span>
                  <ShieldCheck />
                </span>
                <div>
                  <strong>{goal.title}</strong>
                  <p>{goal.detail}</p>
                </div>
                {goal.complete && <Check className="goal-check" />}
              </div>
            ))}
          </section>
          <section>
            <div className="rail-heading">
              <h2>Next steps</h2>
              <UsersThree />
            </div>
            <p>
              {patient.episode.dischargePlan?.barriers ||
                'Begin discharge planning when the patient is ready.'}
            </p>
            <button
              className="secondary-button full"
              onClick={() =>
                navigate(`/patients/${patient.id}/discharge/planning`)
              }
            >
              Discharge planning <ArrowRight />
            </button>
          </section>
          <section>
            <h2>Documents</h2>
            <button
              className="text-button"
              onClick={() => navigate(`/print/${patient.id}/admission`)}
            >
              Admission packet
            </button>
            <button
              className="text-button"
              onClick={() => navigate(`/print/${patient.id}/discharge`)}
            >
              Discharge summary
            </button>
          </section>
        </aside>
      </section>
    </div>
  )
}
