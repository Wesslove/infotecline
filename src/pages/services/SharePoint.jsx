import ServiceDetail from '../../components/ui/ServiceDetail'

export default function SharePoint() {
  return <ServiceDetail
    pill="Optimisation & Gouvernance"
    title="Boostez votre collaboration avec SharePoint Online"
    subtitle="Infotecline vous accompagne dans la mise en place et l’optimisation de SharePoint Online pour une gestion documentaire efficace et sécurisée. Nous transformons votre environnement en un véritable hub collaboratif."
    items={[
      'Migration vers SharePoint Online : transfert sécurisé depuis des serveurs on-premise ou NAS.',
      'Structuration & gouvernance : bibliothèques, métadonnées, vues filtrées et stratégies de permissions.',
      'Automatisation des processus : workflows de validation, notifications et archivage avec Power Automate.',
      'Sécurité & conformité : accès, gestion des versions et conformité RGPD.',
      'Formation utilisateurs & administrateurs : sessions pratiques sur SharePoint et ses bonnes pratiques.',
    ]}
  />
}
