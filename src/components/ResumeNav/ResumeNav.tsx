import { Link, useLocation } from 'react-router-dom'
import styles from './ResumeNav.module.css'

const navItems = [
  { path: '/builder', label: 'Builder' },
  { path: '/preview', label: 'Preview' },
  { path: '/proof', label: 'Proof' },
] as const

export function ResumeNav() {
  const location = useLocation()

  return (
    <nav className={styles.nav} data-no-print>
      <Link to="/" className={styles.logo}>
        AI Resume Builder
      </Link>
      <div className={styles.links}>
        {navItems.map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? styles.linkActive : styles.link}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
