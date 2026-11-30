import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import GitHub from './components/GitHub'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ backgroundColor: '#080b14' }}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <GitHub />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
