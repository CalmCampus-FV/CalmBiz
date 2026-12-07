// CalmTeams by CalmCampus: Liantis demo. Dutch (Belgian, je/jij) strings for the parts app.js fills in.
// Same interface as the BubblyDoo demo's i18n.js (window.CalmI18n), fixed to Dutch, no language toggle.
(function () {
  "use strict";

  var S = {
    "q.progress": "Vraag {n} van {total}",
    "q1": "Sliep je deze week slechter dan normaal?",
    "q2": "Had je moeite om je werk te plannen of te organiseren?",
    "q3": "Vond je het moeilijk om te beginnen aan werk dat je normaal wel aankunt?",
    "q4": "Ging je collega's, vergaderingen of afspraken meer uit de weg dan normaal?",
    "q1.short": "Je sliep slechter dan normaal",
    "q2.short": "Je had moeite om je werk te plannen of te organiseren",
    "q3.short": "Het was moeilijk om te beginnen aan werk dat je normaal wel aankunt",
    "q4.short": "Je ging collega's, vergaderingen of afspraken meer uit de weg dan normaal",
    "q1.week": "slechter sliep dan normaal",
    "q2.week": "moeite had om je werk te plannen",
    "q3.week": "moeilijk aan je werk begon",
    "q4.week": "collega's of afspraken meer uit de weg ging",
    "week.phone": "Je sliep minder dan je gewoonlijk doet, bewoog weinig, zat 's avonds lang op je scherm en kwam weinig op andere plekken dan thuis en werk.",
    "week.yes": "Je gaf ook aan dat je {list}.",
    "week.allno": "Zelf antwoordde je nee op alle vier de vragen.",
    "week.no": "Zelf antwoordde je nee op de vragen die je invulde.",
    "week.skipped": "Je sloeg alle vragen over.",
    "week.rough": "Als het al een tijdje zo voelt, kan het helpen om met iemand te praten.",
    "week.ok": "Wil je toch met iemand praten?",
    "weeks.label": "Week van {date}",
    "weeks.yes": "Je antwoordde ja op: {list}.",
    "weeks.none": "Je hebt op geen enkele vraag ja geantwoord.",
    "delete.done": "Alles is gewist van deze telefoon."
  };

  function t(key, vars) {
    var s = S[key];
    if (s == null) return key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }

  window.CalmI18n = {
    t: t,
    lang: function () { return "nl"; },
    locale: function () { return "nl-BE"; }
  };
})();
