import { useState, useRef, useEffect } from 'react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [hoveredProject, setHoveredProject] = useState(null)
  const [matrixStream, setMatrixStream] = useState([])
  const hologramRefs = useRef([])

  const projects = [
    {
      id: 1,
      title: "EcoMart E-Commerce",
      subtitle: "// Full-Stack React E-Commerce Platform",
      description: "Modern e-commerce platform for sustainable products with complete shopping experience",
      longDescription: "A comprehensive e-commerce web application built with React and Node.js featuring user authentication, product catalog, shopping cart, payment integration with Stripe, order management, and admin dashboard for inventory management.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe API", "Socket.io"],
      icon: "🛒",
      codeMatrix: ["01010010", "01000101", "01000001", "01000011", "01010100"],
      liveDemo: "https://ecomart-demo.netlify.app",
      sourceCode: "https://github.com/ritesh/ecomart-platform",
      status: "LIVE_DEPLOYED",
      glitchLevel: 0.9,
      features: [
        "🔐 User authentication & authorization",
        "🛍️ Product catalog with search & filters",
        "🛒 Shopping cart & checkout system", 
        "💳 Stripe payment integration",
        "📊 Admin dashboard for inventory",
        "� Fully responsive design"
      ],
      metrics: {
        users: "500+",
        uptime: "99.8%",
        performance: "95",
        mobile_score: "98"
      }
    },
    {
      id: 2,
      title: "TaskFlow Pro",
      subtitle: "// React Task Management Application",
      description: "Collaborative task management system with real-time updates and team features",
      longDescription: "A modern task management application built with React and Firebase featuring real-time collaboration, drag-and-drop task organization, team workspaces, deadline tracking, and progress visualization with charts.",
      technologies: ["React.js", "Firebase", "Material-UI", "Socket.io", "Chart.js", "Context API"],
      icon: "📋",
      codeMatrix: ["01010100", "01000001", "01010011", "01001011"],
      liveDemo: "https://taskflow-pro.vercel.app",
      sourceCode: "https://github.com/ritesh/taskflow-pro",
      status: "LIVE_ACTIVE",
      glitchLevel: 0.7,
      features: [
        "✅ Drag & drop task organization",
        "� Real-time team collaboration",
        "👥 Team workspaces & permissions",
        "📊 Progress tracking & analytics",
        "⚡ Deadline notifications & reminders",
        "🎯 Goal setting & milestone tracking"
      ],
      metrics: {
        tasks_managed: "5000+",
        active_users: "150",
        team_workspaces: "25",
        completion_rate: "94%"
      }
    },
    {
      id: 3,
      title: "WeatherWise App",
      subtitle: "// React Native Weather Application",
      description: "Cross-platform weather app with location-based forecasts and interactive maps",
      longDescription: "A comprehensive weather application built with React Native featuring real-time weather data, 7-day forecasts, location-based weather alerts, interactive radar maps, and weather widgets with beautiful UI animations.",
      technologies: ["React Native", "Weather API", "Google Maps API", "Expo", "AsyncStorage", "Geolocation"],
      icon: "🌤️",
      codeMatrix: ["01010111", "01000101", "01000001", "01010100", "01001000", "01000101", "01010010"],
      liveDemo: "https://weatherwise-app.expo.dev",
      sourceCode: "https://github.com/ritesh/weatherwise-app",
      status: "APP_STORE_READY",
      glitchLevel: 0.6,
      features: [
        "🌡️ Real-time weather data & forecasts",
        "📍 Location-based weather alerts", 
        "🗺️ Interactive radar & satellite maps",
        "📊 Weather trends & historical data",
        "🔍 City search with autocomplete",
        "⚡ Offline data caching"
      ],
      metrics: {
        downloads: "1000+",
        cities_supported: "50k+",
        accuracy: "95%",
        response_time: "<2s"
      }
    },
    {
      id: 4,
      title: "CodeShare Platform",
      subtitle: "// Real-time Code Collaboration Tool",
      description: "Live code sharing platform for developers with syntax highlighting and collaboration",
      longDescription: "A real-time code collaboration platform built with Socket.io and Monaco Editor enabling developers to share code snippets, collaborate on projects, review code together, and provide instant feedback with live cursors.",
      technologies: ["React.js", "Socket.io", "Monaco Editor", "Node.js", "Firebase", "Prism.js"],
      icon: "👨‍💻",
      codeMatrix: ["01000011", "01001111", "01000100", "01000101"],
      liveDemo: "https://codeshare-platform.vercel.app",
      sourceCode: "https://github.com/ritesh/codeshare-platform",
      status: "LIVE_DEPLOYED",
      glitchLevel: 0.8,
      features: [
        "🤝 Real-time collaborative editing",
        "💭 Live cursor tracking & chat",
        "🧠 Syntax highlighting for 20+ languages",
        "🔮 Code sharing via unique links",
        "⚡ Instant feedback & comments",
        "🌟 Code version history"
      ],
      metrics: {
        active_sessions: "200+",
        code_snippets: "1500+",
        languages_supported: "25",
        collaboration_score: "96%"
      }
    }
  ]


  // Holographic animation for each project
  useEffect(() => {
    projects.forEach((project, index) => {
      const canvas = hologramRefs.current[index]
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      canvas.width = 300
      canvas.height = 200

      let animationId
      let time = 0

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        // Holographic grid
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 + Math.sin(time * 0.05) * 0.2})`
        ctx.lineWidth = 1
        
        for (let i = 0; i < 10; i++) {
          for (let j = 0; j < 6; j++) {
            const x = i * 30 + Math.sin(time * 0.1 + i) * 5
            const y = j * 30 + Math.cos(time * 0.08 + j) * 3
            
            ctx.beginPath()
            ctx.rect(x, y, 25, 25)
            ctx.stroke()
          }
        }

        // Floating data points
        for (let i = 0; i < 15; i++) {
          const x = 50 + (i * 20) + Math.sin(time * 0.1 + i) * 10
          const y = 50 + Math.sin(time * 0.05 + i * 0.5) * 100
          
          ctx.fillStyle = `rgba(${i % 2 === 0 ? '0, 255, 255' : '255, 0, 255'}, ${Math.sin(time * 0.1 + i) * 0.5 + 0.5})`
          ctx.fillRect(x, y, 3, 3)
        }

        time++
        animationId = requestAnimationFrame(animate)
      }

      animate()

      return () => {
        if (animationId) cancelAnimationFrame(animationId)
      }
    })
  }, [projects])

  return (
    <>
      <style jsx>{`
        @keyframes matrix-rain {
          0% { transform: translateY(-100vh); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        
        @keyframes hologram-flicker {
          0%, 100% { opacity: 0.8; filter: brightness(1); }
          50% { opacity: 1; filter: brightness(1.2); }
        }
      `}</style>

      <section id="projects" className="min-h-screen py-20 relative overflow-hidden">
        {/* Matrix Rain Background */}
        <div className="absolute inset-0 pointer-events-none">
          {matrixStream.map(char => (
            <div
              key={char.id}
              className="absolute text-green-400 text-sm font-mono"
              style={{
                left: `${char.x}%`,
                top: `${char.y}%`,
                opacity: char.opacity,
                animation: 'matrix-rain 3s linear infinite'
              }}
            >
              {char.char}
            </div>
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
                <span className="text-black font-bold ml-4">PROJECT_MATRIX.exe</span>
              </div>
              <div className="terminal-content">
                <div className="text-green-400 font-mono">
                  <div>$ ls -la ./projects/reality_breaking/</div>
                  <div className="ml-4 text-cyan-400">Scanning interdimensional repositories...</div>
                  <div className="ml-4">Found {projects.length} reality-altering projects</div>
                  <div className="ml-4 text-purple-400">Status: All systems operational in multiverse</div>
                </div>
              </div>
            </div>

            <h2 className="data-glitch text-4xl font-bold text-cyan-400 mb-4" data-text="MY PROJECTS">
              MY PROJECTS
            </h2>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="holo-card group cursor-pointer relative overflow-hidden"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project)}
              >
                {/* Holographic Canvas Background */}
                <canvas
                  ref={el => hologramRefs.current[index] = el}
                  className="absolute inset-0 w-full h-full opacity-20"
                  style={{ filter: 'blur(1px)' }}
                />

                {/* Project Content */}
                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <span className="text-4xl">{project.hologram}</span>
                        <div className="text-xs text-green-400 font-mono bg-black bg-opacity-50 px-2 py-1 rounded">
                          {project.status}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-cyan-400 font-mono mb-1">
                        {project.title}
                      </h3>
                      <p className="text-purple-400 text-sm font-mono mb-2">
                        {project.subtitle}
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <div className="text-xs text-green-400 font-mono mb-2">TECH_STACK:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-cyan-400 bg-opacity-10 text-cyan-400 border border-cyan-400 border-opacity-30 rounded font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs text-gray-400 font-mono">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="mb-6">
                    <div className="text-xs text-green-400 font-mono mb-2">METRICS:</div>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-gray-400">{key.replace('_', ' ')}:</span>
                          <span className="text-cyan-400 font-mono">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 holo-card px-4 py-2 text-center text-cyan-400 border border-cyan-400 bg-transparent hover:bg-cyan-400 hover:text-black transition-all duration-300 text-sm font-mono"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ./execute_demo.sh
                    </a>
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 holo-card px-4 py-2 text-center text-purple-400 border border-purple-400 bg-transparent hover:bg-purple-400 hover:text-black transition-all duration-300 text-sm font-mono"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ./view_source.exe
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
            <div className="terminal-window max-w-4xl w-full max-h-[90vh] overflow-auto">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                <span className="text-black font-bold ml-4">{selectedProject.title}</span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto text-black hover:text-red-600 font-bold"
                >
                  ✕
                </button>
              </div>
              
              <div className="terminal-content">
                <div className="space-y-6">
                  {/* Project Header */}
                  <div className="text-center">
                    <div className="text-6xl mb-4">{selectedProject.hologram}</div>
                    <h3 className="text-2xl font-bold text-cyan-400 font-mono mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-purple-400 font-mono mb-4">
                      {selectedProject.subtitle}
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-lg font-bold text-green-400 font-mono mb-4">FEATURES:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2 text-sm">
                          <span className="text-cyan-400">▶</span>
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-bold text-green-400 font-mono mb-4">TECH_STACK:</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-cyan-400 bg-opacity-10 text-cyan-400 border border-cyan-400 border-opacity-30 rounded font-mono text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 holo-card px-6 py-3 text-center text-cyan-400 border-2 border-cyan-400 bg-transparent hover:bg-cyan-400 hover:text-black transition-all duration-300 font-mono"
                    >
                      ./launch_in_multiverse.sh
                    </a>
                    <a
                      href={selectedProject.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 holo-card px-6 py-3 text-center text-purple-400 border-2 border-purple-400 bg-transparent hover:bg-purple-400 hover:text-black transition-all duration-300 font-mono"
                    >
                      ./access_source_code.exe
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  )
}

export default Projects
