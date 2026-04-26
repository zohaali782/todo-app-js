# To-Do App with JavaScript

A simple To-Do App built with vanilla HTML, CSS, and JavaScript.
No frameworks, no libraries — just pure fundamentals.

## Live Demo
Open `index.html` in your browser to run the app.

---

## Features
- Add new tasks
- Mark tasks as Done / Undo
- Edit existing tasks
- Delete tasks
- Filter tasks — All, Active, Done
- Task counter — shows remaining tasks
- Data persists after page refresh using localStorage

---

## Concepts Used

### 1. DOM Manipulation
The DOM (Document Object Model) is how JavaScript reads and changes
HTML elements on the page — without reloading it.

```js
// Find an element
const taskList = document.getElementById('task-list');

// Create a new element
const li = document.createElement('li');

// Insert it into the page
taskList.appendChild(li);

// Remove an element
li.remove();
```

### 2. Event Listeners
Listening to user actions like button clicks or keyboard input.

```js
// Listen for a button click
addBtn.addEventListener('click', addTask);

// Listen for Enter key press
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});
```

### 3. classList
Adding, removing, or toggling CSS classes through JavaScript.

```js
li.classList.add('done');      // add a class
li.classList.remove('done');   // remove a class
li.classList.toggle('done');   // add if missing, remove if present
```

When a task is marked Done, the `done` class is added to the element.
CSS then applies a strikethrough automatically — JavaScript just
switches the class, CSS does the visual work.

### 4. localStorage
The browser's built-in storage — data stays even after a page refresh.

```js
// Save data
localStorage.setItem('tasks', JSON.stringify(tasks));

// Load data back
const tasks = JSON.parse(localStorage.getItem('tasks'));
```

### 5. JSON
localStorage only stores strings. JSON lets us convert arrays and
objects into strings for storage, and back into usable data when
we retrieve them.

```js
// Array → String (to save)
JSON.stringify([{ text: 'Offer Prayer', done: false }]);
// Result: '[{"text":"Offer Prayer","done":false}]'

// String → Array (to use)
JSON.parse('[{"text":"Offer Prayer","done":false}]');
// Result: [{ text: 'Offer Prayer', done: false }]
```

### 6. Array Methods
Used to manage the tasks list throughout the app.

```js
tasks.push({ text: 'New Task', done: false });  // add a task
tasks.splice(index, 1);                          // delete a task
tasks.filter(t => !t.done);                      // get active tasks only
tasks.indexOf(task);                             // find a task's index
```

### 7. Template Literals
Using backticks to build dynamic HTML strings with JavaScript values
injected directly inside them.

```js
li.innerHTML = `
  <span>${task.text}</span>
  <button onclick="deleteTask(${index})">Delete</button>
`;
```

### 8. Render Pattern
Every time data changes, the entire list is cleared and rebuilt from
scratch. This keeps the UI always in sync with the data.

```js
function renderTasks() {
  taskList.innerHTML = '';   // clear first
  tasks.forEach(...);        // rebuild from data
}
```

---

## File Structure
```
todo-app-js/
├── index.html   — structure of the app
├── style.css    — styling of the app
└── app.js       — logic of the app
```

## What I Learned
- How to manipulate the DOM with JavaScript
- How to listen to user events
- How to save and load data using localStorage
- How to use JSON to store complex data
- How to build and update a UI from a data array
- How to structure a small JavaScript project from scratch
