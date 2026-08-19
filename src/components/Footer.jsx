import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi'
import { personal } from '../data/portfolioData.js'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-text">© 2026 {personal.name}. Built with React.</span>

        <div className="footer-right">
          <div className="footer-socials">
            <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
          </div>
          <button className="back-to-top" onClick={scrollTop}>
            Back to top <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
