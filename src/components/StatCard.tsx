import { CircleCheck, Clock, ListTodo, LoaderCircle } from 'lucide-react'

interface StatCardProps {
  label: string
  value: number
  variant?: 'primary' | 'warning' | 'info' | 'success'
}

const statIcons = {
  primary: ListTodo,
  warning: Clock,
  info: LoaderCircle,
  success: CircleCheck,
}

function StatCard({ label, value, variant = 'primary' }: StatCardProps) {
  const Icon = statIcons[variant]

  return (
    <article className={`stat-card stat-${variant}`}>
      <div className="stat-heading">
        <h2>{label}</h2>
        <span className="stat-icon">
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>
      <p>{value}</p>
    </article>
  )
}

export default StatCard
