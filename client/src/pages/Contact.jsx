import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react'
import { FiLinkedin, FiGithub } from 'react-icons/fi'
import { useLanguage } from '../i18n/useLanguage.js'
import useCopyEmail from '../hooks/useCopyEmail.js'

function Contact() {
  const { t } = useLanguage()
  const { email, copied, copyEmail } = useCopyEmail()

  return (
    <section id="contact" className="flex">
      <h2>
        {t.contact.titlePrefix}{' '}
        <span className="blue-text">{t.contact.titleAccent}</span>
      </h2>
      <p id="contact-lead">{t.contact.lead}</p>
      <div id="contact-cards">
        <div className="contact-card">
          <Mail size={26} />
          <h3>{t.contact.email}</h3>
          <p className="contact-email-text">{email}</p>
          <div className="contact-card-actions">
            <button
              type="button"
              className={`contact-action-btn primary${copied ? ' copied' : ''}`}
              onClick={copyEmail}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? t.contact.copied : t.contact.copyEmail}
            </button>
            <a className="contact-action-btn" href={`mailto:${email}`}>
              {t.contact.sendEmail}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="contact-card">
          <FiLinkedin size={26} />
          <h3>{t.contact.linkedin}</h3>
          <p>/in/matias-sesto</p>
          <div className="contact-card-actions">
            <a
              className="contact-action-btn"
              href="https://www.linkedin.com/in/matias-sesto-b5aa8b33a"
              target="_blank"
              rel="noreferrer"
            >
              {t.contact.openProfile}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="contact-card">
          <FiGithub size={26} />
          <h3>{t.contact.github}</h3>
          <p>@Matiasjs1</p>
          <div className="contact-card-actions">
            <a
              className="contact-action-btn"
              href="https://github.com/Matiasjs1"
              target="_blank"
              rel="noreferrer"
            >
              {t.contact.openProfile}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
      <p id="contact-location">{t.contact.location}</p>
    </section>
  )
}

export default Contact
