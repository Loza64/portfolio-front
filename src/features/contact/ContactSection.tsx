import { lazy, Suspense } from 'react'
import { socialLinks } from '@/config/profile'
import { SectionsEnum } from '@/enum/sections'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'
import styles from './ContactSection.module.css'

const ContactForm = lazy(() => import('./ContactForm'))

export default function ContactSection() {
  const { t } = useLanguage()

  return (
    <section
      id={SectionsEnum.CONTACT}
      className="section"
      aria-labelledby="contact-title"
    >
      <div className={cn('container', styles.contact)}>
        <div>
          <h2 id="contact-title" className="section-title">
            {t.contact.title}
          </h2>
          <p className="section-lead">{`// ${t.contact.lead}`}</p>
          <p className={styles.contact__text}>{t.contact.text}</p>

          <ul className={styles.contact__links}>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Suspense
          fallback={<div className={styles.placeholder} aria-hidden="true" />}
        >
          <ContactForm />
        </Suspense>
      </div>
    </section>
  )
}
