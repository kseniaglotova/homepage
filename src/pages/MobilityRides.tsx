import { Link } from 'react-router-dom'
import { bikeSections } from '../data/bikeContent'


export function MobilityRides() {
  return (
    <main className="mobility-page mobility-article-page">
      <header className="mobility-article-header">
        <Link to="/mobility" className="mobility-back">
          ← Zurück zu Mobility
        </Link>

        <h1>Fahrten &amp; Erlebnisse</h1>
        <p>
          Alles rundum meine Moped-Erfahrungen
        </p>
      </header>

      <div className="mobility-article-content">
        <nav className="mobility-article-toc" aria-label="Inhaltsangabe">
          <h2>Inhaltsangabe</h2>
          <ol>
            {bikeSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          {bikeSections.map((section, index) => (
            <section
              className="mobility-article-section"
              id={section.id}
              key={section.id}
            >
              <h2>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {section.title}
              </h2>
              <div className={`mobility-article-body ${section.images?.length ? 'has-images' : ''}`}>
                <div className="mobility-article-copy">
                    <p>{section.text}</p>
                    {section.link && (
                    <Link to={section.link.to} className="mobility-article-inline-link">
                        {section.link.label} →
                    </Link>
                    )}
                    {section.subsections?.map((subsection) => (
                    <div className="mobility-article-subsection" key={subsection.title}>
                        <h3>{subsection.title}</h3>
                        <p>{subsection.text}</p>
                    </div>
                    ))}
                </div>

                {section.images && section.images.length > 0 && (
                    <div className="mobility-article-images">
                    {section.images.map((image) => (
                        <img key={image.src} src={image.src} alt={image.alt} />
                    ))}
                    </div>
                )}
                </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}