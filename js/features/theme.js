// Light / dark mode button.
App.setTheme = function (k) {
  document.documentElement.dataset.theme = k;
  App.$("#heroimg").src = App.img(
    k == "dark" ? BRAND.heroDark : BRAND.heroLight,
  );
  var b = App.$("#theme");
  b.setAttribute("aria-pressed", k == "dark");
  b.textContent = k == "dark" ? "☀ " + tr("Light") : "☾ " + tr("Dark");
};
App.themeInit = function () {
  App.$("#theme").onclick = function () {
    App.setTheme(
      document.documentElement.dataset.theme == "dark" ? "light" : "dark",
    );
  };
  App.setTheme(
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );
};
