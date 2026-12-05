export default function MealCard({ meal, isFavorite, onToggleFavorite, onOpen }) {
  return (
    <article className="card">
      <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" onClick={() => onOpen(meal)} />
      <div className="card-body">
        <h3>{meal.strMeal}</h3>
        <p className="meta">{meal.strCategory} • {meal.strArea}</p>
        <div className="card-actions">
          <button className="link" onClick={() => onOpen(meal)}>View recipe</button>
          <button
            className={`heart ${isFavorite ? 'active' : ''}`}
            onClick={() => onToggleFavorite(meal)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </article>
  )
}
