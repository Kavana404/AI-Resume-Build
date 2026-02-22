import type { ResumeData, SkillsByCategory, ProjectEntry } from '../types/resume'
import { emptyResume, emptySkills, emptyProject } from '../types/resume'

const STORAGE_KEY = 'resumeBuilderData'

function isResumeLike(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object') return false
  const o = value as Record<string, unknown>
  return (
    typeof o.personal === 'object' &&
    typeof o.summary === 'string' &&
    Array.isArray(o.education) &&
    Array.isArray(o.experience) &&
    Array.isArray(o.projects) &&
    typeof o.links === 'object'
  )
}

function normalizeSkills(skills: unknown): SkillsByCategory {
  if (skills && typeof skills === 'object' && 'technical' in skills && Array.isArray((skills as SkillsByCategory).technical)) {
    const s = skills as SkillsByCategory
    return {
      technical: Array.isArray(s.technical) ? s.technical : [],
      soft: Array.isArray(s.soft) ? s.soft : [],
      tools: Array.isArray(s.tools) ? s.tools : [],
    }
  }
  if (typeof skills === 'string') {
    const list = skills.split(',').map((x) => x.trim()).filter(Boolean)
    return { technical: list, soft: [], tools: [] }
  }
  return { ...emptySkills }
}

function normalizeProject(p: unknown): ProjectEntry {
  if (!p || typeof p !== 'object') return { ...emptyProject }
  const o = p as Record<string, unknown>
  const name = typeof o.name === 'string' ? o.name : ''
  const title = typeof o.title === 'string' ? o.title : name
  const description = typeof o.description === 'string' ? o.description : ''
  const link = typeof o.link === 'string' ? o.link : ''
  const liveUrl = typeof o.liveUrl === 'string' ? o.liveUrl : link
  const githubUrl = typeof o.githubUrl === 'string' ? o.githubUrl : ''
  const techStack = Array.isArray(o.techStack) ? (o.techStack as string[]) : []
  return {
    title,
    description,
    techStack,
    liveUrl,
    githubUrl,
  }
}

function cloneEmpty(): ResumeData {
  return JSON.parse(JSON.stringify(emptyResume))
}

export function getStoredResume(): ResumeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneEmpty()
    const parsed = JSON.parse(raw) as unknown
    if (!isResumeLike(parsed)) return cloneEmpty()
    const projects = Array.isArray(parsed.projects)
      ? (parsed.projects as unknown[]).map(normalizeProject)
      : []
    return {
      personal: { ...emptyResume.personal, ...(parsed.personal as object) },
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      education: Array.isArray(parsed.education) ? parsed.education : [],
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      projects,
      skills: normalizeSkills(parsed.skills),
      links: { ...emptyResume.links, ...(parsed.links as object) },
    }
  } catch {
    return cloneEmpty()
  }
}

export function setStoredResume(data: ResumeData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}
