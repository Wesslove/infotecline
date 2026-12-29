import './ServiceDetail.css'
import PageHero from './PageHero'

export default function ServiceDetail({ pill, title, subtitle, items }) {
  return (
    <main className="service-detail">
      <PageHero
        className="page-hero--solutions service-detail-page-hero"
        label={pill}
        title={title}
        text={subtitle}
        actionLabel="Échanger sur votre projet"
        actionTo="/contact"
        rightContent={
          <div className="service-detail-card">
            <h2>Nos prestations :</h2>
            <ul>
              {items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        }
      />
    </main>
  )
}
