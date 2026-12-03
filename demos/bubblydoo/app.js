// CalmTeams by CalmCampus: BubblyDoo check-in demo.
// Everything stays in this browser's localStorage. Nothing is sent anywhere.
// English only for now; a Dutch (NL) toggle can come later.
(function () {
  "use strict";

  var KEY = "calmteams-bubblydoo-weeks";
  var QUESTIONS = [
    { text: "This week, has your sleep been worse than usual?", short: "Your sleep has been worse than usual" },
    { text: "Have you struggled to plan or organise your work?", short: "You struggled to plan or organise your work" },
    { text: "Have you found it hard to get started on work you usually manage?", short: "It was hard to get started on work you usually manage" },
    { text: "Have you been avoiding colleagues, meetings or plans more than usual?", short: "You avoided colleagues, meetings or plans more than usual" }
  ];

  var answers = [];
  var index = 0;

  function $(id) { return document.getElementById(id); }

  function show(name) {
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
    return "Week of " + d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function renderQuestion() {
    $("q-progress").textContent = "Question " + (index + 1) + " of " + QUESTIONS.length;
    $("q-bar").style.width = ((index + 1) / QUESTIONS.length * 100) + "%";
    $("q-text").textContent = QUESTIONS[index].text;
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
    var yes = QUESTIONS.filter(function (q, i) { return answers[i] === "yes"; });
    var p = document.createElement("p");
    if (yes.length) {
      p.textContent = "Here is what you answered yes to this week.";
      box.appendChild(p);
      var ul = document.createElement("ul");
      yes.forEach(function (q) {
        var li = document.createElement("li");
        li.textContent = q.short;
        ul.appendChild(li);
      });
      box.appendChild(ul);
    } else {
      p.textContent = "You did not answer yes to any question this week.";
      box.appendChild(p);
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
      var yes = QUESTIONS.filter(function (q, i) { return w.answers && w.answers[i] === "yes"; });
      var detail = document.createElement("span");
      detail.textContent = yes.length
        ? "You answered yes to: " + yes.map(function (q) { return q.short.charAt(0).toLowerCase() + q.short.slice(1); }).join("; ") + "."
        : "You did not answer yes to any question.";
      li.appendChild(detail);
      ul.appendChild(li);
    });
    $("delete-step1").hidden = list.length === 0;
    $("delete-step2").hidden = true;
  }

  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) {
      var target = go.getAttribute("data-go");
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
      if (index < QUESTIONS.length - 1) { index++; renderQuestion(); }
      else { finish(); }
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
  });
  $("delete-yes").addEventListener("click", function () {
    try { localStorage.removeItem(KEY); } catch (e) { /* nothing to delete */ }
    renderWeeks();
    $("delete-status").textContent = "Everything is deleted from this phone.";
  });
})();
