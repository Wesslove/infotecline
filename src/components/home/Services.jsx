import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import './Services.css'

const services = [
  { title: 'Migration Microsoft 365', route: '/migration-m365', text: 'Audit, plan de migration, bascule et accompagnement. Messagerie, fichiers, Teams, SharePoint et sécurité.', action: 'Découvrir la migration', eyebrow: 'Transition vers le cloud' },
  { title: 'Cybersécurité M365', route: '/cybersecurite-m365', text: 'Sécurisez les identités, les données et la continuité de votre activité.', action: 'Sécuriser mon environnement', eyebrow: 'Protection & continuité' },
  { title: 'Automatisation Power Platform', route: '/automatisation', text: 'Workflows, applications métier et reporting pour simplifier vos processus.', action: 'Automatiser mes processus', eyebrow: 'Processus & performance' },
  { title: 'Packs Microsoft 365 Copilot', route: '/packs', text: 'Préparez votre environnement puis adoptez des agents adaptés à vos métiers.', action: 'Choisir un pack', eyebrow: 'IA & adoption' },
]

export default function Services({ showAllLink = true }) {
  return (
    <section id="solutions" className="services">
      <div className="wrap">
        <div className="services-head">
          <div>
            <p className="services-kicker">Nos expertises</p>
            <h2>Des solutions Microsoft 365 conçues pour vos enjeux</h2>
            <p className="services-intro">Migration, sécurité, automatisation et adoption : nous vous accompagnons à chaque étape de votre transformation digitale.</p>
          </div>
          {showAllLink && (
            <Link className="btn services-all" to="/solutions">
              Voir toutes les solutions <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article key={service.route} className={`service service-${index + 1}`}>
              <div className="service-top">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{service.eyebrow}</p>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to={service.route} aria-label={`${service.action} : ${service.title}`}>
                {service.action} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
