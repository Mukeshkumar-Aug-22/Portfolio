import React, { useContext } from 'react'
import { Link } from 'react-scroll'
import Heroimg from '../assets/Hero.png'
import { toggleContext } from './Headers'
import Reacticons from '../assets/React.svg'
import MongoDB from '../assets/MongoDB.svg'
import Node from '../assets/Node.js.svg'
import JavaScript from '../assets/JavaScript.svg'
import TailwindCSS from '../assets/Tailwind CSS.svg'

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
      <div className='w-full px-4 sm:px-6 lg:px-16 xl:px-24 py-8 md:py-12'>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center'>
          
          {/* LEFT CONTENT - Full width, horizontally spread */}
          <div className='space-y-5 lg:pr-4 lg:translate-x-25'>
            {/* Tagline */}
            <p className='text-[#00E0C6] font-mono text-xs sm:text-sm tracking-widest uppercase'>
              MERN Stack Developer
            </p>

            {/* Name - Full width */}
            <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight my-1'>
              Mukeshkumar   
              <span className='bg-gradient-to-r from-[#00E0C6] to-[#007F79] px-4 bg-clip-text text-transparent'>
                  P.
              </span>
            </h1>

            {/* Role - Full width */}

            <p className='text-xl sm:text-2xl text-[#00E0C6] font-semibold'>
              Frontend &amp; MERN Stack Developer
            </p>


            {/* Description - 4 lines spread horizontally */}
            <div className='space-y-2 text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl my-10'>
              <p>
                Building <span className='text-white font-medium'>real-time applications</span> and 
                <span className='text-white font-medium'> scalable web platforms</span> with the MERN stack.
              </p>
              <p>
                <span className='text-[#00E0C6] font-semibold'>3 production projects</span> delivered — 
                handling <span className='text-[#00E0C6] font-semibold'>200+ concurrent users</span> with 
                <span className='text-[#00E0C6] font-semibold'> &lt;100ms response times</span>.
              </p>
              <p>
                Specializing in <span className='text-white'>real-time chat</span>, 
                <span className='text-white'> e-commerce platforms</span>, and 
                <span className='text-white'> pixel-perfect responsive UIs</span>.
              </p>
              <p>
                Passionate about clean code, performance optimization, and seamless user experiences.
              </p>
            </div>

            {/* Metrics Cards - Horizontal spread */}
            <div className='flex flex-wrap gap-4 pt-1'>
              <div className='bg-white/5 px-5 py-2.5 rounded-lg border border-white/5'>
                <span className='text-[#00E0C6] font-bold text-lg'>3+</span>
                <span className='text-gray-400 text-sm ml-2'>Projects</span>
              </div>
              <div className='bg-white/5 px-5 py-2.5 rounded-lg border border-white/5'>
                <span className='text-[#00E0C6] font-bold text-lg'>200+</span>
                <span className='text-gray-400 text-sm ml-2'>Users</span>
              </div>
              <div className='bg-white/5 px-5 py-2.5 rounded-lg border border-white/5'>
                <span className='text-[#00E0C6] font-bold text-lg'>&lt;100ms</span>
                <span className='text-gray-400 text-sm ml-2'>API Latency</span>
              </div>
            </div>

            {/* Tech Icons - Horizontal */}
            <div className='flex flex-wrap gap-12 py-4'>
              {techIcons.map((tech) => (
                <img
                  key={tech.id}
                  src={tech.icon}
                  alt={tech.alt}
                  className='h-10 w-10 transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-lg'
                />
              ))}
            </div>

            {/* Buttons - Horizontal spread */}
            <div className='flex flex-wrap gap-4 pt-2'>
              <Link
                to="project"
                duration={180}
                offset={-50}
                smooth={true}
                className='px-6 py-3 bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-black font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,224,198,0.3)]'
              >
                View My Work
              </Link>
              <Link
                to="contact"
                duration={180}
                offset={-50}
                smooth={true}
                className='px-6 py-3 border border-[#00E0C6] text-[#00E0C6] font-semibold rounded-lg scroll-smooth transition-all duration-300 hover:bg-[#00E0C6] hover:text-black hover:scale-105'
              >
                Let's Connect
              </Link>
              <a
                href="/Mukeshkumar_Resume.pdf"
                target='_blank'
                className='px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105'
              >
                Resume
              </a>
            </div>
          </div>

          {/* RIGHT - Hero Image */}
          <div className='flex justify-center lg:justify-around lg:-translate-x-2'>
            <div className='relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-[#00E0C6] to-[#007F79] rounded-full blur-2xl opacity-20 animate-pulse'></div>
              <img
                src={Heroimg}
                alt="Mukeshkumar"
                className='w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[26rem] lg:h-[26rem] xl:w-[30rem] xl:h-[30rem] object-cover rounded-full border-4 border-[#00E0C6]/20 relative z-10'
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Hero