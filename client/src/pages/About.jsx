import { useState } from 'react'
import { GraduationCap, ExternalLink } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'
import CertificateModal from '../components/CertificateModal'

function About() {
  const { t } = useLanguage()
  const [course, setCourse] = useState(null)

  return (
    <section id="about" className="flex">
      <h2>
        {t.about.title.split(' ')[0]}{' '}
        <span className="blue-text">{t.about.title.split(' ').slice(1).join(' ')}</span>
      </h2>

      <div className="about-intro">
        <div>
          <p className="about-lead">{t.about.lead}</p>
          <div className="value-chips">
            {t.about.values.map((v) => (
              <span className="value-chip" key={v}>{v}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="facts-grid">
        {t.about.facts.map((f) => (
          <div className="fact" key={f.label}>
            <span className="fact-label">{f.label}</span>
            <span className="fact-value">{f.value}</span>
          </div>
        ))}
      </div>

      <h2>
        <span className="blue-text">{t.about.skillsTitle.split(' ')[0]}</span>{' '}
        {t.about.skillsTitle.split(' ').slice(1).join(' ')}
      </h2>
      <div className="skills-groups">
        {t.about.skillGroups.map((g) => (
          <div
            className={`skill-group${g.compact ? ' skill-group-compact' : ''}`}
            key={g.label}
          >
            <h3 className="skill-group-label">{g.label}</h3>
            <div className="skill-tiles">
              {g.items.map((s) => (
                <div className="skill-tile zoom" key={s.name} title={s.name}>
                  <img
                    src={`/img/skills/${s.img}`}
                    alt={s.name}
                    className={s.invertDark ? 'invert-dark' : undefined}
                  />
                  <p>{s.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h2>
        <span className="blue-text">{t.about.experienceTitle.split(' ')[0]}</span>{' '}
        {t.about.experienceTitle.split(' ').slice(1).join(' ')}
      </h2>
      <div className="timeline">
        {t.about.experience.map((x) => (
          <div className="timeline-card" key={x.title}>
            <h3>{x.title}</h3>
            <p className="timeline-org">{x.org}</p>
            <p className="timeline-dates">{x.dates}</p>
            <ul className="timeline-bullets">
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>
        <span className="blue-text">{t.about.educationTitle.split(' ')[0]}</span>{' '}
        {t.about.educationTitle.split(' ').slice(1).join(' ')}
      </h2>
      <div className="timeline">
        {t.about.education.map((e) => (
          <div className="timeline-card" key={e.title}>
            <h3>{e.title}</h3>
            <p className="timeline-org">{e.org}</p>
            <p className="timeline-dates">{e.dates}</p>
            {e.note && <p className="timeline-note">{e.note}</p>}
          </div>
        ))}
      </div>

      <h2>
        <span className="blue-text">{t.about.coursesTitle.split(' ')[0]}</span>{' '}
        {t.about.coursesTitle.split(' ').slice(1).join(' ')}
      </h2>
      <div className="courses-grid">
        {t.about.courses.map((c) => {
          const hasCert = Boolean(c.cert)
          const meta = [c.provider, c.hours, c.year].filter(Boolean).join(' · ')
          if (hasCert) {
            return (
              <button
                className="course-card zoom"
                key={c.id || c.title}
                onClick={() => setCourse(c)}
              >
                <div className="course-card-top">
                  <GraduationCap size={24} stroke="var(--accent)" />
                  <span className="course-cert-badge">
                    {t.about.viewCert}
                    <ExternalLink size={12} />
                  </span>
                </div>
                <span className="course-card-title">{c.title}</span>
                <span className="course-card-meta">{meta}</span>
              </button>
            )
          }
          return (
            <article className="course-card course-card-static" key={c.id || c.title}>
              <GraduationCap size={24} stroke="var(--accent)" />
              <span className="course-card-title">{c.title}</span>
              <span className="course-card-meta">{meta}</span>
              <span className="course-card-note">{t.about.certOnRequest}</span>
            </article>
          )
        })}
      </div>

      <CertificateModal course={course} onClose={() => setCourse(null)} />
    </section>
  )
}

export default About
