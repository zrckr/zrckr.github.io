function init() {
  const root = document.documentElement;
  const storageKey = "color-scheme";

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // Use the system theme when storage is unavailable.
  }

  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const favicon = document.getElementById("site-favicon");
  const lightFavicon = favicon.href;

  function updateFavicon() {
    favicon.href = systemDark.matches ? favicon.dataset.darkHref : lightFavicon;
  }

  systemDark.addEventListener("change", updateFavicon);
  updateFavicon();

  document.addEventListener("DOMContentLoaded", () => {
    for (const table of document.querySelectorAll(".post-body table:not(table table)")) {
      const scroll = document.createElement("div");
      scroll.className = "post-table-scroll";
      table.before(scroll);
      scroll.append(table);
    }

    const toggle = document.querySelector(".theme-toggle");

    function isDark() {
      const theme = root.dataset.theme;
      return theme ? theme === "dark" : systemDark.matches;
    }

    function updateButton() {
      const dark = isDark();
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.title = dark ? toggle.dataset.switchToLight : toggle.dataset.switchToDark;
    }

    toggle.addEventListener("click", () => {
      const theme = isDark() ? "light" : "dark";
      root.dataset.theme = theme;
      updateButton();

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the selected theme for the current page.
      }
    });

    systemDark.addEventListener("change", updateButton);
    updateButton();
    toggle.hidden = false;
  });
}

init();
