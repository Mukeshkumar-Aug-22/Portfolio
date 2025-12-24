import { a, section } from 'framer-motion/client'
import React from 'react'
import Email from '../assets/icons8-gmail.svg'
import LinkedIn from '../assets/LinkedIn.svg'
import GitHub from '../assets/icons8-github-48.png'

const Contact = () => {

    const contactLinks = [
        {
            id: 1,
            href: "mailto:mukeshkumarmk2208@gamil.com",
            icons: <img src={Email} className='w-10 h-10'/>,
            title: "Email",
            value: "mukeshkumarmk2208@gmail.com",
        },

        {
            id: 2,
            href: "https://www.linkedin.com/in/mukesh-kumar-143815368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
            icons: <img src={LinkedIn} className='w-10 h-10'/>,
            title: "LinkedIn",
            value: "linkedin.com/in/mukesh-kumar",
        },

        {
            id: 3,
            href: "https://github.com/Mukeshkumar-Aug-22",
            icons: <img src={GitHub} className='w-10 h-10 text-white'/>,
            title: "GitHub",
            value: "github.com/Mukeshkumar-Aug-22",
        },
    ];

  return (
    <section id='contact' className='relative bg-secondary text-white px-6 py-24 border-t border-b border-gray-300 overflow-hidden'>
        <div className='realative max-w-4xl mx-auto text-center space-y-10'>
            <h2 className='text-4xl font-semibold tracking-tight'>Let's Connect Professionally</h2>
            <p className='text-gray-300 max-w-xl mx-auto leading-relaxed'>Feel free to reach out for opportunities, collaborations, or just a quick chat.
            </p>
            <div className='grid md:grid-cols-3 gap-6 text-center md:text-left'>
                {contactLinks.map((contact) => (<a 
                key={contact.id}
                href={contact.href}
                target={contact.href.startsWith("https") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className='group bg-white/5 border border-white/10 p-6 text-left rounded-2xl hover:bg-white/10 transition-all duration-300 backdrop-blur-md'
                >
                    <div className='flex items-center gap-4'>
                        <div className=''>{contact.icons}</div>
                        <h3 className='text-lg font-semibold'>{contact.title}</h3>
                    </div>
                    <p className='mt-3 text-sm text-gray-300 truncate group-hover:text-[#00E0C6] transition-all'>{contact.value}</p>

                    <span className='block h-[1px] bg-gradient-to-r from-transparent via-[#00E0C6] to-transparent mt-4 opacity-0 group-hover:opacity-100 transition-opacity'></span>
                    </a>))}
            </div>
            <p className='text-sm text-gray-300 mt-12'>Based in India 🇮🇳 • Open to learning, internships, and collaborations 🌱</p>
        </div>
    </section>
  )
}

export default Contact;