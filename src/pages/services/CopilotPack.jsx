import './CopilotPack.css'
import PageHero from '../../components/ui/PageHero'

const formUrl = 'https://forms.office.com/Pages/ResponsePage.aspx?id=bap8KQa2v0aA_dvUGyC8aRC5qvxVHW5MoaAu2mRlaoNUQlpLVDZIOFZCNEMxUTdMMlMzMDNCRkQ2TC4u'

const challenges = [
  { icon: '🧑‍💼', title: 'Ressources Humaines – RH submergé par les demandes répétitives', problems: ['Questions récurrentes : congés, arrêts, télétravail', 'Documents introuvables', 'Sollicitations urgentes et non priorisées', 'Manque d’autonomie des collaborateurs'], pack: 'Pack Copilot RH', solution: 'Votre agent RH intelligent répond automatiquement aux questions, fournit les bons documents et réduit jusqu’à 40 % des sollicitations.' },
  { icon: '💻', title: 'Support IT – Une avalanche de tickets simples', problems: ['Tickets N1 récurrents (Teams, Outlook, mot de passe…)', 'Trop de temps perdu sur du support basique', 'Saturation du Helpdesk'], pack: 'Pack Copilot IT / Support N1', solution: 'Un agent IT intelligent qui diagnostique, résout les incidents simples et crée les tickets complexes automatiquement.' },
  { icon: '🛡️', title: 'QSE – Conformité et procédures mal comprises', problems: ['Procédures longues et complexes', 'Risques de mauvaise interprétation', 'Difficulté à trouver la bonne information rapidement'], pack: 'Pack Copilot QSE', solution: 'L’agent lit les procédures, explique la bonne démarche et guide les employés dans les déclarations.' },
  { icon: '💼', title: 'Achats – Des demandes incomplètes ou non conformes', problems: ['Mauvais fournisseurs', 'Demandes imprécises', 'Processus d’approbation ralentis'], pack: 'Pack Copilot Achats', solution: 'Votre assistant Achats structure les demandes et garantit la conformité dès la saisie.' },
  { icon: '🚀', title: 'Onboarding – Arrivées qui manquent de cohérence', problems: ['Informations dispersées', 'Parcours d’accueil différent selon les équipes', 'Trop de questions pendant les 3 premières semaines'], pack: 'Pack Copilot Onboarding', solution: 'Un parcours d’intégration guidé et un assistant personnel pour les nouveaux employés.' },
  { icon: '🌐', title: 'Intranet – Documents introuvables pour les équipes', problems: ['Les collaborateurs ne trouvent pas les contenus internes', 'Trop de pages, trop de PDF, structure incohérente', 'Perte de temps quotidienne'], pack: 'Pack Copilot Intranet', solution: 'Votre intranet devient un moteur de réponse intelligent, capable de retrouver instantanément les bonnes informations.' },
]

const packs = [
  { title: 'Pack DIAGNOSTIC avant déploiement Copilot', text: 'Évaluez la préparation de votre environnement Microsoft 365 avant de déployer Copilot.', items: ['Audit des permissions SharePoint', 'Identification des documents sensibles', 'Revue des règles de partage et de la gouvernance Microsoft 365', 'Risques identifiés et recommandations prioritaires'], diagnostic: true },
  { title: 'Pack Copilot RH', text: 'Assistant intelligent, FAQ interne, documents RH, procédures, formulaires…', items: ['Réponses aux questions RH', 'Lecture des documents SharePoint RH', 'Parcours employés', 'Scénarios RH multiples (congés, maladie, avantages…)'] },
  { title: 'Pack Copilot IT / Support N1', text: 'Le premier niveau de support automatisé dans Teams', items: ['Diagnostics Outlook Teams', 'FAQ IT interne', 'Création automatique de ticket', 'Orientation des utilisateurs'] },
  { title: 'Pack Copilot QSE', text: 'Explique les règles, lit les documents QSE, aide aux déclarations', items: ['Lecture procédures QSE', 'Guidage sécurité', 'Déclarations via SharePoint', 'Référentiel interne'] },
  { title: 'Pack Copilot Achats', text: 'Structure les demandes et garantit la conformité dès la saisie', items: ['Validation des fournisseurs', 'Structuration des demandes', 'Conformité automatique', 'Accélération des approbations'] },
  { title: 'Pack Copilot Onboarding', text: 'Parcours d’intégration guidé et assistant personnel pour les nouveaux employés', items: ['Parcours d’accueil structuré', 'Assistant personnel dédié', 'Centralisation des informations', 'Suivi des 3 premières semaines'] },
  { title: 'Pack Copilot Intranet', text: 'Moteur de réponse intelligent pour retrouver instantanément les bonnes informations', items: ['Recherche intelligente multi-sources', 'Navigation simplifiée', 'Accès rapide aux documents', 'Réponses contextualisées'] },
]

