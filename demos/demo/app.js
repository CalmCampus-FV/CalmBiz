// CalmTeams by CalmCampus: the general company demo.
// Everything stays in this browser's localStorage. Nothing is sent anywhere.
// All text comes from i18n.js (English / Dutch / French).
(function () {
  "use strict";

  var KEY = "calmteams-demo-weeks";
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
    // Screens differ in height: after a long one, bring the top of the next one back into view.
    var phone = document.querySelector(".phone");
    if (phone.getBoundingClientRect().top < 0) phone.scrollIntoView({ block: "start" });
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

  // "a, b and c"
  function join(parts) {
    return parts.length < 2 ? parts.join("") : parts.slice(0, -1).join(", ") + t("week.and") + parts[parts.length - 1];
  }

  // "Your week": plain words from the fixed example phone data and the real answers. No score.
  // The example data is always the same, so only the answers change the last line.
  function renderNudge() {
    var yes = [];
    var no = 0;
    answers.forEach(function (a, i) {
      if (a === "yes") yes.push(t("q" + (i + 1) + ".week"));
      if (a === "no") no++;
    });
    var said;
    if (yes.length) said = t("week.yes", { list: join(yes) });
    else if (no === COUNT) said = t("week.allno");
    else if (no) said = t("week.no");
    else said = t("week.skipped");
    $("week-summary").textContent = t("week.phone") + " " + said;
    $("week-talk").textContent = t(yes.length ? "week.rough" : "week.ok");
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
        if (current === "data") { renderQuestion(); show("question"); }
        else if (index === 0) { show("welcome"); }
        else { index--; renderQuestion(); }
      } else if (target === "result") {
        finish();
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
      else { show("data"); }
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
