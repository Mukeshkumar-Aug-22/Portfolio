// import React from 'react'
// import { motion } from 'framer-motion'
// import FlashDeal from '../assets/FlashDeal.png'
// import Ecommerce from '../assets/dress.png'
// import ChatApp from '../assets/ChatApp.png'

// const projects = [
//   {
//     id: 1,
//     title: 'FlashDeal-AI Price Comparison Engine',
//     icon: <img src={FlashDeal} alt="FlashDeal" className="w-12 h-12" />,
//     short: 'AI-Price comparison across 10+ e-commerce platforms with real-time results.',
//     description: [
//       'Aggregates 40+ product listings per search across 10+ platforms with <300ms latency',
//       '95% faster repeat searches through intelligent caching, reducing API costs by 70%',
//       'Real-time price sorting with one-click store redirects for instant savings',
//       '100+ user searches saved to history for improved decision-making',
//     ],
//     tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SerpAPI'],
//     live: 'https://flash-deal-frontend.onrender.com',
//     github: 'https://github.com/Mukeshkumar-Aug-22/Flash'
//   },
//   {
//     id: 2,
//     title: 'Chat App',
//     icon: <img src={ChatApp} alt="Chat App" className="w-12 h-12" />,
//     short: 'Real-time messaging with 50+ daily active users',
//     description: [
//       'JWT authentication with secure session handling — 0 security incidents',
//       'Real-time messaging with Socket.io — <100ms latency for 200+ concurrent users',
//       'Image & file sharing with preview — 95% user satisfaction',
//       'Live online/offline status with profile updates — no page reload'
//     ],
//     tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
//     live: 'https://chat-app-frontend-cpsc.onrender.com/',
//     github: 'https://github.com/Mukeshkumar-Aug-22/MERN-Chat-App'
//   },
//   {
//     id: 3,
//     title: 'E-Commerce Store',
//     icon: <img src={Ecommerce} alt="E-Commerce" className="w-12 h-12" />,
//     short: 'Fully responsive shopping UI with real-time cart',
//     description: [
//       'Dynamic product rendering with 30+ products and related recommendations',
//       'Cart management with real-time price calculation at checkout',
//       'Responsive design across all devices — 100% mobile-friendly',
//       'Built with React.js, JavaScript ES6+, and Tailwind CSS'
//     ],
//     tech: ['React', 'Tailwind CSS', 'JavaScript ES6+', 'Redux'],
//     live: 'https://e-commerce-tau-inky-39.vercel.app/',
//     github: 'https://github.com/Mukeshkumar-Aug-22/E-Commerce'
//   }
// ]

// const ProjectCard = ({ project, index }) => (
//   <motion.article
//     initial={{ opacity: 0, y: 40 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
//     className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:shadow-[0_0_25px_rgba(0,224,198,0.15)] transition-all duration-300 hover:-translate-y-1"
//   >
//     <div className="flex items-start gap-4">
//       <div className="flex-none rounded-lg p-2 bg-white/10 group-hover:bg-[rgba(0,224,198,0.1)] transition-colors">
//         {project.icon}
//       </div>
//       <div className="min-w-0">
//         <h3 className="text-lg font-semibold leading-tight text-white">
//           {project.title}
//         </h3>
//         <p className="text-base text-[#00E0C6] mt-1">{project.short}</p>
//       </div>
//     </div>

//     <ul className="flex flex-col mt-4 gap-2">
//       {project.description.map((point, i) => (
//         <li key={i} className="flex items-start gap-3">
//           <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#00E0C6]/80 flex-shrink-0" />
//           <p className="text-base text-[#E8F0FF]/80">{point}</p>
//         </li>
//       ))}
//     </ul>

//     {/* Tech Stack Badges */}
//     <div className="flex flex-wrap gap-1.5 mt-4">
//       {project.tech.map((tech) => (
//         <span
//           key={tech}
//           className="text-[10px] px-2.5 py-0.5 bg-[#00E0C6]/10 border border-[#00E0C6]/20 text-[#00E0C6] rounded-full"
//         >
//           {tech}
//         </span>
//       ))}
//     </div>

//     {/* Buttons */}
//     <div className="flex flex-wrap gap-3 mt-5">
//       <a
//         href={project.live}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="inline-flex items-center gap-1 text-xs font-medium bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-primary px-4 py-1.5 rounded-full hover:scale-105 transition-all duration-200"
//       >
//         Live Demo →
//       </a>
//       <a
//         href={project.github}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="inline-flex items-center gap-1 text-xs font-medium text-[#00E0C6] border border-[#00E0C6]/30 px-4 py-1.5 rounded-full hover:bg-[#00E0C6]/10 transition-all duration-200"
//       >
//         View Code
//       </a>
//     </div>
//   </motion.article>
// )

// const ProjectSection = () => {
//   return (
//     <section
//       id="project"
//       aria-labelledby="projects-heading"
//       className="bg-secondary py-20 text-[#E8F0FF] border-y border-gray-300/30"
//     >
//       <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-10">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
//           <div>
//             <h2 className="text-3xl md:text-4xl font-extrabold text-[#00E0C6]">
//               Projects I've Built
//             </h2>
//             <p className="text-[#A5B3C7] mt-2 max-w-xl">
//               Real-world applications with measurable outcomes
//             </p>
//           </div>
//           <div className="mt-4 md:mt-0">
//             <a
//               href="https://github.com/Mukeshkumar-Aug-22"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 text-sm text-[#00E0C6] hover:gap-4 transition-all"
//             >
//               View all on GitHub →
//             </a>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
//           {projects.map((project, index) => (
//             <ProjectCard key={project.id} project={project} index={index} />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default ProjectSection












