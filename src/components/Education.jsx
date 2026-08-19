import { motion } from 'framer-motion'
import { FiBookOpen, FiCode } from 'react-icons/fi'
import { education } from '../data/portfolioData.js'

const icons = [FiBookOpen, FiCode]

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Background</span>
          <h2 className="section-title">Education &amp; Learning</h2>
        </motion.div>

        <div className="education-grid">
          {education.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                className="edu-card"
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.1 }}
              >
                <div className="edu-icon">
                  <Icon />
                </div>
                <h3 className="edu-title">{item.title}</h3>
                <div className="edu-place">{item.place}</div>
                <p className="edu-desc">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
