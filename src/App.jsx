import { AppProvider } from './context/AppContext'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useEffect } from 'react'

// A shared link like hakalahti.dev/#contact: the section only exists once React has rendered,
// so jump there now, and again after web fonts reflow the page unless the visitor already moved.
function useJumpToLinkedSection() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    jump()
    let moved = false
    const markMoved = () => { moved = true }
    const events = ['wheel', 'touchmove', 'keydown']
    events.forEach(e => window.addEventListener(e, markMoved, { passive: true, once: true }))
    document.fonts?.ready.then(() => { if (!moved) jump() })
    return () => events.forEach(e => window.removeEventListener(e, markMoved))
  }, [])
}

export default function App() {
  useJumpToLinkedSection()
  return (
    <AppProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Nav />

      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </AppProvider>
  )
}
