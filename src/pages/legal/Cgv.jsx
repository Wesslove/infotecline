import './Cgv.css'
import PageHero from '../../components/ui/PageHero'

export default function Cgv() {
  return (
    <main className="cgv-page">
      <PageHero
        className="page-hero--solutions legal-page-hero"
        label="Document légal"
        title="Conditions Générales de Vente"
      />

      <section className="cgv-content">
        <div className="cgv-container">
          <article className="cgv-article">
            <Section number="1." title="Objet et champ d'application">
              <p>Les présentes CGV s'appliquent à toutes prestations de conseil, audit, intégration, formation et support liées à la digitalisation des processus métiers (Microsoft 365, Power Platform, SharePoint, Teams, Power BI, etc.), réalisées par Infotecline au profit de clients professionnels.</p>
            </Section>

            <Section number="2." title="Définitions">
              <p><strong>Prestations :</strong> ensemble des services vendus (audit, cadrage, conception, développement, intégration, formation, support, TMA).</p>
              <p><strong>Client :</strong> professionnel contractant avec Infotecline.</p>
              <p><strong>Livrables :</strong> documents, configurations, scripts, connecteurs, flux, rapports, présentations, guides utilisateurs.</p>
            </Section>

            <Section number="3." title="Offres, commandes et devis">
              <p>Toute intervention fait l'objet d'un devis précisant périmètre, livrables, planning indicatif, prix et conditions de règlement. La commande est réputée ferme à réception du devis accepté et signé.</p>
            </Section>

            <Section number="4." title="Prix & facturation">
              <p>Les prix sont exprimés hors taxes et assujettis à la TVA applicable. La facturation intervient selon les termes du devis : forfait, régie au temps passé, jalons, ou à l'issue de la prestation.</p>
            </Section>

            <Section number="5." title="Conditions de paiement">
              <p><strong>Délai légal :</strong> à défaut de stipulation différente, les sommes sont exigibles 30 jours après exécution de la prestation ou réception des marchandises. Le délai convenu ne peut dépasser 60 jours après la date d'émission de la facture, ou 45 jours fin de mois si prévu au contrat.</p>
              <p><strong>Retard de paiement :</strong> pénalités au taux BCE + 10 points ou taux contractuel supérieur, avec un plancher de 3 fois le taux de l'intérêt légal, et indemnité forfaitaire de 40 € pour frais de recouvrement.</p>
            </Section>

            <Section number="6." title="Obligations du Client">
              <p>Le Client s'engage à fournir accès, informations, référent métier, et validations nécessaires ; assurer les pré-requis techniques ; participer aux recettes et signer les PV correspondants.</p>
            </Section>

            <Section number="7." title="Réalisation – Méthodologie – Livraison">
              <p>Infotecline réalise les prestations selon les bonnes pratiques et le planning indicatif. Les livrables sont réputés acceptés à défaut de réserve écrite dans les 5 jours ouvrés suivant livraison.</p>
            </Section>

            <Section number="8." title="Propriété intellectuelle & licences">
              <p>Infotecline conserve la propriété des méthodes, savoir-faire, briques réutilisables et objets génériques. Le Client dispose d'un droit d'usage non exclusif, non transférable, sur les configurations et livrables déployés.</p>
              <div className="cgv-highlight">
                <h3>Protection de la propriété intellectuelle des Agents IA Infotecline</h3>
                <p>L'ensemble des modèles conversationnels, architectures d'agents IA, frameworks internes, règles d'orchestration, logiques métier, patterns conversationnels, prompts avancés, mécanismes anti-erreur, méthodologies de conception et tout processus utilisé pour la création, l'optimisation ou l'entraînement des agents IA (ci-après "Méthodologie Infotecline") constitue une propriété intellectuelle exclusive d'Infotecline.</p>
                <p>Le Client bénéficie uniquement d'un droit d'usage interne de l'agent IA livré, pour ses propres besoins opérationnels et dans le cadre de son organisation. Sont strictement interdits, sans accord écrit préalable d'Infotecline : toute reproduction, copie, duplication, rétro-ingénierie, extraction, modification, réutilisation, transfert à un tiers (y compris prestataire concurrent), intégration dans un autre agent ou exploitation commerciale de la Méthodologie Infotecline.</p>
                <p>La livraison d'un agent IA ne transfère aucun droit de propriété intellectuelle. Toute violation pourra entraîner la résiliation immédiate du contrat et engager la responsabilité du Client.</p>
              </div>
            </Section>

            <Section number="8-1." title="Utilisation des Agents Copilot et Consommation de Crédits">
              <div className="cgv-highlight cgv-highlight-warning">
                <h3>⚡ Conditions spécifiques aux Agents Copilot Microsoft</h3>
                <p>Les dispositions ci-dessous s'appliquent à toutes les prestations impliquant la création, le déploiement ou la maintenance d'Agents Copilot réalisées par Infotecline.</p>
              </div>
              <p><strong>1. Absence de licence utilisateur :</strong> Les Agents Copilot fournis par Infotecline ne nécessitent aucune licence Copilot Studio pour les utilisateurs finaux.</p>
              <p><strong>2. Consommation de Copilot Credits :</strong> Leur fonctionnement repose toutefois sur la consommation de « Copilot Credits », facturés par Microsoft conformément à la tarification en vigueur.</p>
              <p><strong>3. Responsabilité du Client :</strong> Le Client est seul responsable de l'acquisition, de l'activation et du paiement de ces crédits, directement auprès de Microsoft (via Azure ou via des packs prépayés).</p>
              <p><strong>4. Exonération de responsabilité d'Infotecline :</strong> Infotecline n'est en aucun cas responsable :</p>
              <ul className="cgv-list">
                <li>de l'absence ou de l'insuffisance de crédits dans le tenant du Client,</li>
                <li>des coûts de consommation générés par les Agents Copilot,</li>
                <li>ni des interruptions de service liées à un manque de crédits.</li>
              </ul>
              <p><strong>5. Interruption de service :</strong> Le Client reconnaît que l'utilisation de l'Agent peut cesser immédiatement en cas de crédit insuffisant.</p>
            </Section>

            <Section number="9." title="Confidentialité"><p>Les parties s'engagent à conserver strictement confidentielles toutes les informations, documents, données et savoir-faire échangés dans le cadre de l'exécution des prestations, pendant toute la durée du contrat et pendant 3 ans après sa cessation, sauf obligation légale ou accord écrit préalable.</p></Section>
            <Section number="10." title="Protection des données (RGPD)"><p>Infotecline agit, selon les cas, en sous-traitant ou en responsable de traitement. Les parties respecteront le Règlement Général sur la Protection des Données (RGPD) ainsi que les dispositions nationales applicables en matière de protection des données personnelles.</p></Section>
            <Section number="11." title="Sous-traitance"><p>Infotecline peut confier tout ou partie des prestations à des sous-traitants qualifiés, en restant seul responsable envers le Client.</p></Section>
            <Section number="12." title="Assurances"><p>Infotecline atteste être couvert par une responsabilité civile professionnelle adaptée et fournit une attestation sur demande.</p></Section>
            <Section number="13." title="Responsabilité – Limitation"><p>Infotecline exécute une obligation de moyens. La responsabilité totale est plafonnée aux honoraires perçus au titre du lot concerné. Infotecline ne répond pas des pertes indirectes.</p></Section>
            <Section number="14." title="Force majeure"><p>Aucune partie n'est responsable en cas de force majeure au sens de l'article 1218 du Code civil (événement imprévisible, irrésistible et extérieur empêchant l'exécution). En cas d'empêchement temporaire, les obligations sont suspendues ; en cas d'empêchement définitif, le contrat est résolu de plein droit.</p></Section>
            <Section number="15." title="Résiliation"><p>En cas de manquement grave non réparé dans les 15 jours suivant mise en demeure, chaque partie peut résilier la mission. Les prestations réalisées et engagées restent dues.</p></Section>
            <Section number="16." title="Références & communication"><p>Sauf opposition écrite, le Client autorise Infotecline à citer son nom et le périmètre en référence commerciale.</p></Section>
            <Section number="17." title="Loi applicable & juridiction"><p>Les CGV sont régies par le droit luxembourgeois. Les tribunaux de Luxembourg sont seuls compétents.</p></Section>
            <Section number="18." title="Conditions de règlement"><p>Paiement à 45 jours fin de mois à compter de la date de facture. En cas de retard, pénalités au taux BCE + 10 points, avec un plancher de 3 fois le taux de l'intérêt légal, et indemnité forfaitaire de 40 € pour frais de recouvrement.</p></Section>
          </article>
        </div>
      </section>
    </main>
  )
}

function Section({ number, title, children }) {
  return (
    <section className="cgv-section">
      <h2><span className="cgv-section-number">{number}</span> {title}</h2>
      {children}
    </section>
  )
}
