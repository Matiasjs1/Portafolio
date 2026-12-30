import { ArrowUpRight } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectDesc } from '../i18n'

function ProjectCard({ project, onSelect }) {
  const { lang, t } = useLanguage()
  const thumb = (project.images || []).find(Boolean)
  const desc = getProjectDesc(lang, project.name, project.description)
  const skills = project.skills || []
  const maxVisibleTags = 3
  const visibleSkills = skills.slice(0, maxVisibleTags)
  const extraCount = skills.length - maxVisibleTags

  return (
    <article className="project">
      <div className="project-thumb" onClick={() => onSelect(project)}>
        {thumb ? (
          <img src={thumb} alt={`${project.name} ${t.projects.thumbAlt}`} loading="lazy" />
        ) : (
          <div className="thumb-placeholder">{project.name.charAt(0)}</div>
        )}
        {project.url && <span className="project-badge">{t.projects.liveBadge}</span>}
      </div>
      <div className="project-info">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.team && <span className="project-role-tag">{t.projects.teamBadge}</span>}
        </div>
        <p className="tagline">{desc}</p>
      </div>
      <div className="project-tags">
        {visibleSkills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
        {extraCount > 0 && <span className="tag-extra">+{extraCount}</span>}
      </div>
      <div className="project-actions">
        <button className="details" onClick={() => onSelect(project)}>
          {t.projects.details}
        </button>
        {project.url && (
          <a
            className="details live"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            {t.projects.liveDemo}
            <ArrowUpRight size={14} />
          </a>
        )}
        {project.repository && (
          <a
            className="project-repo-btn"
            href={project.repository}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} - ${t.projects.repository}`}
            title={t.projects.repository}
          >
            <FiGithub size={17} />
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
