import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './about.jsx'
import Contact from './contact.jsx'
import Home from './home.jsx'

function NotFound() {
  return (
    <section className="page page-grid">
      <div className="intro-panel">
        <p className="eyebrow">404 Route</p>
        <h1>Page not found</h1>
        <p>
          This URL is not mapped in the client-side router. Use the navigation
          to jump back into the app without a page refresh.
        </p>
        <NavLink className="primary-action" to="/">
          Back to Home
        </NavLink>
      </div>
    </section>
  )
}

function App() {
  const navItems = [
    { path: '/', label: 'Home', end: true },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <NavLink className="brand" to="/" aria-label="Routing Studio home">
            <span className="brand-mark">R</span>
            <span>
              <strong>Routing Studio</strong>
              <small>React Router DOM</small>
            </span>
          </NavLink>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
