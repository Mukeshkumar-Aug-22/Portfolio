// import Nav from './components/Nav';
// import MotionScenes from './components/MotionScenes';
// import Skills from './components/Skills';
// import Projects from './components/Projects';
// import Certifications from './components/Certifications';
// import Contact from './components/Contact';
// import BackToTop from './components/Backtotop';

// export default function App() {
//   return (
//     <>
//       <Nav />
//       <MotionScenes />
//       <Skills />
//       <Projects />
//       <Certifications />
//       <Contact />
//       <BackToTop />
//     </>
//   );
// }


import Intro from './components/Intro';
import Nav from './components/Nav';
import MotionScenes from './components/MotionScenes';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <>
      <Intro />
      <Nav />
      <MotionScenes />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
