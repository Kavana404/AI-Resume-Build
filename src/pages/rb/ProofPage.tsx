import { useState, useCallback, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PremiumLayout } from '../../components/PremiumLayout/PremiumLayout'
import { ProofFooter } from '../../components/ProofFooter/ProofFooter'
import styles from './ProofPage.module.css'
import {
  RB_STEPS,
  hasStepArtifact,
  getProofLinks,
  setProofLinks,
  getChecklistStatus,
  setChecklistStatus,
  isValidUrl,
  isShipped,
} from '../../store/rbBuildStore'

const PROJECT_NAME = 'AI Resume Builder — Build Track'

const CHECKLIST_ITEMS = [
  'Form sections save to localStorage',
  'Live preview updates in real-time',
  'Template switching preserves data',
  'Color theme persists after refresh',
  'ATS score calculates correctly',
  'Score updates live on edit',
  'Export buttons work (copy / download)',
  'Empty states handled gracefully',
  'Mobile responsive layout works',
  'No console errors on any page',
] as const

const FINAL_SUBMISSION_PREFIX = `------------------------------------------
AI Resume Builder — Final Submission

`
const FINAL_SUBMISSION_SUFFIX = `

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`

export function ProofPage() {
  const [lovable, setLovable] = useState(getProofLinks().lovable)
  const [github, setGithub] = useState(getProofLinks().github)
  const [deploy, setDeploy] = useState(getProofLinks().deploy)
  const [checklist, setChecklist] = useState<boolean[]>(() => getChecklistStatus())
  const [lovableError, setLovableError] = useState<string | null>(null)
  const [githubError, setGithubError] = useState<string | null>(null)
  const [deployError, setDeployError] = useState<string | null>(null)

  const saveLinks = useCallback(() => {
    setProofLinks({ lovable, github, deploy })
  }, [lovable, github, deploy])

  useEffect(() => {
    setChecklistStatus(checklist)
  }, [checklist])

  const shipped = isShipped()

  const validateLovable = useCallback(() => {
    const t = lovable.trim()
    if (t.length === 0) {
      setLovableError(null)
      return
    }
    setLovableError(isValidUrl(lovable) ? null : 'Enter a valid URL (e.g. https://...)')
  }, [lovable])

  const validateGithub = useCallback(() => {
    const t = github.trim()
    if (t.length === 0) {
      setGithubError(null)
      return
    }
    setGithubError(isValidUrl(github) ? null : 'Enter a valid URL (e.g. https://github.com/...)')
  }, [github])

  const validateDeploy = useCallback(() => {
    const t = deploy.trim()
    if (t.length === 0) {
      setDeployError(null)
      return
    }
    setDeployError(isValidUrl(deploy) ? null : 'Enter a valid URL (e.g. https://...)')
  }, [deploy])

  const handleCopyFinalSubmission = useCallback(() => {
    setProofLinks({ lovable, github, deploy })
    const text =
      FINAL_SUBMISSION_PREFIX +
      `Lovable Project: ${lovable.trim() || '(not set)'}
GitHub Repository: ${github.trim() || '(not set)'}
Live Deployment: ${deploy.trim() || '(not set)'}` +
      FINAL_SUBMISSION_SUFFIX
    navigator.clipboard.writeText(text)
  }, [lovable, github, deploy])

  const toggleChecklist = useCallback((index: number) => {
    setChecklist((prev) => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
  }, [])

  const showShippedMessage = shipped

  const mainContent = (
    <div className={styles.proofMain}>
      <h2>Proof & Final Submission</h2>

      {/* A) Step Completion Overview */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Step Completion Overview</h3>
        <ul className={styles.stepList}>
          {RB_STEPS.map((s) => (
            <li key={s.id}>
              Step {s.id} — {s.label}:{' '}
              <strong data-done={hasStepArtifact(s.id)}>
                {hasStepArtifact(s.id) ? 'Completed' : 'Pending'}
              </strong>
            </li>
          ))}
        </ul>
      </section>

      {/* B) Artifact Collection */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Artifact Collection (Required to mark Shipped)</h3>
        <p className={styles.hint}>All three links are required. URLs must be valid (http or https).</p>
        <div className={styles.formBlock}>
          <label>
            <span className={styles.label}>Lovable Project Link</span>
            <input
              type="url"
              value={lovable}
              onChange={(e) => {
                setLovable(e.target.value)
                setLovableError(null)
              }}
              onBlur={() => {
                saveLinks()
                validateLovable()
              }}
              placeholder="https://..."
              className={lovableError ? styles.inputError : styles.input}
              aria-invalid={!!lovableError}
              aria-describedby={lovableError ? 'lovable-err' : undefined}
            />
            {lovableError && (
              <span id="lovable-err" className={styles.fieldError} role="alert">
                {lovableError}
              </span>
            )}
          </label>
          <label>
            <span className={styles.label}>GitHub Repository Link</span>
            <input
              type="url"
              value={github}
              onChange={(e) => {
                setGithub(e.target.value)
                setGithubError(null)
              }}
              onBlur={() => {
                saveLinks()
                validateGithub()
              }}
              placeholder="https://github.com/..."
              className={githubError ? styles.inputError : styles.input}
              aria-invalid={!!githubError}
              aria-describedby={githubError ? 'github-err' : undefined}
            />
            {githubError && (
              <span id="github-err" className={styles.fieldError} role="alert">
                {githubError}
              </span>
            )}
          </label>
          <label>
            <span className={styles.label}>Deployed URL</span>
            <input
              type="url"
              value={deploy}
              onChange={(e) => {
                setDeploy(e.target.value)
                setDeployError(null)
              }}
              onBlur={() => {
                saveLinks()
                validateDeploy()
              }}
              placeholder="https://..."
              className={deployError ? styles.inputError : styles.input}
              aria-invalid={!!deployError}
              aria-describedby={deployError ? 'deploy-err' : undefined}
            />
            {deployError && (
              <span id="deploy-err" className={styles.fieldError} role="alert">
                {deployError}
              </span>
            )}
          </label>
        </div>
      </section>

      {/* Verification Checklist (10 items) */}
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Verification Checklist</h3>
        <p className={styles.hint}>All 10 items must be checked to mark Shipped.</p>
        <ul className={styles.checklist}>
          {CHECKLIST_ITEMS.map((label, i) => (
            <li key={i}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={checklist[i] ?? false}
                  onChange={() => toggleChecklist(i)}
                  className={styles.checkbox}
                />
                <span>{label}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      {/* Completion message when shipped */}
      {showShippedMessage && (
        <p className={styles.shippedMessage} role="status">
          Project 3 Shipped Successfully.
        </p>
      )}

      {/* Copy Final Submission */}
      <div className={styles.formBlock}>
        <button type="button" onClick={handleCopyFinalSubmission} className={styles.copyBtn}>
          Copy Final Submission
        </button>
      </div>

      <p className={styles.backLink}>
        <Link to="/rb/01-problem">← Back to Step 1</Link>
      </p>
    </div>
  )

  const buildPanel = (
    <div>
      <p className={styles.panelHint}>
        Links are saved on blur and stored under <code>rb_final_submission</code>. Complete all 8
        steps, all 10 checklist items, and provide valid URLs for all three links to mark as Shipped.
      </p>
      <p className={styles.panelHint}>
        Use &quot;Copy Final Submission&quot; to copy the formatted proof text to the clipboard.
      </p>
    </div>
  )

  const statusBadge = shipped ? (
    <span className={styles.shippedBadge}>Shipped</span>
  ) : (
    <span className={styles.proofBadge}>In Progress</span>
  )

  return (
    <PremiumLayout
      topBarLeft={<span>AI Resume Builder</span>}
      topBarCenter={<span>Project 3 — Proof</span>}
      topBarRight={statusBadge}
      contextHeader={<span>{PROJECT_NAME} · Proof & Final Submission</span>}
      main={mainContent}
      buildPanel={buildPanel}
      proofFooter={<ProofFooter />}
    />
  )
}
