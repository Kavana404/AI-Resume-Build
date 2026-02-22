export type ResumeTemplate = 'classic' | 'modern' | 'minimal'

const STORAGE_KEY = 'resumeBuilderTemplate'

const DEFAULT: ResumeTemplate = 'classic'

export function getStoredTemplate(): ResumeTemplate {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'classic' || raw === 'modern' || raw === 'minimal') return raw
    return DEFAULT
  } catch {
    return DEFAULT
  }
}

export function setStoredTemplate(template: ResumeTemplate): void {
  try {
    localStorage.setItem(STORAGE_KEY, template)
  } catch {
    // ignore
  }
}
