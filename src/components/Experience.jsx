import { useState, useEffect, useRef } from 'react'

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(0)
  const [timelineProgress, setTimelineProgress] = useState(0)
  const timelineRef = useRef(null)

  const experiences = [
    {
      id: 0,
      title: "Software Development Engineer (Level 1)",
      company: "Engineering Information Technology - University of Maryland",
      period: "Mar 2025 – Present",
      location: "College Park, MD",
      type: "PART_TIME",
      description: [
        "◉ Architected Pinpoint, an API-first platform used across UMD to manage equipment access, training, and lab administration, enabling real-time usage tracking across 25+ campus makerspaces",
        "◉ Implemented responsive web and backend systems powering equipment tracking, Canvas Badge integration, and real-time analytics for makerspaces across UMD",
        "◉ Integrated RESTful APIs with UMD CAS authentication for makerspace hardware, streamlining user certification and access workflows in an agile team"
      ],
      technologies: ["JavaScript", "RESTful APIs", "CAS Authentication", "Canvas Integration", "Real-time Analytics", "Agile Development"],
      achievements: [
        "Built platform serving 25+ campus makerspaces",
        "Implemented real-time usage tracking system",
        "Integrated Canvas Badge certification system",
        "Streamlined user certification workflows"
      ],
      icon: "💼",
      status: "CURRENTLY_ACTIVE"
    },
    {
      id: 1,
      title: "Internal Developer",
      company: "AI/ML Club",
      period: "Dec 2024 – Present",
      location: "College Park, MD",
      type: "PART_TIME",
      description: [
        "◉ Designed an AI-powered resume screening tool using Python and NLP libraries, reducing recruitment review time by 40% and automating the processing of 100+ applications",
        "◉ Built and deployed a responsive club website using Next.js and React, increasing member signups and enabling live attendance monitoring"
      ],
      technologies: ["Python", "NLP", "Next.js", "React", "AI/ML"],
      achievements: [
        "Reduced recruitment review time by 40%",
        "Automated processing of 100+ applications",
        "Increased member signups through website",
        "Implemented live attendance monitoring system"
      ],
      icon: "🤖",
      status: "CURRENTLY_ACTIVE"
    },
    {
      id: 2,
      title: "Undergraduate Researcher",
      company: "FIRE Climate Computing Lab",
      period: "Jan 2024 - Dec 2024",
      location: "College Park, MD",
      type: "RESEARCH",
      description: [
        "◉ Engineered simulations of Hurricane Ida using the WRF model and Python to analyze SST impacts, processing meteorological datasets spanning 1,600 x 1,600 km with 4 km grid spacing",
        "◉ Developed data processing pipelines using Python and NetCDF operators with NCEP/NCAR Reanalysis datasets to compute and visualize time-averaged difference fields across atmospheric variables",
        "◉ Leveraged high-performance computing systems (NCAR Derecho) to run parallel simulations analyzing Ida's behavior under varying sea surface temperature conditions"
      ],
      technologies: ["Python", "WRF Model", "NetCDF", "High-Performance Computing", "NCAR Derecho", "Data Visualization"],
      achievements: [
        "Processed meteorological datasets spanning 1,600 x 1,600 km",
        "Developed data processing pipelines for atmospheric analysis",
        "Ran parallel simulations on HPC systems",
        "Analyzed hurricane behavior under varying SST conditions"
      ],
      icon: "🌪️",
      status: "SUCCESSFULLY_COMPLETED"
    }
  ]

  // Timeline progress animation
  useEffect(() => {
    const handleScroll = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect()
        const elementTop = rect.top
        const elementHeight = rect.height
        const windowHeight = window.innerHeight
        
        const progress = Math.min(
          Math.max((windowHeight - elementTop) / (windowHeight + elementHeight), 0),
          1
        )
        
        setTimelineProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <style jsx>{`
        @keyframes neural-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        
        @keyframes data-flow {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes hologram-glow {
          0%, 100% { text-shadow: 0 0 10px currentColor; }
          50% { text-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
        }
      `}</style>

      <section id="experience" className="min-h-screen py-20 relative overflow-hidden">
        {/* Neural Network Background */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `neural-pulse ${2 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="terminal-window mb-8 max-w-2xl mx-auto">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                                <span className="text-black font-bold ml-4">EXPERIENCE_TIMELINE.json</span>
              </div>
              <div className="terminal-content">
                <div className="text-green-400 font-mono">
                  <div>$ cat ./career/timeline.json | jq '.experiences'</div>
                  <div className="ml-4 text-cyan-400">Loading professional work history...</div>
                  <div className="ml-4">Found {experiences.length} professional experiences</div>
                  <div className="ml-4 text-purple-400">Status: Ready for SWE internship</div>
                </div>
              </div>
            </div>

            <h2 className="data-glitch text-4xl font-bold text-cyan-400 mb-4" data-text="EXPERIENCE">
              EXPERIENCE
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative" ref={timelineRef}>
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 opacity-30">
              <div 
                className="w-full bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 transition-all duration-1000"
                style={{ height: `${timelineProgress * 100}%` }}
              />
            </div>

            {/* Experience Cards */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`relative pl-20 transition-all duration-500 ${
                    activeExperience === index ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                  onMouseEnter={() => setActiveExperience(index)}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-6 w-6 h-6 bg-black border-4 border-cyan-400 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  </div>

                  {/* Experience Card */}
                  <div className="holo-card group">
                    <div className="p-8">
                      {/* Header */}
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-2">
                            <span className="text-4xl" style={{ animation: 'hologram-glow 2s ease-in-out infinite' }}>
                              {exp.hologram}
                            </span>
                            <div className="text-xs text-green-400 font-mono bg-black bg-opacity-50 px-2 py-1 rounded">
                              {exp.status}
                            </div>
                          </div>
                          <h3 className="text-2xl font-bold text-cyan-400 font-mono mb-2">
                            {exp.title}
                          </h3>
                          <div className="space-y-1 text-sm">
                            <div className="text-purple-400 font-mono">
                              {exp.company}
                            </div>
                            <div className="text-gray-400 font-mono">
                              {exp.period}
                            </div>
                            <div className="text-orange-400 font-mono">
                              {exp.location}
                            </div>
                            <div className="text-yellow-400 font-mono text-xs bg-yellow-400 bg-opacity-10 px-2 py-1 rounded inline-block">
                              {exp.type}
                            </div>
                          </div>
                        </div>

                        {/* Matrix Code Display */}
                        <div className="mt-4 lg:mt-0 lg:ml-8">
                          <div className="terminal-window">
                            <div className="terminal-content text-xs">
                              <div className="text-green-400 font-mono opacity-70">
                                {exp.matrixCode}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Description */}
                        <div>
                          <h4 className="text-sm font-bold text-green-400 font-mono mb-4">RESPONSIBILITIES:</h4>
                          <ul className="space-y-2">
                            {exp.description.map((item, i) => (
                              <li key={i} className="text-gray-300 text-sm leading-relaxed font-mono">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Achievements & Metrics */}
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-sm font-bold text-green-400 font-mono mb-4">ACHIEVEMENTS:</h4>
                            <ul className="space-y-2">
                              {exp.achievements.map((achievement, i) => (
                                <li key={i} className="text-cyan-400 text-sm font-mono flex items-start">
                                  <span className="text-purple-400 mr-2">▶</span>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {exp.metrics && (
                            <div>
                              <h4 className="text-sm font-bold text-green-400 font-mono mb-4">METRICS:</h4>
                              <div className="grid grid-cols-1 gap-2">
                                {Object.entries(exp.metrics).map(([key, value]) => (
                                  <div key={key} className="flex justify-between text-xs">
                                    <span className="text-gray-400">{key}:</span>
                                    <span className="text-cyan-400 font-mono">{value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Data Flow Animation */}
                      {activeExperience === index && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black bg-opacity-50 overflow-hidden">
                          <div 
                            className="h-full w-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                            style={{ animation: 'data-flow 2s linear infinite' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Experience
