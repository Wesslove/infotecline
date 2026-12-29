import './Automatisation.css'
import PageHero from '../../components/ui/PageHero'

const builds = [
  ['Workflows Power Automate', ['Approbations, notifications, SLA', 'ETL léger (SharePoint, Dataverse, SQL)', 'Documents dynamiques (Word → PDF)', 'Connecteurs personnalisés & API']],
  ['Applications Power Apps', ['Canvas (mobile & desktop)', 'Model-driven / Dataverse', 'Rôles & sécurité granulaire', 'Expérience utilisateur soignée']],
  ['Data & Reporting', ['Power BI : tableaux de bord', 'Mesures DAX et gouvernance', 'Suivi des KPI opérationnels', 'Centre d’excellence (CoE) starter kit']],
]

const useCases = [
  ['Demandes RH & notes de frais', 'Formulaires standardisés, approbations multi-niveaux, stockage sécurisé, génération automatique de PDF, archivage.'],
  ['Relation client & tickets', 'Portail client, routage automatique des tickets, SLA, intégration Teams/Outlook, rapports Power BI.'],
  ['Intégration Business Central', 'Connecteurs personnalisés, synchronisation avec SharePoint/Teams, saisie assistée depuis Power Apps.'],
  ['Qualité & QHSE', 'Inspections terrain offline, checklist photo/GPS, workflow de non-conformités, plan d’actions.'],
  ['Automatisation des processus internes', 'Centralisez vos demandes IT, RH et achats dans un portail unique et automatisez vos workflows de validation.'],
]

export default function Automatisation() {
  return (
    <main className="power-page">
      <PageHero
        className="page-hero--solutions power-page-hero"
        label="Power Platform"
        title="Automatisation"
        supportingText="– Accélérez vos processus avec Power Automate &amp; Power Apps"
        text="Workflows Power Automate, apps Canvas/Model-driven, intégrations Business Central et connecteurs personnalisés."
        actionLabel="Échanger sur votre automatisation"
        actionTo="/contact"
        rightContent={
          <div className="power-card power-results">
            <h2>Résultats rapides</h2>
            <ul>
              <li>Réduction du temps de traitement (x2 à x5)</li>
              <li>Traçabilité et conformité intégrées</li>
              <li>Moins d’erreurs manuelles</li>
              <li>Automatisation inter-applications (M365/ERP/CRM)</li>
            </ul>
          </div>
        }
      />

      <section className="power-section" id="offre">
        <div className="power-container">
          <h2 className="power-section-title">Ce que nous construisons</h2>
          <div className="power-grid power-grid-3">
            {builds.map(([title, items]) => (
              <article className="power-card" key={title}>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="power-section" id="usecases">
        <div className="power-container">
          <h2 className="power-section-title">Cas d’usage concrets</h2>
          <div className="power-usecases">
            {useCases.map(([title, text]) => (
              <article className="power-card power-usecase" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="power-section" id="gouvernance">
        <div className="power-container">
          <h2 className="power-section-title">Gouvernance &amp; sécurité</h2>
          <div className="power-grid power-grid-3">
            <article className="power-card"><h3>Environnements &amp; ALM</h3><p>Dev/TEST/Prod, solutions, pipelines, contrôle de versions et déploiements.</p></article>
            <article className="power-card"><h3>Connecteurs &amp; DLP</h3><p>Politiques DLP, connecteurs approuvés, supervision et logs.</p></article>
            <article className="power-card"><h3>Coût &amp; capacité</h3><p>Optimisation des licences, quotas, performances et monitoring.</p></article>
          </div>
        </div>
      </section>
    </main>
  )
}
