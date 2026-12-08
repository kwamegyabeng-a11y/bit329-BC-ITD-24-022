export function resolveTheme(savedTheme, systemPreference) {
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return systemPreference === "dark" ? "dark" : "light";
}

export function toggleTheme(currentTheme) {
  return currentTheme === "dark" ? "light" : "dark";
}
