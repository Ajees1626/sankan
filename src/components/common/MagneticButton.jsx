import { Link } from 'react-router-dom'

export default function MagneticButton({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const base = variant === 'outline' ? 'btn-outline' : 'btn-violet'
  const cls = `${base} ${className}`

  if (to) return <Link to={to} className={cls} data-cursor {...props}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" data-cursor {...props}>{children}</a>
  return <button type={type} className={cls} onClick={onClick} data-cursor {...props}>{children}</button>
}
