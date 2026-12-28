import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { Personal } from './pages/Personal'
import './App.css'
import { Food } from './pages/Food'
import { Bike } from './pages/Bike'
import { SV650 } from './pages/SV650'
import { DineOut } from './pages/DineOut'
import { FoodRecipe } from './pages/FoodRecipe'
import { BikeContent } from './pages/BikeContent'
import AdminUpload from './pages/AdminUpload'


function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
  top: 0,
  behavior: 'smooth',
})
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <nav className="top-nav">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/personal" className="nav-link">
          Personal
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/personal" element={<Personal />} />
        <Route path="/food" element={<Food />} />
        <Route path="/food/:slug" element={<FoodRecipe />} />
        <Route path="/dine-out" element={<DineOut />} />
        <Route path="/bike" element={<Bike />} />
        <Route path="/bike/rides" element={<BikeContent />} />
        <Route path="/bike/sv650" element={<SV650 />} />
        <Route path="/mobility" element={<Navigate to="/bike" replace />} />
        <Route path="/notes/food" element={<Navigate to="/food" replace />} />
        <Route path="/notes/rides" element={<Navigate to="/bike" replace />} />
        <Route path="/notes/:categoryy" element={<Navigate to="/personal" replace />} />
        <Route path="/admin" element={<AdminUpload />} />
      </Routes>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-copy">
            © 2026 Ksenia Glotova
          </p>

          <nav className="footer-links">
            <a href="https://www.instagram.com/kseniaglotovaa/">
              Instagram
            </a>

            <a href="mailto:ksenia.a.glotova@gmail.com">
              E-Mail
            </a>

            <a href="tel:+4915140314269">
              Telefon
            </a>
          </nav>
        </div>


    </footer>
    </BrowserRouter>

  )
}

export default App