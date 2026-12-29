import { Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import './MiniAgent.css'

const formUrl = 'https://forms.office.com/Pages/ResponsePage.aspx?id=bap8KQa2v0aA_dvUGyC8aRC5qvxVHW5MoaAu2mRlaoNUQlpLVDZIOFZCNEMxUTdMMlMzMDNCRkQ2TC4u'

const features = [
  'Lit jusqu’à 5 contenus de votre intranet',
  'S’utilise dans Microsoft Teams',
  'Donne un aperçu concret d’un agent',
  'Peut évoluer vers un pack complet',
]

function MiniAgentVisual() {
  return (
    <img
      className="mini-agent-demo"
      src={`${import.meta.env.BASE_URL}images/copilot_demo.png`}
      alt="Exemple d’interface Copilot"
    />
  )
}

export default function MiniAgent() {
  return (
    <section id="mini-agent" className="agent">
      <div className="wrap agent-grid">
        <div className="agent-visual" aria-label="Exemple de conversation avec l’agent">
          <div className="agent-visual-label">Aperçu réel de l’expérience</div>
          <MiniAgentVisual />
        </div>

        <div className="agent-copy">
          <p className="agent-kicker">Mini-Agent offert</p>
          <h2>Mini-Agent Infotecline</h2>
          <p className="agent-slogan">Vos réponses internes, directement dans Teams.</p>
          <p className="agent-text">
            Testez un agent léger sur vos propres contenus avant de choisir le pack Copilot adapté à vos équipes.
          </p>
          <p className="agent-includes">En 60 minutes, découvrez :</p>
          <ul>
            {features.map(feature => (
              <li key={feature}><Check size={20} aria-hidden="true" /> {feature}</li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn" href={formUrl} target="_blank" rel="noreferrer">
              Réserver mon Mini-Agent
            </a>
            <Link className="btn ghost" to="/packs">
              Voir les packs <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}