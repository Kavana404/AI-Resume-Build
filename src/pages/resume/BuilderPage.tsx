import { useResume } from '../../context/ResumeContext'
import { useTemplate } from '../../context/TemplateContext'
import type { EducationEntry, ExperienceEntry } from '../../types/resume'
import { emptyEducation, emptyExperience } from '../../types/resume'
import { LivePreview } from '../../components/LivePreview/LivePreview'
import { ATSScoreMeter } from '../../components/ATSScoreMeter/ATSScoreMeter'
import { ImprovementPanel } from '../../components/ImprovementPanel/ImprovementPanel'
import { TemplatePicker } from '../../components/TemplatePicker/TemplatePicker'
import { ColorThemePicker } from '../../components/ColorThemePicker/ColorThemePicker'
import { BulletGuidance } from '../../components/BulletGuidance/BulletGuidance'
import { SkillsSection } from '../../components/SkillsSection/SkillsSection'
import { ProjectsSection } from '../../components/ProjectsSection/ProjectsSection'
import styles from './BuilderPage.module.css'

export function BuilderPage() {
  const { data, setData, loadSample } = useResume()
  const { accentHsl } = useTemplate()

  const setPersonal = (field: keyof typeof data.personal, value: string) => {
    setData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }))
  }

  const setEducation = (index: number, entry: EducationEntry) => {
    setData((prev) => {
      const next = [...prev.education]
      next[index] = entry
      return { ...prev, education: next }
    })
  }
  const addEducation = () => {
    setData((prev) => ({ ...prev, education: [...prev.education, { ...emptyEducation }] }))
  }
  const removeEducation = (index: number) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }))
  }

  const setExperience = (index: number, entry: ExperienceEntry) => {
    setData((prev) => {
      const next = [...prev.experience]
      next[index] = entry
      return { ...prev, experience: next }
    })
  }
  const addExperience = () => {
    setData((prev) => ({ ...prev, experience: [...prev.experience, { ...emptyExperience }] }))
  }
  const removeExperience = (index: number) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <button type="button" onClick={loadSample} className={styles.sampleBtn}>
          Load Sample Data
        </button>
      </div>
      <div className={styles.twoCol}>
        <div className={styles.formCol}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Personal Info</h2>
            <label className={styles.label}>Name</label>
            <input
              type="text"
              value={data.personal.name}
              onChange={(e) => setPersonal('name', e.target.value)}
              className={styles.input}
            />
            <label className={styles.label}>Email</label>
            <input
              type="email"
              value={data.personal.email}
              onChange={(e) => setPersonal('email', e.target.value)}
              className={styles.input}
            />
            <label className={styles.label}>Phone</label>
            <input
              type="tel"
              value={data.personal.phone}
              onChange={(e) => setPersonal('phone', e.target.value)}
              className={styles.input}
            />
            <label className={styles.label}>Location</label>
            <input
              type="text"
              value={data.personal.location}
              onChange={(e) => setPersonal('location', e.target.value)}
              className={styles.input}
            />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Summary</h2>
            <textarea
              value={data.summary}
              onChange={(e) => setData((p) => ({ ...p, summary: e.target.value }))}
              className={styles.textarea}
              rows={4}
            />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Education</h2>
            {data.education.map((entry, i) => (
              <div key={i} className={styles.entryBlock}>
                <input
                  type="text"
                  placeholder="Institution"
                  value={entry.institution}
                  onChange={(e) => setEducation(i, { ...entry, institution: e.target.value })}
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Degree"
                  value={entry.degree}
                  onChange={(e) => setEducation(i, { ...entry, degree: e.target.value })}
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Dates"
                  value={entry.dates}
                  onChange={(e) => setEducation(i, { ...entry, dates: e.target.value })}
                  className={styles.input}
                />
                <textarea
                  placeholder="Details"
                  value={entry.details}
                  onChange={(e) => setEducation(i, { ...entry, details: e.target.value })}
                  className={styles.textarea}
                  rows={2}
                />
                <button type="button" onClick={() => removeEducation(i)} className={styles.removeBtn}>
                  Remove
                </button>
              </div>
            ))}
            <button type="button" onClick={addEducation} className={styles.addBtn}>
              Add Education
            </button>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Experience</h2>
            {data.experience.map((entry, i) => (
              <div key={i} className={styles.entryBlock}>
                <input
                  type="text"
                  placeholder="Company"
                  value={entry.company}
                  onChange={(e) => setExperience(i, { ...entry, company: e.target.value })}
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Role"
                  value={entry.role}
                  onChange={(e) => setExperience(i, { ...entry, role: e.target.value })}
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Dates"
                  value={entry.dates}
                  onChange={(e) => setExperience(i, { ...entry, dates: e.target.value })}
                  className={styles.input}
                />
                <textarea
                  placeholder="Details"
                  value={entry.details}
                  onChange={(e) => setExperience(i, { ...entry, details: e.target.value })}
                  className={styles.textarea}
                  rows={2}
                />
                <BulletGuidance text={entry.details} />
                <button type="button" onClick={() => removeExperience(i)} className={styles.removeBtn}>
                  Remove
                </button>
              </div>
            ))}
            <button type="button" onClick={addExperience} className={styles.addBtn}>
              Add Experience
            </button>
          </section>

          <ProjectsSection
            projects={data.projects}
            onChange={(projects) => setData((p) => ({ ...p, projects }))}
          />

          <SkillsSection
            skills={data.skills}
            onChange={(skills) => setData((p) => ({ ...p, skills }))}
          />

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Links</h2>
            <label className={styles.label}>GitHub</label>
            <input
              type="url"
              value={data.links.github}
              onChange={(e) =>
                setData((p) => ({ ...p, links: { ...p.links, github: e.target.value } }))
              }
              placeholder="https://github.com/..."
              className={styles.input}
            />
            <label className={styles.label}>LinkedIn</label>
            <input
              type="url"
              value={data.links.linkedin}
              onChange={(e) =>
                setData((p) => ({ ...p, links: { ...p.links, linkedin: e.target.value } }))
              }
              placeholder="https://linkedin.com/in/..."
              className={styles.input}
            />
          </section>
        </div>
        <aside
          className={styles.previewCol}
          style={{ ['--resume-accent' as string]: accentHsl, ['--resume-sidebar-bg' as string]: accentHsl }}
        >
          <TemplatePicker />
          <ColorThemePicker />
          <ATSScoreMeter />
          <ImprovementPanel />
          <LivePreview />
        </aside>
      </div>
    </div>
  )
}
