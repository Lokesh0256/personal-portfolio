
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'MoneyMate',
    subtitle: 'Personal Finance Tracker',
    image: '/projects/moneymate.png',
    shortDescription:
      'A personal finance management application that helps users track income, expenses, budgets, and understand their financial activities through an interactive dashboard.',
    description:
      'MoneyMate is a MERN stack personal finance tracker designed to make money management simple and organized. Users can add, edit, and delete transactions, categorize their income and expenses, monitor their overall balance, and view financial information through charts and monthly reports. It also includes CSV export functionality to help users keep track of their financial records.',
   
    techStack: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'CSS',
    ],
    github: 'https://github.com/Lokesh0256/MoneyMate',
  },
  {
    id: 2,
    title: 'DIEAS',
    subtitle: 'Digital Inheritance and Emergency Access System',
    image: '/projects/dieas.png',
    shortDescription:
      'A secure digital inheritance platform that enables trusted nominees to access digital assets through predefined rules and verified emergency conditions.',
    description:
      'The Digital Inheritance and Emergency Access System (DIEAS) is designed to provide secure and controlled access to a user’s digital assets during emergencies or prolonged inactivity. It combines rule-based access control, multi-signal inactivity detection, emergency verification, and live video verification to ensure that access is granted only under authorized conditions. Security mechanisms include AES-GCM encryption, 3-of-5 secret sharing, token generation, and audit logging.',
  
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'AES-GCM',
      'JavaScript',
    ],
    github: 'https://github.com/itiswhatitis-sys/dies_v1',
  },

    {
    id: 3,
    title: 'Portfolio',
    subtitle: 'Personal Portfolio Website',
    image: '/projects/portfolio.png',
    shortDescription:
      'A secure digital inheritance platform that enables trusted nominees to access digital assets through predefined rules and verified emergency conditions.',
    description:
      'A responsive, multi-page personal portfolio website designed to showcase my professional profile, technical skills, educational background, and projects. It includes dedicated Home, About, Projects, and Contact pages with smooth animations and interactive navigation. Visitors can explore my work, view my resume, and connect with me through social media and contact links.',
   
    techStack: [
      'React',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    github: 'https://github.com/Lokesh0256/personal-portfolio',
  },
      {
    id: 4,
    title: 'Youtube Clone',
    subtitle: 'A YouTube-inspired video browsing interface',
    image: '/projects/youtube_clone.png',
    shortDescription:
      'A secure digital inheritance platform that enables trusted nominees to access digital assets through predefined rules and verified emergency conditions.',
    description:
      'Developed a YouTube Clone website using HTML and CSS, replicating YouTubes user interface with a clean and responsive layout. Designed video thumbnails, navigation bar, search bar, and video sections to provide a familiar video-browsing experience.',
   
    techStack: [
      'HTML',
      'CSS',
    ],
   
  },
  
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  // Close popup when Escape is pressed and prevent background scrolling
  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  return (
    <main className="projects-page">
      <div className="projects-container">

        {/* Page Heading */}
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="projects-subtitle">MY WORK</p>

          <h1 className="projects-title">
            Featured Projects
          </h1>
        </motion.div>

        {/* Project Cards */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              aria-label={`View details of ${project.title}`}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setSelectedProject(project)
                }
              }}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8 }}
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="project-image"
                />

                <div className="project-image-overlay">
                  <span>View Project Details</span>
                  <span>↗</span>
                </div>
              </div>

              <div className="project-card-content">
                <p className="project-number">
                  PROJECT 0{project.id}
                </p>

                <h2>{project.title}</h2>

                <h3>{project.subtitle}</h3>

                

                <button
                  className="project-view-button"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedProject(project)
                  }}
                >
                  Explore Project
                  <span>↗</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Project Details Popup */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-overlay"
              onClick={() => setSelectedProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, scale: 0.9, y: 35 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 25 }}
                transition={{ duration: 0.3 }}
              >

                {/* Modal Header */}
                <div className="project-modal-header">
                  <div>
                    <p className="projects-subtitle">
                      PROJECT DETAILS
                    </p>

                    <h2 id="project-modal-title">
                      {selectedProject.title}
                    </h2>
                  </div>

                  <button
                    className="project-modal-close"
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                  >
                    ×
                  </button>
                </div>

                {/* Modal Image */}
                <div className="project-modal-image-wrapper">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} project`}
                    className="project-modal-image"
                  />
                </div>

                {/* Modal Description */}
                <div className="project-modal-content">
                  <h3>About the Project</h3>

                  <p className="project-modal-description">
                    {selectedProject.description}
                  </p>

                

                  <h3>Technologies Used</h3>

                  <div className="project-modal-tech-stack">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  {/* GitHub Repository */}
                  <div className="project-modal-footer">
                    <a
                      href={selectedProject.github}
                      className="project-github-button"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (
                          selectedProject.github.startsWith('YOUR_')
                        ) {
                          event.preventDefault()
                        }
                      }}
                    >
                      GitHub
                      <span>View Project</span>
                      <span>↗</span>
                    </a>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  )
}
