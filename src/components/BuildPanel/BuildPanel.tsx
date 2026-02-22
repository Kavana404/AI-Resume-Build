import { useState } from 'react'
import styles from './BuildPanel.module.css'

export type BuildOutcome = 'idle' | 'worked' | 'error' | 'screenshot'

export interface BuildPanelProps {
  stepNumber: number
  copyContent: string
  onArtifactStored?: () => void
}

export function BuildPanel({ stepNumber, copyContent, onArtifactStored }: BuildPanelProps) {
  const [textarea, setTextarea] = useState('')
  const [outcome, setOutcome] = useState<BuildOutcome>('idle')

  const handleCopy = () => {
    if (!copyContent) return
    navigator.clipboard.writeText(copyContent).then(() => {
      setTextarea(copyContent)
    })
  }

  const handleWorked = () => {
    setOutcome('worked')
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`rb_step_${stepNumber}_artifact`, 'worked')
      onArtifactStored?.()
    }
  }

  const handleError = () => {
    setOutcome('error')
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`rb_step_${stepNumber}_artifact`, 'error')
      onArtifactStored?.()
    }
  }

  const handleScreenshot = () => {
    setOutcome('screenshot')
    const value = textarea.trim() || 'screenshot'
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`rb_step_${stepNumber}_artifact`, value)
      onArtifactStored?.()
    }
  }

  return (
    <div className={styles.panel}>
      <label className={styles.label}>Copy This Into Lovable</label>
      <textarea
        className={styles.textarea}
        rows={6}
        placeholder="Paste or type prompt/instructions here..."
        value={textarea}
        onChange={(e) => setTextarea(e.target.value)}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.btn} onClick={handleCopy}>
          Copy
        </button>
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnLink}
        >
          Build in Lovable
        </a>
      </div>
      <div className={styles.outcomes}>
        <button
          type="button"
          className={styles.outcomeBtn}
          data-outcome="worked"
          onClick={handleWorked}
        >
          It Worked
        </button>
        <button
          type="button"
          className={styles.outcomeBtn}
          data-outcome="error"
          onClick={handleError}
        >
          Error
        </button>
        <button
          type="button"
          className={styles.outcomeBtn}
          data-outcome="screenshot"
          onClick={handleScreenshot}
        >
          Add Screenshot
        </button>
      </div>
      {outcome !== 'idle' && (
        <p className={styles.status}>Status: {outcome === 'worked' ? 'It Worked' : outcome === 'error' ? 'Error' : 'Screenshot added'}</p>
      )}
    </div>
  )
}
