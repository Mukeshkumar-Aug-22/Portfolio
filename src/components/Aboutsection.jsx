import React from 'react'
import Htmlicon from '../assets/HTML5.svg'
import JavaScripticon from '../assets/JavaScript.svg'
import Reacticon from '../assets/React.svg'
import Reduxicon from '../assets/Redux.svg'
import Tailwindicon from '../assets/Tailwind CSS.svg'
import GitHubCodespacesicon from '../assets/GitHub Codespaces.svg'
import Node from '../assets/Node.js.svg'
import Express from '../assets/Express.svg'
import MongoDB from '../assets/MongoDB.svg'

const Aboutsection = () => {
  const Skills = [
    {
      id: 1,
      name: "React",
      icon: <img src={Reacticon} className="w-10 h-10" alt="React" />,
      short: "Built 3 full-stack apps with modern React patterns",
      benefits: [
        "Designed reusable component library used across 3 projects",
        "Implemented state management with Redux Toolkit & Context API",
        "Optimized rendering with memo, useCallback, and lazy loading"
      ]
    },
    {
      id: 2,
      name: "Node.js & Express",
      icon: (
        <div className="flex gap-1">
          <img src={Node} className="w-9 h-9" alt="Node.js" />
          <img src={Express} className="w-9 h-9" alt="Express" />
        </div>
      ),
      short: "Scalable REST APIs with 50+ requests per minute",
      benefits: [
        "Built REST APIs with JWT authentication and role-based access",
        "Implemented real-time features using Socket.io",
        "Optimized API response times to under 100ms"
      ]
    },
    {
      id: 3,
      name: "MongoDB",
      icon: <img src={MongoDB} className="w-10 h-10" alt="MongoDB" />,
      short: "Designed schemas for 10+ collections",
      benefits: [
        "Designed efficient schemas with proper indexing",
        "Implemented aggregation pipelines for complex queries",
        "Used Mongoose ODM with validation and middleware"
      ]
    },
    {
      id: 4,
      name: "JavaScript & ES6+",
      icon: <img src={JavaScripticon} className="w-10 h-10" alt="JavaScript" />,
      short: "Modern JavaScript across frontend and backend",
      benefits: [
        "Proficient in async/await, promises, and event loop",
        "Used ES6+ features across all projects",
        "Experience with both client-side and server-side JS"
      ]
    },
    {
      id: 5,
      name: "Tailwind CSS",
      icon: <img src={Tailwindicon} className="w-10 h-10" alt="Tailwind CSS" />,
      short: "Pixel-perfect responsive UIs in hours, not days",
      benefits: [
        "Built fully responsive layouts for all screen sizes",
        "Used custom configurations and utility-first approach",
        "Created consistent design systems across projects"
      ]
    },
    {
      id: 6,
      name: "Git & GitHub",
      icon: <img src={GitHubCodespacesicon} className="w-10 h-10" alt="GitHub" />,
      short: "Clean commit history and collaborative workflows",
      benefits: [
        "Used feature branches and pull requests",
        "Maintained clean commit history with conventional commits",
        "Deployed projects using Vercel, Netlify, and Railway"
      ]
    }
  ]

  return (
    <section
      id="about"
      aria-labelledby="skills-heading"
      className="bg-primary py-20 text-[#E8F0FF] border-t border-gray-300/30"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#00E0C6]">
              Tech Stack & Skills
            </h2>
            <p className="text-[#A5B3C7] mt-2 max-w-xl">
              Tools and technologies I've used to build real-world applications
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-[#00E0C6]/10 border border-[#00E0C6]/20 rounded-full text-xs text-[#00E0C6]">
              3 Projects Built
            </span>
            <span className="px-3 py-1 bg-[#00E0C6]/10 border border-[#00E0C6]/20 rounded-full text-xs text-[#00E0C6]">
              Full Stack
            </span>
            <span className="px-3 py-1 bg-[#00E0C6]/10 border border-[#00E0C6]/20 rounded-full text-xs text-[#00E0C6]">
              MERN
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Skills.map((skill) => (
            <article
              key={skill.id}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-10 hover:shadow-[0_0_25px_rgba(0,224,198,0.15)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="flex-none rounded-lg p-2 bg-white/10 group-hover:bg-[rgba(0,224,198,0.1)] transition-colors">
                  {skill.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold leading-tight text-white">
                    {skill.name}
                  </h3>
                  <p className="text-base  text-[#00E0C6] mt-1">{skill.short}</p>
                </div>
              </div>

              <ul className="flex flex-col mt-4 gap-2">
                {skill.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#00E0C6]/80 flex-shrink-0" />
                    <p className="text-base text-[#E8F0FF]/80">{benefit}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Aboutsection