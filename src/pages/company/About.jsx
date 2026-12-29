import './AboutPage.css'
import PageHero from '../../components/ui/PageHero'


const stats = [
  ['+100', 'Utilisateurs formés'],
  ['60 %', 'de tâches automatisées'],
  ['48 h', 'pour un plan d’action'],
]

const reasons = [
  {
    title: 'Approche copilote',
    text: 'Nous co-construisons avec vos équipes, pas à leur place.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Livrables clairs',
    text: 'Documentation, modèles et bonnes pratiques à chaque étape.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Focalisé résultats',
    text: 'Gains mesurables de productivité et de sécurité.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
]

const services = [
  {
    title: 'Microsoft 365',
    icon: (
      <div className="microsoft-grid" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
    ),
  },
  {
    title: 'Migration',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3 20 9M14 3v6h6M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9M8 13l3 3 5-5" />
      </svg>
    ),
  },
  {
    title: 'Sécurité',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Support N3',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    ),
  },
]

const values = ['Qualité', 'Innovation', 'Proximité', 'Sécurité']

export default function About() {
  return (
    <main className="about-page">
      <PageHero
        className="page-hero--solutions about-page-hero"
        label="Infotecline"
        title="À propos d’Infotecline"
        text="Infotecline accompagne les entreprises dans leur transformation digitale grâce à des solutions IT innovantes. Notre expertise garantit que votre organisation reste compétitive et performante dans un environnement technologique en constante évolution."
        actionLabel="Nous contacter"
        actionTo="/contact"
      />
      <div className="wrap">
        <section className="about-stats" aria-label="Quelques chiffres">
          {stats.map(([value, label]) => (
            <article className="about-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </section>

        <section className="about-why" aria-labelledby="why-title">
          <h2 id="why-title">Pourquoi nous choisir ?</h2>
          <div className="about-reasons">
            {reasons.map(reason => (
              <article className="about-reason" key={reason.title}>
                <div className="about-reason-icon">{reason.icon}</div>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-services" aria-labelledby="services-title">
          <h2 id="services-title">Nos services</h2>
          <div className="about-services-grid">
            {services.map(service => (
              <article className="about-service" key={service.title}>
                <div className="about-service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="about-values" aria-labelledby="values-title">
          <h2 id="values-title">Nos engagements</h2>
          <div className="about-values-grid">
            {values.map(value => (
              <div className="about-value" key={value}><i aria-hidden="true" />{value}</div>
            ))}
          </div>
        </section>

        <section className="about-partners" aria-labelledby="partners-title">
          <h2 id="partners-title">Nos partenaires</h2>
          <div className="about-partners-grid">
            <article className="about-partner">
              <div className="about-partner-main">
                <img src={`${import.meta.env.BASE_URL}images/jdc-groupe-light.png`} alt="Logo JCD Groupe" />
                <div>
                  <p>Partenaire principal</p>
                  <h3>JCD Groupe</h3>
                </div>
              </div>
              <p className="about-partner-description">
                JCD Groupe est une entreprise de services basée à Metz, qui accompagne les organisations dans leurs projets
                informatiques et professionnels. Elle propose des solutions globales en informatique, développement,
                impression, cybersécurité, télécommunication, formation et aménagement de bureaux, avec une approche
                sur-mesure. Grâce à sa proximité et à son sens du service, JCD Groupe s’impose comme un partenaire de
                confiance pour les entreprises du Grand Est.
              </p>
            </article>

            <article className="about-partner about-microsoft">
              <div className="microsoft-grid microsoft-grid-large" aria-hidden="true">
                <i /><i /><i /><i />
              </div>
              <div>
                <h3>Microsoft</h3>
                <p className="about-partner-label">Microsoft Network Partner</p>
                <p className="about-partner-description">
                  En tant que membre du Microsoft Partner Network, nous nous connectons à l’écosystème Microsoft pour vous
                  offrir des solutions fiables et conformes aux standards technologiques.
                </p>
              </div>
            </article>
          </div>
        </section>

        <div className="about-cta">
         
        </div>
      </div>
    </main>
  )
}
