// Fragebögen. Die Itemtexte sind aus den am 18.11.2026 gelieferten Originaldateien geschnitten, nicht abgetippt.
//
// Format pro Item: { id: "asrs_01", text: "Wortlaut des Items" }
// Die Antwort wird als Zahl gespeichert, beginnend bei 0 für die erste Antwortstufe.
// Umpolung und Skalenbildung passieren im Auswertungsskript (auswertung/schluessel.csv), nicht hier.
//
// wording_verified: false sperrt den Echtbetrieb. Erst auf true setzen, wenn der Wortlaut
// mit dem Originalfragebogen übereinstimmt.
const QUESTIONNAIRES = [
  {
    // ASRS-v1.1 6-Question Screener (ASRS-V1.1 6QS), offizielle deutsche Fassung (6Q_German_final.pdf, NYU/Harvard).
    // © New York University and the President and Fellows of Harvard College; Adler & Kessler. Frei nutzbar mit Quellenangabe,
    // Änderungen außer der elektronischen Umsetzung nicht erlaubt. Seit 02.12.2026 statt der 18-Fragen-Checkliste (Entscheidung Patrick).
    // Wortlaut der deutschen Screener-Fassung, NICHT Teil A der 18-Fragen-Fassung (die beiden Übersetzungen unterscheiden sich).
    // Am 02.12.2026 an der PDF (von Patrick hochgeladen) geprüft: Fragen wörtlich, Antwortstufen Niemals, Selten, Manchmal, Oft, Sehr oft,
    // dunkle Kästchen bei Fragen 1-3 ab Manchmal, bei 4-6 ab Oft, „Mindestens vier (4) Häkchen“.
    // Anleitung: Satz des Formulars ohne „Markieren Sie das Kästchen“ und ohne Abgabe beim Arzt (passt online nicht).
    // Auswertung: Summe 0 bis 24 (asrs_gesamt) und Screening wie im Formular (auswertung.R, ASRS_SCREENING).
    id: "asrs",
    title: "Fragebogen 1",
    wording_verified: true,
    instruction: "Bitte beantworten Sie die nachstehenden Fragen. Wählen Sie jeweils die Antwort, die am besten beschreibt, wie Sie sich in den letzten 6 Monaten gefühlt und sich benommen haben.",
    labels: ["Niemals", "Selten", "Manchmal", "Oft", "Sehr oft"],
    items_per_page: 6,
    items: [
      { id: "asrs_01", text: "Wie oft haben Sie Probleme, die letzten Feinheiten einer Arbeit zum Abschluss zu bringen, nachdem Sie die wesentlichen Punkte erledigt haben?" },
      { id: "asrs_02", text: "Wie oft fällt es Ihnen schwer, Dinge in die Reihe zu bekommen, wenn Sie an einer Aufgabe arbeiten, bei der Organisation gefragt ist?" },
      { id: "asrs_03", text: "Wie oft haben Sie Probleme, sich an Termine oder Verabredungen zu erinnern?" },
      { id: "asrs_04", text: "Wie oft vermeiden Sie oder verzögern Sie, die Aufgabe zu beginnen, wenn Sie vor einer Aufgabe stehen, bei der sehr viel Denkvermögen gefragt ist?" },
      { id: "asrs_05", text: "Wie oft sind Ihre Hände bzw. Füße bei langem Sitzen in Bewegung?" },
      { id: "asrs_06", text: "Wie oft fühlen Sie sich übermäßig aktiv und verspüren den Drang Dinge zu tun, als ob Sie von einem Motor angetrieben würden?" }
    ]
  },
  {
    // UPPS Impulsive Behavior Scale, deutsche Fassung: Schmidt, Gay, d'Acremont & Van der Linden (2008),
    // Swiss Journal of Psychology, 67, 107-112. 45 Items aus dem Originalbogen.
    // Einzige Änderung am Wortlaut: ß statt Schweizer ss an sechs Stellen (Spaß in 15, 21, 44; äußerst in 16; weiß in 17; genießen in 37).
    // Anleitung: Sätze des Originals wörtlich; der Satz zum Ankreuzen der Zahlen 1 bis 4 und der Hinweis
    // auf die Rückseite entfallen, weil die Antwortstufen hier ausgeschrieben sind.
    // Antwortstufen im Original 1 bis 4, gespeichert als 0 bis 3.
    id: "upps",
    title: "Fragebogen 2",
    wording_verified: true,
    instruction: "Nachstehend finden Sie eine Reihe von Beschreibungen, wie Menschen denken und handeln. Bitte geben Sie für jede Beschreibung an, inwiefern sie für Sie zutrifft. Vergewissern Sie sich bitte, dass Sie für jede der nachstehenden Beschreibungen angeben, inwiefern Sie sie für zutreffend oder unzutreffend halten.",
    labels: ["Sehr zutreffend", "Eher zutreffend", "Eher unzutreffend", "Sehr unzutreffend"],
    items_per_page: 6,
    items: [
      { id: "upps_01", text: "Ich habe dem Leben gegenüber eine zurückhaltende und vorsichtige Haltung." },
      { id: "upps_02", text: "Es fällt mir schwer, spontane Handlungsimpulse zu kontrollieren." },
      { id: "upps_03", text: "Ich suche im Allgemeinen nach neuen und aufregenden Erfahrungen und Erlebnissen." },
      { id: "upps_04", text: "Ich führe Dinge im Allgemeinen gerne zu Ende." },
      { id: "upps_05", text: "Mein Denken ist in der Regel sorgfältig und zielgerichtet." },
      { id: "upps_06", text: "Es fällt mir schwer, meinen Begierden zu widerstehen (z.B. nach Essen, Zigaretten)." },
      { id: "upps_07", text: "Ich probiere gerne alles einmal aus." },
      { id: "upps_08", text: "Ich neige dazu, leicht aufzugeben." },
      { id: "upps_09", text: "Ich zähle nicht zu den Menschen, die etwas unüberlegt ausplaudern." },
      { id: "upps_10", text: "Ich werde oft in Situationen verwickelt, aus denen ich später gerne wieder herauskommen würde." },
      { id: "upps_11", text: "Ich mag Sportarten und Spiele, bei denen man die nächste Bewegung oder den nächsten Zug sehr schnell ausführen muss." },
      { id: "upps_12", text: "Unbeendete Aufgaben sind mir sehr unangenehm." },
      { id: "upps_13", text: "Ich lege gerne eine Denkpause ein, bevor ich handle." },
      { id: "upps_14", text: "Wenn ich mich schlecht fühle, tue ich oft Dinge, um mich kurzfristig besser zu fühlen, die ich später aber bereue." },
      { id: "upps_15", text: "Wasserskifahren würde mir Spaß machen." },
      { id: "upps_16", text: "Bin ich erst einmal in eine Tätigkeit vertieft, höre ich nur äußerst ungern wieder damit auf." },
      { id: "upps_17", text: "Solange ich nicht genau weiß, wie ein Projekt anzugehen ist, fange ich nur ungern damit an." },
      { id: "upps_18", text: "Manchmal, wenn ich mich schlecht fühle, kann ich einfach nicht aufhören mit dem, was ich gerade tue, auch wenn es mir dadurch nur noch schlechter geht." },
      { id: "upps_19", text: "Ich gehe ziemlich gerne Risiken ein." },
      { id: "upps_20", text: "Es fällt mir leicht, mich auf etwas zu konzentrieren." },
      { id: "upps_21", text: "Fallschirmspringen würde mir Spaß machen." },
      { id: "upps_22", text: "Was ich einmal angefangen habe, bringe ich auch zu Ende." },
      { id: "upps_23", text: "Ich neige dazu, eine rationale und vernünftige Herangehensweise zu befürworten und zu befolgen." },
      { id: "upps_24", text: "Wenn ich aufgeregt bin, handle ich oft unüberlegt." },
      { id: "upps_25", text: "Ich mag neue und aufregende Erfahrungen und Erlebnisse, selbst wenn sie ein bisschen furchterregend und unkonventionell sind." },
      { id: "upps_26", text: "Ich verstehe es ziemlich gut, mich so zu organisieren, dass Arbeiten rechtzeitig erledigt werden." },
      { id: "upps_27", text: "Entscheidungen fälle ich gewöhnlich nach reiflicher Überlegung." },
      { id: "upps_28", text: "Wenn ich mich abgelehnt fühle, sage ich oft Dinge, die ich später bereue." },
      { id: "upps_29", text: "Ich würde gerne lernen, ein Flugzeug zu pilotieren." },
      { id: "upps_30", text: "Ich bin ein produktiver Mensch, der seine Arbeit immer erledigt." },
      { id: "upps_31", text: "Ich bin eine vorsichtige Person." },
      { id: "upps_32", text: "Es fällt mir schwer, mich daran zu hindern, nach meinen Gefühlen zu handeln." },
      { id: "upps_33", text: "Manchmal tue ich gerne etwas, das ein wenig furchterregend ist." },
      { id: "upps_34", text: "Wenn ich erst einmal mit einem Projekt beginne, so führe ich es fast immer zu Ende." },
      { id: "upps_35", text: "Bevor ich mich in eine neue Situation begebe, bringe ich gerne in Erfahrung, was ich davon zu erwarten habe." },
      { id: "upps_36", text: "Oft mache ich etwas nur noch schlimmer, weil ich unüberlegt handle, wenn ich aufgeregt bin." },
      { id: "upps_37", text: "Ich würde das Erlebnis genießen, sehr schnell auf einer Skipiste hinunterzufahren." },
      { id: "upps_38", text: "Es gibt so viele kleine Dinge zu erledigen, dass ich manchmal einfach alle ignoriere." },
      { id: "upps_39", text: "Gewöhnlich denke ich sorgfältig nach, bevor ich irgendetwas unternehme." },
      { id: "upps_40", text: "Bevor ich eine Entscheidung fälle, wäge ich alle Vor- und Nachteile ab." },
      { id: "upps_41", text: "In der Hitze eines Wortgefechts sage ich oft Dinge, die ich später bereue." },
      { id: "upps_42", text: "Ich würde gerne mit einer Ausrüstung (Sauerstoffflaschen usw.) tauchen gehen." },
      { id: "upps_43", text: "Ich bin immer in der Lage, meine Gefühle unter Kontrolle zu halten." },
      { id: "upps_44", text: "Schnell fahren (z.B. mit dem Auto) würde mir Spaß machen." },
      { id: "upps_45", text: "Manchmal tue ich aus einem Handlungsimpuls heraus Dinge, die ich später bereue." }
    ]
  }
];
