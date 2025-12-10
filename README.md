# ModularTodoApp

Modular JavaScript Todo App (ES Modules)

## Features
- Modular components: `navbar.js`, `footer.js`
- Pages: `index.html`, `signup.html`, `login.html`, `todos.html`
- Signup & Login using `localStorage`
- Protected todos page (redirects to login if not authenticated)
- `displayTodos.js` exports `displayTodos(data, container)` and is used by `todos.js`
- Fetches todos from https://jsonplaceholder.typicode.com/todos and stores first 20 in localStorage

## How to run (baby steps)
1. Open folder in VS Code.
2. Install Live Server extension.
3. Open `index.html` and click **Go Live** in VS Code bottom-right.
4. Signup → Login → Todos (protected).
