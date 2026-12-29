import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import './PageHero.css'

export default function PageHero({
  label,
  title,
  titleLines,
  text,
  actionLabel,
  actionTo,
  actionHref,
  rightContent,
  supportingText,
  extraContent,
  className = '',
}) {
  const titleContent = titleLines?.length
    ? titleLines.map((line, index) => (
        <span className="page-hero-title-line" key={`${line}-${index}`}>{line}</span>
      ))
    : title

  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="page-hero-container">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            {label && <p className="page-hero-label">{label}</p>}
            <h1>{titleContent}</h1>
            {supportingText && <p className="page-hero-supporting">{supportingText}</p>}
            {text && <p className="page-hero-text">{text}</p>}
            {actionLabel && actionHref && (
              <a className="page-hero-action" href={actionHref}>
                {actionLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            )}
            {actionLabel && actionTo && !actionHref && (
              <Link className="page-hero-action" to={actionTo}>
                {actionLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
            {extraContent}
          </div>
          {rightContent && <div className="page-hero-right">{rightContent}</div>}
        </div>
      </div>
    </section>
  )
}
