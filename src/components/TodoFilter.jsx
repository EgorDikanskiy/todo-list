const FILTERS = [
  { value: 'all', label: 'ВСЕ' },
  { value: 'active', label: 'АКТИВ' },
  { value: 'completed', label: 'ГОТОВО' },
]

function TodoFilter({ filter, onFilterChange, onBeep }) {
  const handleClick = (value) => {
    onBeep?.(440, 60)
    onFilterChange(value)
  }
  return (
    <div className="filter-section" role="group" aria-label="Фильтр задач">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`btn btn-filter ${filter === value ? 'active' : ''}`}
          onClick={() => handleClick(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default TodoFilter
