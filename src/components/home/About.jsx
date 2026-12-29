import { Link } from 'react-router'
import { Users, Workflow, Clock, Handshake, ArrowRight } from 'lucide-react'
import './About.css'

const cards = [
  { icon: Users, value: '+100', label: 'Utilisateurs formés', text: 'Vos équipes apprennent à utiliser les outils au quotidien.' },
  { icon: Workflow, value: '60 %', label: 'De tâches automatisées', text: 'Moins de saisies et de relances manuelles.' },
  { icon: Clock, value: '48 h', label: 'Pour un plan d’action', text: 'Des priorités claires après votre diagnostic.' },
  { icon: Handshake, value: 'Copilote', label: 'Notre approche', text: 'Nous co-construisons avec vos équipes, pas à leur place.' },
]

export default function About() {
  return (
    <section id="apropos" className="about">
      <div className="wrap">
        <div className="about-head">
          <div>
            <p className="about-kicker">Notre entreprise</p>
            <h2>À propos d’Infotecline</h2>
          </div>
          <p className="about-intro">
            Infotecline accompagne les entreprises dans leur transformation digitale
            grâce à des solutions IT innovantes, avec une approche proche, sécurisée
            et orientée résultats.
          </p>
        </div>

        <div className="about-grid">
          {cards.map(({ icon: Icon, value, label, text }) => (
            <article key={label} className="about-card">
              <div className="about-card-top">
                <span className="about-icon"><Icon size={22} aria-hidden="true" /></span>
                <strong>{value}</strong>
              </div>
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="about-action">
          <Link className="btn about-more" to="/apropos">
            En savoir plus sur nous <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}