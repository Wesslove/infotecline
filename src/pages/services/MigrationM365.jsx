import './MigrationM365.css'
import PageHero from '../../components/ui/PageHero'

const whyCards = [
  ['Collaboration fluide', 'Édition co-auteur, partage maîtrisé, réunions Teams et boucle de feedback en temps réel.'],
  ['Accès sécurisé', 'MFA, accès conditionnel, gestion d’identités avec Entra ID, conformité et traçabilité.'],
  ['Optimisation des coûts', 'Moins d’infrastructure à maintenir, licences adaptées à l’usage, montée en charge simplifiée.'],
]

const methodology = [
  ['1) Audit & plan', ['Cartographie systèmes & dépendances', 'Plan de migration et jalons', 'Stratégie de cutover / staged', 'Gestion des risques & roll-back']],
  ['2) Pilotes & bascule', ['Groupes pilotes représentatifs', 'Automatisation SPMT/Graph/PowerShell', 'Fenêtres de migration maîtrisées', 'Supervision et journalisation']],
  ['3) Adoption & sécurité', ['Guides & sessions de formation', 'Politique de partage & DLP', 'Gouvernance Teams / SharePoint', 'Support hypercare et documentation']],
]

const faq = [
  ['Combien de temps prend une migration ?', 'De quelques jours à plusieurs semaines selon la volumétrie, la complexité et la stratégie (cutover ou progressive).'],
  ['Peut-on migrer le week-end ?', 'Oui, nous planifions des fenêtres de bascule en heures creuses avec plan de retour en arrière.'],
  ['Quid de la sécurité ?', 'Activation MFA, durcissement des stratégies, préconfiguration des garde-fous (DLP, liens de partage).'],
]

export default function MigrationM365() {
  return (
    <main className="migration-page">
      <PageHero
        className="page-hero--solutions migration-page-hero"
        label="Service"
        title="Migration Microsoft 365"
        supportingText="Passez au cloud sans friction"
        text="Audit, plan de migration, pilotes, bascule et accompagnement utilisateur. Messagerie, fichiers, Teams, SharePoint et sécurité."
        actionLabel="Échanger sur votre migration"
        actionTo="/contact"
        rightContent={
          <div className="migration-card migration-coverage">
            <h2>Ce que nous prenons en charge</h2>
            <div className="migration-coverage-grid">
              <ul>
                <li>Inventaire & volumétrie (on-prem / cloud)</li>
                <li>Stratégie de coexistence (hybride)</li>
                <li>Migration Exchange Online</li>
                <li>Transfert fichiers vers OneDrive/SharePoint</li>
              </ul>
              <ul>
                <li>Déploiement Teams & canaux</li>
                <li>Durcissement sécurité (MFA, Entra ID)</li>
                <li>Communication & formation utilisateurs</li>
                <li>Support post-bascule (hypercare)</li>
              </ul>
            </div>
          </div>
        }
      />

      <section className="migration-section">
        <div className="migration-container">
          <h2 className="migration-section-title">Pourquoi migrer vers Microsoft 365&nbsp;?</h2>
          <div className="migration-grid migration-grid-3">
            {whyCards.map(([title, text]) => (
              <article className="migration-card" key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="migration-section">
        <div className="migration-container">
          <h2 className="migration-section-title">Méthodologie & livrables</h2>
          <div className="migration-grid migration-grid-3">
            {methodology.map(([title, items]) => (
              <article className="migration-card" key={title}>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="migration-section">
        <div className="migration-container">
          <h2 className="migration-section-title">Indicateurs clés</h2>
          <div className="migration-kpis">
            <div className="migration-kpi"><strong>0 perte</strong>de données</div>
            <div className="migration-kpi"><strong>100 %</strong>utilisateurs migrés</div>
            <div className="migration-kpi"><strong>J → J+1</strong>continuité</div>
            <div className="migration-kpi"><strong>≤ 10 min</strong>temps de coupure moyen</div>
          </div>
        </div>
      </section>

      <section className="migration-section">
        <div className="migration-container">
          <h2 className="migration-section-title">FAQ</h2>
          <div className="migration-grid migration-grid-3">
            {faq.map(([question, answer]) => (
              <article className="migration-card" key={question}><h3>{question}</h3><p>{answer}</p></article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
