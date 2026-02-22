import { Link } from 'react-router-dom'
import styles from './ProofFooter.module.css'

export function ProofFooter() {
  return (
    <footer className={styles.footer}>
      <Link to="/rb/proof">Proof & Final Submission</Link>
    </footer>
  )
}
