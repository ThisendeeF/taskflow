
interface StatCardProps {
  label: string
  value: number
  variant?: 'primary' | 'warning' | 'info' | 'success'
}

function StatCard({
  label,
  value,
  variant = 'primary',
}: StatCardProps) {
  return (
    <article className={`stat-card stat-${variant}`}>
      <h2>{label}</h2>
      <p>{value}</p>
    </article>
  )
}

export default StatCard
