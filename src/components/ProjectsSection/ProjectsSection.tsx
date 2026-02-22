import { useState, useCallback, KeyboardEvent } from 'react'
import type { ProjectEntry } from '../../types/resume'
import { emptyProject } from '../../types/resume'
import { BulletGuidance } from '../BulletGuidance/BulletGuidance'
import styles from './ProjectsSection.module.css'

const DESC_MAX = 200

export interface ProjectsSectionProps {
  projects: ProjectEntry[]
  onChange: (projects: ProjectEntry[]) => void
}

function TagInput({
  items,
  onAdd,
  onRemove,
  placeholder,
}: {
  items: string[]
  onAdd: (v: string) => void
  onRemove: (i: number) => void
  placeholder: string
}) {
  const [input, setInput] = useState('')

  const add = useCallback(() => {
    const v = input.trim()
    if (v && !items.includes(v)) {
      onAdd(v)
      setInput('')
    }
  }, [input, items, onAdd])

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      add()
    }
  }

  return (
    <div className={styles.tagWrap}>
      <div className={styles.chips}>
        {items.map((s, i) => (
          <span key={i} className={styles.chip}>
            {s}
            <button type="button" className={styles.chipRemove} onClick={() => onRemove(i)} aria-label="Remove">x</button>
          </span>
        ))}
      </div>
      <input
        type="text"
        className={styles.tagInput}
        placeholder={placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  )
}

export function ProjectsSection({ projects, onChange }: ProjectsSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const setProject = (index: number, entry: ProjectEntry) => {
    const next = [...projects]
    next[index] = entry
    onChange(next)
  }

  const addProject = () => {
    onChange([...projects, { ...emptyProject }])
    setOpenIndex(projects.length)
  }

  const removeProject = (index: number) => {
    onChange(projects.filter((_, i) => i !== index))
    setOpenIndex(null)
  }

  const addTech = (index: number, value: string) => {
    const p = projects[index]
    if (!p.techStack.includes(value)) setProject(index, { ...p, techStack: [...p.techStack, value] })
  }

  const removeTech = (index: number, techIndex: number) => {
    const p = projects[index]
    setProject(index, { ...p, techStack: p.techStack.filter((_, i) => i !== techIndex) })
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <button type="button" className={styles.addBtn} onClick={addProject}>
          Add Project
        </button>
      </div>
      {projects.map((entry, i) => (
        <div key={i} className={styles.entry}>
          <div
            className={styles.entryHeader}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOpenIndex(openIndex === i ? null : i)}
          >
            <span className={styles.entryTitle}>{entry.title.trim() || 'Untitled Project'}</span>
            <span className={styles.entryChevron} aria-hidden="true">{openIndex === i ? '\u25BC' : '\u25B6'}</span>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={(e) => {
                e.stopPropagation()
                removeProject(i)
              }}
              aria-label="Delete project"
            >
              Delete
            </button>
          </div>
          {openIndex === i && (
            <div className={styles.entryBody}>
              <label className={styles.label}>Project Title</label>
              <input
                type="text"
                value={entry.title}
                onChange={(e) => setProject(i, { ...entry, title: e.target.value })}
                placeholder="Project name"
                className={styles.input}
              />
              <label className={styles.label}>Description (max {DESC_MAX} chars)</label>
              <textarea
                value={entry.description}
                onChange={(e) => setProject(i, { ...entry, description: e.target.value.slice(0, DESC_MAX) })}
                placeholder="Brief description"
                className={styles.textarea}
                rows={3}
              />
              <div className={styles.charCount}>{entry.description.length}/{DESC_MAX}</div>
              <BulletGuidance text={entry.description} />
              <label className={styles.label}>Tech Stack</label>
              <TagInput
                items={entry.techStack}
                onAdd={(v) => addTech(i, v)}
                onRemove={(ti) => removeTech(i, ti)}
                placeholder="Type and press Enter"
              />
              <label className={styles.label}>Live URL (optional)</label>
              <input
                type="url"
                value={entry.liveUrl}
                onChange={(e) => setProject(i, { ...entry, liveUrl: e.target.value })}
                placeholder="https://..."
                className={styles.input}
              />
              <label className={styles.label}>GitHub URL (optional)</label>
              <input
                type="url"
                value={entry.githubUrl}
                onChange={(e) => setProject(i, { ...entry, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className={styles.input}
              />
            </div>
          )}
        </div>
      ))}
    </section>
  )
}
