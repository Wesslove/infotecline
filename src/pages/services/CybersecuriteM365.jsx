import './CybersecuriteM365.css'
import PageHero from '../../components/ui/PageHero'

const securityBlocks = [
  ['Identités & accès', ['MFA & authentification sans mot de passe', 'Politiques d’accès conditionnel', 'Comptes à privilèges & PIM', 'Gouvernance des groupes & invités']],
  ['Durcissement M365', ['Baseline sécurité Exchange/SharePoint/Teams', 'Protection des données (DLP, étiquettes)', 'Gestion appareils (Intune) & conformité', 'Journalisation & alertes']],
  ['Sauvegarde & continuité', ['Backups dédiés Microsoft 365', 'Plans RPO/RTO & tests de restauration', 'Isolation logique & rétention', 'Runbooks de reprise']],
]

const incidents = [
  ['Détection & triage', 'Analyse des signaux (alertes, journaux), qualification, confinement rapide des comptes ou appareils.'],
  ['Éradication & remédiation', 'Réinitialisation d’identifiants, durcissement des politiques, nettoyage des artefacts, restauration des données.'],
  ['Retour d’expérience', 'Rapport post‑incident, plan d’actions P1/P2, mise à jour des contrôles et exercices réguliers.'],
]

const faq = [
  ['Le MFA suffit-il ?', 'Indispensable mais incomplet : ajoutez l’accès conditionnel, la détection des risques et les bonnes pratiques d’hygiène (MFA administrateurs renforcé).'],
  ['Pourquoi une sauvegarde M365 ?', 'Pour couvrir les suppressions, ransomware, erreurs et conserver des rétentions étendues indépendantes du tenant.'],
  ['Quelles priorités en premier ?', 'Comptes à privilèges, MFA partout, durcissement des partages et revue des accès invités.'],
  ['Formez-vous les équipes ?', 'Oui, ateliers phishing, hygiène numérique et procédures d’escalade.'],
]

export default function CybersecuriteM365() {
  return (
    <main className="cyber-page">
      <PageHero
        className="page-hero--solutions cyber-page-hero"
        label="Sécurité"
        title="Cybersécurité"
        supportingText="– Protégez vos identités, vos données et votre activité"
        text="MFA, gestion des identités avec Entra ID, durcissement Microsoft 365, sauvegardes, supervision et réponse aux incidents pour PME/ETI."
        actionLabel="Échanger sur votre sécurité"
        actionTo="/contact"
        rightContent={
          <div className="cyber-card cyber-risk-card">
            <h2>Principaux risques adressés</h2>
            <ul>
              <li>Compromission de compte et hameçonnage</li>
              <li>Ransomware et exfiltration de données</li>
              <li>Erreurs de configuration M365 (partage externe, DLP)</li>
              <li>Absence de sauvegarde hors-tenant, RPO/RTO non définis</li>
            </ul>
          </div>
        }
      />

      <section className="cyber-section" id="offre">
        <div className="cyber-container">
          <h2 className="cyber-section-title">Nos blocs de sécurité</h2>
          <div className="cyber-grid cyber-grid-3">
            {securityBlocks.map(([title, items]) => (
              <article className="cyber-card" key={title}>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cyber-section" id="incident">
        <div className="cyber-container">
          <h2 className="cyber-section-title">Réponse aux incidents (PME/ETI)</h2>
          <div className="cyber-timeline">
            {incidents.map(([title, text], index) => (
              <article className="cyber-step" key={title}>
                <span className="cyber-dot">{index + 1}</span>
                <div className="cyber-card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cyber-section">
        <div className="cyber-container">
          <h2 className="cyber-section-title">FAQ</h2>
          <div className="cyber-grid cyber-grid-2">
            {faq.map(([question, answer]) => (
              <article className="cyber-card" key={question}><h3>{question}</h3><p>{answer}</p></article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
