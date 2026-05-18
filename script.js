const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const priorityInput = document.querySelector("#priority-input");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const completedCount = document.querySelector("#completed-count");
const filterButtons = document.querySelectorAll(".filter");
const clearDoneButton = document.querySelector("#clear-done");

const STORAGE_KEY = "focus-flow-tasks";

let activeFilter = "all";
let tasks = loadTasks();

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [
      createTask("Prepare GitHub README", "High"),
      createTask("Practice DOM events", "Medium"),
      { ...createTask("Review CSS layout", "Low"), completed: true }
    ];
  }

  return JSON.parse(savedTasks);
}

function createTask(title, priority) {
  return {
    id: getTaskId(),
    title,
    priority,
    completed: false,
    createdAt: new Date().toLocaleDateString()
  };
}

function getTaskId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getVisibleTasks() {
  if (activeFilter === "open") {
    return tasks.filter((task) => !task.completed);
  }

  if (activeFilter === "done") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = "";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);

    const taskContent = document.createElement("div");
    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("p");
    meta.className = "task-meta";
    meta.textContent = `Created ${task.createdAt}`;

    const taskActions = document.createElement("div");
    const priority = document.createElement("span");
    priority.className = `priority ${task.priority}`;
    priority.textContent = task.priority;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "x";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

    taskContent.append(title, meta);
    taskActions.append(priority, deleteButton);
    item.append(checkbox, taskContent, taskActions);


    checkbox.addEventListener("change", () => toggleTask(task.id));
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    taskList.appendChild(item);
  });

  const doneTotal = tasks.filter((task) => task.completed).length;
  completedCount.textContent = doneTotal;
  emptyState.classList.toggle("hidden", visibleTasks.length > 0);
}

function addTask(title, priority) {
  tasks = [createTask(title, priority), ...tasks];
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => (
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) {
    return;
  }

  addTask(title, priorityInput.value);
  taskForm.reset();
  priorityInput.value = "Medium";
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => filterButton.classList.remove("active"));
    button.classList.add("active");
    renderTasks();
  });
});

clearDoneButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();
