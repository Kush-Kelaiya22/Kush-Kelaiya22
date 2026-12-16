(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const printButton = document.getElementById("print-btn");
  const embedToggles = document.querySelectorAll(".embed-toggle");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.textContent = "Light";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "Dark";
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "Light";
      }
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      projectCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.hidden = !matches;
      });
    });
  });

  embedToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const targetId = toggle.getAttribute("aria-controls");
      const iframe = targetId ? document.getElementById(targetId) : null;
      if (!iframe) return;
      const isHidden = iframe.hidden;
      iframe.hidden = !isHidden;
      toggle.setAttribute("aria-expanded", String(isHidden));
      toggle.textContent = isHidden ? "Collapse" : "Expand";
    });
  });

  if (printButton) {
    printButton.addEventListener("click", () => {
      window.print();
    });
  }
})();
