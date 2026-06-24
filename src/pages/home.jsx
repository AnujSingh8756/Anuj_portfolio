import React from 'react'
import Hero from '../components/hero'
import About from '../components/about'
import Skills from '../components/skills'
import Projects from '../components/projects'
import Work from '../components/Work'
import Contact from '../components/Contact'


const home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Work />
      <Contact />

    </div>
  )
}

export default home