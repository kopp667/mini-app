const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const emptyState = document.getElementById('empty-state');
const themeToggle = document.getElementById('theme-toggle');

// Charger les tâches au démarrage
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadTasks();
  updateCountersAndEmpty();
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const taskText = input.value.trim();
  if (taskText !== '') {
    const task = { text: taskText, completed: false };
    addTask(task);
    saveTask(task);
    input.value = '';
    updateCountersAndEmpty();
  }
});

// Ajouter une tâche dans le DOM
function addTask(task) {
  const li = document.createElement('li');
  li.appendChild(document.createTextNode(task.text));

  if (task.completed) {
    li.classList.add('completed');
  }

  // Toggle completed
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    task.completed = !task.completed;
    updateStorage();
    updateCountersAndEmpty();
  });

  // Bouton supprimer
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Supprimer';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    removeTask(task);
    updateCountersAndEmpty();
  });

  li.appendChild(deleteBtn);
  list.appendChild(li);
}

// Enregistrer une tâche dans localStorage
function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Lire les tâches depuis localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

// Supprimer une tâche
function removeTask(taskToRemove) {
  const tasks = getTasks().filter(task => task.text !== taskToRemove.text || task.completed !== taskToRemove.completed);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Mettre à jour le localStorage
function updateStorage() {
  const allTasks = [];
  const liElements = list.querySelectorAll('li');

  liElements.forEach(li => {
    const text = li.firstChild.textContent;
    const completed = li.classList.contains('completed');
    allTasks.push({ text, completed });
  });

  localStorage.setItem('tasks', JSON.stringify(allTasks));
}

// Charger les tâches sauvegardées
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(task => addTask(task));
}

// Compter et empty state
function updateCountersAndEmpty() {
  const tasks = getTasks();
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  if (taskCount) {
    taskCount.textContent = total
      ? `${done}/${total} complété${done > 1 ? 's' : ''}`
      : '0 tâche';
  }
  if (emptyState) {
    emptyState.hidden = total !== 0;
  }
}

// Thème sombre / clair
function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  setTheme(saved);
}

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.style.setProperty('--bg', isDark ? '#0b0c10' : '#f5f7fb');
  document.documentElement.style.setProperty('--card', isDark ? '#111217' : '#ffffff');
  document.documentElement.style.setProperty('--text', isDark ? '#e7e9ea' : '#0f172a');
  document.documentElement.style.setProperty('--muted', isDark ? '#9aa0a6' : '#6b7280');
  document.documentElement.style.setProperty('--border', isDark ? '#22242a' : '#e5e7eb');
  if (themeToggle) themeToggle.textContent = isDark ? '🌙 Mode sombre' : '☀️ Mode clair';
  localStorage.setItem('theme', theme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = localStorage.getItem('theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
}
