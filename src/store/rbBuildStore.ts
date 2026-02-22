/**
 * RB (Resume Builder) Build Track — artifact and step state.
 * Artifacts stored under keys rb_step_1_artifact .. rb_step_8_artifact.
 * Final submission (3 proof links) stored under rb_final_submission.
 * Checklist (10 items) stored under rb_checklist.
 */

const ARTIFACT_PREFIX = 'rb_step_'
const ARTIFACT_SUFFIX = '_artifact'
const FINAL_SUBMISSION_KEY = 'rb_final_submission'
const CHECKLIST_KEY = 'rb_checklist'
const STORAGE_KEYS = {
  proof: 'rb_proof_lovable',
  github: 'rb_proof_github',
  deploy: 'rb_proof_deploy',
} as const

const CHECKLIST_LENGTH = 10

export const RB_STEPS = [
  { id: 1, path: '01-problem', label: 'Problem' },
  { id: 2, path: '02-market', label: 'Market' },
  { id: 3, path: '03-architecture', label: 'Architecture' },
  { id: 4, path: '04-hld', label: 'HLD' },
  { id: 5, path: '05-lld', label: 'LLD' },
  { id: 6, path: '06-build', label: 'Build' },
  { id: 7, path: '07-test', label: 'Test' },
  { id: 8, path: '08-ship', label: 'Ship' },
] as const

export function getArtifactKey(step: number): string {
  return `${ARTIFACT_PREFIX}${step}${ARTIFACT_SUFFIX}`
}

export function getStepArtifact(step: number): string {
  return localStorage.getItem(getArtifactKey(step)) ?? ''
}

export function setStepArtifact(step: number, value: string): void {
  localStorage.setItem(getArtifactKey(step), value)
}

export function hasStepArtifact(step: number): boolean {
  const v = getStepArtifact(step)
  return typeof v === 'string' && v.trim().length > 0
}

export interface FinalSubmissionLinks {
  lovable: string
  github: string
  deploy: string
}

function getFinalSubmissionRaw(): FinalSubmissionLinks | null {
  try {
    const raw = localStorage.getItem(FINAL_SUBMISSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return null
    const o = parsed as Record<string, unknown>
    return {
      lovable: typeof o.lovable === 'string' ? o.lovable : '',
      github: typeof o.github === 'string' ? o.github : '',
      deploy: typeof o.deploy === 'string' ? o.deploy : '',
    }
  } catch {
    return null
  }
}

export function getProofLinks(): FinalSubmissionLinks {
  const fromFinal = getFinalSubmissionRaw()
  if (fromFinal) return fromFinal
  return {
    lovable: localStorage.getItem(STORAGE_KEYS.proof) ?? '',
    github: localStorage.getItem(STORAGE_KEYS.github) ?? '',
    deploy: localStorage.getItem(STORAGE_KEYS.deploy) ?? '',
  }
}

export function setProofLinks(links: { lovable?: string; github?: string; deploy?: string }): void {
  const prev = getProofLinks()
  const next: FinalSubmissionLinks = {
    lovable: links.lovable ?? prev.lovable,
    github: links.github ?? prev.github,
    deploy: links.deploy ?? prev.deploy,
  }
  try {
    localStorage.setItem(FINAL_SUBMISSION_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  if (links.lovable != null) localStorage.setItem(STORAGE_KEYS.proof, links.lovable)
  if (links.github != null) localStorage.setItem(STORAGE_KEYS.github, links.github)
  if (links.deploy != null) localStorage.setItem(STORAGE_KEYS.deploy, links.deploy)
}

/** Valid URL: http or https with host. */
export function isValidUrl(url: string): boolean {
  const t = (url ?? '').trim()
  if (t.length === 0) return false
  try {
    const u = new URL(t)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export function allProofLinksValid(links: FinalSubmissionLinks): boolean {
  return isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy)
}

export function getChecklistStatus(): boolean[] {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY)
    if (!raw) return Array(CHECKLIST_LENGTH).fill(false)
    const arr = JSON.parse(raw) as unknown
    if (!Array.isArray(arr)) return Array(CHECKLIST_LENGTH).fill(false)
    return arr.slice(0, CHECKLIST_LENGTH).map((v) => Boolean(v))
  } catch {
    return Array(CHECKLIST_LENGTH).fill(false)
  }
}

export function setChecklistStatus(checked: boolean[]): void {
  const slice = checked.slice(0, CHECKLIST_LENGTH)
  while (slice.length < CHECKLIST_LENGTH) slice.push(false)
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(slice))
  } catch {
    // ignore
  }
}

export function allChecklistPassed(): boolean {
  const status = getChecklistStatus()
  return status.length >= CHECKLIST_LENGTH && status.every(Boolean)
}

export function isStepUnlocked(step: number): boolean {
  if (step <= 1) return true
  return hasStepArtifact(step - 1)
}

export function allStepsComplete(): boolean {
  return RB_STEPS.every((s) => hasStepArtifact(s.id))
}

/** Shipped only when: all 8 steps complete + all 10 checklist passed + all 3 proof links valid. */
export function isShipped(): boolean {
  return (
    allStepsComplete() &&
    allChecklistPassed() &&
    allProofLinksValid(getProofLinks())
  )
}
