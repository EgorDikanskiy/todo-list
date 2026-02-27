/**
 * Список задач. Использует map (функцию высшего порядка) для рендеринга.
 */
function TodoItem({ task, onToggle, onRemove, onBeep }) {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => {
            onBeep?.(349, 50)
            onToggle(task.id)
          }}
          aria-label={`Отметить задачу "${task.text}"`}
        />
        <span className="todo-text">{task.text}</span>
      </label>
      <button
        className="btn btn-remove"
        onClick={() => {
          onBeep?.(262, 70)
          onRemove(task.id)
        }}
        aria-label={`Удалить задачу "${task.text}"`}
      >
        ✕
      </button>
    </li>
  )
}

function TodoList({ tasks, totalCount, onToggle, onRemove, onBeep }) {
  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        {totalCount === 0 ? '— ПУСТО. НАЖМИТЕ ДОБАВИТЬ —' : '— НЕТ ЗАДАЧ ПО ФИЛЬТРУ —'}
      </p>
    )
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onRemove={onRemove}
          onBeep={onBeep}
        />
      ))}
    </ul>
  )
}

export default TodoList
