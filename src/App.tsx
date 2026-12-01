import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollManager from './components/ScrollManager'
import { useT } from './i18n/useT'
import CvPage from './pages/CvPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Playground from './pages/Playground'
import ProjectPage from './pages/ProjectPage'

export default function App() {
  const t = useT()
  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
