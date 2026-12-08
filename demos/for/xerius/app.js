// CalmTeams by CalmCampus: unlisted check-in demo for Xerius (same flow as the BubblyDoo demo).
// Everything stays in this browser's localStorage. Nothing is sent anywhere.
// All text comes from i18n.js (Dutch / French / English).
(function () {
  "use strict";

  var KEY = "calmcampus-xerius-weeks";
  var COUNT = 4;
  var t = window.CalmI18n.t;

  var answers = [];
  var index = 0;
  var current = "welcome";
  var deleted = false;

  function $(id) { return document.getElementById(id); }

  function show(name) {
    current = name;
    var views = document.querySelectorAll(".view");
    for (var i = 0; i < views.length; i++) views[i].hidden = views[i].id !== "v-" + name;
    if (name === "weeks") renderWeeks();
    var heading = document.querySelector("#v-" + name + " h2");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
  }

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable: nothing is kept */ }
  }

  // Monday of the current week, as YYYY-MM-DD (local time).
  function weekStart(d) {
    var day = (d.getDay() + 6) % 7;
    var m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - day);
    return m.getFullYear() + "-" + String(m.getMonth() + 1).padStart(2, "0") + "-" + String(m.getDate()).padStart(2, "0");
  }

  function weekLabel(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var date = d.toLocaleDateString(window.CalmI18n.locale(), { day: "numeric", month: "long", year: "numeric" });
    return t("weeks.label", { date: date });
  }

  function yesShorts(list) {
    var out = [];
    for (var i = 0; i < COUNT; i++) if (list && list[i] === "yes") out.push(t("q" + (i + 1) + ".short"));
    return out;
  }

  function renderQuestion() {
    $("q-progress").textContent = t("q.progress", { n: index + 1, total: COUNT });
    $("q-bar").style.width = ((index + 1) / COUNT * 100) + "%";
    $("q-text").textContent = t("q" + (index + 1));
  }

  function finish() {
    var week = weekStart(new Date());
    var list = load().filter(function (w) { return w.week !== week; });
    list.push({ week: week, answers: answers.slice() });
    list.sort(function (a, b) { return a.week < b.week ? 1 : -1; });
    save(list);
    renderNudge();
    show("nudge");
  }

  function renderNudge() {
    var box = $("nudge-summary");
    box.textContent = "";
    var yes = yesShorts(answers);
    var p = document.createElement("p");
    p.textContent = t(yes.length ? "nudge.yes" : "nudge.none");
    box.appendChild(p);
    if (yes.length) {
      var ul = document.createElement("ul");
      yes.forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
  }

  function renderWeeks() {
    var list = load();
    var ul = $("weeks-list");
    ul.textContent = "";
    $("weeks-empty").hidden = list.length > 0;
    list.forEach(function (w) {
      var li = document.createElement("li");
      var when = document.createElement("span");
      when.className = "when";
      when.textContent = weekLabel(w.week);
      li.appendChild(when);
      var yes = yesShorts(w.answers);
      var detail = document.createElement("span");
      detail.textContent = yes.length
        ? t("weeks.yes", { list: yes.map(function (s) { return s.charAt(0).toLowerCase() + s.slice(1); }).join("; ") })
        : t("weeks.none");
      li.appendChild(detail);
      ul.appendChild(li);
    });
    $("delete-step1").hidden = list.length === 0;
    $("delete-step2").hidden = true;
    $("delete-status").textContent = deleted ? t("delete.done") : "";
  }

  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) {
      var target = go.getAttribute("data-go");
      deleted = false;
      $("delete-status").textContent = "";
      if (target === "start") {
        answers = [null, null, null, null];
        index = 0;
        renderQuestion();
        show("question");
      } else if (target === "back") {
        if (index === 0) { show("welcome"); }
        else { index--; renderQuestion(); }
      } else {
        show(target);
      }
      return;
    }
    var ans = e.target.closest("[data-answer]");
    if (ans) {
      var value = ans.getAttribute("data-answer");
      answers[index] = value === "skip" ? null : value;
      if (index < COUNT - 1) { index++; renderQuestion(); }
      else { finish(); }
    }
  });

  // Re-render the screen in view when the language changes.
  document.addEventListener("calm-langchange", function () {
    if (current === "question") renderQuestion();
    if (current === "nudge") renderNudge();
    if (current === "weeks") {
      var asking = !$("delete-step2").hidden;
      renderWeeks();
      if (asking) { $("delete-step1").hidden = true; $("delete-step2").hidden = false; }
    }
  });

  $("delete-ask").addEventListener("click", function () {
    $("delete-step1").hidden = true;
    $("delete-step2").hidden = false;
    $("delete-no").focus();
  });
  $("delete-no").addEventListener("click", function () {
    $("delete-step1").hidden = false;
    $("delete-step2").hidden = true;
    $("delete-ask").focus();
  });
  $("delete-yes").addEventListener("click", function () {
    try { localStorage.removeItem(KEY); } catch (e) { /* nothing to delete */ }
    deleted = true;
    renderWeeks();
    $("h-weeks").focus({ preventScroll: true });
  });
})();
