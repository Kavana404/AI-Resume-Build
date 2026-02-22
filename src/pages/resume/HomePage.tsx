import { Link } from 'react-router-dom'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.headline}>Build a Resume That Gets Read.</h1>
      <p className={styles.sub}>
        Create a clear, structured resume with live preview. No clutter—just what recruiters need.
      </p>
      <Link to="/builder" className={styles.cta}>
        Start Building
      </Link>
    </div>
  )
}
