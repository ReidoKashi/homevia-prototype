import { ArrowRight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="empty-state">
      <p className="eyebrow">HomeVia prototype</p>
      <h1>{title}</h1>
      <p>
        This supporting destination stays intentionally light so the founder
        journey remains focused.
      </p>
      <Link className="primary-button" to="/patients">
        Return to patient queue <ArrowRight />
      </Link>
    </div>
  )
}
