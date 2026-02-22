import type { SkillsByCategory } from '../../types/resume'
import { useResume } from '../../context/ResumeContext'
import { useTemplate } from '../../context/TemplateContext'
import styles from './LivePreview.module.css'

const SKILL_LABELS: { key: keyof SkillsByCategory; label: string }[] = [
  { key: 'technical', label: 'Technical Skills' },
  { key: 'soft', label: 'Soft Skills' },
  { key: 'tools', label: 'Tools & Technologies' },
]

export function LivePreview() {
  const { data } = useResume()
  const { template } = useTemplate()

  const sidebar = (
    <>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.personal.name || 'Your Name'}</h1>
        <div className={styles.contact}>
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
        </div>
      </header>
      {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsGroups}>
            {SKILL_LABELS.map(({ key, label }) =>
              data.skills[key].length > 0 ? (
                <div key={key} className={styles.skillGroup}>
                  <span className={styles.skillGroupLabel}>{label}</span>
                  <div className={styles.skillPills}>
                    {data.skills[key].map((s, i) => (
                      <span key={i} className={styles.skillPill}>{s}</span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </section>
      )}
    </>
  )

  const mainContent = (
    <>
        {data.summary && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Summary</h2>
            <p className={styles.paragraph}>{data.summary}</p>
          </section>
        )}
        {data.education.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Education</h2>
            {data.education.map((entry, i) => (
              <div key={i} className={styles.entry}>
                <div className={styles.entryHead}>
                  <span className={styles.entryTitle}>{entry.institution || 'Institution'}</span>
                  {entry.dates && <span className={styles.entryDates}>{entry.dates}</span>}
                </div>
                {entry.degree && <div className={styles.entrySub}>{entry.degree}</div>}
                {entry.details && <p className={styles.entryDetails}>{entry.details}</p>}
              </div>
            ))}
          </section>
        )}
        {data.experience.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Experience</h2>
            {data.experience.map((entry, i) => (
              <div key={i} className={styles.entry}>
                <div className={styles.entryHead}>
                  <span className={styles.entryTitle}>{entry.company || 'Company'}</span>
                  {entry.dates && <span className={styles.entryDates}>{entry.dates}</span>}
                </div>
                {entry.role && <div className={styles.entrySub}>{entry.role}</div>}
                {entry.details && <p className={styles.entryDetails}>{entry.details}</p>}
              </div>
            ))}
          </section>
        )}
        {data.projects.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Projects</h2>
            {data.projects.map((entry, i) => (
              <div key={i} className={styles.projectCard}>
                <div className={styles.projectTitle}>{entry.title || 'Project'}</div>
                {entry.description && <p className={styles.entryDetails}>{entry.description}</p>}
                {entry.techStack.length > 0 && (
                  <div className={styles.techPills}>
                    {entry.techStack.map((t, j) => (
                      <span key={j} className={styles.techPill}>{t}</span>
                    ))}
                  </div>
                )}
                <div className={styles.projectLinks}>
                  {entry.liveUrl && (
                    <a href={entry.liveUrl} className={styles.link} target="_blank" rel="noopener noreferrer" title="Live">
                      Live
                    </a>
                  )}
                  {entry.githubUrl && (
                    <a href={entry.githubUrl} className={styles.link} target="_blank" rel="noopener noreferrer" title="GitHub">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}
        {(data.links.github || data.links.linkedin) && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Links</h2>
            <div className={styles.links}>
              {data.links.github && (
                <a href={data.links.github} className={styles.link} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {data.links.linkedin && (
                <a href={data.links.linkedin} className={styles.link} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
            </div>
          </section>
        )}
    </>
  )

  if (template === 'modern') {
    return (
      <div className={styles.preview} data-template="modern">
        <div className={styles.modernLayout}>
          <div className={styles.sidebar}>{sidebar}</div>
          <div className={styles.previewInner}>{mainContent}</div>
        </div>
      </div>
    )
  }

  const fullFlowContent = (
    <>
      <header className={styles.header}>
        <h1 className={styles.name}>{data.personal.name || 'Your Name'}</h1>
        <div className={styles.contact}>
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.location && <span>{data.personal.location}</span>}
        </div>
      </header>
      {data.summary && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Summary</h2>
          <p className={styles.paragraph}>{data.summary}</p>
        </section>
      )}
      {data.education.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {data.education.map((entry, i) => (
            <div key={i} className={styles.entry}>
              <div className={styles.entryHead}>
                <span className={styles.entryTitle}>{entry.institution || 'Institution'}</span>
                {entry.dates && <span className={styles.entryDates}>{entry.dates}</span>}
              </div>
              {entry.degree && <div className={styles.entrySub}>{entry.degree}</div>}
              {entry.details && <p className={styles.entryDetails}>{entry.details}</p>}
            </div>
          ))}
        </section>
      )}
      {data.experience.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {data.experience.map((entry, i) => (
            <div key={i} className={styles.entry}>
              <div className={styles.entryHead}>
                <span className={styles.entryTitle}>{entry.company || 'Company'}</span>
                {entry.dates && <span className={styles.entryDates}>{entry.dates}</span>}
              </div>
              {entry.role && <div className={styles.entrySub}>{entry.role}</div>}
              {entry.details && <p className={styles.entryDetails}>{entry.details}</p>}
            </div>
          ))}
        </section>
      )}
      {data.projects.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          {data.projects.map((entry, i) => (
            <div key={i} className={styles.projectCard}>
              <div className={styles.projectTitle}>{entry.title || 'Project'}</div>
              {entry.description && <p className={styles.entryDetails}>{entry.description}</p>}
              {entry.techStack.length > 0 && (
                <div className={styles.techPills}>
                  {entry.techStack.map((t, j) => (
                    <span key={j} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              )}
              <div className={styles.projectLinks}>
                {entry.liveUrl && (
                  <a href={entry.liveUrl} className={styles.link} target="_blank" rel="noopener noreferrer" title="Live">Live</a>
                )}
                {entry.githubUrl && (
                  <a href={entry.githubUrl} className={styles.link} target="_blank" rel="noopener noreferrer" title="GitHub">GitHub</a>
                )}
              </div>
            </div>
          ))}
        </section>
      )}
      {(data.skills.technical.length > 0 || data.skills.soft.length > 0 || data.skills.tools.length > 0) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsGroups}>
            {SKILL_LABELS.map(({ key, label }) =>
              data.skills[key].length > 0 ? (
                <div key={key} className={styles.skillGroup}>
                  <span className={styles.skillGroupLabel}>{label}</span>
                  <div className={styles.skillPills}>
                    {data.skills[key].map((s, i) => (
                      <span key={i} className={styles.skillPill}>{s}</span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </div>
        </section>
      )}
      {(data.links.github || data.links.linkedin) && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Links</h2>
          <div className={styles.links}>
            {data.links.github && (
              <a href={data.links.github} className={styles.link} target="_blank" rel="noopener noreferrer">GitHub</a>
            )}
            {data.links.linkedin && (
              <a href={data.links.linkedin} className={styles.link} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            )}
          </div>
        </section>
      )}
    </>
  )

  return (
    <div className={styles.preview} data-template={template}>
      <div className={styles.previewInner}>
        {(template === 'classic' || template === 'minimal') && fullFlowContent}
      </div>
    </div>
  )
}
