import { useState, useEffect, useRef } from 'react'

const About = () => {
  const [activeSkill, setActiveSkill] = useState(0)
  const [skillProgress, setSkillProgress] = useState(0)
  const canvasRef = useRef(null)

  // Technical skills for software engineering
  const technicalSkills = [
    { 
      name: 'Java', 
      level: 85, 
      category: 'Languages'
    },
    { 
      name: 'Python', 
      level: 88, 
      category: 'Languages'
    },
    { 
      name: 'JavaScript', 
      level: 90, 
      category: 'Languages'
    },
    { 
      name: 'C', 
      level: 80, 
      category: 'Languages'
    },
    { 
      name: 'HTML/CSS', 
      level: 85, 
      category: 'Languages'
    },
    { 
      name: 'SQL', 
      level: 78, 
      category: 'Languages'
    },
    { 
      name: 'OCaml', 
      level: 70, 
      category: 'Languages'
    },
    { 
      name: 'React.js', 
      level: 85, 
      category: 'Frameworks'
    },
    { 
      name: 'Next.js', 
      level: 80, 
      category: 'Frameworks'
    },
    { 
      name: 'Flask', 
      level: 75, 
      category: 'Frameworks'
    },
    { 
      name: 'Node.js', 
      level: 80, 
      category: 'Frameworks'
    },
    { 
      name: 'Express', 
      level: 78, 
      category: 'Frameworks'
    },
    { 
      name: 'FastAPI', 
      level: 72, 
      category: 'Frameworks'
    },
    { 
      name: 'PyTorch', 
      level: 68, 
      category: 'Frameworks'
    },
    { 
      name: 'Tailwind CSS', 
      level: 82, 
      category: 'Frameworks'
    },
    { 
      name: 'REST API', 
      level: 80, 
      category: 'Frameworks'
    },
    { 
      name: 'MongoDB', 
      level: 75, 
      category: 'Tools'
    },
    { 
      name: 'Git', 
      level: 85, 
      category: 'Tools'
    },
    { 
      name: 'RAG', 
      level: 65, 
      category: 'Tools'
    },
    { 
      name: 'LangChain', 
      level: 65, 
      category: 'Tools'
    }
  ]

  // Personal attributes
  const personalAttributes = [
    { trait: 'Problem Solving', level: 92 },
    { trait: 'Team Collaboration', level: 88 },
    { trait: 'Quick Learning', level: 95 },
    { trait: 'Attention to Detail', level: 85 },
    { trait: 'Communication', level: 87 },
    { trait: 'Adaptability', level: 90 }
  ]

  // Skill progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setSkillProgress(prev => {
        const newLevel = prev + 2
        return newLevel >= 100 ? 100 : newLevel
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  // Neural canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let animationId
    let time = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.02

      // Simple connection lines
      ctx.strokeStyle = '#00ffff'
      ctx.lineWidth = 1
      
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {
          const x = (canvas.width / 6) * i + Math.sin(time + i) * 15
          const y = (canvas.height / 6) * j + Math.cos(time + j) * 15
          
          ctx.beginPath()
          ctx.arc(x, y, 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 255, 255, ${0.5 + Math.sin(time + i + j) * 0.3})`
          ctx.fill()

          // Connect nearby nodes
          if (i < 5) {
            const x2 = (canvas.width / 6) * (i + 1) + Math.sin(time + i + 1) * 15
            const y2 = (canvas.height / 6) * j + Math.cos(time + j) * 15
            
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x2, y2)
            ctx.strokeStyle = `rgba(0, 255, 255, 0.2)`
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <section id="about" className="min-h-screen py-20 relative overflow-hidden">
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-20"
        style={{ pointerEvents: 'none' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="terminal-window mb-8 max-w-2xl mx-auto">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">R_PROFILE.json</span>
            </div>
            <div className="terminal-content">
              <div className="text-green-400 font-mono">
                <div>$ cat ./about/R_PROFILE.json</div>
                <div className="ml-4 text-cyan-400">Loading developer profile...</div>
                <div className="ml-4">Status: Ready for SWE Internship</div>
              </div>
            </div>
          </div>

          <h2 className="data-glitch text-4xl font-bold text-cyan-400 mb-4" data-text="ABOUT ME">
            ABOUT ME
          </h2>
        </div>

        <div className="grid lg:grid-cols-1 gap-12 max-w-4xl mx-auto">
          {/* About Content */}
          <div className="space-y-8">
            <div className="holo-card">
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-4">👨‍💻</span>
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-400 font-mono">DEVELOPER_PROFILE</h3>
                    <div className="text-sm text-green-400">Computer Science Student | UMD Junior</div>
                  </div>
                </div>
                
                <div className="space-y-4 text-gray-300">
                  <p className="leading-relaxed">
                    I'm a passionate Computer Science junior at the University of Maryland, 
                    focused on <span className="text-cyan-400">full-stack development</span> and 
                    <span className="text-purple-400"> software engineering</span>. I love building 
                    applications that solve real problems and create great user experiences.
                  </p>

                  <p className="leading-relaxed">
                    Currently seeking <span className="text-green-400">software engineering internship</span> opportunities 
                    where I can apply my technical skills, contribute to meaningful projects, and 
                    continue growing as a developer in a collaborative environment.
                  </p>

                  <p className="leading-relaxed">
                    When I'm not coding, I enjoy contributing to <span className="text-orange-400">open-source projects</span>, 
                    participating in hackathons, and staying up-to-date with the latest technologies 
                    and industry best practices.
                  </p>
                </div>

                {/* Education Section */}
                <div className="mt-6 p-4 bg-black bg-opacity-30 rounded border border-purple-400 border-opacity-30">
                  <div className="text-sm font-mono text-purple-400 mb-2">University of Maryland</div>
                  <div className="text-lg text-cyan-400 font-bold">B.S. Computer Science</div>
                  <div className="text-sm text-gray-400 mb-1">Minor in Business</div>
                  <div className="text-sm text-gray-400 mb-3">Junior • Expected December 2026</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

