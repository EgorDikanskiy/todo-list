/**
 * Чистые функции для работы со списком задач.
 * Принцип функционального программирования: immutability и pure functions.
 */

// Генерация уникального ID (чистая функция)
const generateId = () => `task_${Date.now()}_${Math.random().toString(36).slice(2)}`;

/**
 * Добавляет новую задачу в список (иммутабельно).
 * @param {Array} tasks - текущий список задач
 * @param {string} text - текст задачи
 * @returns {Array} новый массив задач
 */
export const addTask = (tasks, text) => {
  const newTask = {
    id: generateId(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  };
  return [...tasks, newTask];
};

/**
 * Переключает статус задачи (выполнена/не выполнена) — иммутабельно.
 * @param {Array} tasks - список задач
 * @param {string} id - id задачи
 * @returns {Array} новый массив задач
 */
export const toggleTask = (tasks, id) =>
  tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

/**
 * Удаляет задачу по id — иммутабельно.
 * @param {Array} tasks - список задач
 * @param {string} id - id задачи
 * @returns {Array} новый массив задач
 */
export const removeTask = (tasks, id) =>
  tasks.filter((task) => task.id !== id);

/**
 * Фильтрация задач — функция высшего порядка (filter).
 * @param {Array} tasks - список задач
 * @param {'all'|'active'|'completed'} filter - тип фильтра
 * @returns {Array} отфильтрованный массив
 */
export const filterTasks = (tasks, filter) => {
  const predicates = {
    all: () => true,
    active: (task) => !task.completed,
    completed: (task) => task.completed,
  };
  return tasks.filter(predicates[filter] ?? predicates.all);
};
