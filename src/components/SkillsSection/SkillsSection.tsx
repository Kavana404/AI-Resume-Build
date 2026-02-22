import { useState, useCallback, KeyboardEvent } from 'react'
import type { SkillsByCategory } from '../../types/resume'
import styles from './SkillsSection.module.css'

const SUGGESTED = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS'],
} as const

const CATEGORIES: { key: keyof SkillsByCategory; label: string }[] = [
  { key: 'technical', label: 'Technical Skills' },
  { key: 'soft', label: 'Soft Skills' },
  { key: 'tools', label: 'Tools & Technologies' },
]

export interface SkillsSectionProps {
  skills: SkillsByCategory
  onChange: (skills: SkillsByCategory) => void
}

function SkillTagInput({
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
    <div className={styles.tagInputWrap}>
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

export function SkillsSection({ skills, onChange }: SkillsSectionProps) {
  const [suggestLoading, setSuggestLoading] = useState(false)

  const handleAdd = (category: keyof SkillsByCategory, value: string) => {
    const next = { ...skills, [category]: [...skills[category], value] }
    onChange(next)
  }

  const handleRemove = (category: keyof SkillsByCategory, index: number) => {
    const arr = skills[category].filter((_, i) => i !== index)
    onChange({ ...skills, [category]: arr })
  }

  const handleSuggest = () => {
    setSuggestLoading(true)
    setTimeout(() => {
      const next: SkillsByCategory = {
        technical: [...new Set([...skills.technical, ...SUGGESTED.technical])],
        soft: [...new Set([...skills.soft, ...SUGGESTED.soft])],
        tools: [...new Set([...skills.tools, ...SUGGESTED.tools])],
      }
      onChange(next)
      setSuggestLoading(false)
    }, 1000)
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <button type="button" className={styles.suggestBtn} onClick={handleSuggest} disabled={suggestLoading}>
          {suggestLoading ? 'Adding…' : '✨ Suggest Skills'}
        </button>
      </div>
      {CATEGORIES.map(({ key, label }) => (
        <div key={key} className={styles.category}>
          <h3 className={styles.categoryTitle}>{label} ({skills[key].length})</h3>
          <SkillTagInput
            items={skills[key]}
            onAdd={(v) => handleAdd(key, v)}
            onRemove={(i) => handleRemove(key, i)}
            placeholder={'Add ' + label.toLowerCase() + '…'}
          />
        </div>
      ))}
    </section>
  )
}
