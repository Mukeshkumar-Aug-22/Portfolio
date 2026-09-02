// import React from 'react'
// import Email from '../assets/icons8-gmail.svg'
// import LinkedIn from '../assets/LinkedIn.svg'
// import GitHub from '../assets/icons8-github-48.png'
// const Contact = () => {
//   const contactLinks = [
//     {
//       id: 1,
//       href: 'mailto:mukeshkumarmk2208@gmail.com',
//       icon: <img src={Email} className="w-10 h-10" alt="Email" />,
//       title: 'Email',
//       value: 'mukeshkumarmk2208@gmail.com',
//       description: 'Get a response within 24 hours'
//     },
//     {
//       id: 2,
//       href: 'https://www.linkedin.com/in/mukeshkumar-p-143815368?utm_source=share_via&utm_content=profile&utm_medium=member_android',
//       icon: <img src={LinkedIn} className="w-10 h-10" alt="LinkedIn" />,
//       title: 'LinkedIn',
//       value: 'linkedin.com/in/mukesh-kumar',
//       description: 'Connect professionally'
//     },
//     {
//       id: 3,
//       href: 'https://github.com/Mukeshkumar-Aug-22',
//       icon: <img src={GitHub} className="w-10 h-10" alt="GitHub" />,
//       title: 'GitHub',
//       value: 'github.com/Mukeshkumar-Aug-22',
//       description: 'See my code and contributions'
//     }
//   ]
//   return (
//     <section
//       id="contact"
//       className="relative bg-primary text-white px-6 py-24 border-y border-gray-300/30 overflow-hidden"
//     >
//       <div className="relative max-w-5xl mx-auto text-center space-y-12">
//         <div>
//           <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
//             Let's Build Something <br />
//             <span className="bg-gradient-to-r from-[#00E0C6] to-[#007F79] bg-clip-text text-transparent">
//               Amazing Together
//             </span>
//           </h2>
//           <p className="text-gray-300 max-w-xl mx-auto mt-4 leading-relaxed">
//             Open to internships, collaborations, or just a quick chat about tech.
//           </p>
//         </div>
//         <div className="grid md:grid-cols-3 gap-6">
//           {contactLinks.map((contact) => (
//             <a
//               key={contact.id}
//               href={contact.href}
//               target={contact.href.startsWith('https') ? '_blank' : '_self'}
//               rel="noopener noreferrer"
//               className="group bg-white/5 border border-white/10 p-6 text-left rounded-2xl hover:bg-white/10 hover:border-[#00E0C6]/30 transition-all duration-300 backdrop-blur-md"
//             >
//               <div className="flex items-center gap-4">
//                 <div className="flex-none">{contact.icon}</div>
//                 <div>
//                   <h3 className="text-lg font-semibold text-white">
//                     {contact.title}
//                   </h3>
//                   <p className="text-xs text-gray-400">{contact.description}</p>
//                 </div>
//               </div>
//               <p className="mt-3 text-sm text-gray-300 truncate group-hover:text-[#00E0C6] transition-colors">
//                 {contact.value}
//               </p>
//               <span className="block h-[1px] bg-gradient-to-r from-transparent via-[#00E0C6] to-transparent mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
//             </a>
//           ))}
//         </div>
//         <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
//           <span>📍 Based in India</span>
//           <span className="text-gray-500">•</span>
//           <span>🌱 Open to learning & internships</span>
//           <span className="text-gray-500">•</span>
//           <span>🚀 Building with MERN stack</span>
//         </div>
//       </div>
//     </section>
//   )
// }
// export default Contact













import React from 'react'
import Email from '../assets/icons8-gmail.svg'
import LinkedIn from '../assets/LinkedIn.svg'
import GitHub from '../assets/icons8-github-48.png'

const Contact = () => {
  const contactLinks = [
    {
      id: 1,
      href: 'mailto:mukeshkumarmk2208@gmail.com',
      icon: <img src={Email} className="w-8 h-8" alt="Email" />,
      title: 'Email',
      value: 'mukeshkumarmk2208@gmail.com',
      description: 'Get a response within 24 hours'
    },
    {
      id: 2,
      href: 'https://www.linkedin.com/in/mukeshkumar-p-143815368?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      icon: <img src={LinkedIn} className="w-8 h-8" alt="LinkedIn" />,
      title: 'LinkedIn',
      value: 'linkedin.com/in/mukesh-kumar',
      description: 'Connect professionally'
    },
    {
      id: 3,
      href: 'https://github.com/Mukeshkumar-Aug-22',
      icon: <img src={GitHub} className="w-8 h-8" alt="GitHub" />,
      title: 'GitHub',
      value: 'github.com/Mukeshkumar-Aug-22',
      description: 'See my code and contributions'
    }
  ]

  return (
    <section
      id="contact"
      className="relative bg-primary text-white px-4 sm:px-6 lg:px-10 py-12 border-y border-gray-300/30 overflow-hidden"
    >
      <div className="relative max-w-5xl mx-auto text-center space-y-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Let's Build Something <br />
            <span className="bg-gradient-to-r from-[#00E0C6] to-[#007F79] bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mt-2 text-sm leading-relaxed">
            Open to internships, collaborations, or just a quick chat about tech.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {contactLinks.map((contact) => (
            <a
              key={contact.id}
              href={contact.href}
              target={contact.href.startsWith('https') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="group bg-white/5 border border-white/10 p-4 text-left rounded-xl hover:bg-white/10 hover:border-[#00E0C6]/30 transition-all duration-300 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex-none">{contact.icon}</div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {contact.title}
                  </h3>
                  <p className="text-[10px] text-gray-400">{contact.description}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-gray-300 truncate group-hover:text-[#00E0C6] transition-colors">
                {contact.value}
              </p>
              <span className="block h-[1px] bg-gradient-to-r from-transparent via-[#00E0C6] to-transparent mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs text-gray-300">
          <span>📍 Based in India</span>
          <span className="text-gray-500">•</span>
          <span>🌱 Open to learning & internships</span>
          <span className="text-gray-500">•</span>
          <span>🚀 Building with MERN stack</span>
        </div>
      </div>
    </section>
  )
}

export default Contact