import { getBulletGuidance } from '../../utils/bulletGuidance'
import styles from './BulletGuidance.module.css'

export interface BulletGuidanceProps {
  text: string
}

export function BulletGuidance({ text }: BulletGuidanceProps) {
  const { needsVerb, needsNumber } = getBulletGuidance(text)
  if (!needsVerb && !needsNumber) return null

  return (
    <div className={styles.wrapper}>
      {needsVerb && <span className={styles.tip}>Start with a strong action verb.</span>}
      {needsVerb && needsNumber && ' '}
      {needsNumber && <span className={styles.tip}>Add measurable impact (numbers).</span>}
    </div>
  )
}
