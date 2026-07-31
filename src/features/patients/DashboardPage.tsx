import {
  ArrowRight,
  Bell,
  MagnifyingGlass,
  Plus,
  TrendUp,
} from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StatusBadge } from '../../components/StatusBadge'
import { usePrototypeStore } from '../../store/usePrototypeStore'
import type { PatientStatus } from '../../types'

const filters: Array<{ label: string; value: 'all' | PatientStatus }> = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Active', value: 'active' },
  { label: 'Discharge Planning', value: 'discharge-planning' },
  { label: 'Discharged', value: 'discharged' },
]

export function DashboardPage() {
  const patients = usePrototypeStore((state) => state.patients)
  const startPatient = usePrototypeStore((state) => state.startPatient)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | PatientStatus>('all')
  const filtered = useMemo(
    () =>
      patients.filter((patient) => {
        const matchesQuery = `${patient.firstName} ${patient.lastName}`
          .toLowerCase()
          .includes(query.toLowerCase())
        return matchesQuery && (filter === 'all' || patient.status === filter)
      }),
    [patients, query, filter],
  )
  const featured =
    patients.find((patient) => patient.id === 'mary-wilson') || patients[0]

  const newPatient = () => {
    const id = startPatient()
    navigate(`/patients/${id}/admission/0`)
  }

  return (
    <div className="dashboard">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">Friday, July 31, 2026</p>
          <h1>Good morning, Alex</h1>
          <p>Pick up where care left off.</p>
        </div>
        <button className="icon-button" aria-label="Notifications">
          <Bell size={22} />
          <span>2</span>
        </button>
      </section>
      {featured && (
        <section className="next-action">
          <div>
            <span className="attention-label">
              <TrendUp weight="bold" /> Next best action
            </span>
            <h2>Continue {featured.firstName}’s care journey</h2>
            <p>
              A follow-up visit note is in progress and was saved in this
              browser.
            </p>
            <div className="patient-inline">
              <strong>
                {featured.firstName} {featured.lastName}
              </strong>
              <StatusBadge status={featured.status} />
              <span>Episode {featured.episode.id}</span>
            </div>
          </div>
          <button
            className="primary-button"
            onClick={() =>
              navigate(`/patients/${featured.id}/visits/visit-draft`)
            }
          >
            Resume visit note <ArrowRight />
          </button>
        </section>
      )}
      <section className="queue-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Your workspace</p>
            <h2>Patient queue</h2>
            <p>{filtered.length} fictional records</p>
          </div>
          <button className="primary-button compact" onClick={newPatient}>
            <Plus weight="bold" /> New patient
          </button>
        </div>
        <div className="queue-controls">
          <label className="search">
            <MagnifyingGlass />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search patients"
              aria-label="Search patients"
            />
          </label>
          <div className="filter-row" role="group" aria-label="Filter patients">
            {filters.map((item) => (
              <button
                className={filter === item.value ? 'active' : ''}
                onClick={() => setFilter(item.value)}
                key={item.value}
              >
                {item.label}
                <span>
                  {item.value === 'all'
                    ? patients.length
                    : patients.filter(
                        (patient) => patient.status === item.value,
                      ).length}
                </span>
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No fictional patients found</h3>
            <p>Change the search or status filter, or begin a new intake.</p>
          </div>
        ) : (
          <div className="patient-table" role="table">
            <div className="patient-row patient-head" role="row">
              <span>Patient</span>
              <span>Status</span>
              <span>Primary diagnosis</span>
              <span>Last activity</span>
              <span />
            </div>
            {filtered.map((patient) => (
              <button
                className="patient-row"
                role="row"
                key={patient.id}
                onClick={() =>
                  patient.status === 'new'
                    ? navigate(
                        `/patients/${patient.id}/admission/${patient.episode.admission.currentStep}`,
                      )
                    : navigate(`/patients/${patient.id}`)
                }
              >
                <span className="patient-name">
                  <b>
                    {patient.firstName[0]}
                    {patient.lastName[0]}
                  </b>
                  <span>
                    <strong>
                      {patient.firstName} {patient.lastName}
                    </strong>
                    <small>{patient.episode.id}</small>
                  </span>
                </span>
                <span>
                  <StatusBadge status={patient.status} />
                </span>
                <span>
                  {patient.primaryDiagnosis || 'Admission not yet complete'}
                </span>
                <span>
                  {new Date(patient.updatedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <ArrowRight />
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
