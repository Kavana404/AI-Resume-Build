import { useResume } from '../../context/ResumeContext'
import { computeATSScore } from '../../utils/atsScore'
import styles from './ATSScoreMeter.module.css'

export function ATSScoreMeter() {
  const { data } = useResume()
  const { score, suggestions } = computeATSScore(data)

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>ATS Readiness Score</div>
      <div className={styles.meterWrap}>
        <div
          className={styles.meterFill}
          style={{ width: `${score}%` }}
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      <div className={styles.scoreText}>{score}/100</div>
      {suggestions.length > 0 && (
        <ul className={styles.suggestions}>
          {suggestions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
