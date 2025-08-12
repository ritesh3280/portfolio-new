import { useState, useEffect, useRef } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Accomplishments from './components/Accomplishments'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import './index.css'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isLoading, setIsLoading] = useState(false)
  const neuralRef = useRef(null)



  // Neural Network Animation (Optimized)
  useEffect(() => {
    const neural = neuralRef.current
    if (!neural) return

    const createNeuralNetwork = () => {
      const nodes = []
      const nodeCount = 15 // Reduced from 30 for better performance

      // Create nodes
      for (let i = 0; i < nodeCount; i++) {
        const node = document.createElement('div')
        node.className = 'neural-node'
        node.style.left = `${Math.random() * 100}%`
        node.style.top = `${Math.random() * 100}%`
        node.style.animationDelay = `${Math.random() * 3}s`
        neural.appendChild(node)
        nodes.push(node)
      }

      // Reduce number of connections for better performance
      nodes.forEach((node, index) => {
        if (index < nodes.length - 1 && index % 2 === 0) { // Only every other connection
          const connection = document.createElement('div')
          connection.className = 'neural-connection'
          
          const rect1 = node.getBoundingClientRect()
          const rect2 = nodes[index + 1].getBoundingClientRect()
          
          const distance = Math.sqrt(
            Math.pow(rect2.left - rect1.left, 2) + Math.pow(rect2.top - rect1.top, 2)
          )
          
          connection.style.width = `${distance}px`
          connection.style.left = `${rect1.left}px`
          connection.style.top = `${rect1.top}px`
          connection.style.transform = `rotate(${Math.atan2(rect2.top - rect1.top, rect2.left - rect1.left)}rad)`
          connection.style.animationDelay = `${Math.random() * 2}s`
          
          neural.appendChild(connection)
        }
      })
    }

    setTimeout(createNeuralNetwork, 1000)

    return () => {
      if (neural) neural.innerHTML = ''
    }
  }, [isLoading])

  // Floating Particles (Optimized)
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div')
      particle.className = 'floating-particle'
      particle.style.left = `${Math.random() * 100}%`
      particle.style.top = `${Math.random() * 100}%`
      particle.style.setProperty('--dx', `${(Math.random() - 0.5) * 200}px`)
      particle.style.setProperty('--dy', `${(Math.random() - 0.5) * 200}px`)
      particle.style.animationDelay = `${Math.random() * 2}s`
      document.body.appendChild(particle)
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle)
        }
      }, 6000) // Reduced from 8000ms
    }

    // Reduced frequency from 500ms to 1000ms for better performance
    const interval = setInterval(createParticle, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'projects', 'accomplishments', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Neural Network */}
        <div className="neural-network" ref={neuralRef}></div>
        
        {/* Data Streams */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="data-stream"
            style={{
              left: `${Math.random() * 100}%`,
              height: `${Math.random() * 300 + 100}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 2 + 2}s`
            }}
          />
        ))}

        <Navigation activeSection={activeSection} />
        
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Accomplishments />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
