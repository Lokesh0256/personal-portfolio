
import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react'
import './Navbar.css'

const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'About Me', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="navbar">

      {/* Logo and name */}
      <Link
        to="/"
        onClick={closeMenu}
        className="navbar-brand"
      >
        <div className="navbar-logo">
          <Code2 size={23} />
        </div>

        <span className="navbar-name">
          Portfolio
        </span>
      </Link>

      {/* Menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        className="navbar-menu-button"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? 'close' : 'menu'}
            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: 0.18 }}
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Outside-click area */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="navbar-overlay"
          />
        )}
      </AnimatePresence>

      {/* Floating popup menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="navbar-popup"
          >
            <p className="navbar-popup-heading">
              Explore
            </p>

            <nav className="navbar-links">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `navbar-link ${isActive ? 'active' : ''}`
                    }
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight size={17} />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="navbar-popup-footer">
              <p>Personal Portfolio</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}
