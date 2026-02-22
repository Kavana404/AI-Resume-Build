import { useTemplate } from '../../context/TemplateContext'
import type { ResumeTemplate } from '../../utils/templateStorage'
import styles from './TemplatePicker.module.css'

const OPTIONS: { value: ResumeTemplate; label: string }[] = [
  { value: 'classic', label: 'Classic' },
  { value: 'modern', label: 'Modern' },
  { value: 'minimal', label: 'Minimal' },
]

export function TemplatePicker() {
  const { template, setTemplate } = useTemplate()

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Template</span>
      <div className={styles.thumbnails}>
        {OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={template === value ? styles.cardActive : styles.card}
            onClick={() => setTemplate(value)}
            aria-pressed={template === value}
            aria-label={`${label} template`}
          >
            <div className={styles.sketch} data-layout={value}>
              {value === 'classic' && (
                <>
                  <div className={styles.sketchLine} />
                  <div className={styles.sketchLine} />
                  <div className={styles.sketchLine} />
                  <div className={styles.sketchLine} />
                </>
              )}
              {value === 'modern' && (
                <>
                  <div className={styles.sketchSidebar} />
                  <div className={styles.sketchMain}>
                    <div className={styles.sketchLine} />
                    <div className={styles.sketchLine} />
                  </div>
                </>
              )}
              {value === 'minimal' && (
                <>
                  <div className={styles.sketchMinimalLine} />
                  <div className={styles.sketchMinimalLine} />
                  <div className={styles.sketchMinimalLine} />
                </>
              )}
            </div>
            <span className={styles.cardLabel}>{label}</span>
            {template === value && <span className={styles.checkmark} aria-hidden>✓</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
