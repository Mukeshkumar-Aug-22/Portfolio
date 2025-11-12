import React from 'react'

const Aboutme = () => {
    const skills = [
  {
    id: "js",
    name: "JavaScript",
    icon: (
      // Simple JS svg, replace with your optimized SVG if you have one
      <svg viewBox="0 0 128 128" className="w-12 h-12" aria-hidden>
        <rect width="128" height="128" rx="16" fill="#F7DF1E" />
        <text x="64" y="84" fontSize="56" fontWeight="700" textAnchor="middle" fill="#000">JS</text>
      </svg>
    ),
    short: "Core language for dynamic web UIs",
    benefits: [
      "Fast runtime in modern browsers",
      "Large ecosystem & tooling",
      "Works with all front-end frameworks",
    ],
  },
  {
    id: "react",
    name: "React",
    icon: (
      <svg viewBox="0 0 128 128" className="w-12 h-12" aria-hidden>
        <circle cx="64" cy="64" r="10" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="4" fill="none">
          <ellipse cx="64" cy="64" rx="36" ry="14" />
          <ellipse cx="64" cy="64" rx="36" ry="14" transform="rotate(60 64 64)" />
          <ellipse cx="64" cy="64" rx="36" ry="14" transform="rotate(120 64 64)" />
        </g>
      </svg>
    ),
    short: "Component-driven UI library",
    benefits: [
      "Reusable components for scale",
      "Rich ecosystem (hooks, router, state libs)",
      "Great for maintainable UIs",
    ],
  },
  {
    id: "redux",
    name: "Redux",
    icon: (
      <svg viewBox="0 0 128 128" className="w-12 h-12" aria-hidden>
        <rect x="12" y="12" width="104" height="104" rx="14" fill="#764ABC" />
        <text x="64" y="80" fontSize="36" fontWeight="700" textAnchor="middle" fill="#fff">RX</text>
      </svg>
    ),
    short: "Predictable state management",
    benefits: [
      "Centralizes application state",
      "Easier debugging & dev tools",
      "Works well with async flows",
    ],
  },
];

     return (
    <section aria-labelledby="skills-heading" className="py-12 bg-secondary">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="skills-heading" className="text-3xl font-extrabold mb-6 border">
          Key Skills
        </h2>

        <p className="text-gray-500 mb-8 max-w-2xl">
          Tools and technologies I use frequently — each card highlights what they help me achieve.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <article
              key={skill.id}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:shadow-lg focus-within:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex-none rounded-lg p-2 bg-white/6 group-hover:bg-white/10 transition-colors"
                  aria-hidden
                >
                  {skill.icon}
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-tight">
                    <span className="block">{skill.name}</span>
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">{skill.short}</p>
                </div>
              </div>

              {/* benefits list */}
              <ul className="mt-4 flex flex-col gap-2">
                {skill.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 inline-block w-2 h-2 rounded-full bg-accent-400/80" />
                    <p className="text-sm text-gray-300">{b}</p>
                  </li>
                ))}
              </ul>

              {/* optional CTA inside card — keyboard accessible */}
              <div className="mt-5">
                <a
                  href={`#${skill.id}-example`}
                  className="inline-block text-sm font-medium px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-400 hover:bg-white/6 transition"
                >
                  See example
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Aboutme