import { Link } from 'react-router-dom'
import { bikeRideSections } from '../data/bikeRides'
import './BikeContent.css'


export function BikeContent() {
  return (
    <main className="bike-article-page">
      <header className="bike-article-header">
        <Link to="/bike" className="bike-back">
          ← Zurück zu Bike
        </Link>

        <h1>Fahrten &amp; Erlebnisse</h1>
        <p>
          Alles rundum meine Moped-Erfahrungen
        </p>
      </header>

      <div className="bike-article-content">
        <nav className="bike-article-toc" aria-label="Inhaltsangabe">
          <h2>Inhaltsangabe</h2>
          <ol>
            {bikeRideSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          {bikeRideSections.map((section, index) => (
            <section
              className="bike-article-section"
              id={section.id}
              key={section.id}
            >
              <h2>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {section.title}
              </h2>
              <div className={`bike-article-body ${section.images?.length ? 'has-images' : ''}`}>
                <div className="bike-article-copy">
                    <p>{section.text}</p>
                    {section.link && (
                    <Link to={section.link.to} className="bike-article-inline-link">
                        {section.link.label} →
                    </Link>
                    )}
                    {section.subsections?.map((subsection) => (
                    <div className="bike-article-subsection" key={subsection.title}>
                        <h3>{subsection.title}</h3>
                        <p>{subsection.text}</p>
                    </div>
                    ))}
                </div>

                {section.images && section.images.length > 0 && (
                    <div className="bike-article-images">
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