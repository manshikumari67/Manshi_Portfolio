
import './App.css'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import HeroSection from './components/HeroSection'
import NavBar from './components/NavBar'
import ProjectsSection from './components/ProjectsSection'
import SkillSection from './components/SkillSection'

function App() {

  return (
    <div>
     <NavBar/>
     <HeroSection/>
     <AboutSection/>
     <SkillSection/>
     <ProjectsSection/>
     <ContactSection/>
    </div>
  )
}

export default App
