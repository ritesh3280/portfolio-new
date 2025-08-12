import { useState, useEffect } from 'react'

const Navigation = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const navItems = [
    { id: 'hero', label: '> home', icon: '█', hex: '0x00' },
    { id: 'about', label: '> about', icon: '▓', hex: '0x01' },
    { id: 'experience', label: '> exp', icon: '▒', hex: '0x02' },
    { id: 'projects', label: '> proj', icon: '░', hex: '0x03' },
    { id: 'accomplishments', label: '> ach', icon: '▄', hex: '0x04' },
    { id: 'contact', label: '> link', icon: '▀', hex: '0x05' }
  ]

  // Track scroll progress
  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight
          const progress = Math.min(Math.max((window.scrollY / totalHeight) * 100, 0), 100)
          setScrollProgress(progress)
          ticking = false
        })
        ticking = true
      }
    }

    // Set initial progress
    handleScroll()
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-black bg-opacity-50">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transition-transform duration-75 ease-out origin-left"
          style={{ 
            transform: `scaleX(${scrollProgress / 100})`,
            willChange: 'transform'
          }}
        />
      </div>

      {/* Main Navigation */}
      <nav className="fixed top-1 left-0 right-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Neural Interface Header */}
          <div className="terminal-window mb-4">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">NEURAL_NAVIGATOR.exe</span>
            </div>
            
            <div className="flex items-center justify-between h-16 px-6">
              {/* System Logo */}
              <div className="flex-shrink-0">
                <div className="data-glitch text-xl font-bold text-cyan-400 font-orbitron" data-text="⧨ PORTFOLIO.OS">
                  ⧨ PORTFOLIO.OS
                </div>
                <div className="text-xs text-green-400 font-mono">v2.77.∞</div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="flex items-center space-x-1">
                  {navItems.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`relative group px-4 py-2 font-mono text-sm transition-all duration-300 ${
                        activeSection === item.id
                          ? 'text-cyan-400'
                          : 'text-gray-400 hover:text-cyan-400'
                      }`}
                    >
                      {/* Background Glow Effect */}
                      <div className={`absolute inset-0 rounded transition-all duration-300 ${
                        activeSection === item.id 
                          ? 'bg-cyan-400 bg-opacity-10 shadow-lg shadow-cyan-400/20' 
                          : 'group-hover:bg-cyan-400 group-hover:bg-opacity-5'
                      }`} />
                      
                      {/* Content */}
                      <div className="relative flex items-center space-x-2">
                        <span className="text-purple-400">{item.hex}</span>
                        <span className="text-green-400">{item.icon}</span>
                        <span>{item.label}</span>
                        {activeSection === item.id && (
                          <span className="typing-cursor text-cyan-400">|</span>
                        )}
                      </div>

                      {/* Neural Connection Lines */}
                      {index < navItems.length - 1 && (
                        <div className="absolute right-0 top-1/2 w-4 h-px bg-gradient-to-r from-cyan-400 to-transparent opacity-30" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
                >
                  <div className="space-y-1">
                    <div className={`w-6 h-0.5 bg-current transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                    <div className={`w-6 h-0.5 bg-current transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
                    <div className={`w-6 h-0.5 bg-current transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="mx-4">
            <div className="terminal-window">
              <div className="terminal-content space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-3 font-mono text-sm transition-all duration-300 rounded ${
                      activeSection === item.id
                        ? 'text-cyan-400 bg-cyan-400 bg-opacity-10'
                        : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-400 hover:bg-opacity-5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-purple-400">{item.hex}</span>
                      <span className="text-green-400">{item.icon}</span>
                      <span>{item.label}</span>
                      {activeSection === item.id && (
                        <span className="typing-cursor text-cyan-400 ml-auto">|</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating System Status */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="terminal-window">
          <div className="terminal-content text-xs">
            <div className="flex items-center space-x-4 text-green-400">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>ONLINE</span>
              </div>
              <div className="text-cyan-400">
                SCROLL: {Math.round(scrollProgress)}%
              </div>
              <div className="text-purple-400">
                SEC: {activeSection.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation
