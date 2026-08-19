import { motion } from 'framer-motion'
import {
  FiCode,
  FiDatabase,
  FiGitBranch,
  FiGithub,
  FiLayout,
  FiServer,
  FiSmartphone,
} from 'react-icons/fi'
import { SiCss, SiHtml5, SiJavascript, SiReact } from 'react-icons/si'
import { skills } from '../data/portfolioData.js'

const iconMap = {
  HTML5: SiHtml5,
  CSS3: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  'UI/UX': FiLayout,
  Git: FiGitBranch,
  GitHub: FiGithub,
  'Responsive Design': FiSmartphone,
  'REST APIs': FiServer,
  'Node.js (Basics)': FiCode,
  'MongoDB (Basics)': FiDatabase,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Toolkit</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill] || FiCode
            return (
              <motion.div
                className="skill-card"
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: (i % 4) * 0.06 }}
              >
                <span className="skill-icon">
                  <Icon />
                </span>
                <span className="skill-name">{skill}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
