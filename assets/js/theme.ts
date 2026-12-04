export function initTheme(): void {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const applyTheme = (theme: "light" | "dark", persist = false): void => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // Ignore localStorage errors
      }
    }
  };

  // Sync initial button aria state
  const currentTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
  toggleBtn.setAttribute("aria-pressed", currentTheme === "dark" ? "true" : "false");

  toggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme, true);
  });
}
