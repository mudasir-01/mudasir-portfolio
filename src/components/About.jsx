import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { aboutPoints, stats } from '../data/portfolioData.js'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="eyebrow">About</span>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p>
              I'm a frontend developer based in Lahore, Pakistan, with a year of hands-on
              experience turning designs into fast, responsive, and accessible web interfaces.
              I care about the details that make an interface feel right — spacing, motion,
              and how a layout holds up on any screen.
            </p>
            <p>
              My work centers on React and modern JavaScript, building reusable components
              and clean UI that's easy to maintain and easy to use. I enjoy the full loop of
              frontend development: from structuring semantic HTML to fine-tuning UX details
              that most people won't notice — but will feel.
            </p>

            <div className="about-points">
              {aboutPoints.map((point) => (
                <span className="point-chip" key={point}>
                  <FiCheck /> {point}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="stats-grid"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
