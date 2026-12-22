import './StatusBadge.css'

const LABELS = {
  'to-do': 'To Do',
  'in-progress': 'In Progress',
  review: 'In Review',
  done: 'Done',
}

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-badge--${status}`}>{LABELS[status]}</span>
}
