import type { ResumeData } from '../types/resume'

function line(str: string): string {
  return str + '\n'
}

export function resumeToPlainText(data: ResumeData): string {
  const parts: string[] = []

  const name = data.personal.name?.trim() || 'Your Name'
  parts.push(line(name))

  const contact = [
    data.personal.email?.trim(),
    data.personal.phone?.trim(),
    data.personal.location?.trim(),
  ]
    .filter(Boolean)
    .join('  |  ')
  if (contact) parts.push(line(contact))
  parts.push('\n')

  if (data.summary?.trim()) {
    parts.push(line('Summary'))
    parts.push(line(data.summary.trim()))
    parts.push('\n')
  }

  if (data.education.length > 0) {
    parts.push(line('Education'))
    data.education.forEach((e) => {
      const line1 = [e.institution, e.dates].filter(Boolean).join('  —  ')
      if (line1) parts.push(line(line1))
      if (e.degree?.trim()) parts.push(line(e.degree))
      if (e.details?.trim()) parts.push(line(e.details))
      parts.push('\n')
    })
  }

  if (data.experience.length > 0) {
    parts.push(line('Experience'))
    data.experience.forEach((e) => {
      const line1 = [e.company, e.dates].filter(Boolean).join('  —  ')
      if (line1) parts.push(line(line1))
      if (e.role?.trim()) parts.push(line(e.role))
      if (e.details?.trim()) parts.push(line(e.details))
      parts.push('\n')
    })
  }

  if (data.projects.length > 0) {
    parts.push(line('Projects'))
    data.projects.forEach((e) => {
      if (e.title?.trim()) parts.push(line(e.title))
      if (e.description?.trim()) parts.push(line(e.description))
      if (e.techStack?.length) parts.push(line(e.techStack.join(', ')))
      if (e.liveUrl?.trim()) parts.push(line(e.liveUrl))
      if (e.githubUrl?.trim()) parts.push(line(e.githubUrl))
      parts.push('\n')
    })
  }

  const allSkills = [
    ...data.skills.technical,
    ...data.skills.soft,
    ...data.skills.tools,
  ].filter(Boolean)
  if (allSkills.length > 0) {
    parts.push(line('Skills'))
    parts.push(line('Technical: ' + data.skills.technical.join(', ')))
    if (data.skills.soft.length) parts.push(line('Soft: ' + data.skills.soft.join(', ')))
    if (data.skills.tools.length) parts.push(line('Tools: ' + data.skills.tools.join(', ')))
    parts.push('\n')
  }

  const links: string[] = []
  if (data.links.github?.trim()) links.push('GitHub: ' + data.links.github)
  if (data.links.linkedin?.trim()) links.push('LinkedIn: ' + data.links.linkedin)
  if (links.length > 0) {
    parts.push(line('Links'))
    parts.push(line(links.join('\n')))
  }

  return parts.join('').trimEnd()
}
