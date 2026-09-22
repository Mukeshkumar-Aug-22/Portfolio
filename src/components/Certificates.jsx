import React from 'react'
import { motion } from 'framer-motion'

const certificates = [
  {
    id: 1,
    title: 'JavaScript',
    issuer: 'Value Added Course',
    date: 'Completed',
    description: [
      'Mastered core concepts including ES6+, asynchronous programming, DOM manipulation, and event handling.',
      'Built dynamic, interactive web applications using modern JavaScript frameworks and best practices.'
    ],
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    id: 2,
    title: 'Graphics & Animation',
    issuer: 'Value Added Course',
    date: 'Completed',
    description: [
      'Developed strong skills in visual communication, UI/UX principles, typography, and color theory.',
      'Proficient in industry-standard design software to create compelling digital assets and layouts.'
    ],
    icon: 'https://cdn-icons-png.flaticon.com/512/2916/2916027.png', 
  },
  {
    id: 3,
    title: 'HTML',
    issuer: 'Value Added Course',
    date: 'Completed',
    description: [
      'Built a strong foundation in semantic HTML5, accessibility standards, and proper document structuring.',
      'Learned to structure modern, responsive web pages efficiently for real-world applications.'
    ],
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  }
]

const CertificateCard = ({ certificate, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
    className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:shadow-[0_0_25px_rgba(0,224,198,0.15)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
  >
    {/* Semi-circular right border color effect */}
    <div className="absolute top-0 right-0 w-16 h-16 bg-[#00E0C6]/10 rounded-bl-full border-b border-l border-[#00E0C6]/20 group-hover:bg-[#00E0C6]/20 transition-all duration-300" />

    <div className="flex items-start gap-3 relative z-10">
      <div className="flex-none rounded-lg p-1.5 bg-white/10 group-hover:bg-[rgba(0,224,198,0.1)] transition-colors">
        <img src={certificate.icon} alt={certificate.title} className="w-9 h-9 object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold leading-tight text-white">
          {certificate.title}
        </h3>
        <p className="text-[11px] text-[#00E0C6] mt-0.5 leading-tight">{certificate.issuer}</p>
      </div>
    </div>

    {/* Bullet point list matching your Project section */}
    <ul className="flex flex-col mt-2 gap-1 relative z-10">
      {certificate.description.map((point, i) => (
        <li key={i} className="flex items-start gap-1.5">
          <span className="mt-1.5 inline-block w-1 h-1 rounded-full bg-[#00E0C6]/80 flex-shrink-0" />
          <p className="text-[11px] text-[#E8F0FF]/80 leading-relaxed">{point}</p>
        </li>
      ))}
    </ul>

    {/* Footer / Badge Section */}
    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 relative z-10">
      <span className="flex items-center gap-1.5 text-[10px] text-[#A5B3C7]">
        <svg className="w-3.5 h-3.5 text-[#00E0C6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {certificate.date}
      </span>
      
      <span className="px-2.5 py-0.5 bg-[#00E0C6]/10 text-[#00E0C6] text-[9px] font-semibold rounded-full border border-[#00E0C6]/20">
        Certified
      </span>
    </div>
  </motion.article>
)

const Certificates = () => {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="bg-secondary py-12 text-[#E8F0FF] border-y border-gray-300/30"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Certifications I've Earned
            </h2>
            <p className="text-[#A5B3C7] mt-1 max-w-xl text-sm">
              Value-added courses completed to enhance my technical and creative skills
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {certificates.map((certificate, index) => (
            <CertificateCard key={certificate.id} certificate={certificate} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates