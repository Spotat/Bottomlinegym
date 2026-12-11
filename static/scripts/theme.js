(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");
  const storedTheme = localStorage.getItem("bottomline-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    root.dataset.theme = storedTheme;
  }

  const updateToggle = () => {
    if (!toggle) return;
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    toggle.innerHTML = nextTheme === "light"
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  };

  updateToggle();
  toggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("bottomline-theme", root.dataset.theme);
    updateToggle();
  });
})();
