import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Copy, Check } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { useLanguage } from '../i18n/useLanguage.js'
import useCopyEmail from '../hooks/useCopyEmail.js'
import projectsData from '../data/projects.json'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'

const HOME_FEATURED_NAMES = ['Animedle', 'Deb8', 'Coppay']

function Home() {
  const { t } = useLanguage()
  const { email, copied, copyEmail } = useCopyEmail()
  const [selectedProject, setSelectedProject] = useState(null)

  const allProjects = Array.isArray(projectsData.projects) ? projectsData.projects : []
  const featured = HOME_FEATURED_NAMES
    .map((name) => allProjects.find((p) => p.name === name))
    .filter(Boolean)

  return (
    <div id="home-page">
      <section id="home" className="flex">
        <img src="/img/profile.webp" alt={t.home.name} id="profile2" fetchpriority="high" />
        <div id="information">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.name}</h1>
          <h2 className="role">{t.home.role}</h2>
          <p className="tagline">{t.home.tagline}</p>
          <div className="links">
            <Link className="btn-primary" to="/projects">
              {t.home.viewProjects}
              <ArrowRight size={18} />
            </Link>
            <a
              className="btn-ghost"
              id="cv"
              href="/pdf/CV-Matias-Sesto.pdf"
              download="CV - Matias Sesto.pdf"
            >
              <Download size={18} />
              {t.home.downloadCv}
            </a>
          </div>
          <div className="social-links">
            <a
              href="https://github.com/Matiasjs1"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/matias-sesto-b5aa8b33a"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <button
              type="button"
              className={`copy-email-pill${copied ? ' copied' : ''}`}
              onClick={copyEmail}
              title={t.contact.copyEmail}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? t.contact.copied : email}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="home-featured flex">
        <div className="home-featured-header">
          <div>
            <h2>
              {t.home.featuredTitlePrefix}{' '}
              <span className="blue-text">{t.home.featuredTitleAccent}</span>
            </h2>
            <p className="home-featured-sub">{t.home.featuredSubtitle}</p>
          </div>
          <Link className="home-see-all" to="/projects">
            {t.home.seeAllProjects}
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="projects projects-featured">
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default Home
