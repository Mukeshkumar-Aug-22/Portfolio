// import React, { useContext } from 'react'
// import { Link } from 'react-scroll'
// import Heroimg from '../assets/Hero.png'
// import { toggleContext } from './Headers'
// import Reacticons from '../assets/React.svg'
// import MongoDB from '../assets/MongoDB.svg'
// import Node from '../assets/Node.js.svg'
// import JavaScript from '../assets/JavaScript.svg'
// import TailwindCSS from '../assets/Tailwind CSS.svg'

// const Hero = () => {
//   const { setToggleTheme } = useContext(toggleContext)

//   const techIcons = [
//     { id: 1, icon: Reacticons, alt: 'React' },
//     { id: 2, icon: JavaScript, alt: 'JavaScript' },
//     { id: 3, icon: Node, alt: 'Node' },
//     { id: 4, icon: MongoDB, alt: 'MongoDB' },
//     { id: 5, icon: TailwindCSS, alt: 'TailwindCSS' },
//   ]

//   return (
//     <div onClick={() => setToggleTheme(false)} id='home' className='bg-secondary border-b border-gray-300/30 min-h-screen flex items-center'>
//       {/* CHANGE 1: Reduced vertical padding from py-6 md:py-10 to py-4 md:py-6 */}
//       <div className='w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-4 md:py-6'>

//         <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-10 items-center'>

//           {/* LEFT CONTENT */}
//           {/* CHANGE 2: Reduced space-y from space-y-4 to space-y-2.5 */}
//           <div className='space-y-1.5 lg:pr-2'>
//             <p className='text-[#00E0C6] font-mono text-xs sm:text-sm tracking-widest uppercase'>
//               MERN Stack Developer
//             </p>

//             {/* CHANGE 3: Reduced text sizes slightly for compactness */}
//             <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight'>
//               Mukeshkumar
//               <span className='bg-gradient-to-r from-[#00E0C6] to-[#007F79] px-3 bg-clip-text text-transparent'>
//                 P.
//               </span>
//             </h1>

//             <p className='text-lg sm:text-xl text-[#00E0C6] font-semibold'>
//               Frontend &amp; MERN Stack Developer
//             </p>

//             {/* CHANGE 4: Reduced my-4 to my-3 for less vertical space */}
//             <div className='space-y-2 text-gray-400 text-sm sm:text-base max-w-2xl my-3'>
//               <p>
//                 Building <span className='text-white font-medium'>Real-time applications</span> and
//                 <span className='text-white font-medium'> scalable web platforms</span> with the MERN stack.
//               </p>
//               <p>
//                 <span className='text-white font-semibold'>3 production projects</span> delivered —
//                 handling <span className='text-white font-semibold'>200+ concurrent users</span> with
//                 <span className='text-white font-semibold'> &lt;100ms response times</span>.
//               </p>
//               {/* <p>
//                 Specializing in <span className='text-white'>Real-time chat</span>, 
//                 <span className='text-white'> E-commerce platforms</span>, and 
//                 <span className='text-white'> pixel-perfect Responsive UIs</span>.
//               </p> */}
//               <p>
//                 I like software that doesn't make people think twice — no lag, no confusion, no dead ends. That's what I aim for every time I sit down to build, whether it's a chat app or a checkout flow.              </p>
//             </div>

//             {/* CHANGE 5: Reduced pt-1 to pt-0.5 */}
//             <div className='flex flex-wrap gap-3'>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>3+</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>Projects</span>
//               </div>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>200+</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>Users</span>
//               </div>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>&lt;100ms</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>API Latency</span>
//               </div>
//             </div>

//             {/* CHANGE 6: Reduced gap from gap-6 to gap-4, py-2 to py-1.5 */}
//             <div className='flex flex-wrap gap-10 py-2'>
//               {techIcons.map((tech) => (
//                 <img
//                   key={tech.id}
//                   src={tech.icon}
//                   alt={tech.alt}
//                   className='h-8 w-8 transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-lg'
//                 />
//               ))}
//             </div>

