// todos.js - page controller for todos.html
import { Navbar } from './navbar.js';
import { Footer } from './footer.js';
import { displayTodos } from './displayTodos.js';

const root = document.getElementById('root');

// auth guard
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) {
  alert('You must login first');
  window.location.href = 'login.html';
  throw new Error('not logged in');
}

// build page
root.appendChild(Navbar());

const main = document.createElement('main');
main.className = 'container';
main.innerHTML = `
  <h2>${escapeHtml(currentUser.name)}'s Todos</h2>
  <p class="muted">Fetched from jsonplaceholder.typicode.com (first 20 saved)</p>
  <div class="controls">
    <button id="logoutBtn" class="btn danger">Logout</button>
    <button id="refreshBtn" class="btn ghost">Refresh Todos</button>
  </div>
  <div id="todosContainer" class="todosContainer"></div>
`;
root.appendChild(main);
root.appendChild(Footer());

const todosContainer = document.getElementById('todosContainer');
const logoutBtn = document.getElementById('logoutBtn');
const refreshBtn = document.getElementById('refreshBtn');

// initial show stored if present, then fetch fresh
const stored = JSON.parse(localStorage.getItem('todos') || 'null');
if (stored) displayTodos(stored, todosContainer);
fetchAndRender();

// events
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  alert('Logged out');
  window.location.href = 'login.html';
});
refreshBtn.addEventListener('click', fetchAndRender);

// fetch function
async function fetchAndRender() {
  todosContainer.innerHTML = 'Loading...';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos');
    const all = await res.json();
    const subset = all.slice(0, 20);
    // ensure numeric ids remain numeric and completed is boolean
    const normalized = subset.map(t => ({ id: t.id, title: t.title, completed: !!t.completed }));
    localStorage.setItem('todos', JSON.stringify(normalized));
    displayTodos(normalized, todosContainer);
  } catch (err) {
    console.error(err);
    todosContainer.innerHTML = '<p class="muted">Failed to fetch todos</p>';
  }
}

// small helper
function escapeHtml(s=''){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
