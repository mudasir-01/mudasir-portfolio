import StarField from './components/StarField.jsx'
import Sidebar from './components/Sidebar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import Github from './components/Github.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <StarField />
      <div className="app-shell">
        <Sidebar />
        <main className="content">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Skills />
          <Github />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  )
}

export default App
