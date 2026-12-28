import './Bike.css'
import { Link } from 'react-router-dom'

const imageModules = import.meta.glob(
  '../assets/bike/*.{jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>

const images = Object.values(imageModules)
const repeatedImages = [...images, ...images, ...images]

export function Bike() {
  return (
    <main className="bike-page">
      <header className="bike-header">
        <h1>Bike</h1>
      </header>
      <section className="bike-vehicles">
        <Link to="/bike/rides" aria-label="Fahrten und Erlebnisse ansehen">
          <img className="bike-side-image" src="/suzuki-sv-seite.png" alt="Suzuki SV 650 von der Seite" />
        </Link>
        <Link to="/bike/sv650">
        <img className="bike-front-image" src="suzuki-sv-vorne.png" alt="Suzuki SV 650 von vorne"></img>
        </Link>
      </section>
      {images.length > 0 && (
        <section className="bike-gallery" aria-label="Bike-Bilder">
          <div className="bike-track">
            {repeatedImages.map((image, index) => (
              <img
                key={`${image}-${index}`}
                src={image}
                alt={index < images.length ? `Bike-Bild ${index + 1}` : ''}
                aria-hidden={index >= images.length}
              />
            ))}
          </div>
        </section>
      )}
      
    </main>
  )
}
