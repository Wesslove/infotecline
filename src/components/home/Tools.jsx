import { useState } from 'react'
import { Link } from 'react-router'
import {
  FolderOpen, Users, Mail, Workflow, LayoutGrid, Sparkles, Bot,
  ShieldCheck, Lock, Share2, ClipboardCheck,
} from 'lucide-react'
import './Tools.css'

const needs = [
  { id: 'audit', label: 'Audite', text: 'Vérifier votre environnement Microsoft 365 et repérer les risques.', tools: ['Permissions SharePoint', 'Documents sensibles', 'Règles de partage', 'Gouvernance M365'], cta: 'Demander un audit' },
  { id: 'collab', label: 'Collaboration', text: 'Partager les documents et travailler en équipe.', tools: ['SharePoint', 'Teams', 'Exchange Online'] },
  { id: 'auto', label: 'Automatisation', text: 'Remplacer les saisies et les relances manuelles.', tools: ['Power Automate', 'Power Apps'] },
  { id: 'ia', label: 'Assistance avec l’IA', text: 'Trouver les réponses et gagner du temps.', tools: ['Copilot', 'Copilot Studio'] },
]

const icons = {
  'Permissions SharePoint': ShieldCheck,
  'Documents sensibles': Lock,
  'Règles de partage': Share2,
  'Gouvernance M365': ClipboardCheck,
  'SharePoint': FolderOpen,
  'Teams': Users,
  'Exchange Online': Mail,
  'Power Automate': Workflow,
  'Power Apps': LayoutGrid,
  'Copilot': Sparkles,
  'Copilot Studio': Bot,
}

export default function Tools() {
  const [activeId, setActiveId] = useState('audit')
  const active = needs.find(need => need.id === activeId)

  return (
    <section className="tools">
      <div className="wrap">
        <h2>De quoi avez-vous besoin ?</h2>

        <div className="tools-tabs">
          {needs.map(need => (
            <button
              key={need.id}
              type="button"
              aria-pressed={need.id === activeId}
              onClick={() => setActiveId(need.id)}
            >
              {need.label}
            </button>
          ))}
        </div>

        <p>{active.text}</p>

        <ul>
          {active.tools.map(tool => {
            const Icon = icons[tool]
            return (
              <li key={tool}>
                <Icon size={36} aria-hidden="true" />
                <span>{tool}</span>
              </li>
            )
          })}
        </ul>

        {active.cta && (
          <p style={{ marginTop: '2rem' }}>
            <Link className="btn" style={{ color: '#fff' }} to="/contact">{active.cta}</Link>
          </p>
        )}
      </div>
    </section>
  )
}