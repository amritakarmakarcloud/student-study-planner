// Student Study Planner - simple task management using JavaScript and Local Storage.

const STORAGE_KEY = "studentStudyPlannerTasks";
let tasks = loadTasks();
let currentFilter = "all";
let editingTaskId = null;

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");

// Load saved tasks from the browser. Invalid saved data safely becomes an empty list.
function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    return [];
  }
}

// Save the current task list so it remains after the page is refreshed.
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Update the dashboard numbers and progress bar.
function updateStats() {
  const completed = tasks.filter(task => task.completed).length;
  const total = tasks.length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("pendingCount").textContent = pending;
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressBar").style.width = percent + "%";
}

// Create a task element without inserting user text as HTML.
function createTaskElement(task) {
  const item = document.createElement("article");
  item.className = "task-item" + (task.completed ? " done" : "");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", "Mark " + task.name + " as completed");
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const main = document.createElement("div");
  main.className = "task-main";
  const title = document.createElement("div");
  title.className = "task-title";
  title.textContent = task.name;
  const meta = document.createElement("div");
  meta.className = "task-meta";
  const subject = document.createElement("span");
  subject.textContent = task.subject || "General";
  const due = document.createElement("span");
  due.textContent = task.date ? "Due: " + task.date : "No deadline";
  const priority = document.createElement("span");
  priority.className = "priority " + task.priority;
  priority.textContent = task.priority;
  meta.append(subject, due, priority);
  main.append(title, meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const editButton = document.createElement("button");
  editButton.className = "icon-button";
  editButton.type = "button";
  editButton.textContent = "✎";
  editButton.title = "Edit task";
  editButton.setAttribute("aria-label", "Edit task");
  editButton.addEventListener("click", () => editTask(task.id));

  const deleteButton = document.createElement("button");
  deleteButton.className = "icon-button";
  deleteButton.type = "button";
  deleteButton.textContent = "×";
  deleteButton.title = "Delete task";
  deleteButton.setAttribute("aria-label", "Delete task");
  deleteButton.addEventListener("click", () => deleteTask(task.id));

  actions.append(editButton, deleteButton);
  item.append(checkbox, main, actions);
  return item;
}

// Apply the selected filter and search text, then display matching tasks.
function renderTasks() {
  const searchText = searchInput.value.trim().toLowerCase();
  const visibleTasks = tasks.filter(task => {
    const matchesFilter = currentFilter === "all" ||
      (currentFilter === "pending" && !task.completed) ||
      (currentFilter === "completed" && task.completed);
    const matchesSearch = (task.name + " " + task.subject).toLowerCase().includes(searchText);
    return matchesFilter && matchesSearch;
  });

  taskList.replaceChildren();
  visibleTasks.forEach(task => taskList.appendChild(createTaskElement(task)));
  emptyMessage.classList.toggle("hidden", visibleTasks.length > 0);
  if (visibleTasks.length === 0 && tasks.length > 0) {
    emptyMessage.textContent = "No matching tasks. Try another filter or search.";
  } else {
    emptyMessage.textContent = "No tasks yet. Add your first study task to get started.";
  }
  updateStats();
}

// Add a new task or update the task currently being edited.
function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("taskName").value.trim();
  if (!name) return;

  const taskDetails = {
    name,
    subject: document.getElementById("taskSubject").value.trim(),
    date: document.getElementById("taskDate").value,
    priority: document.getElementById("taskPriority").value
  };

  if (editingTaskId !== null) {
    tasks = tasks.map(task => task.id === editingTaskId ? { ...task, ...taskDetails } : task);
  } else {
    tasks.unshift({ id: Date.now().toString(), ...taskDetails, completed: false });
  }

  saveTasks();
  renderTasks();
  closeForm();
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;
  editingTaskId = id;
  document.getElementById("taskName").value = task.name;
  document.getElementById("taskSubject").value = task.subject;
  document.getElementById("taskDate").value = task.date;
  document.getElementById("taskPriority").value = task.priority;
  document.getElementById("formTitle").textContent = "Edit task";
  document.getElementById("saveButton").textContent = "Update task";
  taskForm.classList.remove("hidden");
  document.getElementById("taskName").focus();
}

function closeForm() {
  taskForm.reset();
  editingTaskId = null;
  document.getElementById("formTitle").textContent = "Add a new task";
  document.getElementById("saveButton").textContent = "Save task";
  taskForm.classList.add("hidden");
}

document.getElementById("showFormButton").addEventListener("click", () => {
  closeForm();
  taskForm.classList.remove("hidden");
  document.getElementById("taskName").focus();
});
document.getElementById("cancelButton").addEventListener("click", closeForm);
taskForm.addEventListener("submit", handleFormSubmit);
searchInput.addEventListener("input", renderTasks);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderTasks();
  });
});

// Show today's date in the page header.
document.getElementById("today").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});

renderTasks();
