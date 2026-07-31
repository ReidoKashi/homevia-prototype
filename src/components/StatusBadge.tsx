import type { DocumentStatus, PatientStatus } from '../types'

export function StatusBadge({
  status,
}: {
  status: PatientStatus | DocumentStatus | 'upcoming'
}) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.replace('-', ' ')}
    </span>
  )
}