//             {/* CHANGE 7: Reduced pt-1 to pt-0 */}
//             <div className='flex flex-wrap gap-3 pt-0'>
//               <Link
//                 to="project"
//                 duration={180}
//                 offset={-50}
//                 smooth={true}
//                 className='px-5 py-2.5 bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-black font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,224,198,0.3)] text-sm'
//               >
//                 View My Work
//               </Link>
//               <Link
//                 to="contact"
//                 duration={180}
//                 offset={-50}
//                 smooth={true}
//                 className='px-5 py-2.5 border border-[#00E0C6] text-[#00E0C6] font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:bg-[#00E0C6] hover:text-black hover:scale-105 text-sm'
//               >
//                 Let's Connect
//               </Link>
//               <a
//                 href="/Mukeshkumar_Resume.pdf"
//                 target='_blank'
//                 className='px-5 py-2.5 bg-white/10 border border-white/20 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 text-sm'
//               >
//                 Resume
//               </a>
//             </div>
//           </div>

//           {/* RIGHT - Hero Image */}
//           <div className='flex justify-center lg:justify-end'>
//             <div className='relative'>
//               <div className='absolute inset-0 bg-gradient-to-r from-[#00E0C6] to-[#007F79] rounded-full blur-2xl opacity-20 animate-pulse'></div>
//               <img
//                 src={Heroimg}
//                 alt="Mukeshkumar"
//                 className='w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 object-cover rounded-full border-4 border-[#00E0C6]/20 relative z-10'
//               />
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default Hero













// import React, { useContext } from 'react'
// import { Link } from 'react-scroll'
// import { toggleContext } from './Headers'
// import Reacticons from '../assets/React.svg'
// import MongoDB from '../assets/MongoDB.svg'
// import Node from '../assets/Node.js.svg'
// import JavaScript from '../assets/JavaScript.svg'
// import TailwindCSS from '../assets/Tailwind CSS.svg'

// import ShowcaseShot from '../assets/flashdeal-home.png'

// const Hero = () => {
//   const { setToggleTheme } = useContext(toggleContext)

//   const techIcons = [
//     { id: 1, icon: Reacticons, alt: 'React' },
//     { id: 2, icon: JavaScript, alt: 'JavaScript' },
//     { id: 3, icon: Node, alt: 'Node' },
//     { id: 4, icon: MongoDB, alt: 'MongoDB' },
//     { id: 5, icon: TailwindCSS, alt: 'TailwindCSS' },
//   ]

//   return (
//     <div onClick={() => setToggleTheme(false)} id='home' className='bg-secondary border-b border-gray-300/30 min-h-screen flex items-center'>
//       <div className='w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-3 md:py-4'>

//         <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-10 items-center'>

//           {/* LEFT CONTENT — unchanged */}
//           <div className='space-y-1.5 lg:pr-2'>
//             <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight'>
//               Mukeshkumar
//               <span className='bg-gradient-to-r from-[#00E0C6] to-[#007F79] px-3 bg-clip-text text-transparent'>
//                 P.
//               </span>
//             </h1>

//             <p className='text-lg sm:text-xl text-[#00E0C6] font-semibold'>
//               Frontend &amp; MERN Stack Developer
//             </p>

//             <div className='space-y-2 text-gray-400 text-sm sm:text-base max-w-2xl my-2'>
//               <p>
//                 Building <span className='text-white font-medium'>Real-time applications</span> and
//                 <span className='text-white font-medium'> scalable web platforms</span> with the MERN stack.
//               </p>
//               <p>
//                 <span className='text-white font-semibold'>3 production projects</span> delivered —
//                 handling <span className='text-white font-semibold'>200+ concurrent users</span> with
//                 <span className='text-white font-semibold'> &lt;100ms response times</span>.
//               </p>
//               <p>
//                 I like software that doesn't make people think twice — no lag, no confusion, no dead ends. That's what I aim for every time I sit down to build, whether it's a chat app or a checkout flow.
//               </p>
//             </div>

//             <div className='flex flex-wrap gap-3'>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>3+</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>Projects</span>
//               </div>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>200+</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>Users</span>
//               </div>
//               <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
//                 <span className='text-white font-bold text-base'>&lt;100ms</span>
//                 <span className='text-gray-400 text-xs ml-1.5'>API Latency</span>
//               </div>
//             </div>

//             <div className='flex flex-wrap gap-10 py-1'>
//               {techIcons.map((tech) => (
//                 <img
//                   key={tech.id}
//                   src={tech.icon}
//                   alt={tech.alt}
//                   className='h-8 w-8 transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-lg'
//                 />
//               ))}
//             </div>

