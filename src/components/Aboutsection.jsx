import React from 'react'
import Htmlicon from '../assets/HTML5.svg'
import JavaScripticon from '../assets/JavaScript.svg'
import Reacticon from '../assets/React.svg'
import Reduxicon from '../assets/Redux.svg'
import Tailwindicon from '../assets/Tailwind CSS.svg'
import GitHubCodespacesicon from '../assets/GitHub Codespaces.svg'

const Aboutsection = () => {

    const Skills = [
        {
            id: 1,
            name: "HTML",
            icon: <img src={Htmlicon} alt="HTML CSS" className='w-12 h-12' />,
            short: "Foundation for modern web design",
            benefits: [
                "Enables structured content and responsive styling",
                "Lightweight and fast to load",
                "Essential for all front-end development",
],
 
        },
        {
            id:2,
            name: "JavaScript",
            icon: <img src={JavaScripticon} className='w-12 h-12'/>,
            short: "Core language for dynamic web UIs",
            benefits: [
                "Fast runtime in modern browsers",
                "Large ecosystem & tooling",
                "Works with all front-end frameworks",
            ],
        },
        {
            id:3,
            name: "React",
            icon: <img src={Reacticon} className='w-12 h-12'/>,
            short: "Component-driven UI library",
            benefits: [
                "Reusable components for scale",
                "Rich ecosystem (hooks, router, state libs)",
                "Great for maintainable UIs",
            ],
        },
        {
            id: 4,
            name: "Redux",
            icon: <img src={Reduxicon} className='w-12 h-12'/>,
            short: "Predictable state management",
            benefits: [
                "Centralizes application state",
                "Easier debugging & dev tools",
                "Works well with async flows",
            ],

        },
        {
            id: 5,
            name: "Tailwind",
            icon: <img src={Tailwindicon} className='w-12 h-12'/>,
            short: "Utility-first CSS framework for rapid UI development",
            benefits: [
                "Speeds up styling with prebuilt utility classes",
                "Responsive design made simple",
                "Highly customizable with modern design standards",
            ],
        },
        {
            id: 6,
            name: "Git and GitHub",
            icon: <img src={GitHubCodespacesicon} className='w-12 h-12'/>,
            short: "Essential tools for coding and version control",
            benefits: [
                "Streamlines development with built-in Git integration",
                "Tracks and manages code changes efficiently",
                "Enhances productivity through extensions and debugging tools",
                "Ideal setup for modern front-end and collaborative projects",
            ],
        },
    ];

  return (

  <section
  id="about"
  aria-labelledby="skills-heading"
  className="bg-primary py-16 text-[#E8F0FF] border-t border-gray-300"
>
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-extrabold mb-6 text-[#00E0C6]">
      Key Skills
    </h2>

    <p className="text-[#A5B3C7] mb-8 max-w-2xl">
      Tools and technologies I use frequently — each card highlights what they help me achieve.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {Skills.map((skill) => (
        <article
          key={skill.id}
          className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:shadow-[0_0_25px_rgba(0,224,198,0.15)] transition-all duration-300"
        >
          <div className="flex items-start gap-4">
            <div className="flex-none rounded-lg p-2 bg-white/10 group-hover:bg-[rgba(0,224,198,0.1)] transition-colors">
              {skill.icon}
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-tight text-white">
                {skill.name}
              </h3>
              <p className="text-sm text-[#A5B3C7] py-2">{skill.short}</p>
            </div>
          </div>

          <ul className="flex flex-col mt-4 gap-3">
            {skill.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#00E0C6]/80" />
                <p className="text-sm text-[#E8F0FF]">{benefit}</p>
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

export default Aboutsection;