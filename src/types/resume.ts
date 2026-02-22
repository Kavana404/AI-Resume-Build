export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
}

export interface EducationEntry {
  institution: string
  degree: string
  dates: string
  details: string
}

export interface ExperienceEntry {
  company: string
  role: string
  dates: string
  details: string
}

export interface SkillsByCategory {
  technical: string[]
  soft: string[]
  tools: string[]
}

export interface ProjectEntry {
  title: string
  description: string
  techStack: string[]
  liveUrl: string
  githubUrl: string
}

export interface ResumeData {
  personal: PersonalInfo
  summary: string
  education: EducationEntry[]
  experience: ExperienceEntry[]
  projects: ProjectEntry[]
  skills: SkillsByCategory
  links: { github: string; linkedin: string }
}

export const emptyPersonal: PersonalInfo = {
  name: '',
  email: '',
  phone: '',
  location: '',
}

export const emptyEducation: EducationEntry = {
  institution: '',
  degree: '',
  dates: '',
  details: '',
}

export const emptyExperience: ExperienceEntry = {
  company: '',
  role: '',
  dates: '',
  details: '',
}

export const emptySkills: SkillsByCategory = {
  technical: [],
  soft: [],
  tools: [],
}

export const emptyProject: ProjectEntry = {
  title: '',
  description: '',
  techStack: [],
  liveUrl: '',
  githubUrl: '',
}

export const emptyResume: ResumeData = {
  personal: { ...emptyPersonal },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: { ...emptySkills },
  links: { github: '', linkedin: '' },
}

export const sampleResume: ResumeData = {
  personal: {
    name: 'Jordan Chen',
    email: 'jordan.chen@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
  },
  summary:
    'Product-minded engineer with 5+ years building web applications. Focus on clarity, performance, and maintainability.',
  education: [
    {
      institution: 'State University',
      degree: 'B.S. Computer Science',
      dates: '2015 – 2019',
      details: 'Relevant coursework: Data Structures, Algorithms, Distributed Systems.',
    },
  ],
  experience: [
    {
      company: 'Tech Co.',
      role: 'Senior Software Engineer',
      dates: '2021 – Present',
      details: 'Lead development of customer-facing dashboards. Improved load times by 40%.',
    },
    {
      company: 'Startup Inc.',
      role: 'Software Engineer',
      dates: '2019 – 2021',
      details: 'Built and maintained REST APIs and internal tools.',
    },
  ],
  projects: [
    {
      title: 'Open Source CLI',
      description: 'Developer tool for local workflows. 2k+ GitHub stars.',
      techStack: ['Node.js', 'TypeScript'],
      liveUrl: '',
      githubUrl: 'https://github.com/example/cli',
    },
  ],
  skills: {
    technical: ['JavaScript', 'TypeScript', 'React', 'Node.js'],
    soft: ['Team Collaboration'],
    tools: ['Git', 'AWS'],
  },
  links: {
    github: 'https://github.com/jordanchen',
    linkedin: 'https://linkedin.com/in/jordanchen',
  },
}
