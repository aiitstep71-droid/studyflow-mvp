const STORAGE_KEY = 'studyflow_tasks_v1';

/**
 * Загружает список задач из localStorage.
 * @returns {Array<Object>}
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Ошибка чтения localStorage:', error);
    return [];
  }
}

/**
 * Сохраняет список задач в localStorage.
 * @param {Array<Object>} tasks
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Ошибка записи в localStorage:', error);
  }
}
