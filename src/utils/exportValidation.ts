import type { ResumeData } from '../types/resume'

/**
 * Returns true if resume may look incomplete (show warning, do not block export).
 */
export function shouldWarnIncompleteResume(data: ResumeData): boolean {
  const noName = !data.personal.name?.trim()
  const noProjectOrExperience = data.projects.length === 0 && data.experience.length === 0
  return noName || noProjectOrExperience
}
