const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const counter = document.getElementById("counter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
  const remaining = tasks.filter((t) => !t.done).length;
  counter.textContent = remaining + " task(s) remaining";
}

function setFilter(filter) {
  currentFilter = filter;

  document.getElementById("filter-all").classList.remove("active-filter");
  document.getElementById("filter-active").classList.remove("active-filter");
  document.getElementById("filter-done").classList.remove("active-filter");
  document.getElementById("filter-" + filter).classList.add("active-filter");

  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks;
  if (currentFilter === "active") filtered = tasks.filter((t) => !t.done);
  if (currentFilter === "done") filtered = tasks.filter((t) => t.done);

  if (filtered.length === 0) {
    taskList.innerHTML =
      '<p style="color:#aaa; text-align:center; padding:20px;">No tasks yet!</p>';
    updateCounter();
    return;
  }

  filtered.forEach(function (task) {
    const index = tasks.indexOf(task);
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="btn-done" onclick="toggleTask(${index})">
          ${task.done ? "Undo" : "Done"}
        </button>
        <button class="btn-edit" onclick="editTask(${index})">Edit</button>
        <button class="btn-delete" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateCounter();
}

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text: text, done: false });
  saveTasks();
  renderTasks();
  input.value = "";
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const li =
    taskList.querySelectorAll("li")[
      Array.from(taskList.querySelectorAll("li")).findIndex(
        (el) =>
          el.querySelector(".btn-edit") &&
          el.querySelector(".btn-edit").getAttribute("onclick") ===
            "editTask(" + index + ")",
      )
    ];

  const span = li.querySelector("span");
  const currentText = tasks[index].text;

  span.innerHTML = `
    <input class="edit-input" type="text" value="${currentText}" id="edit-${index}" />
  `;

  const editInput = document.getElementById("edit-" + index);
  editInput.focus();

  editInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") saveEdit(index);
  });

  li.querySelector(".btn-edit").textContent = "Save";
  li.querySelector(".btn-edit").setAttribute(
    "onclick",
    "saveEdit(" + index + ")",
  );
}

function saveEdit(index) {
  const editInput = document.getElementById("edit-" + index);
  const newText = editInput.value.trim();
  if (!newText) return;

  tasks[index].text = newText;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

renderTasks();
