
import { motion } from 'framer-motion'
import { Download, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <main className="home-page">

      <div className="home-container">

        {/* Profile */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="profile-section"
        >
          <div className="profile-wrapper">

            <div className="profile-backdrop" />

            <img
              src="/profile.jpg"
              alt="Lokesh profile"
              className="profile-image"
            />

          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="intro-section"
        >
          <p className="intro-greeting">
            Helloo it's
          </p>

          <h1 className="intro-name">
            Lokesh V
          </h1>

          <p className="intro-role">
            Software Developer
          </p>

          <div className="intro-buttons">

            <a
              href="/resume.pdf"
              download="Lokesh-V-Resume.pdf"
              className="resume-button"
            >
              <Download size={18} />
              Resume
            </a>

            <Link
              to="/contact"
              className="contact-button"
            >
              Contact
              <ArrowUpRight size={18} />
            </Link>

          </div>
        </motion.div>

      </div>
    </main>
  )
}
