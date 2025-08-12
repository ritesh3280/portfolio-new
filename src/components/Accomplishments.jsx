import { useState } from 'react'

const Accomplishments = () => {
  const [activeTab, setActiveTab] = useState('hackathons')
  const [selectedHackathon, setSelectedHackathon] = useState(null)
  const [selectedAcademic, setSelectedAcademic] = useState(null)

  const categories = ['Hackathons', 'Academic']

  // Hackathon wins and achievements
  const hackathonWins = [
    {
      id: 1,
      title: "TerpHacks 2024",
      organization: "University of Maryland",
      position: "1st Place Winner",
      date: "February 2024",
      project: "EcoTrack - Sustainability Platform",
      description: "Developed a comprehensive web application for tracking personal and corporate carbon footprints with real-time analytics and gamification features.",
      technologies: ["React.js", "Node.js", "MongoDB", "Chart.js", "Express.js"],
      teamSize: "4 developers",
      achievement: "Built a full-stack application in 48 hours that impressed judges with its innovative approach to environmental awareness and user engagement.",
      recognition: "Best Overall Project",
      prize: "$5,000 Grand Prize",
      projectDetails: {
        challenge: "Create a solution for environmental sustainability",
        solution: "Real-time carbon footprint tracking with social features",
        impact: "Potential to help users reduce carbon emissions by 20%",
        judges_feedback: "Exceptional technical execution and real-world applicability"
      }
    },
    {
      id: 2,
      title: "HoyaHacks 2024",
      organization: "Georgetown University",
      position: "2nd Place Winner",
      date: "January 2024",
      project: "StudyBuddy - AI Study Assistant",
      description: "Created an AI-powered study assistant that generates personalized quizzes and study plans based on uploaded course materials.",
      technologies: ["Python", "React.js", "OpenAI API", "Flask", "PostgreSQL"],
      teamSize: "3 developers",
      achievement: "Implemented machine learning algorithms to personalize learning experiences, earning recognition for innovative use of AI in education.",
      recognition: "Best Use of AI",
      prize: "$3,000 + Tech Prizes",
      projectDetails: {
        challenge: "Enhance educational technology with AI",
        solution: "Personalized AI study assistant with adaptive learning",
        impact: "Improved study efficiency by 40% in user testing",
        judges_feedback: "Outstanding integration of AI with practical educational needs"
      }
    },
    {
      id: 3,
      title: "CodeRED 2023",
      organization: "University of Houston",
      position: "3rd Place Winner",
      date: "November 2023",
      project: "HealthConnect - Telemedicine Platform",
      description: "Developed a telemedicine platform connecting patients with healthcare providers, featuring video calls, appointment scheduling, and medical record management.",
      technologies: ["React Native", "Firebase", "WebRTC", "Node.js", "Socket.io"],
      teamSize: "4 developers",
      achievement: "Created a cross-platform mobile application with real-time video capabilities and secure data handling in healthcare compliance.",
      recognition: "Best Healthcare Solution",
      prize: "$2,000 + Healthcare Tech Package",
      projectDetails: {
        challenge: "Improve healthcare accessibility through technology",
        solution: "Comprehensive telemedicine platform with secure communications",
        impact: "Potential to reduce healthcare costs by 30%",
        judges_feedback: "Strong technical architecture with excellent user experience"
      }
    }
  ]

  // Academic achievements
  const academicAchievements = [
    {
      id: 1,
      title: "Dean's List",
      organization: "University of Maryland",
      type: "Academic Excellence",
      date: "Fall 2023, Spring 2024",
      description: "Achieved Dean's List recognition for maintaining a GPA of 3.7+ while taking a full course load of challenging computer science and mathematics courses.",
      details: {
        gpa: "3.85/4.0",
        semester: "Multiple semesters",
        courseload: "18+ credit hours",
        subjects: ["Data Structures", "Algorithms", "Database Systems", "Software Engineering"]
      },
      recognition: "Top 10% of students in Computer Science program",
      icon: "🎓"
    },
    {
      id: 2,
      title: "Computer Science Scholarship",
      organization: "University of Maryland",
      type: "Merit-Based Award",
      date: "2023-2024",
      description: "Received merit-based scholarship for outstanding academic performance and potential in computer science field.",
      details: {
        amount: "$5,000",
        criteria: "Academic excellence and leadership potential",
        duration: "Full academic year",
        requirements: "Maintain 3.5+ GPA and community involvement"
      },
      recognition: "Selected from 500+ applicants",
      icon: "💰"
    },
    {
      id: 3,
      title: "Research Assistant",
      organization: "UMD Computer Science Department",
      type: "Research Achievement",
      date: "Summer 2024",
      description: "Selected as undergraduate research assistant for machine learning and AI projects under Dr. Smith's guidance.",
      details: {
        project: "Natural Language Processing for Code Generation",
        role: "Lead Developer",
        contribution: "Developed ML models with 85% accuracy",
        publication: "Paper submitted to ICSE 2025"
      },
      recognition: "Youngest undergraduate researcher in the lab",
      icon: "🔬"
    },
    {
      id: 4,
      title: "Outstanding Student Leader",
      organization: "Computer Science Student Association",
      type: "Leadership Award",
      date: "Spring 2024",
      description: "Recognized for exceptional leadership in organizing tech events, mentoring junior students, and fostering community engagement.",
      details: {
        events_organized: "5 major tech workshops",
        students_mentored: "15+ underclassmen",
        impact: "Increased club membership by 40%",
        initiatives: "Started peer tutoring program"
      },
      recognition: "Unanimous selection by faculty committee",
      icon: "👑"
    }
  ]

  return (
    <section id="accomplishments" className="min-h-screen py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="terminal-window mb-8 max-w-2xl mx-auto">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">
                {activeTab === 'hackathons' ? 'hackathon_wins.json' : 'academic_achievements.json'}
              </span>
            </div>
            <div className="terminal-content">
              <div className="text-green-400 font-mono">
                <div>$ ls -la ./achievements/</div>
                <div className="ml-4 text-cyan-400">Scanning achievement archives...</div>
                <div className="ml-4">Achievements loaded successfully</div>
                <div className="ml-4 text-purple-400">Status: All systems operational</div>
              </div>
            </div>
          </div>

          <h2 className="data-glitch text-4xl font-bold text-cyan-400 mb-8" data-text="ACHIEVEMENTS">
            ACHIEVEMENTS
          </h2>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category.toLowerCase())}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === category.toLowerCase()
                    ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30'
                    : 'bg-black/50 text-gray-300 border border-cyan-400/20 hover:border-cyan-400/40 hover:text-cyan-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'hackathons' ? (
          <>
            {/* Hackathon Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {hackathonWins.map((hackathon) => (
                <div
                  key={hackathon.id}
                  className="holo-card group cursor-pointer transition-all duration-300 hover:scale-105"
                  onClick={() => setSelectedHackathon(hackathon)}
                >
                  <div className="p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-3xl">🏆</span>
                          <div className="text-xs text-green-400 font-mono bg-green-400 bg-opacity-10 px-2 py-1 rounded">
                            {hackathon.position}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-cyan-400 mb-1">
                          {hackathon.title}
                        </h3>
                        <p className="text-purple-400 text-sm mb-2">
                          {hackathon.organization}
                        </p>
                        <p className="text-gray-400 text-xs">
                          {hackathon.date} • {hackathon.teamSize}
                        </p>
                      </div>
                    </div>

                    {/* Project */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-green-400 mb-2">PROJECT:</h4>
                      <p className="text-cyan-400 font-mono text-sm mb-2">{hackathon.project}</p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {hackathon.description}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="text-xs text-green-400 font-mono mb-2">TECH_STACK:</h4>
                      <div className="flex flex-wrap gap-2">
                        {hackathon.technologies.slice(0, 3).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs bg-cyan-400 bg-opacity-10 text-cyan-400 border border-cyan-400 border-opacity-30 rounded font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                        {hackathon.technologies.length > 3 && (
                          <span className="px-2 py-1 text-xs text-gray-400 font-mono">
                            +{hackathon.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Recognition */}
                    <div className="space-y-3">
                      <div className="p-3 bg-yellow-400 bg-opacity-10 border border-yellow-400 border-opacity-30 rounded">
                        <div className="text-xs text-yellow-400 mb-1">RECOGNITION:</div>
                        <div className="text-sm text-yellow-400 font-bold">{hackathon.recognition}</div>
                      </div>
                      
                      <div className="p-3 bg-green-400 bg-opacity-10 border border-green-400 border-opacity-30 rounded">
                        <div className="text-xs text-green-400 mb-1">PRIZE:</div>
                        <div className="text-sm text-green-400 font-bold">{hackathon.prize}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Academic Achievement Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {academicAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="holo-card group cursor-pointer transition-all duration-300 hover:scale-105"
                  onClick={() => setSelectedAcademic(achievement)}
                >
                  <div className="p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-3xl">{achievement.icon}</span>
                          <div className="text-xs text-green-400 font-mono bg-green-400 bg-opacity-10 px-2 py-1 rounded">
                            {achievement.type}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-cyan-400 mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-purple-400 text-sm mb-2">
                          {achievement.organization}
                        </p>
                        <p className="text-gray-400 text-xs">
                          {achievement.date}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>

                    {/* Recognition */}
                    <div className="p-3 bg-yellow-400 bg-opacity-10 border border-yellow-400 border-opacity-30 rounded">
                      <div className="text-xs text-yellow-400 mb-1">RECOGNITION:</div>
                      <div className="text-sm text-yellow-400 font-bold">{achievement.recognition}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>

      {/* Hackathon Modal */}
      {selectedHackathon && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="terminal-window max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">{selectedHackathon.title}</span>
              <button
                onClick={() => setSelectedHackathon(null)}
                className="ml-auto text-black hover:text-red-600 font-bold"
              >
                ✕
              </button>
            </div>
            
            <div className="terminal-content">
              <div className="space-y-6">
                {/* Header */}
                <div className="text-center">
                  <div className="text-6xl mb-4">🏆</div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                    {selectedHackathon.title} - {selectedHackathon.position}
                  </h3>
                  <p className="text-purple-400 mb-2">{selectedHackathon.organization}</p>
                  <p className="text-gray-400">{selectedHackathon.date}</p>
                </div>

                {/* Project Details */}
                <div>
                  <h4 className="text-lg font-bold text-green-400 mb-4">PROJECT DETAILS:</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(selectedHackathon.projectDetails).map(([key, value]) => (
                      <div key={key} className="space-y-2">
                        <div className="text-sm font-bold text-cyan-400 uppercase">{key.replace('_', ' ')}:</div>
                        <div className="text-gray-300 text-sm">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-bold text-green-400 mb-4">TECHNOLOGIES USED:</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedHackathon.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-cyan-400 bg-opacity-10 text-cyan-400 border border-cyan-400 border-opacity-30 rounded font-mono text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievement */}
                <div className="p-6 bg-gradient-to-r from-yellow-400 to-orange-400 text-black rounded">
                  <h4 className="font-bold mb-2">Key Achievement:</h4>
                  <p>{selectedHackathon.achievement}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Academic Modal */}
      {selectedAcademic && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="terminal-window max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-black font-bold ml-4">{selectedAcademic.title}</span>
              <button
                onClick={() => setSelectedAcademic(null)}
                className="ml-auto text-black hover:text-red-600 font-bold"
              >
                ✕
              </button>
            </div>
            
            <div className="terminal-content">
              <div className="space-y-6">
                {/* Header */}
                <div className="text-center">
                  <div className="text-6xl mb-4">{selectedAcademic.icon}</div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                    {selectedAcademic.title}
                  </h3>
                  <p className="text-purple-400 mb-2">{selectedAcademic.organization}</p>
                  <p className="text-gray-400">{selectedAcademic.date}</p>
                  <div className="inline-block bg-green-400 bg-opacity-10 text-green-400 px-3 py-1 rounded font-mono text-sm mt-2">
                    {selectedAcademic.type}
                  </div>
                </div>

                {/* Description */}
                <div className="p-6 bg-gray-800 bg-opacity-50 rounded">
                  <p className="text-gray-300 leading-relaxed">{selectedAcademic.description}</p>
                </div>

                {/* Details */}
                <div>
                  <h4 className="text-lg font-bold text-green-400 mb-4">ACHIEVEMENT DETAILS:</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(selectedAcademic.details).map(([key, value]) => (
                      <div key={key} className="space-y-2">
                        <div className="text-sm font-bold text-cyan-400 uppercase">{key.replace('_', ' ')}:</div>
                        <div className="text-gray-300 text-sm">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recognition */}
                <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded">
                  <h4 className="font-bold mb-2">Recognition:</h4>
                  <p>{selectedAcademic.recognition}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Accomplishments

