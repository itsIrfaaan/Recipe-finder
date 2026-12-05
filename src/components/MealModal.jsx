// Ingredients come as strIngredient1..20 + strMeasure1..20, so we build a list
function getIngredients(meal) {
  const list = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    if (name && name.trim()) {
      list.push(`${(meal[`strMeasure${i}`] || '').trim()} ${name.trim()}`.trim())
    }
  }
  return list
}

export default function MealModal({ meal, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h2>{meal.strMeal}</h2>
        <p className="meta">{meal.strCategory} • {meal.strArea}</p>
        <h4>Ingredients</h4>
        <ul>
          {getIngredients(meal).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h4>Instructions</h4>
        <p className="instructions">{meal.strInstructions}</p>
        {meal.strYoutube && (
          <a href={meal.strYoutube} target="_blank" rel="noreferrer">▶ Watch on YouTube</a>
        )}
      </div>
    </div>
  )
}
