
import "./Footer.css";
import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Partie principale */}
        <div className="footer-main">

          {/* Identité */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.svg`}
                alt="Infotecline"
              />
              <span>Infotecline</span>
            </Link>

            <p className="footer-description">
              Nous accompagnons les entreprises dans leur
              transformation numérique grâce à des solutions
              Microsoft 365, à la cybersécurité et à
              l'intelligence artificielle.
            </p>

            <Link to="/contact" className="footer-cta">
              Parlons de votre projet
              <span>↗</span>
            </Link>

            <a
              href="https://www.linkedin.com/company/infotecline-europe/posts/"
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="footer-social-icon" aria-hidden="true">in</span>
              Suivez-nous sur LinkedIn
            </a>
          </div>

          {/* Navigation */}
          <nav className="footer-column" aria-label="Navigation entreprise">
            <h3>ENTREPRISE</h3>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/apropos">À propos</Link></li>
              <li><Link to="/solutions">Nos solutions</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Nos expertises">
            <h3>NOS EXPERTISES</h3>
            <ul>
              <li><Link to="/migration-m365">Migration M365</Link></li>
              <li><Link to="/cybersecurite-m365">Cybersécurité M365</Link></li>
              <li><Link to="/automatisation">Automatisation</Link></li>
              <li><Link to="/packs">Packs Copilot</Link></li>
            </ul>
          </nav>

          {/* Contact */}
          <section className="footer-column footer-contact" aria-labelledby="footer-contact-title">
            <h3 id="footer-contact-title">CONTACT</h3>

            <ul>
              <li>
                <span className="contact-icon">✉</span>
                <a href="mailto:contact@infotecline.com">
                  contact@infotecline.com
                </a>
              </li>

              <li>
                <span className="contact-icon">⌖</span>
                <span>Disponibles à distance</span>
              </li>
            </ul>

            <Link to="/contact" className="footer-contact-link">
              Nous contacter <span>→</span>
            </Link>
          </section>

        </div>

        {/* Protection des données */}
        <section className="footer-privacy">
          <span className="privacy-icon" aria-hidden="true">🛡️</span>
          <p>
            <strong>Vos données sont protégées.</strong> Utilisation limitée au traitement de votre demande, aucune revente.
          </p>
          <Link
            to="/politique-confidentialite"
            className="privacy-link"
          >
            Consulter notre politique de confidentialité →
          </Link>

        </section>
        {/* Partie inférieure */}
        <div className="footer-bottom">

          <p className="copyright">
            © {currentYear} Infotecline. Tous droits réservés.
          </p>

          <nav className="footer-legal" aria-label="Liens légaux">

            <Link to="/mentions-legales">Mentions légales</Link>

            <Link to="/politique-confidentialite">Politique de confidentialité</Link>

            <Link to="/cgv">CGV</Link>

          </nav>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
