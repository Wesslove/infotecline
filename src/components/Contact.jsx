import { contactEmail, dpoEmail } from '../content/home'
import PageHero from './ui/PageHero'
import './Contact.css'

const MapIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5.2 3h3l1.5 5-2 1.5a16 16 0 0 0 7.8 7.8l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2C10.9 21.8 2.2 13.1 2 4.2A2 2 0 0 1 5.2 3Z" />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
  </svg>
)

export default function Contact() {
  return (
    <main id="contact" className="contact-page">
      <PageHero
        className="page-hero--solutions contact-page-hero"
        label="Infotecline"
        title="Nous contacter"
        text="Nous sommes à votre disposition pour échanger sur vos projets de transformation digitale."
        actionLabel="Nous écrire"
        actionHref={`mailto:${contactEmail}`}
      />
      <div className="wrap">
        <section className="contact-location" aria-labelledby="location-title">
          <iframe
            className="contact-map"
            title="Localisation d’Infotecline à Dudelange"
            src="https://www.openstreetmap.org/export/embed.html?bbox=6.074361%2C49.469876%2C6.094361%2C49.489876&amp;layer=mapnik&amp;marker=49.479876%2C6.084361"
            loading="lazy"
          />
          <div className="contact-location-copy">
            <p className="contact-location-label">Luxembourg</p>
            <h2 id="location-title"><MapIcon /> Nous trouver</h2>
            <p className="contact-address">16 Rue Lenz, 3509 Dudelange, Luxembourg</p>
            <p className="contact-note">Un accompagnement humain, rapide et proche de vos équipes sur site ou à distance.</p>
            <div className="contact-actions">
              <a
                className="contact-button contact-button-primary"
                href="https://www.openstreetmap.org/directions?from=&to=49.479876%2C6.084361"
                target="_blank"
                rel="noreferrer"
              >
                Itinéraire
              </a>
              <a className="contact-button contact-button-secondary" href={`mailto:${contactEmail}`}>
                Nous écrire
              </a>
            </div>
          </div>
        </section>

        <section className="contact-grid" aria-label="Informations de contact">
          <article className="contact-card">
            <h2><MailIcon /> Email</h2>
            <p>Email principal : <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
            <p>DPO : <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a></p>
          </article>

          <article className="contact-card">
            <h2><PhoneIcon /> Téléphone</h2>
            <p>Lux : <a href="tel:+352671511583">+352 671 511 583</a></p>
            <p>Fr : <a href="tel:+33671637434">+33 6 71 63 74 34</a></p>
          </article>

          <article className="contact-card">
            <h2><ClockIcon /> Disponibilité</h2>
            <p>Du lundi au vendredi</p>
            <p>9h – 18h</p>
          </article>

          <article className="contact-card">
            <h2><GlobeIcon /> Zone d’intervention</h2>
            <p>France &amp; Benelux</p>
            <p>Sur site ou à distance</p>
          </article>
        </section>
      </div>
    </main>
  )
}