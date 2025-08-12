import { useState, useEffect, useRef } from 'react'

const Hero = () => {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)
  const [dataStreams, setDataStreams] = useState([])
  const canvasRef = useRef(null)
  const hologramRef = useRef(null)

  const roles = [
    '> software.engineer',
    '> fullstack.developer',
    '> devtools.builder',
    '> system.designer',
    '> hackathon.winner',
  ]

  const techSkills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'AWS',
    'TypeScript', 'Next.js', 'Docker', 'GraphQL', 'PostgreSQL', 'Redux'
  ]

  // Advanced Typewriter Effect
  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length
      const fullText = roles[i]

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1))

      setTypingSpeed(isDeleting ? 30 : 150)

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500)
      } else if (isDeleting && text === '') {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [text, isDeleting, loopNum, typingSpeed, roles])

  // Holographic Avatar Animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = 400
    canvas.height = 400

    let animationId
    let time = 0

    const drawHologram = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Holographic avatar outline
      ctx.strokeStyle = '#00ffff'
      ctx.lineWidth = 2
      ctx.globalAlpha = 0.8 + Math.sin(time * 0.05) * 0.2
      
      // Head
      ctx.beginPath()
      ctx.arc(200, 120, 60 + Math.sin(time * 0.1) * 5, 0, Math.PI * 2)
      ctx.stroke()
      
      // Body
      ctx.beginPath()
      ctx.moveTo(200, 180)
      ctx.lineTo(200, 300)
      ctx.stroke()
      
      // Arms
      ctx.beginPath()
      ctx.moveTo(200, 220)
      ctx.lineTo(150 + Math.sin(time * 0.08) * 10, 250)
      ctx.moveTo(200, 220)
      ctx.lineTo(250 + Math.cos(time * 0.08) * 10, 250)
      ctx.stroke()
      
      // Legs
      ctx.beginPath()
      ctx.moveTo(200, 300)
      ctx.lineTo(170, 360)
      ctx.moveTo(200, 300)
      ctx.lineTo(230, 360)
      ctx.stroke()
      
      // Digital effects
      for (let i = 0; i < 20; i++) {
        const x = 50 + (i * 15) + Math.sin(time * 0.1 + i) * 10
        const y = 50 + Math.sin(time * 0.05 + i * 0.5) * 300
        ctx.globalAlpha = Math.sin(time * 0.1 + i) * 0.5 + 0.5
        ctx.fillStyle = i % 2 === 0 ? '#00ffff' : '#ff00ff'
        ctx.fillRect(x, y, 2, 10)
      }
      
      time++
      animationId = requestAnimationFrame(drawHologram)
    }

    drawHologram()
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Neural Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #00ffff22 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, #ff00ff22 0%, transparent 50%),
              linear-gradient(0deg, transparent 24%, rgba(0,255,255,0.05) 25%, rgba(0,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(0,255,255,0.05) 75%, rgba(0,255,255,0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(0,255,255,0.05) 25%, rgba(0,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(0,255,255,0.05) 75%, rgba(0,255,255,0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side - Content */}
        <div className="text-left space-y-8">
          {/* Terminal Welcome */}
          <div className="terminal-window mb-8">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">portfolio://localhost</span>
            </div>
            <div className="terminal-content text-sm">
              <div className="text-green-400">
                <div>$ whoami</div>
                <div className="ml-4 text-cyan-400">ritesh@universe ~ % software_developer</div>
                <div className="mt-2">$ cat ./identity.json</div>
                                <div className="ml-4 text-purple-400">
                  <div>{"{"}</div>
                  <div>  "name": "Ritesh Thipparthi",</div>
                  <div>  "university": "University of Maryland",</div>
                  <div>  "year": "Junior",</div>
                  <div>  "current_role": "Software Development Engineer (Level 1)",</div>
                  <div>  "status": "seeking_software_engineering_internship",</div>
                  <div>  "hackathon_wins": 5</div>
                  <div>{"}"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <div className="data-glitch text-6xl font-bold text-cyan-400" data-text="RITESH">
              RITESH
            </div>
            
            <div className="h-16 flex items-center">
              <span className="text-2xl text-gray-300 font-mono mr-4">$</span>
              <span className="text-2xl text-cyan-400 font-mono">{text}</span>
              <span className="typing-cursor text-2xl text-cyan-400">|</span>
            </div>

            <div className="space-y-4 text-gray-300">
              <p className="text-lg leading-relaxed">
                <span className="text-cyan-400">current_state:</span> "Engineering full-stack systems and AI-powered tools at <span className='text-purple-400'>University of Maryland</span>. Building platforms, winning hackathons, and turning ideas into production-ready code." 
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button 
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="holo-card px-8 py-4 text-cyan-400 font-bold border-2 border-cyan-400 bg-transparent hover:bg-cyan-400 hover:text-black transition-all duration-300 font-mono"
              >
                <span className="relative z-10">./download_resume.sh</span>
              </button>
            </div>

            {/* Status Bar */}
            <div className="terminal-window mt-8">
              <div className="terminal-content text-xs">
                <div className="flex justify-between text-green-400">
                  <span>STATUS: ONLINE</span>
                  <span>LOCATION: COLLEGE_PARK.MD</span>
                  <span>MODE: SEEKING_INTERNSHIP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Holographic Avatar */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            {/* Holographic Display Frame */}
            <div className="holo-card p-8 bg-black bg-opacity-50">
              <canvas 
                ref={canvasRef}
                className="w-full h-full"
                style={{ filter: 'drop-shadow(0 0 20px #00ffff)' }}
              />
              
              {/* Hologram Scanlines */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full h-px bg-cyan-400 opacity-20"
                    style={{
                      top: `${i * 5}%`,
                      animation: `scan-line 3s linear infinite`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating geometric shapes */}
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="absolute border border-cyan-400 opacity-20"
          style={{
            width: `${20 + Math.random() * 40}px`,
            height: `${20 + Math.random() * 40}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float 6s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}

      <style jsx>{`
        @keyframes scan-line {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </section>
  )
}

export default Hero
