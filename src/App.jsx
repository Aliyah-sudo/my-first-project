import Navbar from'./Components/Navbar'
import Hero from'./Components/Hero'
import About from'./Components/About'
import Skills from'./Components/Skills'
import Projects from'./Components/Projects'
import Contact from'./Components/Contact'


function App () {
  return (
    <>
    <Navbar />
    <Hero showCTA={true} />
    <About />
    <Skills />
    <Projects />
    <Contact />
    
    </>
  )
}


export default App
