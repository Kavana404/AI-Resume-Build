import type { ResumeData } from '../types/resume'

/** Action verbs that boost ATS when present in summary (case-insensitive). */
const ACTION_VERBS = [
  'built', 'led', 'designed', 'improved', 'developed', 'managed', 'created',
  'implemented', 'delivered', 'launched', 'achieved', 'reduced', 'increased',
  'optimized', 'established', 'coordinated', 'automated', 'streamlined',
]

function summaryHasActionVerb(summary: string): boolean {
  const lower = summary.trim().toLowerCase()
  return ACTION_VERBS.some((verb) => {
    const re = new RegExp(`\\b${verb}\\b`, 'i')
    return re.test(lower)
  })
}

/** Experience entry has "bullets" = non-empty details. */
function hasExperienceWithBullets(data: ResumeData): boolean {
  return data.experience.some((e) => (e.details ?? '').trim().length > 0)
}

/** At least one education entry with some content. */
function hasEducationEntry(data: ResumeData): boolean {
  return data.education.length > 0 && data.education.some(
    (e) =>
      (e.institution ?? '').trim() !== '' ||
      (e.degree ?? '').trim() !== '' ||
      (e.dates ?? '').trim() !== ''
  )
}

/** Total skill count across technical, soft, tools. */
function totalSkills(data: ResumeData): number {
  return (
    (data.skills.technical?.length ?? 0) +
    (data.skills.soft?.length ?? 0) +
    (data.skills.tools?.length ?? 0)
  )
}

export interface ATSResult {
  score: number
  /** Missing items that would increase score, e.g. "Add a professional summary (+10 points)" */
  suggestions: string[]
}

/**
 * Deterministic ATS score (0–100). No AI.
 * Rules: name +10, email +10, summary >50 +10, 1 exp w/ bullets +15, 1 education +10,
 * 5+ skills +10, 1 project +10, phone +5, LinkedIn +5, GitHub +5, action verbs in summary +10.
 */
export function computeATSScore(data: ResumeData): ATSResult {
  let score = 0
  const suggestions: string[] = []

  if ((data.personal?.name ?? '').trim().length > 0) {
    score += 10
  } else {
    suggestions.push('Add your name (+10 points)')
  }

  if ((data.personal?.email ?? '').trim().length > 0) {
    score += 10
  } else {
    suggestions.push('Add your email (+10 points)')
  }

  const summary = (data.summary ?? '').trim()
  if (summary.length > 50) {
    score += 10
  } else {
    suggestions.push('Add a professional summary longer than 50 characters (+10 points)')
  }

  if (hasExperienceWithBullets(data)) {
    score += 15
  } else {
    suggestions.push('Add at least one experience entry with bullet points (+15 points)')
  }

  if (hasEducationEntry(data)) {
    score += 10
  } else {
    suggestions.push('Add at least one education entry (+10 points)')
  }

  if (totalSkills(data) >= 5) {
    score += 10
  } else {
    suggestions.push('Add at least 5 skills (+10 points)')
  }

  if ((data.projects ?? []).length >= 1) {
    score += 10
  } else {
    suggestions.push('Add at least one project (+10 points)')
  }

  if ((data.personal?.phone ?? '').trim().length > 0) {
    score += 5
  } else {
    suggestions.push('Add your phone number (+5 points)')
  }

  if ((data.links?.linkedin ?? '').trim().length > 0) {
    score += 5
  } else {
    suggestions.push('Add your LinkedIn URL (+5 points)')
  }

  if ((data.links?.github ?? '').trim().length > 0) {
    score += 5
  } else {
    suggestions.push('Add your GitHub URL (+5 points)')
  }

  if (summary.length > 0 && summaryHasActionVerb(summary)) {
    score += 10
  } else if (summary.length > 0) {
    suggestions.push('Use action verbs in your summary (e.g. built, led, designed, improved) (+10 points)')
  }
  // If no summary, we already suggested adding summary above; don't duplicate action-verb tip

  score = Math.min(100, Math.max(0, score))

  return { score, suggestions }
}

/** Band for display: 0–40 red, 41–70 amber, 71–100 green. */
export type ATSBand = 'needs-work' | 'getting-there' | 'strong'

export function getATSBand(score: number): ATSBand {
  if (score <= 40) return 'needs-work'
  if (score <= 70) return 'getting-there'
  return 'strong'
}

export function getATSBandLabel(band: ATSBand): string {
  switch (band) {
    case 'needs-work':
      return 'Needs Work'
    case 'getting-there':
      return 'Getting There'
    case 'strong':
      return 'Strong Resume'
    default:
      return ''
  }
}
