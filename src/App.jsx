import './App.css'
import AboutMe from './components/AboutMe'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Me from './components/Me'
import Navbar from './components/Navbar'
import Project from './components/Project'
import Skillsection from './components/Skillsection'
function App() {


  return (
    
     <div>
      <Navbar/>
      <Me/>
    <AboutMe/>
    <Skillsection/>
    <Project/>
    <Experience/>
    <Contact/>
     </div>
     
    
        
   
  )
}

export default App