const faqs = [
  ['Ai-je besoin d’une licence Copilot pour utiliser un agent ?', 'Non. Les utilisateurs finaux n’ont besoin d’aucune licence Microsoft 365 Copilot pour utiliser un agent dans Teams. L’usage est couvert par les Copilot Credits du tenant.'],
  ['Combien de temps faut-il pour installer un Pack ?', 'Entre 3 et 7 jours, selon le pack choisi.'],
  ['Le Mini-Agent offert est-il réellement utilisable ?', 'Oui. C’est un agent léger qui lit jusqu’à 5 contenus de votre intranet et donne un aperçu concret de ce que peut faire un agent Copilot.'],
  ['Puis-je ajouter mes propres documents ?', 'Oui. Chaque pack intègre vos propres pages SharePoint, documents, FAQ internes et procédures.'],
  ['Pouvons-nous faire évoluer l’agent ensuite ?', 'Oui. Trois options sont disponibles : évolution ponctuelle, maintenance mensuelle ou internalisation complète.'],
  ['Y a-t-il des coûts cachés ?', 'Non. Tout est clairement défini dans l’offre et vous gardez la propriété de votre agent.'],
]

export default function CopilotPack() {
  return (
    <main className="copilot-page">
      <PageHero
        className="page-hero--solutions copilot-page-hero"
        title="Les défis que vos équipes vivent au quotidien"
      />
      <div className="copilot-container">
        <section className="copilot-readiness" aria-labelledby="readiness-title">
          <div className="copilot-readiness-grid">
            <div>
              <h2 id="readiness-title">Votre entreprise est-elle prête pour Microsoft 365 Copilot ?</h2>
              <p className="copilot-accent">Préparez votre environnement Microsoft 365 à l’intelligence artificielle.</p>
              <p>L’adoption de Microsoft 365 Copilot représente une opportunité pour améliorer la productivité et faciliter l’accès à l’information. Mais votre environnement Microsoft 365 est-il suffisamment préparé ?</p>
              <ul className="copilot-checklist">
                <li>Vos permissions SharePoint sont-elles correctement maîtrisées ?</li>
                <li>Vos documents sensibles sont-ils suffisamment protégés ?</li>
                <li>Vos règles de partage documentaire sont-elles adaptées ?</li>
                <li>Votre gouvernance Microsoft 365 répond-elle aux enjeux de l’intelligence artificielle ?</li>
                <li>Vos collaborateurs sont-ils prêts à utiliser Copilot efficacement ?</li>
              </ul>
            </div>
            <div>
              <h3>Infotecline Copilot Readiness</h3>
              <p>Infotecline accompagne les entreprises dans l’évaluation, la préparation et l’adoption de Microsoft 365 Copilot.</p>
              <ol className="copilot-steps">
                <li><span>1</span><div><strong>Diagnostic Microsoft 365</strong><p>Évaluation de votre environnement, identification des risques et recommandations prioritaires.</p></div></li>
                <li><span>2</span><div><strong>Préparation et gouvernance</strong><p>Maîtrise des autorisations, des partages documentaires et de la protection des informations.</p></div></li>
                <li><span>3</span><div><strong>Adoption de Copilot</strong><p>Formation des collaborateurs, accompagnement des responsables et suivi des usages.</p></div></li>
              </ol>
            </div>
          </div>
          <div className="copilot-readiness-cta">
            <h3>Vous envisagez de déployer Microsoft 365 Copilot ?</h3>
            <p>Échangeons sur la préparation de votre environnement Microsoft 365.</p>
            <a href={formUrl} target="_blank" rel="noreferrer" className="copilot-button">Réserver mon offre maintenant</a>
          </div>
        </section>

        <section className="copilot-challenges">
          {challenges.map(challenge => (
            <article className="copilot-challenge" key={challenge.title}>
              <div className="copilot-challenge-head"><span>{challenge.icon}</span><h2>{challenge.title}</h2></div>
              <span className="copilot-label">Problème majeur</span>
              <ul>{challenge.problems.map(problem => <li key={problem}>{problem}</li>)}</ul>
              <div className="copilot-solution">
                <span>Solution →</span>
                <strong>👉 {challenge.pack}</strong>
                <p>{challenge.solution}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="copilot-packs">
          <h2>Choisissez votre Pack Copilot</h2>
          <div className="copilot-packs-grid">
            {packs.map(pack => (
              <article className={`copilot-pack${pack.diagnostic ? ' copilot-pack-diagnostic' : ''}`} key={pack.title}>
                <h3>{pack.title}</h3>
                <p>{pack.text}</p>
                <ul>{pack.items.map(item => <li key={item}>{item}</li>)}</ul>
                <a href={formUrl} target="_blank" rel="noreferrer" className="copilot-pack-button">RÉSERVER MON OFFRE</a>
              </article>
            ))}
          </div>
        </section>

        <section className="copilot-faq">
          <header><h2>Questions fréquentes</h2><p>Tout ce que vous devez savoir avant de démarrer</p></header>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary><span>?</span>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <section className="copilot-final">
          <h2>Prêt à transformer votre quotidien ?</h2>
          <p>Démarrez avec le Mini-Agent offert et explorez les Packs Copilot adaptés à vos besoins.</p>
          <a href={formUrl} target="_blank" rel="noreferrer" className="copilot-button">Réserver mon offre maintenant</a>
        </section>
      </div>
    </main>
  )
}
