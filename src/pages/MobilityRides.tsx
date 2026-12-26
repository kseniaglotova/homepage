import { Link } from 'react-router-dom'

const rideSections = [
  {
    id: 'fahrt-1',
    title: 'Fahrt 1',
    text: 'Hier kommt später die Beschreibung deiner Fahrt hin.',
  },
  {
    id: 'fahrt-2',
    title: 'Fahrt 2',
    text: 'Hier kommt später die Beschreibung eines weiteren Erlebnisses hin.',
  },
]

export function MobilityRides() {
  return (
    <main className="mobility-page mobility-article-page">
      <header className="mobility-article-header">
        <Link to="/mobility" className="mobility-back">
          ← Zurück zu Mobility
        </Link>

        <h1>Fahrten &amp; Erlebnisse</h1>
        <p>
          Meine Fahrten mit der SV 650 und die Erlebnisse unterwegs.
        </p>
      </header>

      <div className="mobility-article-content">
        <nav className="mobility-article-toc" aria-label="Inhaltsangabe">
          <h2>Inhaltsangabe</h2>
          <ol>
            {rideSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          {rideSections.map((section, index) => (
            <section
              className="mobility-article-section"
              id={section.id}
              key={section.id}
            >
              <h2>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {section.title}
              </h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}