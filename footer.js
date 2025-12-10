// footer.js
export function Footer() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <small>© ModularTodoApp • Demo using localStorage & JSONPlaceholder</small>
    </div>
  `;
  return footer;
}
