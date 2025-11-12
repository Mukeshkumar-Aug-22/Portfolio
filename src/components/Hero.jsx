import React, { useContext } from 'react'
import Heroimg from '../assets/Hero.png'
import { toggleContext } from './Headers';
import Html from '../assets/HTML5.svg';
import JavaScript from '../assets/JavaScript.svg';
import Reacticons from '../assets/React.svg';
import Redux from '../assets/Redux.svg';

const Hero = () => {
  const { setToggleTheme } = useContext(toggleContext);

  const socialMedia = [
    {
    id: 1,
    icons: <img src={Html} className='h-10 w-10 transition-all ease-out duration-300 hover:scale-105 hover:-translate-y-3 hover:shadow-lg'/>
  },
  {
    id: 2,
    icons: <img src={JavaScript} className='h-10 w-10 transition-all ease-out duration-300 hover:scale-105 hover:-translate-y-3 hover:shadow-lg'/>
  },
  {
    id: 3,
    icons: <img src={Reacticons} className='h-10 w-10 transition-all ease-out duration-300 hover:scale-105 hover:-translate-y-3 hover:shadow-lg'/>
  },
  {
    id: 4,
    icons: <img src={Redux} className='h-10 w-10 transition-all ease-out duration-300 hover:scale-105 hover:-translate-y-3 hover:shadow-lg'/>
  }
]

  return (
    <div onClick={() => setToggleTheme(false)} id='home' className='bg-secondary min-h-screen'>
    <section id='home' className='flex flex-col md:flex-row justify-evenly py-15 bg-secondary sm:bg-primary'>
        <h1 className='md:w-1/2 px-5 py-32 text-white text-2xl' >Hi, I'm <span className='text-2xl font-bold text-[#00E0C6]'>Mukesh kumar</span> 
        <p className='pt-2 '><span className='text-xl'>I'm a <span className='text-2xl font-bold text-[#00E0C6]'>Frondend Developer</span> who creates modern, responsive, and user-
        friendly web applications using <span className='text-2xl font-bold'>React</span> and <span className='text-2xl font-bold'>Tailwind CSS</span>, with focus on clean design and reliable performance.</span>
        </p>
        <div className='flex gap-10 py-12 text-white'>
          { socialMedia.map((social) => (<a href='#' key={social.id} className=''>{social.icons}</a>)) }
        </div>
        <div className='py-1 flex items-center'>
          <p className='inline-flex flex-wrap text-gray-200 sm:font-semibold tracking-tight cursor-default text-lg sm:text-lg md:text-xl group leading-snug'>View My Career Highlights<span className='ml-2 -mt-1 text-xl sm:text-3xl font-bold transition-transform duration-300 sm:group-hover:translate-x-4'>⟶</span>
          </p>
          <div className='px-7'>
            <a href="/Mukesh_Kumar_Resume.pdf"
            target='_blank'
            // Download
            className='inline-flex items-center text-primary text-lg font-extrabold sm:font-semibold tracking-tight bg-gradient-to-r from-[#00E0C6] to-[#007F79] px-4 sm:px-5 py-1.5 rounded-lg transition-all duration-300 hover:scale-105'>Resume</a>
          </div>
        </div>
        </h1>

        {/* HERO IMG */}

        <div className='-mt-25 sm:mt-10 md:mt-25 lg:mt-5 md:w-1/3 top-3'>
          <img src={Heroimg} />
        </div>

    </section>
    </div>
  )
}
export default Hero;