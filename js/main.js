// Start-up: connects everything together. Runs last.
window.render = function () {
  // re-draws all text; called at start and whenever the language changes
  App.$("#logo").textContent = BRAND.name;
  App.$("#fl").textContent = BRAND.name + " • " + tr(BRAND.kicker);
  App.$("#kick").textContent = tr(BRAND.kicker);
  App.$("#h1").textContent = tr(BRAND.headline);
  App.$("#hp").textContent = tr(BRAND.blurb);
  App.$("#q").placeholder = tr("Search stories…");
  App.explore.home();
  App.explore.filters();
  App.explore.results();
  App.setTheme(document.documentElement.dataset.theme || "light");
  App.story.refresh();
  App.plans.refresh();
  App.player.relang();
  App.paint();
};

App.themeInit();
App.explore.init();
App.story.init();
App.plans.init();
App.$("#lang").onchange = function () {
  setLang(this.value);
};
window.onhashchange = App.route;
var savedLang = "en";
try {
  savedLang = localStorage.getItem("wt-lang") || "en";
} catch (e) {}
setLang(savedLang);
App.route();
