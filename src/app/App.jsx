import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import AppRoutes from './routes'

export default function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu principal</a>
      <Header />
      <main id="main-content" className={pathname === '/' ? '' : 'dedicated-page'}><AppRoutes /></main>
      <Footer />
    </>
  )
}
