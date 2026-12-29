import './PolitiqueConfidentialite.css'
import PageHero from '../../components/ui/PageHero'

const sections = [
  {
    id: 'responsable',
    title: 'Responsable du traitement',
    content: (
      <>
        <p><strong>Infotecline SARL</strong></p>
        <p><strong>Adresse :</strong><br />16 Rue Lentz<br />3509 Dudelange-Luxembourg</p>
        <p><strong>RCS Luxembourg :</strong> B307853</p>
        <p><strong>TVA intracommunautaire :</strong> LU37521782</p>
        <p><strong>Email :</strong> <a href="mailto:contact@infotecline.com">contact@infotecline.com</a></p>
        <p><strong>Contact protection des données :</strong> <a href="mailto:dpo@infotecline.com">dpo@infotecline.com</a></p>
        <p><strong>Infotecline SARL agit en qualité de responsable du traitement des données personnelles collectées sur le présent site web.</strong></p>
      </>
    ),
  },
  { id: 'donnees', title: 'Données collectées', content: <p>Nom, prénom, entreprise, fonction, coordonnées (email, téléphone), données de navigation (IP, cookies), contenu des échanges, données contractuelles.</p> },
  { id: 'finalites', title: 'Finalités et bases légales', content: <p>Gestion des demandes (intérêt légitime / mesures précontractuelles), exécution des prestations (contrat), prospection B2B (intérêt légitime), conformité légale, mesure d’audience (consentement).</p> },
  { id: 'conservation', title: 'Durées de conservation', content: <p>Formulaires : 3 ans, données clients : 5 à 10 ans, logs : 6 à 12 mois, cookies : 13 mois.</p> },
  { id: 'destinataires', title: 'Destinataires et sous-traitants', content: <p>Microsoft 365 (messagerie, collaboration, stockage documentaire et services cloud), IONOS SE (hébergement e-mail complémentaire, UE), et partenaires freelances intervenant pour certaines prestations. Ces sous-traitants sont liés par des obligations contractuelles conformes au RGPD.</p> },
  { id: 'transferts', title: 'Transferts hors UE', content: <p>Si nécessaire, application des clauses contractuelles types et garanties supplémentaires.</p> },
  { id: 'securite', title: 'Sécurité', content: <p>Contrôle d’accès, chiffrement, sauvegardes, journalisation, minimisation des données.</p> },
  { id: 'droits', title: 'Vos droits', content: <p>Accès, rectification, effacement, limitation, opposition, portabilité. Contact : <a href="mailto:dpo@infotecline.com">dpo@infotecline.com</a>.</p> },
  { id: 'cookies', title: 'Cookies', content: <p>Bandeau conforme au RGPD et aux recommandations de la CNPD.</p> },
  { id: 'reclamations', title: 'Réclamations', content: <p>Vous pouvez saisir la Commission Nationale pour la Protection des Données (CNPD) du Luxembourg (<a href="https://cnpd.public.lu/fr.html" target="_blank" rel="noreferrer">cnpd.public.lu</a>). Les personnes résidant dans un autre État membre de l’Union européenne peuvent également saisir leur autorité nationale de protection des données si vos droits ne sont pas respectés.</p> },
]

export default function PolitiqueConfidentialite() {
  return (
    <main className="privacy-page">
      <PageHero
        className="page-hero--solutions legal-page-hero"
        label="Informations légales"
        title="Politique de confidentialité"
        text="Transparence sur la collecte et l’utilisation de vos données personnelles (RGPD)."
      />
      <div className="privacy-container">
        <nav className="privacy-card privacy-toc" aria-label="Sommaire">
          <h2>Sommaire</h2>
          <ol>
            {sections.map(section => (
              <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
            ))}
            <li><a href="#maj">Mises à jour</a></li>
          </ol>
        </nav>

        <div className="privacy-card privacy-intro">
          <p>
            La présente politique explique comment <strong>Infotecline</strong> collecte, utilise, conserve et
            protège vos données personnelles, conformément au RGPD (articles 12 à 14).
          </p>
        </div>

        {sections.map((section, index) => (
          <section className="privacy-card privacy-section" id={section.id} key={section.id}>
            <h2>{index + 1}) {section.title}</h2>
            <div className="privacy-section-content">{section.content}</div>
          </section>
        ))}

        <section className="privacy-card privacy-section" id="maj">
          <h2>11) Mises à jour</h2>
          <p>
            Cette politique peut évoluer.
            <span className="privacy-update">Dernière mise à jour : 01/06/2026</span>
          </p>
        </section>
      </div>
    </main>
  )
}
