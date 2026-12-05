// TheMealDB free API (test key "1")
const BASE = 'https://www.themealdb.com/api/json/v1/1'

export async function searchMeals(query) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error(`Server error (${res.status})`)
  const data = await res.json()
  return data.meals || [] // API returns null when nothing is found
}
