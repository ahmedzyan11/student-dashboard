const THEME_KEY = "student-dashboard:theme";

const themeBtn = document.getElementById("theme-btn");

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem(THEME_KEY);
let theme = savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : (prefersDark ? "dark" : "light");

function renderTheme() {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Switch to light" : "Switch to dark";
}

themeBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
});

renderTheme();

const NAME_KEY = "student-dashboard:name";

const greeting = document.getElementById("greeting");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const forgetBtn = document.getElementById("forget-btn");

let savedName = (localStorage.getItem(NAME_KEY) ?? "").trim();

function renderGreeting() {
  greeting.textContent = savedName === ""
    ? "Welcome, student!"
    : `Welcome back, ${savedName}!`;
}

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = nameInput.value.trim();
  if (value === "") return;
  savedName = value;
  localStorage.setItem(NAME_KEY, savedName);
  nameInput.value = "";
  renderGreeting();
});

forgetBtn.addEventListener("click", () => {
  if (savedName === "") return;
  if (confirm("Forget your saved name?")) {
    localStorage.removeItem(NAME_KEY);
    savedName = "";
    renderGreeting();
  }
});

renderGreeting();

const TASKS_KEY = "student-dashboard:tasks";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const emptyMsg = document.getElementById("empty-msg");
const taskList = document.getElementById("task-list");

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn("Could not save", key);
  }
}

const loadedTasks = loadJSON(TASKS_KEY, []);
// لو القيمة JSON سليم بس مش list، نستخدم list فاضية
let tasks = Array.isArray(loadedTasks)
  ? loadedTasks.filter((t) => t && typeof t.text === "string")
  : [];

function addTask(text) {
  tasks = [...tasks, { id: Date.now(), text: text, done: false }];
  saveJSON(TASKS_KEY, tasks);
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === "") return;
  addTask(text);
  taskInput.value = "";
});
function toggleTask(id) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    saveJSON(TASKS_KEY, tasks);
    renderTasks();
  }
  
  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveJSON(TASKS_KEY, tasks);
    renderTasks();
  }

  function renderTasks() {
    emptyMsg.textContent = "No tasks yet.";
    emptyMsg.hidden = tasks.length > 0;
  
    taskList.replaceChildren();
    for (const task of tasks) {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");
  
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done === true;
      checkbox.addEventListener("change", () => toggleTask(task.id));
  
      const span = document.createElement("span");
      span.textContent = task.text;
  
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => deleteTask(task.id));
  
      li.append(checkbox, span, delBtn);
      taskList.append(li);
    }
  }