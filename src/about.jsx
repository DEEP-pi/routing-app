const features = [
  'BrowserRouter keeps the app synced with the browser URL.',
  'Routes decides which component should render for each path.',
  'Route maps a URL path to a React component.',
  'NavLink gives navigation links an active state automatically.',
]

const workflow = [
  { step: '01', title: 'Install', text: 'Add react-router-dom to the app.' },
  { step: '02', title: 'Wrap', text: 'Place BrowserRouter around the routes.' },
  { step: '03', title: 'Map', text: 'Create Route entries for each page.' },
  { step: '04', title: 'Navigate', text: 'Use Link or NavLink instead of anchor reloads.' },
]

function About() {
  return (
    <section className="page page-grid">
      <div className="intro-panel">
        <p className="eyebrow">About The Project</p>
        <h1>A clean React Router DOM implementation.</h1>
        <p>
          The app is structured as a single-page application. Every navigation
          click changes the URL and swaps the page component without asking the
          browser to load a new document.
        </p>
      </div>

      <div className="feature-list">
        {features.map((feature) => (
          <div className="feature-row" key={feature}>
            <span className="check-mark">✓</span>
            <p>{feature}</p>
          </div>
        ))}
      </div>

      <div className="timeline">
        {workflow.map((item) => (
          <article className="timeline-card" key={item.step}>
            <span>{item.step}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About