//             <div className='flex flex-wrap gap-3 pt-0'>
//               <Link
//                 to="project"
//                 duration={180}
//                 offset={-50}
//                 smooth={true}
//                 className='px-5 py-2.5 bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-black font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,224,198,0.3)] text-sm'
//               >
//                 View My Work
//               </Link>
//               <Link
//                 to="contact"
//                 duration={180}
//                 offset={-50}
//                 smooth={true}
//                 className='px-5 py-2.5 border border-[#00E0C6] text-[#00E0C6] font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:bg-[#00E0C6] hover:text-black hover:scale-105 text-sm'
//               >
//                 Let's Connect
//               </Link>
//               <a
//                 href="/Mukeshkumar_Resume.pdf"
//                 target='_blank'
//                 className='px-5 py-2.5 bg-white/10 border border-white/20 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 text-sm'
//               >
//                 Resume
//               </a>
//             </div>
//           </div>

//           {/* RIGHT — Static showcase image (replaces the circular hero image) */}
//           <div className='flex justify-center lg:justify-end'>
//             <div className='relative w-full max-w-md'>

//               {/* ambient glow, same as before */}
//               <div className='absolute -inset-4 bg-gradient-to-r from-[#00E0C6] to-[#007F79] rounded-2xl blur-2xl opacity-10'></div>

//               {/* browser frame */}
//               <div className='relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0d1420]'>

//                 {/* title bar */}
//                 <div className='flex items-center gap-2 px-4 py-2.5 bg-[#1a2332]'>
//                   <span className='w-2.5 h-2.5 rounded-full bg-red-500/70'></span>
//                   <span className='w-2.5 h-2.5 rounded-full bg-yellow-500/70'></span>
//                   <span className='w-2.5 h-2.5 rounded-full bg-green-500/70'></span>
//                   <span className='ml-2 text-[11px] text-gray-500 font-mono truncate'>flashdeal-ai.vercel.app</span>
//                 </div>

//                 {/* static image */}
//                 <div className='aspect-[16/10] bg-[#0a0f1e]'>
//                   <img
//                     src={ShowcaseShot}
//                     alt="FlashDeal-AI — price comparison home page"
//                     className='w-full h-full object-cover object-top'
//                   />
//                 </div>

//                 {/* project label + CTA */}
//                 <div className='px-4 py-3 border-t border-white/5 flex items-center justify-between'>
//                   <span className='text-white text-sm font-semibold'>FlashDeal - AI</span>
//                   <a
//                     href="https://flashdeal-ai.vercel.app"
//                     target='_blank'
//                     rel='noopener noreferrer'
//                     className='inline-flex items-center gap-1.5 text-[#00E0C6] text-xs font-semibold hover:gap-2.5 transition-all duration-300'
//                   >
//                     Visit project
//                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                       <line x1="7" y1="17" x2="17" y2="7"></line>
//                       <polyline points="7 7 17 7 17 17"></polyline>
//                     </svg>
//                   </a>
//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default Hero













import React, { useContext } from 'react'
import { Link } from 'react-scroll'
import { toggleContext } from './Headers'
import Reacticons from '../assets/React.svg'
import MongoDB from '../assets/MongoDB.svg'
import Node from '../assets/Node.js.svg'
import JavaScript from '../assets/JavaScript.svg'
import TailwindCSS from '../assets/Tailwind CSS.svg'

import ShowcaseShot from '../assets/flashdeal-home.png'

