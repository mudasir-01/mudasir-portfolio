import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { personal, projects } from '../data/portfolioData.js'

export default function Github() {
  return (
    <section id="github" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Code</span>
          <h2 className="section-title">GitHub Activity</h2>
        </motion.div>

        <motion.div
          className="github-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="glow" aria-hidden="true" />

          <div className="github-copy">
            <h3>Check out my repositories</h3>
            <p>
              Every project I ship lives on GitHub — from small experiments to complete apps.
              Explore the commits, structure, and code style firsthand.
            </p>
            <span className="github-handle">
              <FiGithub /> @{personal.githubHandle}
            </span>
            <div>
              <a
                className="btn btn-primary"
                href={personal.github}
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub /> View GitHub Profile
              </a>
            </div>
          </div>

          <div>
            {projects.map((p) => (
              <a
                key={p.id}
                href={p.github || personal.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 18px',
                  borderRadius: 'var(--radius-m)',
                  border: '1px solid var(--border)',
                  marginBottom: 12,
                  background: 'var(--bg-elevated)',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <span>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.98rem' }}>
                    {p.title}
                  </strong>
                  <br />
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {p.tech.join(' · ')}
                  </span>
                </span>
                <FiArrowUpRight color="var(--accent)" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
