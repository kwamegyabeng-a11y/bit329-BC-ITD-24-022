import { resolveTheme, toggleTheme } from "./theme.js";

const themeToggle = document.querySelector("#theme-toggle");
const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";
let currentTheme = resolveTheme(localStorage.getItem("theme"), systemPreference);

function applyTheme(theme, savePreference) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Use light theme" : "Use dark theme";
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
  );
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));

  if (savePreference) {
    localStorage.setItem("theme", theme);
  }
}

applyTheme(currentTheme, false);

themeToggle.addEventListener("click", () => {
  currentTheme = toggleTheme(currentTheme);
  applyTheme(currentTheme, true);
});
