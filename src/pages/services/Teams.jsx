import ServiceDetail from '../../components/ui/ServiceDetail'

export default function Teams() {
  return <ServiceDetail
    pill="Collaboration & Gouvernance"
    title="Optimisez votre communication avec Microsoft Teams"
    subtitle="Infotecline vous accompagne pour tirer le meilleur parti de Microsoft Teams, en garantissant une collaboration fluide et sécurisée."
    items={[
      'Déploiement & configuration Teams : canaux, équipes et intégration avec SharePoint.',
      'Gouvernance Teams : naming, archivage, gestion des invités et conformité.',
      'Intégration avec Power Platform : automatisation via Power Automate et Power Apps.',
      'Formation utilisateurs & administrateurs : sessions pratiques pour booster la productivité.',
      'Sécurité & supervision : MFA, accès conditionnel et monitoring des activités.',
    ]}
  />
}
