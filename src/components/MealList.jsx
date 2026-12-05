import MealCard from './MealCard'

export default function MealList({ meals, favoriteIds, onToggleFavorite, onOpen }) {
  if (meals.length === 0) {
    return <p className="status">No recipes found. Try another search.</p>
  }
  return (
    <div className="grid">
      {meals.map((meal) => (
        <MealCard
          key={meal.idMeal}
          meal={meal}
          isFavorite={favoriteIds.includes(meal.idMeal)}
          onToggleFavorite={onToggleFavorite}
          onOpen={onOpen}
        />
      ))}
    </div>
  )
}
