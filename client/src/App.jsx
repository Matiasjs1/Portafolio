import { useEffect } from 'react'
import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Mail, Check } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import { useLanguage } from './i18n/useLanguage.js'
import useCopyEmail from './hooks/useCopyEmail.js'

// Vuelve arriba al cambiar de ruta (el navegador no lo hace solo con react-router)
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  const { t } = useLanguage()
  return (
    <section id="not-found" className="flex">
      <h1>404</h1>
      <p>{t.notFound.title}</p>
    </section>
  )
}

function App() {
  const { t } = useLanguage()
  const { email, copied, copyEmail } = useCopyEmail()
  const year = new Date().getFullYear()

  useEffect(() => {
    document.title = `${t.home.name} - ${t.footer.line}`
  }, [t])

  return (
    <div className="app">
      <div className="home-glow" aria-hidden="true"></div>
      <Navbar />
      <main>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <div className="footer-inner">
          <p>© {year} {t.home.name} · {t.footer.line}</p>
          <div className="footer-links">
            <button
              type="button"
              className={`footer-email-btn${copied ? ' copied' : ''}`}
              onClick={copyEmail}
              title={t.contact.copyEmail}
            >
              {copied ? <Check size={15} /> : <Mail size={15} />}
              <span>{copied ? t.contact.copied : email}</span>
            </button>
            <a
              href="https://github.com/Matiasjs1"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FiGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/matias-sesto-b5aa8b33a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FiLinkedin size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
