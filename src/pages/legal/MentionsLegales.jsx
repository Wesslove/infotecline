import './MentionsLegales.css'
import PageHero from '../../components/ui/PageHero'

export default function MentionsLegales() {
  return (
    <main className="mentions-legales">
      <PageHero
        className="page-hero--solutions legal-page-hero"
        label="Informations légales"
        title="Mentions légales"
        text="Éditeur, hébergement, propriété intellectuelle et données personnelles"
      />

      <section className="cgv-content">
        <div className="container">
          <article className="cgv-article">
          <section className="cgv-section">
            <h2><span className="section-number">01</span> Éditeur du site</h2>
            <table className="identity-table">
              <tbody>
                <tr><td>Raison sociale</td><td>Infotecline SARL</td></tr>
                <tr><td>Adresse</td><td>16 Rue Lentz 3509 Dudelange-Luxembourg</td></tr>
                <tr><td>RCS Luxembourg</td><td>B307853</td></tr>
                <tr><td>TVA intracommunautaire</td><td>LU37521782</td></tr>
                <tr><td>Email</td><td><a href="mailto:contact@infotecline.com">contact@infotecline.com</a></td></tr>
                <tr><td>Directeur de la publication</td><td>Edgard BELOLO</td></tr>
              </tbody>
            </table>
          </section>

          <section className="cgv-section">
            <h2><span className="section-number">02</span> Hébergement</h2>
            <p>
              Le site <a href="https://www.infotecline.com/index.html" target="_blank" rel="noreferrer">www.infotecline.com</a> est hébergé par <strong>Github </strong>.
            </p>
          </section>

          <section className="cgv-section">
            <h2><span className="section-number">03</span> Propriété intellectuelle</h2>
            <p>
              L’ensemble des contenus présents sur ce site (textes, images, logos, documents, supports de formation,
              méthodologies, agents IA et éléments graphiques) est protégé par les lois relatives à la propriété intellectuelle.
            </p>
            <div className="highlight-box highlight-box--warning">
              <h3>Reproduction interdite</h3>
              <p>Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation écrite préalable d’I est interdite.</p>
            </div>
          </section>

          <section className="cgv-section">
            <h2><span className="section-number">04</span> Protection des données personnelles</h2>
            <p>
              Le traitement des données personnelles est décrit dans la{' '}
              <a href="https://www.infotecline.com/politique-confidentialite.html" target="_blank" rel="noreferrer">
                Politique de confidentialité
              </a>{' '}
              accessible sur le présent site.
            </p>
          </section>

          <section className="cgv-section">
            <h2><span className="section-number">05</span> Conditions Générales de Vente</h2>
            <p>
              Les prestations proposées par Infotecline sont soumises aux{' '}
              <a href="https://www.infotecline.com/cgv.html" target="_blank" rel="noreferrer">
                Conditions Générales de Vente
              </a>{' '}
              accessibles sur le présent site.
            </p>
          </section>

          <section className="cgv-section">
            <h2><span className="section-number">06</span> Contact</h2>
            <p>Pour toute question relative au site ou à ses contenus :</p>
            <ul className="cgv-list">
              <li><a href="mailto:contact@infotecline.com">contact@infotecline.com</a></li>
            </ul>
          </section>
          </article>
        </div>
      </section>
    </main>
  )
}
