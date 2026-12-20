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
  const FILTERS = ["all", "pending", "done"];
  const filterButtons = document.querySelectorAll(".filter-btn");
  
  let filter = new URLSearchParams(location.search).get("filter") ?? "all";
  if (!FILTERS.includes(filter)) filter = "all";
  
  function setFilter(next) {
    filter = next;
    const params = new URLSearchParams(location.search);
    params.set("filter", next);
    history.replaceState(null, "", `?${params}`);
    renderTasks();
  }
  
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  function renderTasks() {
    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  
    let visible = tasks;
    if (filter === "pending") visible = tasks.filter((t) => !t.done);
    if (filter === "done") visible = tasks.filter((t) => t.done);
  
    if (tasks.length === 0) {
      emptyMsg.textContent = "No tasks yet.";
      emptyMsg.hidden = false;
    } else if (visible.length === 0) {
      emptyMsg.textContent = "No tasks in this view.";
      emptyMsg.hidden = false;
    } else {
      emptyMsg.hidden = true;
    }
  
    taskList.replaceChildren();
    for (const task of visible) {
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
  const clock = document.getElementById("clock");
const banner = document.getElementById("offline-banner");

let clockId = null;

function tick() {
  clock.textContent = new Date().toLocaleTimeString();
}

function startClock() {
  if (clockId !== null) clearInterval(clockId);
  tick();
  clockId = setInterval(tick, 1000);
}

function showStatus() {
  banner.hidden = navigator.onLine;
}

window.addEventListener("online", showStatus);
window.addEventListener("offline", showStatus);

startClock();
showStatus();