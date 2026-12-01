import { ModeProvider } from './lib/ModeContext'
import Nav from './components/nav/Nav'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Research from './components/sections/Research'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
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
      <main style={{ maxWidth: 680, margin: '0 auto', padding: '0 32px 100px' }}>
        <Hero />
        <About />
        <Skills />
        <Research items={researchData as ResearchItem[]} />
        <Experience items={experienceData as ExperienceItem[]} />
        <Projects items={projectsData as ProjectItem[]} />
        <News items={newsData as NewsItem[]} />
        <Contact />
      </main>
    </ModeProvider>
  )
}
