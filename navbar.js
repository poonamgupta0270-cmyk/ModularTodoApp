// navbar.js
export function Navbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="brand">ModularTodoApp</a>
      <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="signup.html">Signup</a>
        <a href="login.html">Login</a>
        <a href="todos.html">Todos</a>
      </div>
    </div>
  `;
  return nav;
}
