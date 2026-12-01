import { ModeProvider } from './lib/ModeContext'
import Nav from './components/nav/Nav'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Research from './components/sections/Research'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Writings from './components/sections/Writings'
import Impact from './components/sections/Impact'
import News from './components/sections/News'
import Contact from './components/sections/Contact'

import researchData from './data/research.json'
import projectsData from './data/projects.json'
import experienceData from './data/experience.json'
import writingsData from './data/writings.json'
import newsData from './data/news.json'

import type { ResearchItem, ProjectItem, ExperienceItem, WritingItem, NewsItem } from './lib/types'

export default function App() {
  return (
    <ModeProvider>
      <Nav />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '0 48px 100px' }}>
        <Hero />
        <About />
        <Skills />
        <Research items={researchData as ResearchItem[]} />
        <Experience items={experienceData as ExperienceItem[]} />
        <Projects items={projectsData as ProjectItem[]} />
        <Writings items={writingsData as WritingItem[]} />
        <Impact />
        <News items={newsData as NewsItem[]} />
        <Contact />
      </main>
    </ModeProvider>
  )
}
