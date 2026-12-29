import { Route, Routes } from 'react-router'
import Home from '../pages/home/Home'
import Solutions from '../pages/services/Solutions'
import CopilotPack from '../pages/services/CopilotPack'
import About from '../pages/company/About'
import Contact from '../components/Contact'
import MentionsLegales from '../pages/legal/MentionsLegales'
import PolitiqueConfidentialite from '../pages/legal/PolitiqueConfidentialite'
import Cgv from '../pages/legal/Cgv'
import SharePoint from '../pages/services/SharePoint'
import Teams from '../pages/services/Teams'
import CopilotStudio from '../pages/services/CopilotStudio'
import MigrationM365 from '../pages/services/MigrationM365'
import CybersecuriteM365 from '../pages/services/CybersecuriteM365'
import Automatisation from '../pages/services/Automatisation'
import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/packs" element={<CopilotPack />} />
      <Route path="/apropos" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/mentions-legales" element={<MentionsLegales />} />
      <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
      <Route path="/cgv" element={<Cgv />} />
      <Route path="/migration-m365" element={<MigrationM365 />} />
      <Route path="/cybersecurite-m365" element={<CybersecuriteM365 />} />
      <Route path="/automatisation" element={<Automatisation />} />
      <Route path="/sharepoint" element={<SharePoint />} />
      <Route path="/teams" element={<Teams />} />
      <Route path="/copilot-studio" element={<CopilotStudio />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
