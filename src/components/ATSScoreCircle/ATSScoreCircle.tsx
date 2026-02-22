import { useResume } from '../../context/ResumeContext'
import {
  computeATSScore,
  getATSBand,
  getATSBandLabel,
  type ATSBand,
} from '../../utils/atsScore'
import styles from './ATSScoreCircle.module.css'

const SIZE = 120
const STROKE = 8
const R = (SIZE - STROKE) / 2
const CX = SIZE / 2
const CY = SIZE / 2
const circumference = 2 * Math.PI * R

export function ATSScoreCircle() {
  const { data } = useResume()
  const { score, suggestions } = computeATSScore(data)
  const band: ATSBand = getATSBand(score)
  const bandLabel = getATSBandLabel(band)
  const offset = circumference - (score / 100) * circumference

  return (
    <div className={styles.wrapper} data-no-print>
      <div className={styles.header}>
        <span className={styles.title}>ATS Score</span>
        <span className={styles.bandLabel} data-band={band}>
          {bandLabel}
        </span>
      </div>
      <div className={styles.circleWrap}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={'0 0 ' + SIZE + ' ' + SIZE}
          className={styles.svg}
          role="img"
          aria-label={'ATS score ' + score + ' out of 100, ' + bandLabel}
        >
          <circle
            className={styles.track}
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            strokeWidth={STROKE}
          />
          <circle
            className={styles.fill}
            data-band={band}
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            strokeWidth={STROKE}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={'rotate(-90 ' + CX + ' ' + CY + ')'}
          />
        </svg>
        <div className={styles.scoreText}>{score}</div>
      </div>
      <p className={styles.outOf}>out of 100</p>
      {suggestions.length > 0 && (
        <div className={styles.suggestions}>
          <span className={styles.suggestionsTitle}>Improve your score</span>
          <ul className={styles.list}>
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
