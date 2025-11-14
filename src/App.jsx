import Animationscroll from './components/ScrollReveal'
import './App.css'
import Aboutsection from './components/Aboutsection'
import Headers from './components/Headers'
import Hero from './components/Hero'
import ScrollReveal from './components/ScrollReveal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Backtotop from './components/Backtotop'

function App() {
  return (
  <div className='min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300'>
  <Headers>
    <Hero />
  </Headers>
  <ScrollReveal>
    <Aboutsection />
  </ScrollReveal>
  <ScrollReveal>
    <Contact />
  </ScrollReveal>
  <Footer />
  <Backtotop />
  </div>
  )
}

export default App;