const Hero = () => {
  const { setToggleTheme } = useContext(toggleContext)

  const techIcons = [
    { id: 1, icon: Reacticons, alt: 'React' },
    { id: 2, icon: JavaScript, alt: 'JavaScript' },
    { id: 3, icon: Node, alt: 'Node' },
    { id: 4, icon: MongoDB, alt: 'MongoDB' },
    { id: 5, icon: TailwindCSS, alt: 'TailwindCSS' },
  ]

  return (
    <div onClick={() => setToggleTheme(false)} id='home' className='bg-secondary border-b border-gray-300/30 min-h-screen flex items-center'>
      <div className='w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8 md:py-4'>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 xl:gap-10 items-center'>

          {/* LEFT CONTENT */}
          <div className='space-y-4 sm:space-y-1.5 lg:pr-2'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight'>
              Mukeshkumar
              <span className='bg-gradient-to-r from-[#00E0C6] to-[#007F79] px-3 bg-clip-text text-transparent'>
                P.
              </span>
            </h1>

            <p className='text-lg sm:text-xl text-[#00E0C6] font-semibold'>
              Frontend &amp; MERN Stack Developer
            </p>

            {/* Description block — increased spacing on mobile */}
            <div className='space-y-3 sm:space-y-2 text-gray-400 text-sm sm:text-base max-w-2xl my-4 sm:my-2'>
              <p>
                Building <span className='text-white font-medium'>Real-time applications</span> and
                <span className='text-white font-medium'> scalable web platforms</span> with the MERN stack.
              </p>
              <p>
                <span className='text-white font-semibold'>3 production projects</span> delivered —
                handling <span className='text-white font-semibold'>200+ concurrent users</span> with
                <span className='text-white font-semibold'> &lt;100ms response times</span>.
              </p>
              <p>
                I like software that doesn't make people think twice — no lag, no confusion, no dead ends. That's what I aim for every time I sit down to build, whether it's a chat app or a checkout flow.
              </p>
            </div>

            {/* Stats row */}
            <div className='flex flex-wrap gap-3 pt-1'>
              <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
                <span className='text-white font-bold text-base'>3+</span>
                <span className='text-gray-400 text-xs ml-1.5'>Projects</span>
              </div>
              <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
                <span className='text-white font-bold text-base'>200+</span>
                <span className='text-gray-400 text-xs ml-1.5'>Users</span>
              </div>
              <div className='bg-white/5 px-4 py-2 rounded-lg border border-white/5'>
                <span className='text-white font-bold text-base'>&lt;100ms</span>
                <span className='text-gray-400 text-xs ml-1.5'>API Latency</span>
              </div>
            </div>

            {/* Tech icons — added vertical spacing above and below on mobile */}
            <div className='flex flex-wrap gap-6 sm:gap-10 mt-6 mb-6 sm:mt-2 sm:mb-2 py-1'>
              {techIcons.map((tech) => (
                <img
                  key={tech.id}
                  src={tech.icon}
                  alt={tech.alt}
                  className='h-8 w-8 transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-lg'
                />
              ))}
            </div>

            {/* Buttons — increased gap on mobile */}
            <div className='flex flex-wrap gap-4 sm:gap-3 pt-2'>
              <Link
                to="project"
                duration={800}
                offset={-50}
                smooth={true}
                easing="easeInOutQuart"
                className='px-5 py-2.5 bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-black font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,224,198,0.3)] text-sm'
              >
                View My Work
              </Link>
              <Link
                to="contact"
                duration={800}
                offset={-50}
                smooth={true}
                easing="easeInOutQuart"
                className='px-5 py-2.5 border border-[#00E0C6] text-[#00E0C6] font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:bg-[#00E0C6] hover:text-black hover:scale-105 text-sm'
              >
                Let's Connect
              </Link>
              <a
                href="/Mukeshkumar_Resume.pdf"
                target='_blank'
                className='px-5 py-2.5 bg-white/10 border border-white/20 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 text-sm'
              >
                Resume
              </a>
            </div>
          </div>

          {/* RIGHT — Static showcase image */}
          <div className='flex justify-center lg:justify-end'>
            <div className='relative w-full max-w-md'>

              <div className='absolute -inset-4 bg-gradient-to-r from-[#00E0C6] to-[#007F79] rounded-2xl blur-2xl opacity-10'></div>

              <div className='relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0d1420]'>

                <div className='flex items-center gap-2 px-4 py-2.5 bg-[#1a2332]'>
                  <span className='w-2.5 h-2.5 rounded-full bg-red-500/70'></span>
                  <span className='w-2.5 h-2.5 rounded-full bg-yellow-500/70'></span>
                  <span className='w-2.5 h-2.5 rounded-full bg-green-500/70'></span>
                  <span className='ml-2 text-[11px] text-gray-500 font-mono truncate'>flashdeal-ai.vercel.app</span>
                </div>

                <div className='aspect-[16/10] bg-[#0a0f1e]'>
                  <img
                    src={ShowcaseShot}
                    alt="FlashDeal-AI — price comparison home page"
                    className='w-full h-full object-cover object-top'
                  />
                </div>

                <div className='px-4 py-3 border-t border-white/5 flex items-center justify-between'>
                  <span className='text-white text-sm font-semibold'>FlashDeal - AI</span>
                  <a
                    href="https://flash-deal-frontend.onrender.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-1.5 text-[#00E0C6] text-xs font-semibold hover:gap-2.5 transition-all duration-300'
                  >
                    Visit project
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Hero