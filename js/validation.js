/**
 * Проверяет корректность данных формы перед созданием задачи.
 * @param {{ title: string, subject: string, deadline: string }} data
 * @returns {{ valid: boolean, message: string }}
 */
export function validateTaskInput({ title, subject, deadline }) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return { valid: false, message: 'Введите название задачи.' };
  }

  if (cleanTitle.length < 3) {
    return { valid: false, message: 'Название должно содержать минимум 3 символа.' };
  }

  if (!subject) {
    return { valid: false, message: 'Выберите предмет или категорию.' };
  }

  if (!deadline) {
    return { valid: false, message: 'Укажите дату дедлайна.' };
  }

  const parsedDate = new Date(deadline);
  if (Number.isNaN(parsedDate.getTime())) {
    return { valid: false, message: 'Неверный формат даты дедлайна.' };
  }

  return { valid: true, message: '' };
}
