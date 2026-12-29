import { ClipboardCheck, Users, Headset, Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { packs } from '../../content/home'
import './Packs.css'

const icons = { diagnostic: ClipboardCheck, rh: Users, it: Headset }

export default function Packs() {
  return (
    <section id="packs" className="packs">
      <div className="wrap">
        <div className="packs-head">
          <div>
            <p className="packs-kicker">Microsoft 365 Copilot</p>
            <h2>Des packs prêts pour vos équipes</h2>
            <p>Commencez par évaluer votre environnement, puis choisissez le pack adapté à vos métiers.</p>
          </div>
          <Link className="packs-all" to="/packs">
            Voir tous les packs <ArrowRight size={18} />
          </Link>
        </div>

        <div className="packs-grid">
          {packs.map((pack, index) => {
            const Icon = icons[pack.id]
            return (
              <article key={pack.id} className="pack">
                <div className="pack-top">
                  <span className="pack-icon"><Icon size={22} /></span>
                  <span className="pack-num">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <p className="pack-tag">{pack.tag}</p>
                <h3>{pack.title}</h3>
                <p>{pack.text}</p>
                <ul>
                  {pack.points.map(point => (
                    <li key={point}><Check size={18} /> {point}</li>
                  ))}
                </ul>
                <Link className="pack-link" to="/packs" aria-label={`Découvrir ${pack.title}`}>
                  Découvrir le pack <ArrowRight size={18} />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}