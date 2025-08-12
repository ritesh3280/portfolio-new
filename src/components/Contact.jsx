import { useState, useRef } from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaTrophy } from 'react-icons/fa'
import emailjs from '@emailjs/browser'


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')
  const formRef = useRef()

  // Contact methods
  const contactMethods = [
    {
      id: 'email',
      name: 'Email',
      value: 'ritesh@terpmail.umd.edu',
      displayValue: 'ritesh@terpmail.umd.edu',
      icon: <FaEnvelope />,
      description: 'Direct email contact',
      href: 'mailto:ritesh@terpmail.umd.edu'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      value: 'linkedin.com/in/rthipparthi',
      displayValue: 'linkedin.com/in/rthipparthi',
      icon: <FaLinkedin />,
      description: 'Professional networking',
      href: 'https://linkedin.com/in/rthipparthi'
    },
    {
      id: 'github',
      name: 'GitHub',
      value: 'github.com/ritesh3280',
      displayValue: 'github.com/ritesh3280',
      icon: <FaGithub />,
      description: 'Code repositories',
      href: 'https://github.com/ritesh3280'
    },
    {
      id: 'devpost',
      name: 'Devpost',
      value: 'devpost.com/ritesh3280',
      displayValue: 'devpost.com/ritesh3280',
      icon: <FaTrophy />,
      description: 'Hackathon projects',
      href: 'https://devpost.com/ritesh3280'
    }
  ]

  const handleContactClick = (method) => {
    window.open(method.href, '_blank', 'noopener,noreferrer')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    // Map EmailJS field names to our state
    const fieldMap = {
      'name': 'name',
      'email': 'email',
      'title': 'subject',
      'message': 'message'
    }
    
    const stateField = fieldMap[name] || name
    setFormData({
      ...formData,
      [stateField]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')
    
    // EmailJS configuration - pulled from environment variables
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    
    // Check if EmailJS is configured
    if (!serviceID || !templateID || !publicKey) {
      console.error('EmailJS not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.')
      setIsSubmitting(false)
      setSubmitStatus('ERROR')
      setTimeout(() => setSubmitStatus(''), 5000)
      return
    }
    
    try {
      // Initialize EmailJS with public key
      emailjs.init(publicKey)
      
      // Send form directly using EmailJS with IDs from environment
      await emailjs.sendForm(serviceID, templateID, formRef.current)
      
      setIsSubmitting(false)
      setSubmitStatus('SUCCESS')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      setTimeout(() => {
        setSubmitStatus('')
      }, 5000)
    } catch (error) {
      console.error('EmailJS error:', error)
      setIsSubmitting(false)
      setSubmitStatus('ERROR')
      
      setTimeout(() => {
        setSubmitStatus('')
      }, 5000)
    }
  }

  return (
    <section id="contact" className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Terminal Content */}
        <div className="terminal-window mb-12 max-w-2xl mx-auto">
          <div className="terminal-header">
            <div className="terminal-dot bg-red-500"></div>
            <div className="terminal-dot bg-yellow-500"></div>
            <div className="terminal-dot bg-green-500"></div>
            <span className="text-black font-bold ml-4">CONTACT_PROTOCOL.exe</span>
          </div>
          <div className="terminal-content">
            <div className="text-green-400 font-mono text-center">
              <div>$ ls -la ./networking/contact_protocols/</div>
              <div className="text-cyan-400">Scanning available communication channels...</div>
              <div>Found 4 active communication endpoints</div>
              <div className="text-purple-400">Status: All networking protocols operational</div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="data-glitch text-4xl font-bold text-cyan-400 mb-4" data-text="GET IN TOUCH">
            GET IN TOUCH
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <div className="space-y-6">
            <div className="holo-card">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  {contactMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => handleContactClick(method)}
                      className="p-4 bg-black bg-opacity-30 border border-cyan-400 border-opacity-30 rounded hover:border-opacity-70 hover:bg-opacity-50 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{method.icon}</span>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-cyan-400 group-hover:text-cyan-300">{method.name}</div>
                          <div className="text-xs text-gray-300">{method.description}</div>
                          <div className="text-sm text-cyan-400 font-mono mt-1 group-hover:text-cyan-300">
                            {method.displayValue}
                          </div>
                        </div>
                        <div className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="holo-card">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                Send a Message
              </h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Hidden field for timestamp */}
                <input type="hidden" name="time" value={new Date().toLocaleString()} />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-green-400 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-black bg-opacity-50 border border-cyan-400 border-opacity-30 rounded text-white focus:border-cyan-400 focus:outline-none transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-green-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-black bg-opacity-50 border border-cyan-400 border-opacity-30 rounded text-white focus:border-cyan-400 focus:outline-none transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-green-400 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-black bg-opacity-50 border border-cyan-400 border-opacity-30 rounded text-white focus:border-cyan-400 focus:outline-none transition-all duration-300"
                    placeholder="Internship Opportunity | Collaboration | General Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm text-green-400 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full p-3 bg-black bg-opacity-50 border border-cyan-400 border-opacity-30 rounded text-white focus:border-cyan-400 focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Tell me about your exciting opportunity, project, or just say hello!"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full p-4 rounded font-bold transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-yellow-400 text-black cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-400 to-purple-400 text-black hover:from-purple-400 hover:to-cyan-400'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <span className="animate-spin mr-2">⚡</span>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <span className="mr-2">🚀</span>
                      Send Message
                    </span>
                  )}
                </button>

                {submitStatus && (
                  <div className={`p-4 rounded text-center ${
                    submitStatus === 'SUCCESS'
                      ? 'bg-green-400 text-black'
                      : 'bg-red-400 text-black'
                  }`}>
                    {submitStatus === 'SUCCESS' ? (
                      <span>
                        ✅ Message sent successfully!
                        <br />
                        <small>I'll get back to you within 24 hours</small>
                      </span>
                    ) : (
                      <span>
                        ❌ Failed to send message. Please try again or email me directly at rthippar@terpmail.umd.edu
                      </span>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
