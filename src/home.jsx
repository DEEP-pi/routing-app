import { Link } from 'react-router-dom'

const routeHighlights = [
  {
    title: 'No reloads',
    detail: 'Navigation happens inside React, so the layout stays fast and smooth.',
  },
  {
    title: 'Active links',
    detail: 'The navbar uses NavLink to show which route is currently selected.',
  },
  {
    title: 'Fallback route',
    detail: 'Unknown URLs are handled with a friendly 404 screen.',
  },
]

function Home() {
  return (
    <section className="page home-page">
      <div className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Client-Side Routing Project</p>
          <h1>Navigate pages instantly with React Router DOM.</h1>
          <p>
            This project demonstrates a single-page React app with separate
            Home, About, and Contact routes, active navigation states, and a
            polished responsive interface.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" to="/about">
              Explore Routes
            </Link>
            <Link className="secondary-action" to="/contact">
              Contact Page
            </Link>
          </div>
        </div>

        <div className="route-preview" aria-label="Route preview">
          <div className="browser-bar">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="route-line active-route">/</div>
          <div className="route-line">/about</div>
          <div className="route-line">/contact</div>
          <div className="route-output">
            <strong>Rendered Component</strong>
            <span>Home.jsx</span>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <article>
          <strong>3</strong>
          <span>Main routes</span>
        </article>
        <article>
          <strong>1</strong>
          <span>404 fallback</span>
        </article>
        <article>
          <strong>0</strong>
          <span>Page reloads</span>
        </article>
      </div>

      <div className="card-grid">
        {routeHighlights.map((item) => (
          <article className="info-card" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Home
