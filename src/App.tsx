import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Career from './components/Career'
import TechStack from './components/TechStack'
import Certifications from './components/Certifications'
import Work from './components/Work'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
const Valley = lazy(() => import('./three/Valley'))
import { useScrollReveal } from './hooks/useScrollReveal'
import { useCardTilt } from './hooks/useCardTilt'
import { useMagneticHover } from './hooks/useMagneticHover'
import './App.css'

function App() {
  useScrollReveal()
  useCardTilt()
  useMagneticHover()

  return (
    <>
      <Suspense fallback={<div className="valley" aria-hidden="true" />}>
        <Valley />
      </Suspense>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Career />
        <TechStack />
        <Certifications />
        <Work />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
