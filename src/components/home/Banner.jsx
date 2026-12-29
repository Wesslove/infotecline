import { useState } from 'react'
import { Link } from 'react-router'
import './Banner.css'

export default function Banner() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <aside className="banner" aria-label="Annonce">
      <p>🎉 Découvrez nos packs Copilot IA</p>
      <Link to="/packs">Voir les packs</Link>
      <button type="button" aria-label="Fermer l’annonce" onClick={() => setVisible(false)}>
        ×
      </button>
    </aside>
  )
}