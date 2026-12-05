import { useState, useEffect, useMemo } from 'react'
import { searchMeals } from './api'
import useLocalStorage from './hooks/useLocalStorage'
import SearchBar from './components/SearchBar'
import MealList from './components/MealList'
import MealModal from './components/MealModal'
import Loading from './components/Loading'
import ErrorMessage from './components/ErrorMessage'

export default function App() {
  const [query, setQuery] = useState('chicken')
  const [category, setCategory] = useState('All')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [retry, setRetry] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showFavorites, setShowFavorites] = useState(false)
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  // Fetch from the API whenever the search text changes (with 500ms debounce)
  useEffect(() => {
    let ignore = false
    const timer = setTimeout(async () => {
      setLoading(true)
      setError(null)
      try {
        const result = await searchMeals(query.trim())
        if (!ignore) setMeals(result)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }, 500)
    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [query, retry])

  const toggleFavorite = (meal) => {
    setFavorites((prev) =>
      prev.some((f) => f.idMeal === meal.idMeal)
        ? prev.filter((f) => f.idMeal !== meal.idMeal)
        : [...prev, meal]
    )
  }

  const favoriteIds = favorites.map((f) => f.idMeal)
  const source = showFavorites ? favorites : meals

  const categories = useMemo(
    () => [...new Set(source.map((m) => m.strCategory))].sort(),
    [source]
  )

  // Category filter is applied on the already-fetched data
  const visible = category === 'All' ? source : source.filter((m) => m.strCategory === category)

  return (
    <div className="app">
      <header>
        <h1>🍽️ Recipe Finder</h1>
        <p>Powered by TheMealDB</p>
      </header>

      <div className="tabs">
        <button className={!showFavorites ? 'active' : ''} onClick={() => setShowFavorites(false)}>
          All Recipes
        </button>
        <button className={showFavorites ? 'active' : ''} onClick={() => setShowFavorites(true)}>
          ♥ Favorites ({favorites.length})
        </button>
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      {showFavorites ? (
        favorites.length === 0
          ? <p className="status">No favorites yet. Tap ♡ on a recipe to save it.</p>
          : <MealList meals={visible} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onOpen={setSelected} />
      ) : loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => setRetry((n) => n + 1)} />
      ) : (
        <MealList meals={visible} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onOpen={setSelected} />
      )}

      {selected && <MealModal meal={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
