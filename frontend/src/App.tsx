import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="container">
      <div className="topbar" />
      <header>
        <div className="brand">
          <h1>Mini Immobilière</h1>
          <p>Trouvez votre prochain chez-vous — simple et rapide.</p>
        </div>
        <nav>
          <Link to="/" className="nav-link">Liste</Link>
          <Link to="/items/new" className="nav-cta ripple">Créer</Link>
        </nav>
      </header>
      <main>
        <div className="hero">
          <div className="hero-inner">
            <div className="brand">
              <h1>Mini Immobilière</h1>
              <p>Trouvez votre prochain chez-vous — simple et rapide.</p>
            </div>
          </div>
        </div>
        <div className="page">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <div>© {new Date().getFullYear()} Mini Immobilière</div>
        <div className="footer-links">
          <a href="#">Aide</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  )
}
