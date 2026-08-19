import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/portfolioData.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Work</span>
          <h2 className="section-title">
            Featured Projects <span className="count-badge">({projects.length})</span>
          </h2>
          <p className="section-sub">
            A selection of projects showing how I approach layout, interaction, and clean
            frontend code.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.article
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 2) * 0.1 }}
            >
              <div className="project-thumb">
                <span className="thumb-mark">
                  {project.title
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                {project.status && (
                  <span className="status-pill">
                    <span /> {project.status}
                  </span>
                )}
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.demo && (
                    <a
                      className="demo"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      className="code"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FiGithub /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="projects-more">// more projects coming soon</p>
      </div>
    </section>
  )
}
