// Einstellungen der Studie. Alles, was sich ohne Programmierkenntnisse ändern lässt, steht hier.
const CONFIG = {
  APP_VERSION: "0.8.1",

  // DataPipe-Experiment-ID (pipe.jspsych.org, Speicherort Zenodo). Leer = Testmodus:
  // Daten werden nicht hochgeladen, sondern am Ende zum Download angeboten.
  // Mit ID, aber ohne freigegebenen Einwilligungstext (CONSENT_TEXT_FINAL unten) bleibt der normale Link im Testmodus.
  // Probelauf mit Upload: Link mit ?probelauf=1 aufrufen (Dateien heißen probelauf_..., fallen aus der Auswertung).
  DATAPIPE_EXPERIMENT_ID: "78w2OxMMRSKN",

  // Titel der Studie (erscheint auf der Startseite, über der Einwilligung und im Browser-Tab).
  STUDY_TITLE: "ADHS-Symptomatik und impulsive Entscheidungen",

  // Dauerangaben. VORLÄUFIG: nach dem Probelauf mit echten Personen anpassen.
  // DURATION_TOTAL: Startseite und Teilnahmeinformation. DURATION_QUESTIONNAIRES: Einleitung der Fragebögen. DURATION_TASK wird derzeit nicht angezeigt.
  DURATION_TOTAL: "20–30 Minuten", // Patrick, 02.12.2026
  DURATION_TASK: "etwa 20 Minuten",
  DURATION_QUESTIONNAIRES: "etwa 5 bis 10 Minuten",

  // Kontakt für Rückfragen (erscheint in Einwilligung und Abschluss).
  CONTACT_NAME: "Leni Neuhauser",
  CONTACT_ORG: "Medical School Berlin",
  CONTACT_EMAIL: "leni.neuhauser@student.medicalschool-berlin.de",

  // Erst auf true setzen, wenn der Einwilligungstext final und von der Hochschule freigegeben ist.
  // Solange false, gibt es keinen Echtbetrieb (nur Testmodus oder Probelauf mit ?probelauf=1).
  // 07.12.2026: Echtbetrieb von Patrick ausdrücklich freigegeben. Seitdem lädt JEDER Aufruf hoch (auch mit ?probelauf=1 oder ?speed=…).
  CONSENT_TEXT_FINAL: true,

  // Teilnahmeinformation (Seite 2, über den Einwilligungs-Häkchen). Text von Leni (22.11.2026), auf „Sie“ umgestellt.
  // Platzhalter im Text: {DAUER} = DURATION_TOTAL. Kontakt kommt aus CONTACT_*.
  // 22.11.2026 (Patrick): Satz zur Löschfrist entfernt (Frist unbekannt), Satz zu Versuchspersonenstunden ergänzt.
  // 07.12.2026 (0.8.1, Patrick): Satz zur Datenverwendung und Bearbeitungshinweis fett, Anrede und Dank kursiv, „E-Mail-Adresse“ → „E-Mail“.
  // 27.11.2026 (Professor): Absatz zu IP-Adressen bei GitHub und Google ergänzt.
  // 04.12.2026 (Patrick): Absatz zur E-Mail für Versuchspersonenstunden ergänzt.
  CONSENT_GREETING: "<em>Liebe Teilnehmer*innen,</em>",
  CONSENT_SECTIONS: [
    { title: "", paragraphs: [
      "vielen Dank für Ihr Interesse an der Teilnahme an dieser wissenschaftlichen Studie im Rahmen meiner Bachelorarbeit im Studiengang Psychologie an der Medical School Berlin."
    ] },
    { title: "Ziel der Studie", paragraphs: [
      "Ziel dieser Untersuchung ist es, den Zusammenhang zwischen ADHS-Symptomatik und impulsiven Entscheidungsprozessen zu untersuchen. Dabei steht insbesondere die Frage im Mittelpunkt, inwiefern Unterschiede in der ADHS-Symptomatik mit der Bewertung und dem Treffen von Entscheidungen unter zeitlicher Verzögerung zusammenhängen."
    ] },
    { title: "Ablauf und Dauer", paragraphs: [
      "Die Teilnahme erfolgt online und dauert {DAUER}. Im Rahmen der Untersuchung werden zunächst einige Angaben zu Ihrer Person erhoben. Anschließend bearbeiten Sie eine computergestützte Entscheidungsaufgabe, bei der Sie zwischen unterschiedlichen Entscheidungsalternativen wählen sollen, und im Anschluss bearbeiten Sie noch zwei Fragebögen.",
      "<strong>Bitte bearbeiten Sie die Aufgaben möglichst aufmerksam und entsprechend Ihrer tatsächlichen Einschätzungen. Es gibt keine richtigen oder falschen Antworten.</strong>"
    ] },
    { title: "Freiwilligkeit der Teilnahme", paragraphs: [
      "Die Teilnahme an der Studie ist freiwillig. Sie können die Untersuchung jederzeit und ohne Angabe von Gründen abbrechen. Daraus entstehen Ihnen keinerlei Nachteile. Durch die Teilnahme entstehen Ihnen keine Kosten und es wird keine Vergütung ausgezahlt. Studierende der Medical School Berlin können für ihre Teilnahme Versuchspersonenstunden erhalten."
    ] },
    { title: "Erhobene Daten und Datenschutz", paragraphs: [
      "Im Rahmen der Studie werden soziodemografische Angaben sowie Informationen zur ADHS-Symptomatik und zu Ihrem Entscheidungsverhalten erhoben. Dabei können auch Angaben zu Ihrer Gesundheit erfasst werden.",
      "<strong>Die erhobenen Daten werden ausschließlich zu wissenschaftlichen Forschungszwecken im Rahmen dieser Bachelorarbeit verwendet. Die Datenerhebung und -auswertung erfolgen anonym. Eine Zuordnung der Daten zu Ihrer Person ist nicht möglich.</strong>",
      "Die Speicherung der Daten erfolgt in einem nicht öffentlichen Bereich der Forschungsdatenplattform Zenodo, die vom CERN betrieben wird. Die Übertragung dorthin erfolgt verschlüsselt über den Dienst DataPipe.",
      "Die Studienseite wird über GitHub bereitgestellt, der Dienst DataPipe nutzt Server von Google. Diese Anbieter können aus technischen Gründen Ihre IP-Adresse für einen begrenzten Zeitraum speichern. Diese Adressen liegen der Versuchsleitung nicht vor und können zu keinem Zeitpunkt mit Ihren Antworten in Verbindung gebracht werden.",
      "Studierende der MSB, die Versuchspersonenstunden erhalten möchten, schreiben der Studienleitung am Ende eine E-Mail. Diese E-Mail kann nicht mit Ihren Antworten verknüpft werden und wird nach dem Freischalten der Stunden gelöscht."
    ] }
  ],
  CONSENT_CLOSING: [
    "Bei Fragen zur Studie oder zur Teilnahme können Sie sich jederzeit unter der angegebenen E-Mail melden.",
    "<em>Vielen Dank für Ihre Unterstützung!</em>"
  ],

  // Reihenfolge der Studienteile:
  //   "questionnaires_first" = erst Fragebögen, dann Aufgabe (wie im Exposé)
  //   "task_first"           = erst Aufgabe, dann Fragebögen (Festlegung vom 17.11.2026)
  ORDER: "task_first",

  // Wo stehen die zwei Fragen zu ADHS-Diagnose und ADHS-Medikamenten?
  //   "end"   = nach Aufgabe und Fragebögen, vor den Abschlussfragen (Stand 18.11.2026)
  //   "start" = auf der Seite „Angaben zur Person“ am Anfang
  ADHD_QUESTIONS: "end",

  // Den Teilnehmenden vor jedem Teil erklären, wie es nach der Belohnung weitergeht, mit Schaubild und Verständnisfrage.
  //   true  = Regel wird vor jedem Teil erklärt und abgefragt (Festlegung vom 17.11.2026).
  //   false = kein Hinweis: Die Teilnehmenden erleben den Unterschied nur selbst.
  EXPLAIN_RULE: true,
  // Verständnisfrage nach der Erklärung jedes Teils (wirkt nur mit EXPLAIN_RULE: true).
  // Seit 19.11.2026 aus (Rückmeldung Leni). Ohne sie lässt sich nicht prüfen, ob die Regel verstanden wurde.
  COMPREHENSION_CHECK: false,

  // Teilnahmevoraussetzung „nicht unter dem Einfluss von Alkohol oder anderen Substanzen“ abfragen.
  // Seit 19.11.2026 aus (Rückmeldung Leni).
  ASK_SOBER: false,

  // Abschlussfragen zu Ablenkung während der Wartezeiten und zu technischen Problemen.
  // Seit 19.11.2026 aus (Rückmeldung Leni). Die Frage, ob die Daten ausgewertet werden sollen, bleibt.
  ASK_DISTRACTION_TECH: false,

  // Guthaben während der Durchgänge oben rechts anzeigen (true) oder nur am Ende jedes Teils (false).
  // Seit 27.11.2026 false (Professor: fortlaufende große Summen könnten Sättigung erzeugen).
  SHOW_RUNNING_TOTAL: false,

  // Die Regel zusätzlich während der Durchgänge als Zeile über den Schaltflächen anzeigen.
  SHOW_RULE_LINE: false,

  // Abschnitt „Versuchspersonenstunden“ auf der Abschlussseite, ein Eintrag pro Absatz. Leere Liste [] = kein Abschnitt.
  // Wortlaut von Leni (19.11.2026). VORLÄUFIG, bis das Verfahren mit Sona feststeht.
  CREDIT_TITLE: "Nur für Studierende der MSB: Versuchspersonenstunden",
  // Seit 02.12.2026 (Patrick, nach SONA-Anleitung der MSB): Teilnahmecode statt Screenshot.
  // 04.12.2026 (E-Mail an Patrick): SONA-Code muss wieder in die E-Mail; Hinweis, dass die E-Mail die Teilnahme zeigt und gelöscht wird.
  // {CODE} = Kasten mit Schaltfläche; der Teilnahmecode erscheint erst auf Klick (nur wer Stunden möchte, ruft ihn ab). Der Code entsteht im Browser, wird NICHT in der Datendatei gespeichert
  // und lässt sich mit zusammenfuehren.html auf Echtheit prüfen (Prüfzeichen; ein ausgedachter Code fällt mit 31 zu 32 auf).
  CREDIT_TEXT: [
    "Studierende der Medical School Berlin, die für ihre Teilnahme Versuchspersonenstunden erhalten möchten, schreiben bitte eine E-Mail an die unten angegebene Adresse. Nur so lässt sich bestätigen, dass Sie die Studie bis zum Ende bearbeitet haben.",
    "Die E-Mail muss zwei Angaben enthalten: den folgenden Teilnahmecode und Ihren fünfstelligen SONA-Code. Den SONA-Code finden Sie unter „Benutzerdaten“ in Ihrem SONA-Konto. Ohne ihn können die Versuchspersonenstunden nicht freigeschaltet werden.",
    "{CODE}",
    "Bitte notieren Sie sich den Teilnahmecode oder machen Sie ein Bildschirmfoto dieser Seite, bevor Sie sie schließen.",
    "Der Teilnahmecode wird nicht zusammen mit Ihren Antworten gespeichert. Ihre E-Mail lässt sich deshalb nicht Ihren Antworten zuordnen. Durch die E-Mail erfährt die Studienleitung allerdings, dass Sie teilgenommen haben. Ihre E-Mail wird gelöscht, sobald die Versuchspersonenstunden freigeschaltet sind."
  ],

  // Automatische Verbuchung der Versuchspersonenstunden in SONA (SONA-Infoblatt der MSB, Abschnitt 3.3.4, zweiter Weg).
  // Leer "" = aus; dann gilt nur CREDIT_TEXT oben.
  // Einrichten: 1. In SONA die Studie als „online external study“ anlegen und an die Studienadresse
  //                ?sona_id=%SURVEY_CODE% anhängen.
  //             2. SONA zeigt danach eine „Completion URL (client-side)“. Diese hier eintragen, OHNE das XXX am Ende,
  //                also endend auf "&survey_code=".
  // Wer über SONA kommt, sieht dann auf der Abschlussseite CREDIT_TEXT_SONA und eine Schaltfläche zurück zu SONA.
  // Wer über einen anderen Link kommt, sieht weiter CREDIT_TEXT. Der SONA-Code wird NICHT in der Datendatei gespeichert.
  SONA_COMPLETION_URL: "",
  // VORSCHLAG, von Leni zu bestätigen.
  CREDIT_TEXT_SONA: [
    "Sie haben die Studie über SONA gestartet. Klicken Sie bitte auf die Schaltfläche, damit SONA Ihre Teilnahme verbucht.",
    "SONA erfährt dabei nur, dass Sie teilgenommen haben. Ihre Antworten werden nicht an SONA übertragen."
  ],
  CREDIT_BUTTON_SONA: "Teilnahme in SONA verbuchen",

  // Smartphones und Tablets zulassen (true) oder nur Computer (false).
  ALLOW_MOBILE: true,

  AGE_MIN: 18,
  AGE_MAX: 60,

  // ---- Choice-Delay-Aufgabe ----
  // Belohnungen sind fiktive Geldbeträge in Euro (Stand 19.11.2026, vorher Punkte). Es wird nichts ausgezahlt.
  // Reguläre Durchgänge: jede Kombination aus EARLY_AMOUNTS x LATE_DELAYS_S kommt pro Bedingung einmal vor.
  // Anzahl pro Bedingung = Anzahl EARLY_AMOUNTS x Anzahl LATE_DELAYS_S (hier 5 x 4 = 20).
  // Beispiel für 10 pro Bedingung: EARLY_AMOUNTS: [40, 50, 60, 70, 80] und LATE_DELAYS_S: [5, 15].
  // Anzeige der Wartezeit (Stand 02.12.2026, Vorschlag Professor, Entscheidung Patrick):
  //   "weeks"   = Optionen zeigen Wochen („100 € in 10 Wochen“); gewartet wird im Experiment 1 Sekunde pro Woche.
  //   "seconds" = Optionen zeigen Sekunden („100 € nach 10 Sekunden“), wie bis Version 0.6.8.
  // Die Datendatei speichert immer die Sekunden (Spalten …_wartezeit_s); bei "weeks" ist die Zahl gleich der Wochenzahl.
  DELAY_UNIT: "weeks",

  // Am Ende der Aufgabe einen regulären Durchgang zufällig auswählen und anzeigen (Vorschlag Professor, Entscheidung Patrick 02.12.2026).
  // Die Instruktion kündigt das an: Die Wahl in diesem Durchgang „würde umgesetzt“. Das Geld bleibt fiktiv.
  RANDOM_PICK: true,

  EARLY_DELAY_S: 1,
  EARLY_AMOUNTS: [40, 50, 60, 70, 80], // Euro, frühere Möglichkeit
  LATE_AMOUNT: 100,                    // Euro, spätere Möglichkeit
  LATE_DELAYS_S: [5, 10, 15, 20],

  // Catch Trials ein (true) oder aus (false). Seit 22.11.2026 aus (Patrick): pro Teil nur die 20 regulären Durchgänge.
  // Bei false entfallen die Catch Trials, die Spalten catch_richtig/catch_fehler und die Ausschlussregel dazu.
  USE_CATCH_TRIALS: false,

  // Catch Trials pro Bedingung (Kontrolldurchgänge mit einer klar besseren Option, nicht in den Kennwerten).
  // Wirkt nur mit USE_CATCH_TRIALS: true.
  // "correct" nennt die Option, die klar besser ist. Zeilen löschen = weniger Catch Trials.
  // Wer die Zahl ändert, passt in auswertung/auswertung.R die Regel MAX_CATCH_FEHLER an.
  CATCH_TRIALS: [
    { id: "catch_A1", early: { amount: 100, delay: 1 }, late: { amount: 60, delay: 10 }, correct: "early" },
    { id: "catch_A2", early: { amount: 100, delay: 1 }, late: { amount: 50, delay: 5 }, correct: "early" },
    { id: "catch_B1", early: { amount: 40, delay: 5 }, late: { amount: 100, delay: 5 }, correct: "late" },
    { id: "catch_B2", early: { amount: 60, delay: 10 }, late: { amount: 100, delay: 10 }, correct: "late" },
    { id: "catch_B3", early: { amount: 50, delay: 1 }, late: { amount: 100, delay: 1 }, correct: "late" }
  ],

  // Übungsdurchgänge vor jedem Teil (freie Wahl, nicht ausgewertet).
  PRACTICE_TRIALS: [
    { id: "practice_1", early: { amount: 50, delay: 1 }, late: { amount: 100, delay: 5 } },
    { id: "practice_2", early: { amount: 70, delay: 1 }, late: { amount: 100, delay: 10 } },
    { id: "practice_3", early: { amount: 40, delay: 1 }, late: { amount: 100, delay: 5 } }
  ],

  FEEDBACK_S: 1.5, // Anzeige des erhaltenen Betrags
  ITI_S: 0.5       // Pause zwischen Durchgängen
};
