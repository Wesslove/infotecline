import './Hero.css'
import Banner from './Banner'
import Orbit from './Orbit'
import { Link } from 'react-router'
import PageHero from '../ui/PageHero'


export default function Hero() {
  return (
    <div id="accueil">
      <PageHero
        className="page-hero--solutions home-page-hero"
        title="Votre copilote IT pour la transformation digitale"
        text="Infotecline est expert sur tous les composants Microsoft 365."
        actionLabel="Parler à un expert"
        actionTo="/contact"
        rightContent={
          <>
            <Banner />
            <Orbit />
          </>
        }
        extraContent={
          <div className="home-hero-extra">
            <Link className="btn ghost home-hero-secondary" to="/solutions">Voir notre accompagnement</Link>
            <Link className="h-note" to="/contact">
              <strong>Demandez votre diagnostic express gratuit :</strong> répondez à
              quelques questions clés et recevez un plan d’action sous 48 h.
            </Link>
          </div>
        }
      />
    </div>
  )
}