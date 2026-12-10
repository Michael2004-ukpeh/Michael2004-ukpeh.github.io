export type Mode = 'academia' | 'industry'

export interface ResearchItem {
  id: string
  venue: string
  status: 'published' | 'in-revision'
  title: string
  authors: string[]
  doi: string | null
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  location?: string
  period: string
  bullets: {
    academia: string[]
    industry: string[]
  }
}

export interface ProjectItem {
  id: string
  status: 'wip' | 'archived'
  title: string
  description: string
  stack: string[]
  link?: { label: string; url: string }
}

export interface WritingItem {
  id: string
  date: string
  tag: string
  tagStyle: 'ml' | 'sys' | ''
  title: string
  excerpt: string
  url: string
}

export interface NewsItem {
  date: string
  text: string
  acadOnly: boolean
}
