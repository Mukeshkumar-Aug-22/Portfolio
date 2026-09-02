import { section } from 'framer-motion/client'
import React from 'react'

const Footer = () => {
  return (
    <footer id='footer' className='bg-[#0d0d0d] text-gray-300 py-3 text-center'>
        <div className='max-w-6xl mx-auto text-xs space-y-1'>
            <p>© {new Date().getFullYear()} Mukeshkumar. All rights reserved.</p>
            <p className='text-gray-400 text-xs'>Build & designed Using {" "}
                <span className='text-[#00E0C6] font-medium'>React</span> and {" "}
                <span className='text-[#00E0c6] font-medium'>Tailwind CSS</span>
            </p>
        </div>
    </footer>
  )
}

export default Footer;