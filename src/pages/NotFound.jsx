import { Link } from 'react-router'
import { ArrowLeft, Home } from 'lucide-react'
import './NotFound.css'

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card">
        <p className="not-found-code">Erreur 404</p>
        <h1>Cette page est introuvable.</h1>
        <p className="not-found-text">
          Le lien est peut-être incomplet ou la page a été déplacée.
        </p>
        <div className="not-found-actions">
          <Link className="not-found-primary" to="/">
            <Home size={18} aria-hidden="true" />
            Retour à l’accueil
          </Link>
          <button className="not-found-secondary" type="button" onClick={() => window.history.back()}>
            <ArrowLeft size={18} aria-hidden="true" />
            Page précédente
          </button>
        </div>
      </div>
    </main>
  )
}
