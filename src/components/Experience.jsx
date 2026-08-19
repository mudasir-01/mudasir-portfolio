import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Career</span>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="timeline">
          {experience.map((item, i) => (
            <motion.div
              className="timeline-item"
              key={item.role + item.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.1 }}
            >
              <span className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-head">
                  <span className="timeline-role">{item.role}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <div className="timeline-location">
                  <FiMapPin /> {item.location}
                </div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
