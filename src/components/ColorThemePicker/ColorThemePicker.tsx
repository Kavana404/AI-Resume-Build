import { useTemplate } from '../../context/TemplateContext'
import { THEME_COLORS } from '../../utils/themeStorage'
import type { ThemeColorId } from '../../utils/themeStorage'
import styles from './ColorThemePicker.module.css'

export function ColorThemePicker() {
  const { colorId, setColorId } = useTemplate()

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Color theme</span>
      <div className={styles.circles} role="group" aria-label="Choose accent color">
        {THEME_COLORS.map(({ id, value }) => (
          <button
            key={id}
            type="button"
            className={colorId === id ? styles.circleActive : styles.circle}
            style={{ background: value }}
            onClick={() => setColorId(id as ThemeColorId)}
            aria-pressed={colorId === id}
            aria-label={id}
            title={id}
          />
        ))}
      </div>
    </div>
  )
}
