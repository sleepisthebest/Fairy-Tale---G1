// Home page story lists, genre buttons, search and filters.
App.explore = {
  results: function () {
    var q = App.$("#q").value.toLowerCase();
    var r = STORIES.filter(function (s) {
      return (
        (App.cat == "All" || s.c == App.cat) &&
        (App.age == "All" || s.a == App.age) &&
        (s.t + " " + loc(s).t).toLowerCase().indexOf(q) > -1
      );
    });
    App.$("#results").innerHTML = r.map(App.card).join("");
    App.$("#none").hidden = r.length > 0;
    App.wire("#results");
  },
  filters: function () {
    App.chips(App.$("#cats"), ["All"].concat(GENRES), App.cat, function (v) {
      App.cat = v;
      App.explore.filters();
      App.explore.results();
    });
    App.chips(
      App.$("#ages"),
      ["All", "3–5", "4–8", "5–9", "6–8"],
      App.age,
      function (v) {
        App.age = v;
        App.explore.filters();
        App.explore.results();
      },
    );
  },
  home: function () {
    App.$("#popular").innerHTML = [1, 4, 7, 10, 13, 5]
      .map(function (id) {
        return App.card(App.find(id));
      })
      .join("");
    App.wire("#popular");
    App.chips(App.$("#homechips"), GENRES, "", function (v) {
      App.cat = v;
      App.explore.filters();
      App.explore.results();
      location.hash = "explore";
    });
  },
  init: function () {
    App.$("#q").oninput = App.explore.results;
  },
};
