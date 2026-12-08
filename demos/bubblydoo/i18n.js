// CalmTeams by CalmCampus: BubblyDoo demo. English / Dutch (Belgian, je/jij) strings for both pages.
// The choice is kept in this browser's localStorage only. English is the default.
// The English text is also written in the HTML, so the pages read fine before this runs.
(function () {
  "use strict";

  var KEY = "calmteams-lang";
  var MAIL = '<a href="mailto:florian@calmcampus.app">florian@calmcampus.app</a>';
  var SITE = '<a href="https://calmcampus.app/companies/">calmcampus.app/companies</a>';

  var S = {
    en: {
      "lang.group": "Language",
      "prepared": "Prepared for BubblyDoo",
      "disclaimer": "We are students, not medical professionals. CalmCampus does not diagnose or treat. If you need help, we strongly suggest a doctor, your occupational health service or another support service. If you are in crisis, call 112.",
      "disclaimer.bar": "We are students, not medical professionals, and we strongly suggest speaking to a doctor, your occupational health service or a support service if you are struggling.",

      // Check-in page
      "title": "CalmTeams by CalmCampus: weekly check-in demo, prepared for BubblyDoo",
      "intro.h1": "A weekly check-in, as it could look for BubblyDoo's team",
      "intro.note": "<strong>This is a demo.</strong> It is not an official BubblyDoo app and not a product in use at BubblyDoo. It shows how a weekly staff check-in from CalmTeams by CalmCampus could look. It is a student prototype, and there is no partnership with BubblyDoo.",
      "intro.lead": "Try it on the phone. Four yes/no questions, each one can be skipped, and it takes less than a minute.",
      "intro.s1": "Start the check-in.",
      "intro.s2": "Answer or skip four questions about this past week.",
      "intro.s3": "See a private overview with places to go if you want to talk to someone.",
      "intro.s4": "Check the privacy screen, your weeks, and delete everything.",
      "intro.local": "In this demo, your answers are kept in this browser's local storage on this device. Nothing is sent anywhere.",
      "intro.ceo": "For the CEO",
      "phone.label": "Phone preview of the check-in",
      "welcome.h": "Your weekly check-in",
      "welcome.p": "A weekly check-in that takes less than a minute. Every answer stays on the phone.",
      "welcome.start": "Start",
      "nav.privacy": "Privacy",
      "nav.weeks": "Your weeks",
      "q.progress": "Question {n} of {total}",
      "q.h": "This past week",
      "q.yes": "Yes",
      "q.no": "No",
      "q.skip": "Skip this question",
      "q.back": "Back",
      "q1": "This week, has your sleep been worse than usual?",
      "q2": "Have you struggled to plan or organise your work?",
      "q3": "Have you found it hard to get started on work you usually manage?",
      "q4": "Have you been avoiding colleagues, meetings or plans more than usual?",
      "q1.short": "Your sleep has been worse than usual",
      "q2.short": "You struggled to plan or organise your work",
      "q3.short": "It was hard to get started on work you usually manage",
      "q4.short": "You avoided colleagues, meetings or plans more than usual",
      "nudge.eyebrow": "This week",
      "nudge.h": "Thank you",
      "nudge.yes": "Here is what you answered yes to this week.",
      "nudge.none": "You did not answer yes to any question this week.",
      "nudge.talk": "If you want to talk to someone, these are places you can go. This is not a diagnosis, and you do not have to.",
      "support.trust": "Someone you trust at work, like your manager or one of the founders",
      "support.gp": "Your GP (huisarts)",
      "support.ohs": "Your company's external occupational health service (externe dienst voor preventie en bescherming op het werk). Every Belgian employer has one; ask your manager which one.",
      "support.tele": '<a href="https://www.tele-onthaal.be">Tele-Onthaal</a>: call <a href="tel:106">106</a>, anonymous, 24/7',
      "support.112": 'In an emergency, call <a href="tel:112">112</a>',
      "nudge.saved": "Saved on this phone only.",
      "nudge.done": "Done",
      "privacy.eyebrow": "Privacy",
      "privacy.h": "Your answers are yours",
      "privacy.lead": "Answers stay on the phone. BubblyDoo sees none of them. No answers, no scores, no usage data.",
      "privacy.b1": "Your answers are stored only on this device and never sent to BubblyDoo or to us.",
      "privacy.b2": "No account, no analytics, no trackers.",
      "privacy.b3": "You can delete everything at any time.",
      "privacy.b4": "The app is designed to also read health data, such as sleep and steps, and screen time, only on the phone. That is planned and not in the current version yet.",
      "privacy.backup": "If you back up your iPhone, the backup may include app data, like any other app. CalmCampus never receives a copy.",
      "privacy.weeks": "Your weeks and delete everything",
      "back.start": "Back to start",
      "weeks.eyebrow": "Optional",
      "weeks.h": "Your weeks",
      "weeks.p": "Only on this phone. Shown so you can look back if you want to.",
      "weeks.empty": "Nothing saved yet.",
      "weeks.label": "Week of {date}",
      "weeks.yes": "You answered yes to: {list}.",
      "weeks.none": "You did not answer yes to any question.",
      "delete.ask": "Delete everything",
      "delete.confirm": "<strong>Delete every saved week from this phone?</strong> This cannot be undone.",
      "delete.yes": "Delete",
      "delete.no": "Cancel",
      "delete.done": "Everything is deleted from this phone.",
      "footer.made": "CalmTeams by CalmCampus is made by Florian Braùn and Hélène David, founders. Contact: " + MAIL + ". More at " + SITE + ".",

      // CEO page
      "ceo.title": "CalmTeams by CalmCampus: prepared for BubblyDoo's CEO",
      "ceo.prepared": "Prepared for BubblyDoo's CEO",
      "ceo.h1": "For the CEO",
      "ceo.lead": "This is a demo of how a weekly staff check-in from CalmTeams by CalmCampus could look for BubblyDoo's team. It is not a BubblyDoo product, and there is no partnership with BubblyDoo. No workplace version is in use yet, at BubblyDoo or anywhere else.",
      "ceo.try": "Try the check-in demo",
      "ceo.privacy.h": "Privacy",
      "ceo.privacy": "Answers stay on the phone. You see none of them. No answers, no scores, no usage data.",
      "ceo.privacy.more": "The check-in takes less than a minute: four yes/no questions about the past week, each one can be skipped. It is not a score and not a diagnosis. The app is designed to also read health data, such as sleep and steps, and screen time, only on the phone. That is planned and not in the current version yet.",
      "ceo.get.h": "What BubblyDoo would get",
      "ceo.get1": "A check-in that points staff to support they can already turn to, at work and outside it.",
      "ceo.get2": "A say in whether a staff version gets built, and in how it is worded.",
      "ceo.get3": "If there were a free trial: optional questionnaire feedback from staff who choose to answer, collected separately from the app.",
      "ceo.not.h": "What BubblyDoo would not get",
      "ceo.not1": "Any answers, scores or usage data about people or teams.",
      "ceo.not2": "A dashboard.",
      "ceo.not3": "A promise of lower absence, less stress or better results.",
      "ceo.setup.h": "How setup would work",
      "ceo.setup1": "You tell us which support the check-in should point to.",
      "ceo.setup2": "Staff install it on their own phone, if they want to.",
      "ceo.setup3": "Nobody is asked whether they did, or how it went.",
      "ceo.setup4": "We test the wording with a few staff first.",
      "ceo.setup.support": "Because BubblyDoo has no dedicated support team yet, the check-in points to your GP, your occupational health service and Tele-Onthaal. You can change this list any time.",
      "ceo.test.h": "A possible next step",
      "ceo.test": "If it seems useful, we could talk about a free trial. It would be voluntary, unpaid and small. Today the app is iPhone only and not yet on the App Store.",
      "ceo.contact.h": "Contact",
      "ceo.contact": "Florian Braùn and Hélène David, founders of CalmCampus. Write to us at " + MAIL + ", or read more at " + SITE + "."
    },

    nl: {
      "lang.group": "Taal",
      "prepared": "Voorbereid voor BubblyDoo",
      "disclaimer": "We zijn studenten, geen medische professionals. CalmCampus stelt geen diagnose en behandelt niet. Heb je hulp nodig, dan raden we je sterk aan om met een arts, je arbeidsgeneesheer of een andere hulpdienst te praten. Ben je in crisis, bel dan 112.",
      "disclaimer.bar": "We zijn studenten, geen medische professionals, en we raden je sterk aan om met een arts, je arbeidsgeneesheer of een hulpdienst te praten als je het moeilijk hebt.",

      "title": "CalmTeams by CalmCampus: demo van de wekelijkse check-in, voorbereid voor BubblyDoo",
      "intro.h1": "Een wekelijkse check-in, zoals die eruit kan zien voor het team van BubblyDoo",
      "intro.note": "<strong>Dit is een demo.</strong> Het is geen officiële app van BubblyDoo en geen product dat bij BubblyDoo in gebruik is. Ze toont hoe een wekelijkse check-in voor medewerkers van CalmTeams by CalmCampus eruit kan zien. Het is een studentenprototype en er is geen samenwerking met BubblyDoo.",
      "intro.lead": "Probeer het uit op de telefoon. Vier ja/nee-vragen, die je allemaal kunt overslaan, en het duurt minder dan een minuut.",
      "intro.s1": "Start de check-in.",
      "intro.s2": "Beantwoord vier vragen over de afgelopen week, of sla ze over.",
      "intro.s3": "Bekijk een privéoverzicht met plekken waar je terechtkunt als je met iemand wilt praten.",
      "intro.s4": "Bekijk het privacyscherm en je weken, en wis alles.",
      "intro.local": "In deze demo worden je antwoorden bewaard in de lokale opslag van deze browser, op dit toestel. Er wordt niets verstuurd.",
      "intro.ceo": "Voor de CEO",
      "phone.label": "Voorbeeld van de check-in op een telefoon",
      "welcome.h": "Je wekelijkse check-in",
      "welcome.p": "Een wekelijkse check-in die minder dan een minuut duurt. Elk antwoord blijft op de telefoon.",
      "welcome.start": "Starten",
      "nav.privacy": "Privacy",
      "nav.weeks": "Je weken",
      "q.progress": "Vraag {n} van {total}",
      "q.h": "De afgelopen week",
      "q.yes": "Ja",
      "q.no": "Nee",
      "q.skip": "Deze vraag overslaan",
      "q.back": "Terug",
      "q1": "Sliep je deze week slechter dan normaal?",
      "q2": "Had je moeite om je werk te plannen of te organiseren?",
      "q3": "Vond je het moeilijk om te beginnen aan werk dat je normaal wel aankunt?",
      "q4": "Ging je collega's, vergaderingen of afspraken meer uit de weg dan normaal?",
      "q1.short": "Je sliep slechter dan normaal",
      "q2.short": "Je had moeite om je werk te plannen of te organiseren",
      "q3.short": "Het was moeilijk om te beginnen aan werk dat je normaal wel aankunt",
      "q4.short": "Je ging collega's, vergaderingen of afspraken meer uit de weg dan normaal",
      "nudge.eyebrow": "Deze week",
      "nudge.h": "Bedankt",
      "nudge.yes": "Hierop heb je deze week ja geantwoord.",
      "nudge.none": "Je hebt deze week op geen enkele vraag ja geantwoord.",
      "nudge.talk": "Wil je met iemand praten, dan kun je hier terecht. Dit is geen diagnose, en het hoeft niet.",
      "support.trust": "Iemand die je vertrouwt op het werk, zoals je manager of een van de oprichters",
      "support.gp": "Je huisarts",
      "support.ohs": "De externe dienst voor preventie en bescherming op het werk van je bedrijf. Elke Belgische werkgever heeft er een; vraag aan je manager welke.",
      "support.tele": '<a href="https://www.tele-onthaal.be">Tele-Onthaal</a>: bel <a href="tel:106">106</a>, anoniem, 24/7',
      "support.112": 'In een noodgeval: bel <a href="tel:112">112</a>',
      "nudge.saved": "Alleen op deze telefoon bewaard.",
      "nudge.done": "Klaar",
      "privacy.eyebrow": "Privacy",
      "privacy.h": "Je antwoorden zijn van jou",
      "privacy.lead": "Antwoorden blijven op de telefoon. BubblyDoo krijgt er geen enkel te zien. Geen antwoorden, geen scores, geen gebruiksgegevens.",
      "privacy.b1": "Je antwoorden worden alleen op dit toestel bewaard en nooit naar BubblyDoo of naar ons gestuurd.",
      "privacy.b2": "Geen account, geen analytics, geen trackers.",
      "privacy.b3": "Je kunt op elk moment alles wissen.",
      "privacy.b4": "De app is ontworpen om ook gezondheidsgegevens, zoals slaap en stappen, en schermtijd te lezen, alleen op de telefoon. Dat is gepland en zit nog niet in de huidige versie.",
      "privacy.backup": "Maak je een back-up van je iPhone, dan kan die back-up app-gegevens bevatten, zoals bij elke andere app. CalmCampus krijgt nooit een kopie.",
      "privacy.weeks": "Je weken en alles wissen",
      "back.start": "Terug naar het begin",
      "weeks.eyebrow": "Optioneel",
      "weeks.h": "Je weken",
      "weeks.p": "Alleen op deze telefoon. Zodat je kunt terugkijken, als je dat wilt.",
      "weeks.empty": "Nog niets bewaard.",
      "weeks.label": "Week van {date}",
      "weeks.yes": "Je antwoordde ja op: {list}.",
      "weeks.none": "Je hebt op geen enkele vraag ja geantwoord.",
      "delete.ask": "Alles wissen",
      "delete.confirm": "<strong>Alle bewaarde weken van deze telefoon wissen?</strong> Dit kun je niet ongedaan maken.",
      "delete.yes": "Wissen",
      "delete.no": "Annuleren",
      "delete.done": "Alles is gewist van deze telefoon.",
      "footer.made": "CalmTeams by CalmCampus wordt gemaakt door Florian Braùn en Hélène David, de oprichters. Contact: " + MAIL + ". Meer op " + SITE + ".",

      "ceo.title": "CalmTeams by CalmCampus: voorbereid voor de CEO van BubblyDoo",
      "ceo.prepared": "Voorbereid voor de CEO van BubblyDoo",
      "ceo.h1": "Voor de CEO",
      "ceo.lead": "Dit is een demo van hoe een wekelijkse check-in voor medewerkers van CalmTeams by CalmCampus eruit kan zien voor het team van BubblyDoo. Het is geen product van BubblyDoo en er is geen samenwerking met BubblyDoo. Er is nog nergens een versie voor de werkplek in gebruik, ook niet bij BubblyDoo.",
      "ceo.try": "Probeer de demo van de check-in",
      "ceo.privacy.h": "Privacy",
      "ceo.privacy": "Antwoorden blijven op de telefoon. Jij krijgt er geen enkel te zien. Geen antwoorden, geen scores, geen gebruiksgegevens.",
      "ceo.privacy.more": "De check-in duurt minder dan een minuut: vier ja/nee-vragen over de afgelopen week, die je allemaal kunt overslaan. Het is geen score en geen diagnose. De app is ontworpen om ook gezondheidsgegevens, zoals slaap en stappen, en schermtijd te lezen, alleen op de telefoon. Dat is gepland en zit nog niet in de huidige versie.",
      "ceo.get.h": "Wat BubblyDoo zou krijgen",
      "ceo.get1": "Een check-in die medewerkers de weg wijst naar steun waar ze nu al terechtkunnen, op het werk en daarbuiten.",
      "ceo.get2": "Inspraak in of er een versie voor medewerkers komt, en in hoe die verwoord wordt.",
      "ceo.get3": "Als er een gratis proefperiode zou komen: optionele feedback via een vragenlijst, van medewerkers die zelf kiezen om te antwoorden, apart van de app verzameld.",
      "ceo.not.h": "Wat BubblyDoo niet zou krijgen",
      "ceo.not1": "Antwoorden, scores of gebruiksgegevens over mensen of teams.",
      "ceo.not2": "Een dashboard.",
      "ceo.not3": "Een belofte van minder afwezigheid, minder stress of betere resultaten.",
      "ceo.setup.h": "Hoe de opstart zou verlopen",
      "ceo.setup1": "Jij laat ons weten naar welke steun de check-in moet verwijzen.",
      "ceo.setup2": "Medewerkers installeren de app op hun eigen telefoon, als ze dat willen.",
      "ceo.setup3": "Niemand wordt gevraagd of ze dat gedaan hebben, of hoe het ging.",
      "ceo.setup4": "We testen de verwoording eerst met een paar medewerkers.",
      "ceo.setup.support": "Omdat BubblyDoo nog geen eigen supportteam heeft, verwijst de check-in naar de huisarts, de externe dienst voor preventie en bescherming op het werk en Tele-Onthaal. Je kunt die lijst op elk moment aanpassen.",
      "ceo.test.h": "Een mogelijke volgende stap",
      "ceo.test": "Als het nuttig lijkt, kunnen we het hebben over een gratis proefperiode. Die zou vrijwillig, onbetaald en kleinschalig zijn. Vandaag is de app er alleen voor iPhone, en nog niet in de App Store.",
      "ceo.contact.h": "Contact",
      "ceo.contact": "Florian Braùn en Hélène David, de oprichters van CalmCampus. Mail ons op " + MAIL + ", of lees meer op " + SITE + "."
    }
  };

  var lang = "en";
  try { if (localStorage.getItem(KEY) === "nl") lang = "nl"; } catch (e) { /* storage unavailable: English */ }

  function t(key, vars) {
    var s = S[lang][key] != null ? S[lang][key] : S.en[key];
    if (s == null) return key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  // Strings set with innerHTML come only from the fixed table above, never from user input.
  function apply() {
    document.documentElement.lang = lang;
    var titleKey = document.body.getAttribute("data-i18n-title");
    if (titleKey) document.title = t(titleKey);
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-html]", function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    each("[data-i18n-aria]", function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    each("[data-lang]", function (el) { el.setAttribute("aria-pressed", String(el.getAttribute("data-lang") === lang)); });
    document.dispatchEvent(new Event("calm-langchange"));
  }

  function setLang(next) {
    lang = next === "nl" ? "nl" : "en";
    try { localStorage.setItem(KEY, lang); } catch (e) { /* not kept */ }
    apply();
  }

  window.CalmI18n = {
    t: t,
    lang: function () { return lang; },
    locale: function () { return lang === "nl" ? "nl-BE" : "en-GB"; }
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) setLang(b.getAttribute("data-lang"));
  });

  apply();
})();
