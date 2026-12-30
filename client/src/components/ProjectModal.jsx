import { useEffect, useState } from 'react'
import { ExternalLink, X, Images, Play } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectDesc, getProjectMeta } from '../i18n'
import Carousel from './Caroussel'

function ProjectModal({ project, onClose }) {
  const { lang, t } = useLanguage()
  const [mediaTab, setMediaTab] = useState('gallery')

  useEffect(() => {
    setMediaTab('gallery')
  }, [project])

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const meta = getProjectMeta(lang, project.name)
  const hasImages = (project.images || []).length > 0
  const hasVideo = Boolean(project.video)
  const hasBothMedia = hasImages && hasVideo

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <h3>{project.name}</h3>
            {project.team && <span className="project-role-tag">{t.projects.teamBadge}</span>}
          </div>
          <div className="header-actions">
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                aria-label={t.projects.repository}
                title={t.projects.repository}
                className="modal-link-pill"
              >
                <FiGithub size={16} />
                <span>GitHub</span>
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={t.projects.liveDemo}
                title={t.projects.liveDemo}
                className="modal-link-pill accent"
              >
                <ExternalLink size={15} />
                <span>{t.projects.liveDemo}</span>
              </a>
            )}
            <button className="modal-close" onClick={onClose} aria-label={t.projects.close}>
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body">
          {hasBothMedia && (
            <div className="modal-media-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mediaTab === 'gallery'}
                className={`media-tab${mediaTab === 'gallery' ? ' active' : ''}`}
                onClick={() => setMediaTab('gallery')}
              >
                <Images size={15} />
                {t.projects.tabGallery}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mediaTab === 'video'}
                className={`media-tab${mediaTab === 'video' ? ' active' : ''}`}
                onClick={() => setMediaTab('video')}
              >
                <Play size={15} />
                {t.projects.tabVideo}
              </button>
            </div>
          )}

          {hasImages && (!hasBothMedia || mediaTab === 'gallery') && (
            <Carousel images={project.images} projectName={project.name} />
          )}

          {hasVideo && (!hasBothMedia || mediaTab === 'video') && (
            <div className="video-wrapper">
              <iframe src={project.video} title={`${project.name} demo`} allowFullScreen loading="lazy" />
            </div>
          )}

          {meta ? (
            <>
              <div className="modal-section">
                <h4>{t.projects.challengeLabel}</h4>
                <p className="modal-description">{meta.challenge}</p>
              </div>
              {meta.role && (
                <div className="modal-section">
                  <h4>{t.projects.roleLabel}</h4>
                  <p className="modal-description">{meta.role}</p>
                </div>
              )}
              <div className="modal-section">
                <h4>{t.projects.impactLabel}</h4>
                <p className="modal-description modal-impact">{meta.impact}</p>
              </div>
            </>
          ) : (
            <div className="modal-section">
              <h4>{t.projects.aboutLabel}</h4>
              <p className="modal-description">{getProjectDesc(lang, project.name, project.description)}</p>
            </div>
          )}

          {(project.skills || []).length > 0 && (
            <div className="modal-section">
              <h4>{t.projects.stackLabel}</h4>
              <div className="modal-tags">
                {(project.skills || []).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
