import React, { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PremiumLayout } from '../components/PremiumLayout/PremiumLayout'
import styles from './RBStepLayout.module.css'
import { BuildPanel } from '../components/BuildPanel/BuildPanel'
import { ProofFooter } from '../components/ProofFooter/ProofFooter'
import {
  RB_STEPS,
  hasStepArtifact,
} from '../store/rbBuildStore'

const PROJECT_NAME = 'AI Resume Builder — Build Track'

export interface RBStepLayoutProps {
  stepNumber: number
  stepTitle: string
  copyIntoLovableContent: string
  mainContent: React.ReactNode
}

export function RBStepLayout({
  stepNumber,
  stepTitle,
  copyIntoLovableContent,
  mainContent,
}: RBStepLayoutProps) {
  const [artifactStored, setArtifactStored] = useState(() => hasStepArtifact(stepNumber))
  const navigate = useNavigate()

  const onArtifactStored = useCallback(() => {
    setArtifactStored(true)
  }, [])

  const nextStep = stepNumber < 8 ? RB_STEPS[stepNumber] : null
  const prevStep = stepNumber > 1 ? RB_STEPS[stepNumber - 2] : null
  const canProceed = artifactStored
  const nextDisabled = !canProceed

  const statusLabel = artifactStored ? 'Artifact uploaded' : 'Upload artifact to continue'

  const buildPanel = (
    <>
      <BuildPanel
        stepNumber={stepNumber}
        copyContent={copyIntoLovableContent}
        onArtifactStored={onArtifactStored}
      />
      <div className={styles.navRow}>
        {prevStep && (
          <Link to={`/rb/${prevStep.path}`} className={styles.btnSecondary}>
            ← Previous
          </Link>
        )}
        {nextStep && (
          <button
            type="button"
            disabled={nextDisabled}
            onClick={() => navigate(`/rb/${nextStep.path}`)}
            className={nextDisabled ? styles.btnDisabled : styles.btnPrimary}
          >
            Next →
          </button>
        )}
        {stepNumber === 8 && (
          <button
            type="button"
            disabled={nextDisabled}
            onClick={() => navigate('/rb/proof')}
            className={nextDisabled ? styles.btnDisabled : styles.btnPrimary}
          >
            Go to Proof →
          </button>
        )}
      </div>
    </>
  )

  return (
    <PremiumLayout
      topBarLeft={<span>AI Resume Builder</span>}
      topBarCenter={
        <span>
          Project 3 — Step {stepNumber} of 8
        </span>
      }
      topBarRight={
        <span className={styles.statusBadge} data-done={artifactStored}>
          {statusLabel}
        </span>
      }
      contextHeader={
        <span>
          {PROJECT_NAME} · Step {stepNumber}: {stepTitle}
        </span>
      }
      main={mainContent}
      buildPanel={buildPanel}
      proofFooter={<ProofFooter />}
    />
  )
}
