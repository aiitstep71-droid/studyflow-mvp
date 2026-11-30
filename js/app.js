import { loadTasks, saveTasks } from './storage.js';
import { validateTaskInput } from './validation.js';
import { renderTasks, renderStats } from './ui.js';

let tasks = loadTasks();
let currentFilter = 'all';
let searchQuery = '';

const taskForm = document.getElementById('taskForm');
const titleInput = document.getElementById('taskTitle');
const subjectInput = document.getElementById('taskSubject');
const deadlineInput = document.getElementById('taskDeadline');
const priorityInput = document.getElementById('taskPriority');
const formError = document.getElementById('formError');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');

function getFilteredTasks() {
  return tasks
    .filter((task) => {
      if (currentFilter === 'active') return !task.completed;
      if (currentFilter === 'completed') return task.completed;
      return true;
    })
    .filter((task) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.subject.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
}

function updateApp() {
  saveTasks(tasks);
  renderTasks(getFilteredTasks(), taskList);
  renderStats(tasks);
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const payload = {
    title: titleInput.value,
    subject: subjectInput.value,
    deadline: deadlineInput.value
  };

  const validation = validateTaskInput(payload);
  if (!validation.valid) {
    formError.textContent = validation.message;
    return;
  }

  formError.textContent = '';

  const newTask = {
    id: Date.now().toString(),
    title: payload.title.trim(),
    subject: payload.subject,
    deadline: payload.deadline,
    priority: priorityInput.value,
    completed: false
  };

  tasks.push(newTask);
  taskForm.reset();
  updateApp();
});

taskList.addEventListener('click', (event) => {
  const item = event.target.closest('.task-item');
  if (!item) return;
  const taskId = item.dataset.id;

  if (event.target.matches('.task-checkbox')) {
    tasks = tasks.map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    updateApp();
  }

  if (event.target.matches('[data-action="delete"]')) {
    tasks = tasks.filter((t) => t.id !== taskId);
    updateApp();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks(getFilteredTasks(), taskList);
  });
});

searchInput.addEventListener('input', (event) => {
  searchQuery = event.target.value.trim();
  renderTasks(getFilteredTasks(), taskList);
});

updateApp();
