import { ModeProvider } from './lib/ModeContext'
import Nav from './components/nav/Nav'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Research from './components/sections/Research'
import WorkAndProjects from './components/sections/WorkAndProjects'
import News from './components/sections/News'
import Contact from './components/sections/Contact'

import researchData from './data/research.json'
import projectsData from './data/projects.json'
import experienceData from './data/experience.json'
import newsData from './data/news.json'

import type { ResearchItem, ProjectItem, ExperienceItem, NewsItem } from './lib/types'

export default function App() {
  return (
    <ModeProvider>
      <Nav />
      <main className="main-content" style={{ marginLeft: 'var(--sidebar-w, 14rem)', padding: '0 3.5rem 6.25rem', maxWidth: '72rem' }}>
        <Hero />
        <News items={newsData as NewsItem[]} />
        <WorkAndProjects
          experience={experienceData as ExperienceItem[]}
          projects={projectsData as ProjectItem[]}
        />
        <Research items={researchData as ResearchItem[]} />
        <Skills />
        <About />
        <Contact />
      </main>
    </ModeProvider>
  )
}
