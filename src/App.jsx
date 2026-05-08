
import './App.css'
import AboutSection from './components/AboutSection'
import AchievementsSection from './components/Achievements'
import ContactSection from './components/ContactSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import NavBar from './components/NavBar'
import ProjectsSection from './components/ProjectsSection'
import Achievements from './components/Achievements'
import SkillSection from './components/SkillSection'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'

function App() {

  return (
    <div>
    <LoadingScreen/>
     <NavBar/>
     <HeroSection/>
     <AboutSection/>
     <ExperienceSection/>
     <SkillSection/>
     <ProjectsSection/>
     <Achievements/>
     <ContactSection/>
     <Footer/>
    </div>
  )
}

export default App
