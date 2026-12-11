(() => {
  const tabs = document.querySelector("[data-day-tabs]");
  const table = document.querySelector("[data-hours-table]");
  if (!tabs || !table) return;

  const rows = Array.from(table.querySelectorAll("[data-day]"));
  const buttons = Array.from(tabs.querySelectorAll("[data-day-filter]"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedDay = button.dataset.dayFilter;
      buttons.forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
      rows.forEach((row) => {
        const rowDays = row.dataset.day.split(/\s+/);
        row.hidden = selectedDay !== "all" && !rowDays.includes(selectedDay);
      });
    });
  });
})();
