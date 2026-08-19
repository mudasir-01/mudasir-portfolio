import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiMenu, FiX } from 'react-icons/fi'
import { navLinks, personal } from '../data/portfolioData.js'

function scrollToId(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(navLinks[0].href)

  // Scrollspy: highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNav = (href) => {
    setMenuOpen(false)
    scrollToId(href)
  }

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="avatar">
            <img src="/images/profile.jpg" alt={personal.name} />
          </div>
          <button
            className="sidebar-name"
            style={{ textAlign: 'left' }}
            onClick={() => scrollToId('#top')}
          >
            {personal.name}
          </button>
          <div className="sidebar-title">{personal.title}</div>

          <span className="badge">
            <span className="badge-dot" />
            Available for Opportunities
          </span>

          <span className="sidebar-location">
            <FiMapPin /> {personal.location}
          </span>

          <nav className="sidebar-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={active === link.href ? 'active' : ''}
              >
                <span className="nav-tick" />
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <a
            className="icon-link"
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>
          <a
            className="icon-link"
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin />
          </a>
          <a className="icon-link" href={`mailto:${personal.email}`} aria-label="Email">
            <FiMail />
          </a>
          <a
            className="icon-link"
            href={personal.resumeUrl}
            download
            aria-label="Download resume"
          >
            <FiDownload />
          </a>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="mobile-topbar">
        <button className="brand" onClick={() => scrollToId('#top')}>
          {personal.name}
        </button>
        <button
          className="hamburger"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <FiX size={22} />
          ) : (
            <FiMenu size={22} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
              >
                {link.label}
              </motion.button>
            ))}
            <div className="icon-row">
              <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub size={20} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin size={20} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
