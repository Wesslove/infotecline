export const nav = [
  { label: 'À propos', children: [
    { label: 'À propos d’Infotecline', href: '/apropos' },
    { label: 'Nos expertises', href: '/solutions' },
  ] },
  { label: 'Migration M365', href: '/migration-m365' },
  { label: 'Cybersécurité M365', href: '/cybersecurite-m365' },
  { label: 'Automatisation', href: '/automatisation' },
  { label: 'Packs Copilot (IA)', href: '/packs' },
]

export const packsUrl = 'https://www.infotecline.com/nos-solutions/copilot_pack.html'

export const packs = [
  { id: 'diagnostic', tag: 'Avant déploiement', title: 'Pack Diagnostic Copilot', text: 'Évaluez la préparation de votre environnement Microsoft 365 avant de déployer Copilot.', points: ['Audit des permissions SharePoint', 'Identification des documents sensibles'] },
  { id: 'rh', tag: 'Ressources humaines', title: 'Pack Copilot RH', text: 'Un assistant intelligent pour la FAQ interne, les documents, les procédures et les formulaires RH.', points: ['Réponses aux questions RH', 'Lecture des documents SharePoint RH'] },
  { id: 'it', tag: 'Support IT', title: 'Pack Copilot IT / Support N1', text: 'Le premier niveau de support automatisé dans Teams.', points: ['Diagnostics Outlook et Teams', 'Création automatique de tickets'] },
]

export const steps = [
  { title: 'Audit', text: 'Nous étudions vos outils, vos données et vos besoins.' },
  { title: 'Conception', text: 'Nous définissons la solution et ses règles de sécurité.' },
  { title: 'Livraison', text: 'Nous déployons et testons avec vos utilisateurs.' },
  { title: 'Transfert', text: 'Nous formons votre équipe à prendre la main.' },
]

export const contactEmail = 'contact@infotecline.com'
export const dpoEmail = 'dpo@infotecline.com'