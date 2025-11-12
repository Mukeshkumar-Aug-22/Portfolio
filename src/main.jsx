import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


// import Header from './components/Header.jsx'
// import About from './components/About.jsx'
// import Aboutme from './components/Aboutme.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <About />  */}
    {/* <Aboutme /> */}
  </StrictMode>,
)
