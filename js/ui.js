const PRIORITY_LABELS = {
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий'
};

/**
 * Проверяет, просрочен ли дедлайн задачи.
 */
function isOverdue(deadlineStr, completed) {
  if (completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineStr);
  return deadline < today;
}

/**
 * Безопасное экранирование текста от XSS.
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Отрисовывает список задач в DOM.
 */
export function renderTasks(tasks, container) {
  if (tasks.length === 0) {
    container.innerHTML = '<div class="empty-state">Задач пока нет. Добавьте первую задачу выше!</div>';
    return;
  }

  container.innerHTML = tasks
    .map((task) => {
      const overdue = isOverdue(task.deadline, task.completed);
      return `
        <article class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
          <div class="task-main">
            <input
              type="checkbox"
              class="task-checkbox"
              ${task.completed ? 'checked' : ''}
              aria-label="Отметить выполненной"
            />
            <div>
              <div class="task-title">${escapeHtml(task.title)}</div>
              <div class="task-meta">
                <span class="badge badge-subject">${escapeHtml(task.subject)}</span>
                <span class="badge badge-${task.priority}">${PRIORITY_LABELS[task.priority]}</span>
                <span>Дедлайн: ${escapeHtml(task.deadline)}</span>
                ${overdue ? '<span class="badge badge-overdue">Просрочено</span>' : ''}
              </div>
            </div>
          </div>
          <button type="button" class="btn-delete" data-action="delete">Удалить</button>
        </article>
      `;
    })
    .join('');
}

/**
 * Обновляет счётчики статистики в шапке.
 */
export function renderStats(allTasks) {
  const total = allTasks.length;
  const done = allTasks.filter((t) => t.completed).length;
  const active = total - done;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statActive').textContent = active;
  document.getElementById('statDone').textContent = done;
}
