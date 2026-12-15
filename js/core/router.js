// Switches between pages (#home, #explore, #story, #player, #plans) and fills in the story pages.
App.paint = function () {
  var s = App.cur,
    L = loc(s);
  App.$("#st").textContent = L.t;
  App.$("#sd").textContent = L.d;
  App.$("#sm").textContent =
    tr("Ages") + " " + s.a + " • " + App.mins(s.id) + " " + tr("minutes");
  App.$("#sg").textContent = GENRE_ICONS[GENRES.indexOf(s.c)] + " " + tr(s.c);
  App.$("#simg").src = App.img(s.img);
  App.$("#pimg").src = App.img(s.img);
  App.$("#pt").textContent = L.t;
};
App.route = function () {
  var v = location.hash.slice(1) || "home";
  if (!App.$("#v-" + v)) v = "home";
  App.$$(".view").forEach(function (e) {
    e.classList.toggle("on", e.id == "v-" + v);
  });
  App.$$("nav a").forEach(function (a) {
    if (a.dataset.v == (v == "story" || v == "player" ? "explore" : v))
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  App.paint();
  App.player.onRoute(v);
  window.scrollTo(0, 0);
};
