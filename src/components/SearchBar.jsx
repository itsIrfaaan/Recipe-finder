export default function SearchBar({ query, setQuery, category, setCategory, categories }) {
  return (
    <div className="controls">
      <input
        type="search"
        placeholder="Search meals (e.g. chicken, pasta, cake)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  )
}
