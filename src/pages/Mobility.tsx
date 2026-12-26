import './Mobility.css'
import { Link } from 'react-router-dom'

const imageModules = import.meta.glob(
  '../assets/mobility/*.{jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>

const images = Object.values(imageModules)
const repeatedImages = [...images, ...images, ...images]

export function Mobility() {
  return (
    <main className="mobility-page">
      <header className="mobility-header">
        <h1>Mobility</h1>
      </header>
      <section className="bike-png">
        <Link to="/mobility/rides" aria-label="Fahrten und Erlebnisse ansehen">
          <img className="bike-side-image" src="/suzuki-sv-seite.png" alt="Suzuki SV 650 von der Seite" />
        </Link>
        <Link to="/bike">
        <img className="bike-front-image" src="suzuki-sv-vorne.png" alt="Suzuki SV 650 von vorne"></img>
        </Link>
      </section>
      {images.length > 0 && (
        <section className="mobility-gallery" aria-label="Mobility-Bilder">
          <div className="mobility-track">
            {repeatedImages.map((image, index) => (
              <img
                key={`${image}-${index}`}
                src={image}
                alt={index < images.length ? `Mobility-Bild ${index + 1}` : ''}
                aria-hidden={index >= images.length}
              />
            ))}
          </div>
        </section>
      )}
      
    </main>
  )
}
