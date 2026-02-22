import { useResume } from '../../context/ResumeContext'
import { computeATSScore } from '../../utils/atsScore'
import styles from './ImprovementPanel.module.css'

export function ImprovementPanel() {
  const { data } = useResume()
  const { suggestions } = computeATSScore(data)
  if (suggestions.length === 0) return null

  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>Improve your score</div>
      <ul className={styles.list}>
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  )
}
