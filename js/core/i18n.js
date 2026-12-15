// Language engine. Languages: en (English), km (Khmer), zh (Chinese).
// Needs js/data/translations.js (UI, SX) loaded first.
var LANGS = { en: "English", km: "ខ្មែរ", zh: "中文" };
var LANG = "en";

var UIM = {},
  REV = {};
UI.forEach(function (r) {
  UIM[r[0]] = r;
  REV[r[1]] = r[0];
  REV[r[2]] = r[0];
});

function en(t) {
  return REV[t] || t;
}
function tr(s) {
  var r = UIM[s];
  return LANG == "en" || !r ? s : r[LANG == "km" ? 1 : 2];
}
function loc(s) {
  var x = SX[s.id];
  if (LANG == "en" || !x) return { t: s.t, d: s.d };
  return LANG == "km" ? { t: x[0], d: x[1] } : { t: x[2], d: x[3] };
}

// Translate every static piece of text on the page
function walkText() {
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT),
    n;
  while ((n = w.nextNode())) {
    var raw = n.nodeValue,
      t = raw.trim();
    if (!t) continue;
    var e = en(t);
    if (UIM[e])
      n.nodeValue = raw.match(/^\s*/)[0] + tr(e) + raw.match(/\s*$/)[0];
  }
}

function setLang(l) {
  LANG = LANGS[l] ? l : "en";
  try {
    localStorage.setItem("wt-lang", LANG);
  } catch (e) {}
  document.documentElement.lang = LANG;
  document.getElementById("lang").value = LANG;
  walkText();
  if (window.render) window.render();
}
