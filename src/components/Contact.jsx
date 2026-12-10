import { useEffect, useState } from 'react'
import { meta, ui } from '../data/content'
import { useLang } from '../context/AppContext'
import styles from './Contact.module.css'

const COPY_FEEDBACK_MS = 2500

export default function Contact() {
  const { lang } = useLang()
  const t = ui[lang].contact
  // 'idle' | 'copied' | 'failed'
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = setTimeout(() => setCopyState('idle'), COPY_FEEDBACK_MS)
    return () => clearTimeout(timer)
  }, [copyState])

  // mailto: does nothing for visitors without a mail app, so offer the address itself
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  const links = [
    { label: 'Email',    value: meta.email,                                              href: `mailto:${meta.email}`, desc: t.emailDesc    },
    { label: 'GitHub',   value: meta.github.replace('https://', ''),                    href: meta.github,            desc: t.githubDesc   },
    { label: 'LinkedIn', value: meta.linkedin.replace('https://', '').replace(/\/$/, ''), href: meta.linkedin,        desc: t.linkedinDesc },
    { label: 'Website',  value: meta.domain,                                             href: `https://${meta.domain}`, desc: t.websiteDesc },
  ]

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>{t.sectionLabel}</span>
          <h2 id="contact-heading" className={styles.heading}>
            {t.heading}<br />
            <span className={styles.headingOutline}>{t.headingOutline}</span>
          </h2>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.body}>{t.body}</p>
          <div className={styles.actions}>
            <a href={`mailto:${meta.email}`} className="btn-primary">
              {t.sendMessage}
            </a>
            <button type="button" className="btn-outline" onClick={copyEmail}>
              {copyState === 'copied' ? t.emailCopied : t.copyEmail}
            </button>
          </div>
          <p className={styles.copyStatus} role="status">
            {copyState === 'copied' ? t.emailCopied : copyState === 'failed' ? t.copyFailed : ''}
          </p>
        </div>

        <div className={styles.right}>
          {/* role="list" keeps list semantics in Safari, which drops them when list-style is none */}
          <ul className={styles.linkList} role="list">
            {links.map(({ label, value, href, desc }, i) => (
              <li key={label} className={styles.linkItem}>
                <a
                  href={href}
                  className={styles.linkRow}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                >
                  <span className={styles.linkNum} aria-hidden="true">0{i + 1}.</span>
                  <span className={styles.linkMid}>
                    <span className={styles.linkLabel}>{label}</span>
                    <span className={styles.linkDesc}>{desc}</span>
                  </span>
                  <span className={styles.linkValue}>{value}</span>
                  <span className={styles.linkArrow} aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.avail}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>{t.available}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
