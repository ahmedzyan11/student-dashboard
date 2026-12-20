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