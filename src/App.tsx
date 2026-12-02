import { ModeProvider, useMode } from './lib/ModeContext'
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

function Sections() {
  const { mode } = useMode()
  const isAcad = mode === 'academia'

  const workProjects = (
    <WorkAndProjects
      experience={experienceData as ExperienceItem[]}
      projects={projectsData as ProjectItem[]}
    />
  )
  const research = <Research items={researchData as ResearchItem[]} />
  const skills   = <Skills />
  const news     = <News items={newsData as NewsItem[]} />
  const about    = <About />

  return isAcad ? (
    <>{research}{workProjects}{skills}{news}{about}</>
  ) : (
    <>{workProjects}{skills}{research}{news}{about}</>
  )
}

export default function App() {
  return (
    <ModeProvider>
      <Nav />
      <main className="main-content" style={{ marginLeft: 'var(--sidebar-w, 14rem)', padding: '0 3.5rem 6.25rem', maxWidth: '72rem' }}>
        <Hero />
        <Sections />
        <Contact />
      </main>
    </ModeProvider>
  )
}
