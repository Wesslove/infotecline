import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import './Solutions.css'
import PageHero from '../../components/ui/PageHero'

const expertise = [
  { title: 'Migration Microsoft 365', route: '/migration-m365', category: 'Moderniser', text: 'Échanger, migrer et adopter Microsoft 365 avec continuité et sécurité.', featured: true },
  { title: 'Cybersécurité M365', route: '/cybersecurite-m365', category: 'Sécuriser', text: 'Protéger les identités, les données et l’activité des équipes.', featured: true },
  { title: 'Automatisation Power Platform', route: '/automatisation', category: 'Automatiser', text: 'Simplifier les processus avec Power Automate, Power Apps et Power BI.', featured: true },
  { title: 'Microsoft SharePoint', route: '/sharepoint', category: 'Collaborer', text: 'Structurer, gouverner et sécuriser les contenus et les espaces collaboratifs.' },
  { title: 'Microsoft Teams', route: '/teams', category: 'Collaborer', text: 'Déployer une communication et une collaboration efficaces.' },
  { title: 'Copilot Studio', route: '/copilot-studio', category: 'Intelligence artificielle', text: 'Créer des copilotes personnalisés adaptés aux usages de vos équipes.' },
  { title: 'Packs Microsoft 365 Copilot', route: '/packs', category: 'Adopter', text: 'Préparer l’environnement Microsoft 365 et déployer des agents Copilot métier.' },
]

export default function Solutions() {
  return (
    <main className="expertises-page">
      <PageHero
        className="page-hero--solutions"
        label="Nos expertises"
        title="Des solutions Microsoft 365 pensées pour vos enjeux"
        text="Infotecline vous accompagne de l’audit à l’adoption : migration, sécurité, automatisation, collaboration et intelligence artificielle."
        actionLabel="Échanger sur votre projet"
        actionTo="/contact"
      />

      <section className="expertises-list">
        <div className="expertises-container">
          <div className="expertises-heading">
            <p>Explorer nos expertises</p>
            <h2>Choisir la bonne solution pour chaque étape</h2>
          </div>
          <div className="expertises-grid">
            {expertise.map((item, index) => (
              <article className={`expertise-card${item.featured ? ' expertise-featured' : ''}`} key={item.route}>
                <div className="expertise-card-top">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item.category}</p>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link to={item.route}>Découvrir <ArrowRight size={18} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="expertises-method">
        <div className="expertises-container">
          <p>Notre approche</p>
          <h2>Un accompagnement de bout en bout</h2>
          <ol>
            <li><span>01</span><strong>Comprendre</strong><p>Identifier les besoins, les contraintes et les priorités.</p></li>
            <li><span>02</span><strong>Concevoir</strong><p>Cadrer la solution, le périmètre et les livrables.</p></li>
            <li><span>03</span><strong>Déployer</strong><p>Mettre en œuvre avec vos équipes et tester les usages.</p></li>
            <li><span>04</span><strong>Accompagner</strong><p>Former, transmettre et assurer la montée en autonomie.</p></li>
          </ol>
        </div>
      </section>

      <section className="expertises-cta">
        <div className="expertises-container">
          <div>
            <p>Votre projet</p>
            <h2>Quel défi souhaitez-vous résoudre ?</h2>
          </div>
          <Link to="/contact">Nous contacter <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  )
}
