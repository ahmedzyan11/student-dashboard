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