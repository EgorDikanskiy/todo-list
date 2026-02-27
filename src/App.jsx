import { useState, useCallback } from 'react'
import { addTask, toggleTask, removeTask, filterTasks } from './utils/taskUtils'
import { play8bitBeep } from './utils/soundUtils'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  const handleAddTask = useCallback(() => {
    play8bitBeep(523, 80)
    if (!inputValue.trim()) return
    setTasks((prev) => addTask(prev, inputValue))
    setInputValue('')
  }, [inputValue])

  const handleToggleTask = useCallback((id) => {
    setTasks((prev) => toggleTask(prev, id))
  }, [])

  const handleRemoveTask = useCallback((id) => {
    setTasks((prev) => removeTask(prev, id))
  }, [])

  // Функция высшего порядка: filterTasks
  const visibleTasks = filterTasks(tasks, filter)

  return (
    <div className="app">
      <div className="screen">
        <header className="app-header">
          <h1>Список задач</h1>
          <p className="subtitle">ИГРА А · Функциональное программирование</p>
        </header>

        <div className="input-section">
        <input
          type="text"
          className="task-input"
          placeholder="НОВАЯ ЗАДАЧА..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <button
          className="btn btn-add"
          onClick={handleAddTask}
          aria-label="Добавить задачу"
        >
          Добавить
        </button>
      </div>

      <TodoFilter filter={filter} onFilterChange={setFilter} onBeep={play8bitBeep} />

      <TodoList
        tasks={visibleTasks}
        totalCount={tasks.length}
        onToggle={handleToggleTask}
        onRemove={handleRemoveTask}
        onBeep={play8bitBeep}
      />

        {tasks.length > 0 && (
          <footer className="stats">
            ВСЕГО: {tasks.length} | ✓ {tasks.filter((t) => t.completed).length}
          </footer>
        )}
      </div>
      <p className="brand">ЭЛЕКТРОНИКА ИМ-02</p>
    </div>
  )
}

export default App
