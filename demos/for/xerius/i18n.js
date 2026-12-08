// CalmTeams by CalmCampus: unlisted demo for Xerius. Dutch (Belgian, je/jij), French (vous) and English strings.
// Dutch is the default and is also written in the HTML, so the page reads fine before this runs.
// The language choice is kept in this browser's localStorage only.
(function () {
  "use strict";

  var KEY = "calmcampus-xerius-lang";
  var LANGS = ["nl", "fr", "en"];

  var S = {
    nl: {
      "lang.group": "Taal",
      "title": "CalmTeams by CalmCampus, een demo voor Xerius",
      "header": "CalmTeams by CalmCampus, een demo voor Xerius",
      "prepared": "Studentenprototype, geen product van Xerius",
      "intro.h1": "Een korte wekelijkse check-in voor wie voor zichzelf werkt",
      "intro.note": "<strong>Dit is een demo.</strong> Het is geen app van Xerius en geen product dat Xerius aanbiedt, en er is geen samenwerking met Xerius. Het toont hoe de wekelijkse check-in van CalmTeams eruit kan zien voor zelfstandigen en freelancers.",
      "intro.lead": "Een zelfstandige heeft geen werkgever en geen HR-dienst. Deze check-in is daarom voor de persoon zelf: privé, één keer per week, en klaar in minder dan een minuut. Xerius zou hem aan zijn leden kunnen aanbieden als extra, bijvoorbeeld via de app of de nieuwsbrief voor leden.",
      "how.h": "Probeer het op de telefoon",
      "intro.s1": "Start de check-in.",
      "intro.s2": "Beantwoord vier ja/nee-vragen over de afgelopen week, of sla ze over.",
      "intro.s3": "Bekijk een privéoverzicht met plekken waar je terechtkunt als je met iemand wilt praten.",
      "intro.s4": "Bekijk het privacyscherm en je weken, en wis alles.",
      "priv.h": "Wat er met de antwoorden gebeurt",
      "priv.lead": "Antwoorden blijven op de telefoon. Niets over een individuele persoon wordt gedeeld met Xerius of met iemand anders.",
      "priv.b1": "Geen account, geen analytics, geen trackers.",
      "priv.b2": "Er is geen dashboard: Xerius ziet geen antwoorden, geen scores en geen gebruiksgegevens.",
      "priv.b3": "De gebruiker kan op elk moment alles wissen.",
      "intro.local": "In deze demo worden je antwoorden bewaard in de lokale opslag van deze browser, op dit toestel. Er wordt niets verstuurd.",
      "who.h": "Wie we zijn",
      "who.p": "CalmCampus is gebouwd door twee studenten-oprichters: Florian Braùn, student Toegepaste informatica (AI & data engineering), en Hélène David, student International Business Management (Marketing). Halvefinalist van de KICK Challenge 2026 (KU Leuven). Het is een studentenprototype, zonder klanten of resultaten. Het wordt nog nergens gebruikt, ook niet bij Xerius.",
      "cta.p": "Lijkt dit iets voor de leden van Xerius? We laten het graag zien in een gesprek van 20 minuten.",
      "cta.btn": "Plan een gesprek van 20 minuten",
      "cta.mail": "Of mail ons:",
      "cta.more": "Meer uitleg over CalmTeams",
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
      "q4": "Ging je klanten, afspraken of plannen meer uit de weg dan normaal?",
      "q1.short": "Je sliep slechter dan normaal",
      "q2.short": "Je had moeite om je werk te plannen of te organiseren",
      "q3.short": "Het was moeilijk om te beginnen aan werk dat je normaal wel aankunt",
      "q4.short": "Je ging klanten, afspraken of plannen meer uit de weg dan normaal",
      "nudge.eyebrow": "Deze week",
      "nudge.h": "Bedankt",
      "nudge.yes": "Hierop heb je deze week ja geantwoord.",
      "nudge.none": "Je hebt deze week op geen enkele vraag ja geantwoord.",
      "nudge.talk": "Wil je met iemand praten, dan kun je hier terecht. Dit is geen diagnose, en het hoeft niet.",
      "support.trust": "Iemand die je vertrouwt, zoals een vriend, een familielid of een collega-zelfstandige",
      "support.gp": "Je huisarts",
      "support.tele": '<a href="https://www.tele-onthaal.be">Tele-Onthaal</a>: bel <a href="tel:106">106</a>, anoniem, 24/7',
      "support.112": 'In een noodgeval: bel <a href="tel:112">112</a>',
      "nudge.saved": "Alleen op deze telefoon bewaard.",
      "nudge.done": "Klaar",
      "privacy.eyebrow": "Privacy",
      "privacy.h": "Je antwoorden zijn van jou",
      "privacy.lead": "Antwoorden blijven op de telefoon. Niets over jou wordt gedeeld met Xerius of met iemand anders.",
      "privacy.b1": "Je antwoorden worden alleen op dit toestel bewaard en nooit naar Xerius of naar ons gestuurd.",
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
      "footer.disclaimer": "We zijn studenten, geen medische professionals, en we raden je sterk aan om met een arts of een hulpdienst te praten als je het moeilijk hebt.",
      "footer.more": "We zijn studenten. CalmCampus stelt geen diagnose en behandelt niet. Ben je in crisis, bel dan 112.",
      "footer.made": "CalmTeams by CalmCampus is een studentenprototype van Florian Braùn en Hélène David, Leuven.",
    },

    fr: {
      "lang.group": "Langue",
      "title": "CalmTeams by CalmCampus, une démo pour Xerius",
      "header": "CalmTeams by CalmCampus, une démo pour Xerius",
      "prepared": "Prototype étudiant, pas un produit de Xerius",
      "intro.h1": "Un court check-in hebdomadaire pour celles et ceux qui travaillent à leur compte",
      "intro.note": "<strong>Ceci est une démo.</strong> Ce n'est pas une application de Xerius ni un produit proposé par Xerius, et il n'y a pas de partenariat avec Xerius. Cette démo montre à quoi pourrait ressembler le check-in hebdomadaire de CalmTeams pour les indépendants et les freelances.",
      "intro.lead": "Un indépendant n'a ni employeur ni service RH. Ce check-in s'adresse donc à la personne elle-même : privé, une fois par semaine, et terminé en moins d'une minute. Xerius pourrait le proposer à ses membres comme un plus, par exemple dans son application ou sa newsletter pour les membres.",
      "how.h": "Essayez-le sur le téléphone",
      "intro.s1": "Commencez le check-in.",
      "intro.s2": "Répondez par oui ou non à quatre questions sur la semaine écoulée, ou passez-les.",
      "intro.s3": "Consultez un aperçu privé avec des endroits où vous adresser si vous voulez parler à quelqu'un.",
      "intro.s4": "Consultez l'écran de confidentialité et vos semaines, et effacez tout.",
      "priv.h": "Ce qui arrive aux réponses",
      "priv.lead": "Les réponses restent sur le téléphone. Rien sur une personne n'est partagé avec Xerius ni avec qui que ce soit.",
      "priv.b1": "Pas de compte, pas d'outil d'analyse, pas de traceurs.",
      "priv.b2": "Il n'y a pas de tableau de bord : Xerius ne voit ni réponses, ni scores, ni données d'utilisation.",
      "priv.b3": "L'utilisateur peut tout effacer à tout moment.",
      "intro.local": "Dans cette démo, vos réponses sont conservées dans le stockage local de ce navigateur, sur cet appareil. Rien n'est envoyé.",
      "who.h": "Qui sommes-nous",
      "who.p": "CalmCampus est développé par deux étudiants fondateurs : Florian Braùn, étudiant en informatique appliquée (IA et ingénierie des données), et Hélène David, étudiante en International Business Management (marketing). Demi-finaliste du KICK Challenge 2026 (KU Leuven). C'est un prototype étudiant, sans clients ni résultats. Il n'est encore utilisé nulle part, ni chez Xerius ni ailleurs.",
      "cta.p": "Cela pourrait-il intéresser les membres de Xerius ? Nous vous le présentons volontiers lors d'un appel de 20 minutes.",
      "cta.btn": "Planifier un appel de 20 minutes",
      "cta.mail": "Ou écrivez-nous :",
      "cta.more": "En savoir plus sur CalmTeams",
      "phone.label": "Aperçu du check-in sur un téléphone",
      "welcome.h": "Votre check-in hebdomadaire",
      "welcome.p": "Un check-in hebdomadaire qui prend moins d'une minute. Chaque réponse reste sur le téléphone.",
      "welcome.start": "Commencer",
      "nav.privacy": "Confidentialité",
      "nav.weeks": "Vos semaines",
      "q.progress": "Question {n} sur {total}",
      "q.h": "La semaine écoulée",
      "q.yes": "Oui",
      "q.no": "Non",
      "q.skip": "Passer cette question",
      "q.back": "Retour",
      "q1": "Cette semaine, avez-vous moins bien dormi que d'habitude ?",
      "q2": "Avez-vous eu du mal à planifier ou à organiser votre travail ?",
      "q3": "Avez-vous eu du mal à vous mettre à un travail que vous gérez d'habitude ?",
      "q4": "Avez-vous évité vos clients, vos rendez-vous ou vos plans plus que d'habitude ?",
      "q1.short": "Vous avez moins bien dormi que d'habitude",
      "q2.short": "Vous avez eu du mal à planifier ou à organiser votre travail",
      "q3.short": "Vous avez eu du mal à vous mettre à un travail que vous gérez d'habitude",
      "q4.short": "Vous avez évité vos clients, vos rendez-vous ou vos plans plus que d'habitude",
      "nudge.eyebrow": "Cette semaine",
      "nudge.h": "Merci",
      "nudge.yes": "Voici ce à quoi vous avez répondu oui cette semaine.",
      "nudge.none": "Vous n'avez répondu oui à aucune question cette semaine.",
      "nudge.talk": "Si vous voulez parler à quelqu'un, voici où vous adresser. Ce n'est pas un diagnostic, et rien ne vous y oblige.",
      "support.trust": "Une personne de confiance, comme un ami, un proche ou un autre indépendant",
      "support.gp": "Votre médecin généraliste",
      "support.tele": '<a href="https://www.tele-accueil.be">Télé-Accueil</a> : appelez le <a href="tel:107">107</a>, anonyme, 24 h/24, 7 j/7',
      "support.112": 'En cas d\'urgence, appelez le <a href="tel:112">112</a>',
      "nudge.saved": "Enregistré sur ce téléphone uniquement.",
      "nudge.done": "Terminé",
      "privacy.eyebrow": "Confidentialité",
      "privacy.h": "Vos réponses vous appartiennent",
      "privacy.lead": "Les réponses restent sur le téléphone. Rien sur vous n'est partagé avec Xerius ni avec qui que ce soit.",
      "privacy.b1": "Vos réponses sont enregistrées uniquement sur cet appareil et ne sont jamais envoyées à Xerius ni à nous.",
      "privacy.b2": "Pas de compte, pas d'outil d'analyse, pas de traceurs.",
      "privacy.b3": "Vous pouvez tout effacer à tout moment.",
      "privacy.b4": "L'app est conçue pour lire aussi des données de santé, comme le sommeil et les pas, et le temps d'écran, uniquement sur le téléphone. C'est prévu, mais pas encore dans la version actuelle.",
      "privacy.backup": "Si vous sauvegardez votre iPhone, la sauvegarde peut contenir les données des applications, comme pour toute autre application. CalmCampus n'en reçoit jamais de copie.",
      "privacy.weeks": "Vos semaines et tout effacer",
      "back.start": "Retour au début",
      "weeks.eyebrow": "Facultatif",
      "weeks.h": "Vos semaines",
      "weeks.p": "Uniquement sur ce téléphone. Pour que vous puissiez y revenir, si vous le souhaitez.",
      "weeks.empty": "Rien d'enregistré pour l'instant.",
      "weeks.label": "Semaine du {date}",
      "weeks.yes": "Vous avez répondu oui à : {list}.",
      "weeks.none": "Vous n'avez répondu oui à aucune question.",
      "delete.ask": "Tout effacer",
      "delete.confirm": "<strong>Effacer toutes les semaines enregistrées sur ce téléphone ?</strong> Cette action est irréversible.",
      "delete.yes": "Effacer",
      "delete.no": "Annuler",
      "delete.done": "Tout a été effacé de ce téléphone.",
      "footer.disclaimer": "Nous sommes des étudiants, pas des professionnels de la santé, et nous vous conseillons vivement de parler à un médecin ou à un service d'aide si vous traversez une période difficile.",
      "footer.more": "Nous sommes des étudiants. CalmCampus ne pose pas de diagnostic et ne soigne pas. En cas de crise, appelez le 112.",
      "footer.made": "CalmTeams by CalmCampus est un prototype étudiant de Florian Braùn et Hélène David, Louvain (Leuven).",
    },

    en: {
      "lang.group": "Language",
      "title": "CalmTeams by CalmCampus, a demo for Xerius",
      "header": "CalmTeams by CalmCampus, a demo for Xerius",
      "prepared": "Student prototype, not a Xerius product",
      "intro.h1": "A short weekly check-in for people who work for themselves",
      "intro.note": "<strong>This is a demo.</strong> It is not a Xerius app and not a product Xerius offers, and there is no partnership with Xerius. It shows how the CalmTeams weekly check-in could look for self-employed people and freelancers.",
      "intro.lead": "A self-employed person has no employer and no HR department. So this check-in is for the individual: private, once a week, and done in less than a minute. Xerius could offer it to its members as an extra, for example in its member app or newsletter.",
      "how.h": "Try it on the phone",
      "intro.s1": "Start the check-in.",
      "intro.s2": "Answer or skip four yes/no questions about this past week.",
      "intro.s3": "See a private overview with places to go if you want to talk to someone.",
      "intro.s4": "Check the privacy screen, your weeks, and delete everything.",
      "priv.h": "What happens to the answers",
      "priv.lead": "Answers stay on the phone. Nothing about an individual is shared with Xerius or anyone else.",
      "priv.b1": "No account, no analytics, no trackers.",
      "priv.b2": "There is no dashboard: Xerius sees no answers, no scores and no usage data.",
      "priv.b3": "The user can delete everything at any time.",
      "intro.local": "In this demo, your answers are kept in this browser's local storage on this device. Nothing is sent anywhere.",
      "who.h": "Who we are",
      "who.p": "CalmCampus is built by two student founders: Florian Braùn, who studies Applied Computer Science (AI & Data Engineering), and Hélène David, who studies International Business Management (Marketing). Semi-finalist of the KICK Challenge 2026 (KU Leuven). It is a student prototype, with no customers or results. It is not in use anywhere yet, at Xerius or elsewhere.",
      "cta.p": "Could this be of interest to Xerius members? We would be glad to show you in a 20-minute call.",
      "cta.btn": "Book a 20-minute call",
      "cta.mail": "Or email us:",
      "cta.more": "More about CalmTeams",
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
      "q4": "Have you been avoiding clients, appointments or plans more than usual?",
      "q1.short": "Your sleep has been worse than usual",
      "q2.short": "You struggled to plan or organise your work",
      "q3.short": "It was hard to get started on work you usually manage",
      "q4.short": "You avoided clients, appointments or plans more than usual",
      "nudge.eyebrow": "This week",
      "nudge.h": "Thank you",
      "nudge.yes": "Here is what you answered yes to this week.",
      "nudge.none": "You did not answer yes to any question this week.",
      "nudge.talk": "If you want to talk to someone, these are places you can go. This is not a diagnosis, and you do not have to.",
      "support.trust": "Someone you trust, like a friend, a family member or another self-employed person",
      "support.gp": "Your GP (huisarts / médecin généraliste)",
      "support.tele": '<a href="https://www.tele-onthaal.be">Tele-Onthaal</a> (<a href="tel:106">106</a>) or <a href="https://www.tele-accueil.be">Télé-Accueil</a> (<a href="tel:107">107</a>), anonymous, 24/7',
      "support.112": 'In an emergency, call <a href="tel:112">112</a>',
      "nudge.saved": "Saved on this phone only.",
      "nudge.done": "Done",
      "privacy.eyebrow": "Privacy",
      "privacy.h": "Your answers are yours",
      "privacy.lead": "Answers stay on the phone. Nothing about you is shared with Xerius or anyone else.",
      "privacy.b1": "Your answers are stored only on this device and never sent to Xerius or to us.",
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
      "footer.disclaimer": "We are students, not medical professionals, and we strongly suggest speaking to a doctor or a support service if you are struggling.",
      "footer.more": "We are students. CalmCampus does not diagnose or treat. If you are in crisis, call 112.",
      "footer.made": "CalmTeams by CalmCampus is a student prototype by Florian Braùn and Hélène David, Leuven.",
    }
  };

  var lang = "nl";
  try {
    var saved = localStorage.getItem(KEY);
    if (LANGS.indexOf(saved) !== -1) lang = saved;
  } catch (e) { /* storage unavailable: Dutch */ }

  function t(key, vars) {
    var s = S[lang][key] != null ? S[lang][key] : S.nl[key];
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
    lang = LANGS.indexOf(next) !== -1 ? next : "nl";
    try { localStorage.setItem(KEY, lang); } catch (e) { /* not kept */ }
    apply();
  }

  window.CalmI18n = {
    t: t,
    lang: function () { return lang; },
    locale: function () { return { nl: "nl-BE", fr: "fr-BE", en: "en-GB" }[lang]; }
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) setLang(b.getAttribute("data-lang"));
  });

  apply();
})();
