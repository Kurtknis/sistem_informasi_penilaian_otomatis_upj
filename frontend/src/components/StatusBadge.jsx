function StatusBadge({ children, tone = 'secondary' }) {
  const variants = {
    success: 'success',
    warning: 'warning',
    secondary: 'secondary',
  }

  return (
    <span className={`badge text-bg-${variants[tone] || tone}`}>
      {children}
    </span>
  )
}

export default StatusBadge
