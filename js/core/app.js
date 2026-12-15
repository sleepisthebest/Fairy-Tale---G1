// Shared state and small helpers used by every feature file.
var App = {
  cur: STORIES[0],
  cat: "All",
  age: "All",
  $: function (s) {
    return document.querySelector(s);
  },
  $$: function (s) {
    return [].slice.call(document.querySelectorAll(s));
  },
  find: function (id) {
    return STORIES.filter(function (s) {
      return s.id == id;
    })[0];
  },
  pick: function (id) {
    App.cur = App.find(id);
  },
  mins: function (id) {
    return Math.max(1, Math.round(SECONDS[id] / 60));
  },
  img: function (k) {
    return "assets/images/" + k + ".jpg";
  },
  fmt: function (n) {
    n = Math.max(0, Math.floor(n || 0));
    return (
      String(Math.floor(n / 60)).padStart(2, "0") +
      ":" +
      String(n % 60).padStart(2, "0")
    );
  },
  // One story card (HTML)
  card: function (s) {
    var L = loc(s),
      g = GENRES.indexOf(s.c);
    return (
      '<a class="card" data-g="' +
      g +
      '" href="#story" data-id="' +
      s.id +
      '"><img src="' +
      App.img(s.img) +
      '" style="object-position:' +
      (s.pos || "center") +
      '" alt=""><div><small>' +
      GENRE_ICONS[g] +
      " " +
      tr(s.c) +
      "</small><h3>" +
      L.t +
      "</h3><span>" +
      App.mins(s.id) +
      " " +
      tr("min") +
      " • " +
      tr("Ages") +
      " " +
      s.a +
      "</span></div></a>"
    );
  },
  // Make cards inside a container remember which story was clicked
  wire: function (box) {
    App.$$(box + " .card").forEach(function (a) {
      a.onclick = function () {
        App.pick(a.dataset.id);
      };
    });
  },
  // Filter buttons (genres or ages)
  chips: function (el, list, val, fn) {
    el.innerHTML = list
      .map(function (x) {
        var g = GENRES.indexOf(x),
          ic = GENRE_ICONS[g] ? GENRE_ICONS[g] + " " : "";
        return (
          '<button class="chip" data-g="' +
          g +
          '" data-v="' +
          x +
          '" aria-pressed="' +
          (x == val) +
          '">' +
          ic +
          tr(x) +
          "</button>"
        );
      })
      .join("");
    [].forEach.call(el.children, function (b) {
      b.onclick = function () {
        fn(b.dataset.v);
      };
    });
  },
};
