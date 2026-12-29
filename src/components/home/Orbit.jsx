import './Orbit.css'
import { Link } from 'react-router'

const chips = [
  { label: '🚀 Migration M365', to: '/migration-m365', top: '18%', left: '0%' },
  { label: '📜 Ms SharePoint', to: '/sharepoint', top: '31%', left: '-4%' },
  { label: '⚡ Automatisation Power Platform', to: '/automatisation', top: '76%', left: '2%' },
  { label: '🔒 Cybersécurité M365', to: '/cybersecurite-m365', top: '23%', left: '68%' },
  { label: '🤖 Copilot Studio', to: '/copilot-studio', top: '57%', left: '76%' },
  { label: '📢 Microsoft Teams', to: '/teams', top: '72%', left: '66%' },
]

export default function Orbit() {
  return (
    <div className="bot">
      <div className="bot-glow" />
      <div className="bot-ring one" />
      <div className="bot-ring two" />
      <div className="bot-ring three" />
      <img src={`${import.meta.env.BASE_URL}images/robot-IFT2.png`} alt="Robot assistant Infotecline" />
      {chips.map((chip, i) => (
        <Link
          key={chip.label}
          className="bot-chip"
          to={chip.to}
          style={{ top: chip.top, left: chip.left, animationDelay: `${i * -0.8}s` }}
        >
          {chip.label}
        </Link>
      ))}
    </div>
  )
}