import { useState, useMemo } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import projectsData from '../data/projects.json'

function Projects() {
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('featured')

  const projects = useMemo(
    () => (Array.isArray(projectsData.projects) ? projectsData.projects : []),
    []
  )

  const counts = useMemo(
    () => ({
      featured: projects.filter((p) => p.featured).length,
      fullstack: projects.filter((p) => (p.categories || []).includes('fullstack')).length,
      blockchain: projects.filter((p) => (p.categories || []).includes('blockchain')).length,
      all: projects.length,
    }),
    [projects]
  )

  const visibleProjects = useMemo(() => {
    if (filter === 'featured') return projects.filter((p) => p.featured)
    if (filter === 'fullstack') return projects.filter((p) => (p.categories || []).includes('fullstack'))
    if (filter === 'blockchain') return projects.filter((p) => (p.categories || []).includes('blockchain'))
    return projects
  }, [projects, filter])

  const tabs = [
    { key: 'featured', label: t.projects.filterFeatured, count: counts.featured },
    { key: 'fullstack', label: t.projects.filterFullstack, count: counts.fullstack },
    { key: 'blockchain', label: t.projects.filterBlockchain, count: counts.blockchain },
    { key: 'all', label: t.projects.filterAll, count: counts.all },
  ]

  return (
    <section id="projects" className="flex">
      <h2>
        <span className="blue-text">{t.projects.title.split(' ')[0]}</span>{' '}
        {t.projects.title.split(' ').slice(1).join(' ')}
      </h2>
      <p className="section-subtitle">{t.projects.subtitle}</p>

      <div className="filter-tabs" role="tablist" aria-label={t.projects.title}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={filter === tab.key}
            className={`filter-tab${filter === tab.key ? ' active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            <span>{tab.label}</span>
            <span className="filter-count">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="projects">
        {visibleProjects.map((proyecto) => (
          <ProjectCard
            key={proyecto.id}
            project={proyecto}
            onSelect={setSelectedProject}
          />
        ))}
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}

export default Projects
