// Audio player. Narration is English: assets/audio/en/<id>.mp3 (page text can be English, Khmer or Chinese).
App.player = (function () {
  var $ = App.$,
    audio = $("#aud"),
    key = 0,
    wantPlay = false,
    sleepTimer = null,
    SPEEDS = [1, 1.25, 1.5];

  function play() {
    var r = audio.play();
    if (r && r.catch) r.catch(function () {});
  }
  function icon() {
    var on = !audio.paused;
    $("#pp").textContent = on ? "❚❚" : "▶";
    $("#pp").setAttribute("aria-label", on ? "Pause" : "Play");
  }
  function time() {
    var d = audio.duration || SECONDS[App.cur.id];
    $("#cur").textContent = App.fmt(audio.currentTime);
    $("#dur").textContent = App.fmt(d);
    $("#seek").value = d ? Math.round((audio.currentTime / d) * 1000) : 0;
  }
  function labels() {
    $("#spd").textContent =
      tr("Playback speed") + " " + audio.playbackRate + "×";
    $("#slp").textContent =
      tr("Sleep timer") +
      ": " +
      ($("#slp").getAttribute("aria-pressed") == "true"
        ? "15 " + tr("min")
        : tr("off"));
  }
  function note() {
    $("#pnote").textContent = tr(
      LANG == "en" ? "Narrated story" : "Audio in English",
    );
  }
  function load() {
    if (key == App.cur.id) return;
    key = App.cur.id;
    audio.src = "assets/audio/en/" + key + ".mp3";
    audio.playbackRate = 1;
    icon();
    time();
    labels();
  }

  $("#pp").onclick = function () {
    if (audio.paused) play();
    else audio.pause();
  };
  $("#b15").onclick = function () {
    audio.currentTime = Math.max(0, audio.currentTime - 15);
  };
  $("#f15").onclick = function () {
    audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 15);
  };
  $("#seek").oninput = function () {
    if (audio.duration)
      audio.currentTime = (this.value / 1000) * audio.duration;
  };
  $("#spd").onclick = function () {
    audio.playbackRate =
      SPEEDS[(SPEEDS.indexOf(audio.playbackRate) + 1) % SPEEDS.length];
    labels();
  };
  $("#slp").onclick = function () {
    clearTimeout(sleepTimer);
    var on = this.getAttribute("aria-pressed") != "true";
    this.setAttribute("aria-pressed", on);
    if (on)
      sleepTimer = setTimeout(
        function () {
          audio.pause();
        },
        15 * 60 * 1000,
      );
    labels();
  };
  $("#next").onclick = function (e) {
    e.preventDefault();
    App.cur = STORIES[(STORIES.indexOf(App.cur) + 1) % STORIES.length];
    wantPlay = true;
    App.route();
  };
  audio.addEventListener("timeupdate", time);
  audio.addEventListener("loadedmetadata", time);
  audio.addEventListener("play", icon);
  audio.addEventListener("pause", icon);
  audio.addEventListener("ended", icon);
  audio.addEventListener("error", function () {
    $("#pnote").textContent =
      "This audio file could not be loaded. Check that the assets folder sits next to index.html.";
  });

  return {
    requestPlay: function () {
      wantPlay = true;
    },
    onRoute: function (v) {
      if (v != "player") {
        audio.pause();
        return;
      }
      load();
      note();
      if (wantPlay) {
        play();
        wantPlay = false;
      }
    },
    relang: function () {
      note();
      labels();
    }, // called when the language changes
  };
})();
