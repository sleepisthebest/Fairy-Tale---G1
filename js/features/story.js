// Story page: favourite and share buttons.
App.story = {
  refresh: function () {
    var on = App.$("#fav").getAttribute("aria-pressed") == "true";
    App.$("#fav").textContent = tr(
      on ? "♥ Saved to favourites" : "♡ Add to favourites",
    );
    App.$("#msg").textContent = "";
  },
  init: function () {
    App.$("#playbtn").onclick = function () {
      App.player.requestPlay();
    };
    App.$("#fav").onclick = function () {
      this.setAttribute(
        "aria-pressed",
        this.getAttribute("aria-pressed") != "true",
      );
      App.story.refresh();
    };
    App.$("#share").onclick = function () {
      var m = App.$("#msg");
      try {
        navigator.clipboard.writeText(location.href).then(
          function () {
            m.textContent = tr("Link copied.");
          },
          function () {
            m.textContent = tr("Copy the link from your address bar.");
          },
        );
      } catch (e) {
        m.textContent = tr("Copy the link from your address bar.");
      }
    };
  },
};
