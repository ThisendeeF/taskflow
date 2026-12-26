
interface ProgressBarProps {
  percentage: number
  label: string
}

function ProgressBar({
  percentage,
  label,
}: ProgressBarProps) {
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default ProgressBar
