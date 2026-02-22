import { Navigate } from 'react-router-dom'
import { RBStepLayout } from '../../layouts/RBStepLayout'
import { RB_STEPS, isStepUnlocked } from '../../store/rbBuildStore'

const STEP_CONTENT: Record<string, { title: string; copyContent: string }> = {
  '01-problem': { title: 'Problem', copyContent: 'Step 1: Problem — Copy this into Lovable.' },
  '02-market': { title: 'Market', copyContent: 'Step 2: Market — Copy this into Lovable.' },
  '03-architecture': { title: 'Architecture', copyContent: 'Step 3: Architecture — Copy this into Lovable.' },
  '04-hld': { title: 'HLD', copyContent: 'Step 4: HLD — Copy this into Lovable.' },
  '05-lld': { title: 'LLD', copyContent: 'Step 5: LLD — Copy this into Lovable.' },
  '06-build': { title: 'Build', copyContent: 'Step 6: Build — Copy this into Lovable.' },
  '07-test': { title: 'Test', copyContent: 'Step 7: Test — Copy this into Lovable.' },
  '08-ship': { title: 'Ship', copyContent: 'Step 8: Ship — Copy this into Lovable.' },
}

export interface RBStepPageProps {
  stepPath: string
  stepNumber: number
}

export function RBStepPage({ stepPath, stepNumber }: RBStepPageProps) {
  if (stepNumber > 1 && !isStepUnlocked(stepNumber)) {
    const prevStep = RB_STEPS[stepNumber - 2]
    return <Navigate to={`/rb/${prevStep.path}`} replace />
  }

  const config = STEP_CONTENT[stepPath] ?? { title: 'Step', copyContent: '' }

  const mainContent = (
    <div>
      <h2>Step {stepNumber}: {config.title}</h2>
      <p>Complete the instructions in the build panel (right), then upload your artifact to continue.</p>
      <p><strong>No skipping steps.</strong> Next is disabled until you mark It Worked, Error, or Add Screenshot.</p>
    </div>
  )

  return (
    <RBStepLayout
      stepNumber={stepNumber}
      stepTitle={config.title}
      copyIntoLovableContent={config.copyContent}
      mainContent={mainContent}
    />
  )
}
