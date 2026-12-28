import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { foodRecipes } from '../data/foodRecipes'


type FoodImage = {
  url: string
  pathname?: string
  caption?: string
}

export function FoodRecipe() {
  const { slug } = useParams()
  const recipe = foodRecipes.find((item) => item.slug === slug)
  const [images, setImages] = useState<FoodImage[]>([])

    const sliderRef = useRef<HTMLDivElement>(null)

  const scrollImages = (direction: -1 | 1) => {
    const slider = sliderRef.current
    const track = slider?.querySelector<HTMLElement>('.food-recipe-track')
    const card = track?.querySelector<HTMLElement>('.food-card')
    if (!slider || !track || !card) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    slider.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: 'smooth',
    })
  }
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadImages() {
      try {
        const response = await fetch('/api/list?category=food')
        if (!response.ok) {
          throw new Error('Food-Bilder konnten nicht geladen werden.')
        }

        const items = await response.json() as FoodImage[]
        const matchingImages = items.filter((image) => {
          const filename = image.pathname?.split('/').pop() || ''
          return slug && filename.startsWith(`${slug}--`) &&
            !filename.startsWith(`${slug}--cover.`)
        })

        setImages(matchingImages)
      } catch (loadError) {
        setError(loadError instanceof Error
          ? loadError.message
          : 'Food-Bilder konnten nicht geladen werden.')
      }
    }

    loadImages()
  }, [slug])

  if (!recipe) {
    return (
      <main className="food-page">
        <p>Dieses Rezept wurde nicht gefunden.</p>
        <Link to="/food">Zurück zu Food</Link>
      </main>
    )
  }

  return (
    <main className="food-page food-recipe-page">
      <header className="food-recipe-header">
        <Link to="/food" className="food-recipe-back">← Zurück zu Food</Link>
        <h1 className="food-recipe-title">{recipe.title}</h1>
        <p className="food-recipe-intro">{recipe.description}</p>
      </header>
      
<div className="food-recipe-content">
  <nav className="food-recipe-toc" aria-label="Inhaltsangabe">
    <h2>Inhaltsangabe</h2>
    <ol>
      {recipe.sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`}>{section.title}</a>
        </li>
      ))}
    </ol>
  </nav>

        <div className="food-recipe-sections">
            {recipe.sections.map((section, index) => (
            <section
                className="food-recipe-step"
                id={section.id}
                key={section.id}
            >
                <h2>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {section.title}
                </h2>
                    <div className={`food-recipe-step-body ${section.images?.length ? 'has-images' : ''}`}>
                    <div className="food-recipe-step-copy">
                        <p>{section.text}</p>

                        {section.subsections?.map((subsection) => (
                        <div className="food-recipe-subsection" key={subsection.title}>
                            <h3>{subsection.title}</h3>
                            <p>{subsection.text}</p>
                        </div>
                        ))}
                    </div>

                    {section.images && section.images.length > 0 && (
                        <div className="food-recipe-step-images">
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

            <section
        className="food-recipe-gallery"
        aria-label={`Bilder zum Rezept ${recipe.title}`}
      >
        {error && <p role="alert">{error}</p>}

        {!error && images.length === 0 && (
          <p>Noch keine passenden Rezeptbilder gefunden.</p>
        )}

        {images.length > 0 && (
          <div className="food-recipe-carousel">
            <button
              className="food-recipe-arrow"
              type="button"
              aria-label="Vorherige Rezeptbilder"
              onClick={() => scrollImages(-1)}
            >
              ‹
            </button>

            <div className="food-recipe-slider" ref={sliderRef}>
              <div className="food-recipe-track">
                {images.map((image) => (
                  <article
                    className="food-card"
                    key={image.pathname || image.url}
                  >
                    <img
                      src={image.url}
                      alt={image.caption || recipe.title}
                    />
                  </article>
                ))}
              </div>
            </div>

            <button
              className="food-recipe-arrow"
              type="button"
              aria-label="Nächste Rezeptbilder"
              onClick={() => scrollImages(1)}
            >
              ›
            </button>
          </div>
        )}
      </section>
    </main>
  )
}