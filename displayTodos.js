// displayTodos.js
// Exports displayTodos(data, container) that renders todos
// Each todo shows title, completed status, and Delete button.
// Delete updates localStorage and UI. Toggle Complete updates localStorage & UI.

export function displayTodos(data = [], container) {
  if (!container) return;
  container.innerHTML = '';

  if (!Array.isArray(data) || data.length === 0) {
    container.innerHTML = '<div class="muted">No Todos Available</div>';
    return;
  }

  const ul = document.createElement('ul');
  ul.className = 'todo-list';

  data.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) li.classList.add('completed');

    const left = document.createElement('div');
    left.innerHTML = `<strong>${escapeHtml(todo.title)}</strong><div class="muted">ID: ${todo.id}</div>`;

    const right = document.createElement('div');
    right.className = 'todo-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = todo.completed ? 'Undo' : 'Complete';
    toggleBtn.className = 'btn ghost';
    toggleBtn.addEventListener('click', () => {
      const todos = JSON.parse(localStorage.getItem('todos') || '[]');
      const updated = todos.map(t => t.id === todo.id ? {...t, completed: !t.completed} : t);
      localStorage.setItem('todos', JSON.stringify(updated));
      displayTodos(updated, container);
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'btn danger';
    delBtn.addEventListener('click', () => {
      if (!confirm('Delete this todo?')) return;
      const todos = JSON.parse(localStorage.getItem('todos') || '[]');
      const updated = todos.filter(t => t.id !== todo.id);
      localStorage.setItem('todos', JSON.stringify(updated));
      displayTodos(updated, container);
    });

    right.appendChild(toggleBtn);
    right.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(right);
    ul.appendChild(li);
  });

  container.appendChild(ul);
}

// helper to avoid HTML injection
function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
