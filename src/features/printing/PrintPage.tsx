import { ArrowLeft, Printer } from '@phosphor-icons/react'
import { Link, useParams } from 'react-router-dom'
import { usePrototypeStore } from '../../store/usePrototypeStore'

export function PrintPage() {
  const { id, packet = 'episode' } = useParams()
  const patient = usePrototypeStore((state) =>
    state.patients.find((item) => item.id === id),
  )
  if (!patient)
    return (
      <div className="empty-state">
        <h1>Record not found</h1>
      </div>
    )
  const admission = patient.episode.admission.data
  const showAdmission = packet === 'admission' || packet === 'episode'
  const showDischarge = packet === 'discharge' || packet === 'episode'
  return (
    <div className="print-page">
      <div className="print-toolbar">
        <Link to={`/patients/${id}`} className="back-link">
          <ArrowLeft /> Return to record
        </Link>
        <button className="primary-button" onClick={() => window.print()}>
          <Printer /> Print or save PDF
        </button>
      </div>
      <article className="print-document">
        <header>
          <img
            src="./brand/homevia-logo-color.png"
            alt="HomeVia Transitional Healthcare"
          />
          <div>
            <strong>
              {packet === 'episode'
                ? 'Complete Episode Packet'
                : packet === 'admission'
                  ? 'Admission Packet'
                  : 'Discharge Summary'}
            </strong>
            <span>Prototype · fictional data only</span>
          </div>
        </header>
        <section className="print-identity">
          <div>
            <p>Patient</p>
            <h1>
              {patient.firstName} {patient.lastName}
            </h1>
            <span>
              DOB {patient.dob || 'Not entered'} ·{' '}
              {patient.gender || 'Not entered'}
            </span>
          </div>
          <div>
            <p>Episode</p>
            <strong>{patient.episode.id}</strong>
            <span>Status: {patient.status.replace('-', ' ')}</span>
          </div>
        </section>
        {showAdmission && (
          <>
            <PrintSection
              title="Admission & transition"
              items={[
                ['Admitted', patient.admittedAt],
                ['Referral facility', admission.referralFacility],
                ['Primary diagnosis', patient.primaryDiagnosis],
                ['Transition reason', admission.transitionReason],
              ]}
            />
            <PrintSection
              title="Clinical summary"
              items={[
                ['History', admission.medicalHistory],
                ['Allergies', admission.allergies],
                [
                  'Medication',
                  `${admission.medication || ''} ${admission.dosage || ''}`,
                ],
                [
                  'Initial vital signs',
                  `${admission.bloodPressure || ''}; pulse ${admission.pulse || ''}; pain ${admission.pain || ''}`,
                ],
              ]}
            />
            <PrintSection
              title="Home & caregiver"
              items={[
                ['Home setting', admission.homeType],
                ['Safety risks', admission.safetyRisks],
                ['Caregiver support', admission.caregiverSupport],
                [
                  'Emergency contact',
                  `${admission.emergencyName || ''} · ${admission.emergencyPhone || ''}`,
                ],
              ]}
            />
          </>
        )}
        {packet === 'episode' && (
          <section>
            <h2>Care timeline</h2>
            {patient.episode.timeline.map((event) => (
              <div className="print-timeline" key={event.id}>
                <strong>
                  {event.date} · {event.title}
                </strong>
                <p>{event.description}</p>
              </div>
            ))}
          </section>
        )}
        {showDischarge && (
          <>
            <PrintSection
              title="Discharge plan"
              items={[
                ['Expected date', patient.episode.dischargePlan?.expectedDate],
                ['Criteria', patient.episode.dischargePlan?.criteria],
                ['Barriers', patient.episode.dischargePlan?.barriers],
                ['Equipment', patient.episode.dischargePlan?.equipment],
                ['Appointments', patient.episode.dischargePlan?.appointments],
              ]}
            />
            <PrintSection
              title="Final discharge"
              items={[
                ['Actual date', patient.episode.dischargeSummary?.actualDate],
                ['Reason', patient.episode.dischargeSummary?.reason],
                [
                  'Final condition',
                  patient.episode.dischargeSummary?.finalCondition,
                ],
                ['Outcomes', patient.episode.dischargeSummary?.outcomes],
                [
                  'Instructions',
                  patient.episode.dischargeSummary?.instructions,
                ],
              ]}
            />
          </>
        )}
        <footer>
          This document contains fictional demonstration data and is not a
          clinical record.
        </footer>
      </article>
    </div>
  )
}

function PrintSection({
  title,
  items,
}: {
  title: string
  items: Array<[string, string | undefined]>
}) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="print-grid">
        {items.map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <p>{value || 'Not entered'}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