import React from 'react'
import { motion } from 'framer-motion'
import FlashDeal from '../assets/FlashDeal.png'
import Ecommerce from '../assets/dress.png'
import ChatApp from '../assets/ChatApp.png'

const projects = [
  {
    id: 1,
    title: 'FlashDeal-AI Price Comparison Engine',
    icon: <img src={FlashDeal} alt="FlashDeal" className="w-9 h-9" />,
    short: 'AI-Price comparison across 10+ e-commerce platforms with real-time results.',
    description: [
      'Aggregates 40+ product listings per search across 10+ platforms with <300ms latency',
      'Integrated Google Gemini API to generate AI-assisted product summaries and recommendations, helping users quickly understand and compare products.',
      'Built an AI Shopping Assistant with custom prompt engineering for queries like “Best phone under ₹30,000.”',
      '95% faster repeat searches through intelligent caching, reducing API costs by 70%',
      '100+ user searches saved to history for improved decision-making',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'SerpAPI', 'Google Gemini API'],
    live: 'https://flash-deal-frontend.onrender.com',
    github: 'https://github.com/Mukeshkumar-Aug-22/Flash'
  },
  {
    id: 2,
    title: 'Chat App',
    icon: <img src={ChatApp} alt="Chat App" className="w-9 h-9" />,
    short: 'Real-time messaging with 50+ daily active users',
    description: [
      'Implemented JWT authentication with secure session handling for protected user sessions.',
      'Engineered real-time messaging with Socket.io, achieving <100ms latency for 200+ concurrent users.',
      'Built image/file sharing with instant previews for seamless media communication.',
      'Implemented live online/offline status and profile updates using real-time events without page reloads.'
    ],
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
    live: 'https://chat-app-frontend-cpsc.onrender.com/',
    github: 'https://github.com/Mukeshkumar-Aug-22/MERN-Chat-App'
  },
  {
    id: 3,
    title: 'E-Commerce Store',
    icon: <img src={Ecommerce} alt="E-Commerce" className="w-9 h-9" />,
    short: 'Fully responsive shopping UI with real-time cart',
    description: [
      'Engineered dynamic product rendering across 30+ products with related-product recommendations.',
      'Real-time cart management with automatic quantity updates and dynamic checkout price calculations.',
      'Responsive shopping experience optimized across desktop, tablet, and mobile with 100% mobile-friendly layouts.',
      'Built reusable React components using JavaScript ES6+ and Tailwind CSS, improving UI consistency and maintainability.'
    ],
    tech: ['React', 'Tailwind CSS', 'JavaScript ES6+', 'Redux'],
    live: 'https://e-commerce-tau-inky-39.vercel.app/',
    github: 'https://github.com/Mukeshkumar-Aug-22/E-Commerce'
  }
]

const ProjectCard = ({ project, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
    className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:shadow-[0_0_25px_rgba(0,224,198,0.15)] transition-all duration-300 hover:-translate-y-1"
  >
    <div className="flex items-start gap-3">
      <div className="flex-none rounded-lg p-1.5 bg-white/10 group-hover:bg-[rgba(0,224,198,0.1)] transition-colors">
        {project.icon}
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold leading-tight text-white">
          {project.title}
        </h3>
        <p className="text-[11px] text-[#00E0C6] mt-0.5 leading-tight">{project.short}</p>
      </div>
    </div>

    <ul className="flex flex-col mt-2 gap-1">
      {project.description.map((point, i) => (
        <li key={i} className="flex items-start gap-1.5">
          <span className="mt-1.5 inline-block w-1 h-1 rounded-full bg-[#00E0C6]/80 flex-shrink-0" />
          <p className="text-[11px] text-[#E8F0FF]/80 leading-relaxed">{point}</p>
        </li>
      ))}
    </ul>

    {/* Tech Stack Badges */}
    <div className="flex flex-wrap gap-1 mt-2.5">
      {project.tech.map((tech) => (
        <span
          key={tech}
          className="text-[9px] px-2 py-0.5 bg-[#00E0C6]/10 border border-[#00E0C6]/20 text-[#00E0C6] rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>

    {/* Buttons */}
    <div className="flex flex-wrap gap-2 mt-3">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[10px] font-medium bg-gradient-to-r from-[#00E0C6] to-[#007F79] text-primary px-3 py-1 rounded-full hover:scale-105 transition-all duration-200"
      >
        Live Demo →
      </a>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#00E0C6] border border-[#00E0C6]/30 px-3 py-1 rounded-full hover:bg-[#00E0C6]/10 transition-all duration-200"
      >
        View Code
      </a>
    </div>
  </motion.article>
)

const ProjectSection = () => {
  return (
    <section
      id="project"
      aria-labelledby="projects-heading"
      className="bg-secondary py-12 text-[#E8F0FF] border-y border-gray-300/30"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#00E0C6]">
              Projects I've Built
            </h2>
            <p className="text-[#A5B3C7] mt-1 max-w-xl text-sm">
              Real-world applications with measurable outcomes
            </p>
          </div>
          <div className="mt-2 md:mt-0">
            <a
              href="https://github.com/Mukeshkumar-Aug-22"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#00E0C6] hover:gap-4 transition-all"
            >
              View all on GitHub →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection