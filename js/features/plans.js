// Plans page: choosing a plan highlights it.
App.plans = {
  refresh: function () {
    App.$("#subm").textContent = "";
  },
  init: function () {
    App.$$(".sub").forEach(function (b) {
      b.onclick = function () {
        App.$$(".plan").forEach(function (p) {
          p.classList.remove("sel");
          var s = p.querySelector(".sub");
          s.className = "btn ghost sub";
          s.textContent = tr("Choose " + en(p.querySelector("h3").textContent));
          s.removeAttribute("aria-pressed");
        });
        var p = b.closest(".plan");
        p.classList.add("sel");
        b.className = "btn sub";
        b.textContent = tr("✓ Selected");
        b.setAttribute("aria-pressed", "true");
        App.$("#subm").textContent =
          tr("Plan selected") +
          ": " +
          p.querySelector("h3").textContent +
          ". " +
          tr("Checkout is not connected in this prototype.");
      };
    });
  },
};
