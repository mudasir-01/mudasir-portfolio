import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import { personal } from '../data/portfolioData.js'

const codeLines = [
  { tokens: [{ t: 'const ', c: 'tok-key' }, { t: 'developer ', c: '' }, { t: '= ', c: 'tok-punc' }, { t: '{', c: 'tok-punc' }] },
  { tokens: [{ t: '  name', c: 'tok-prop' }, { t: ': ', c: 'tok-punc' }, { t: "'Muhammad Mudasir'", c: 'tok-string' }, { t: ',', c: 'tok-punc' }] },
  { tokens: [{ t: '  role', c: 'tok-prop' }, { t: ': ', c: 'tok-punc' }, { t: "'Frontend Developer'", c: 'tok-string' }, { t: ',', c: 'tok-punc' }] },
  { tokens: [{ t: '  base', c: 'tok-prop' }, { t: ': ', c: 'tok-punc' }, { t: "'Lahore, PK'", c: 'tok-string' }, { t: ',', c: 'tok-punc' }] },
  { tokens: [{ t: '  stack', c: 'tok-prop' }, { t: ': ', c: 'tok-punc' }, { t: "['React', 'JS', 'CSS3']", c: 'tok-string' }, { t: ',', c: 'tok-punc' }] },
  { tokens: [{ t: '  available', c: 'tok-prop' }, { t: ': ', c: 'tok-punc' }, { t: 'true', c: 'tok-key' }] },
  { tokens: [{ t: '}', c: 'tok-punc' }, { t: ';', c: 'tok-punc' }] },
]

function scrollToId(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" className="intro">
      <div className="intro-glow" aria-hidden="true" />

      <div className="container">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <h1 className="intro-greeting">
            Hi, I'm {personal.name}
            <span className="role">{personal.title}</span>
          </h1>

          <p className="intro-text">{personal.tagline}</p>

          <div className="intro-actions">
            <button className="btn btn-primary" onClick={() => scrollToId('#projects')}>
              View My Projects <FiArrowRight />
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToId('#contact')}>
              <FiMail /> Contact Me
            </button>
          </div>
        </motion.div>

        <motion.div
          className="intro-panel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          <div className="code-panel">
            <div className="code-panel-bar">
              <div className="dots">
                <span />
                <span />
                <span />
              </div>
              <span className="filename">developer.js</span>
            </div>
            <div className="code-panel-body">
              {codeLines.map((line, i) => (
                <motion.div
                  className="code-line"
                  key={i}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}
                >
                  <span className="ln">{i + 1}</span>
                  <span>
                    {line.tokens.map((tok, j) => (
                      <span key={j} className={tok.c}>
                        {tok.t}
                      </span>
                    ))}
                    {i === codeLines.length - 1 && <span className="code-cursor" />}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="code-panel-tags">
              <span className="tag-chip">React</span>
              <span className="tag-chip">JavaScript</span>
              <span className="tag-chip">Responsive UI</span>
              <span className="tag-chip">Git</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
