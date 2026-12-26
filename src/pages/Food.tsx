import { Link } from 'react-router-dom'
import { foodRecipes } from '../data/foodRecipes'
import './Food.css'

export function Food() {
  return (
    <main className="food-page">
      <header className="food-header">
        <h1>Food</h1>
        <p className="notes-intro-small">PERSONAL, PRACTICAL, PROVEN.</p>
      </header>

      <section className="food-recipes" aria-label="Rezepte">
        {foodRecipes.map((recipe) => (
          <Link
            to={`/food/${recipe.slug}`}
            className="food-recipe-link"
            key={recipe.slug}
          >
            <article className="food-recipe-card">
              <img
                className="food-recipe-cover"
                src={recipe.image}
                alt={`${recipe.title} Titelbild`}
              />
              <h2>{recipe.title}</h2>
              <p>{recipe.description}</p>
            </article>
          </Link>
        ))}
      </section>
    </main>
  )
}