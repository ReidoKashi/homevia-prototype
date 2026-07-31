import {
  ArrowRight,
  CheckCircle,
  Flask,
  Printer,
  ArrowCounterClockwise,
  ShieldWarning,
} from '@phosphor-icons/react'
import { useNavigate } from 'react-router-dom'
import { usePrototypeStore } from '../../store/usePrototypeStore'

export function GuidePage() {
  const navigate = useNavigate()
  const resetDemo = usePrototypeStore((state) => state.resetDemo)
  const steps = [
    'Open Mary Wilson’s active episode',
    'Resume and complete today’s visit note',
    'Review the chronological timeline',
    'Complete discharge planning and final discharge',
    'Print the complete episode packet',
  ]
  return (
    <div className="guide-page">
      <header>
        <p className="eyebrow">Founder walkthrough</p>
        <h1>Explore one complete fictional journey</h1>
        <p>
          HomeVia demonstrates transitional-care documentation continuity
          without real patient data or production integrations.
        </p>
        <button
          className="primary-button"
          onClick={() => navigate('/patients/mary-wilson')}
        >
          Start guided demo <ArrowRight />
        </button>
      </header>
      <div className="guide-grid">
        <section>
          <h2>Suggested path</h2>
          {steps.map((step, index) => (
            <div className="guide-step" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
              <CheckCircle />
            </div>
          ))}
        </section>
        <aside>
          <Flask size={32} />
          <h2>What is real here?</h2>
          <p>
            Navigation, form validation, browser persistence, timeline updates,
            status transitions, responsive layouts, and print views are
            functional.
          </p>
          <ShieldWarning size={32} />
          <h2>What remains simulated?</h2>
          <p>
            All people and records are fictional. Authentication, cloud sync,
            integrations, clinical rules, and compliance controls are
            deliberately excluded.
          </p>
          <Printer size={32} />
          <h2>Printing</h2>
          <p>Use the browser print dialog to print or save a readable PDF.</p>
        </aside>
      </div>
      <section className="reset-panel">
        <div>
          <h2>Restore the demonstration</h2>
          <p>
            Replace changes in this browser with the original fictional patient
            set.
          </p>
        </div>
        <button
          className="secondary-button"
          onClick={() => {
            resetDemo()
            navigate('/patients')
          }}
        >
          <ArrowCounterClockwise /> Reset demo data
        </button>
      </section>
    </div>
  )
}
