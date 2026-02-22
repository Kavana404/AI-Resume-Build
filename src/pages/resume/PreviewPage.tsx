import { useState, useEffect } from 'react'
import { useResume } from '../../context/ResumeContext'
import { useTemplate } from '../../context/TemplateContext'
import { TemplatePicker } from '../../components/TemplatePicker/TemplatePicker'
import { ColorThemePicker } from '../../components/ColorThemePicker/ColorThemePicker'
import { ATSScoreCircle } from '../../components/ATSScoreCircle/ATSScoreCircle'
import { LivePreview } from '../../components/LivePreview/LivePreview'
import { resumeToPlainText } from '../../utils/resumeToText'
import { shouldWarnIncompleteResume } from '../../utils/exportValidation'
import styles from './PreviewPage.module.css'

const TOAST_DURATION_MS = 3000

export function PreviewPage() {
  const { data } = useResume()
  const { accentHsl } = useTemplate()
  const showIncompleteWarning = shouldWarnIncompleteResume(data)
  const [showToast, setShowToast] = useState(false)

  const handleDownloadPdf = () => {
    setShowToast(true)
  }

  useEffect(() => {
    if (!showToast) return
    const t = setTimeout(() => setShowToast(false), TOAST_DURATION_MS)
    return () => clearTimeout(t)
  }, [showToast])

  const handleCopyText = async () => {
    const text = resumeToPlainText(data)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar} data-no-print>
        <TemplatePicker />
        <ColorThemePicker />
        <ATSScoreCircle />
        <div className={styles.exportRow}>
          {showIncompleteWarning && (
            <p className={styles.exportWarning}>Your resume may look incomplete.</p>
          )}
          <div className={styles.exportButtons}>
            <button type="button" onClick={handleDownloadPdf} className={styles.exportBtn}>
              Download PDF
            </button>
            <button type="button" onClick={handleCopyText} className={styles.exportBtn}>
              Copy Resume as Text
            </button>
          </div>
        </div>
      </div>
      <div
        className={`${styles.previewWrapper} resumePrint`}
        style={{
          ['--resume-accent' as string]: accentHsl,
          ['--resume-sidebar-bg' as string]: accentHsl,
        }}
      >
        <div className={styles.resume}>
          <LivePreview />
        </div>
      </div>
      {showToast && (
        <div className={styles.toast} role="status">
          PDF export ready! Check your downloads.
        </div>
      )}
    </div>
  )
}
