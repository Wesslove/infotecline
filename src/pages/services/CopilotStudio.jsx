import ServiceDetail from '../../components/ui/ServiceDetail'

export default function CopilotStudio() {
  return <ServiceDetail
    pill="IA & Automatisation"
    title="Créez vos copilotes personnalisés avec Copilot Studio"
    subtitle="Infotecline vous aide à exploiter la puissance de l’IA avec Copilot Studio pour automatiser vos tâches et améliorer l’expérience utilisateur."
    items={[
      'Conception de copilotes personnalisés pour Teams, SharePoint ou les applications métiers.',
      'Intégration avec Microsoft 365 : Outlook, SharePoint, Planner et connecteurs sécurisés.',
      'Automatisation avancée : FAQ, gestion des demandes et reporting automatisé.',
      'Formation & adoption : ateliers pour créer et gérer vos copilotes.',
      'Sécurité & conformité IA : politiques de protection des données sensibles.',
    ]}
  />
}
