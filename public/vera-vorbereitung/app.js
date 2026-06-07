// app.js -- Elias' VERA Vorbereitung

// ==============================
// QUIZ DATA
// Level 1 = VERA Mindestniveau (10 Fragen)
// Level 2 = VERA mittelschwer  (15 Fragen)
// Level 3 = Ueber VERA-Niveau  (20 Fragen)
// ==============================

var quizData = {

  deutsch: {

    level1: [
      { category: "Rechtschreibung", question: "Welches Wort ist richtig geschrieben?", options: ["Fahrrat", "Fahrrad", "Farrad", "Fahrad"], correct: 1, explanation: "Fahrrad schreibt man mit zwei R: fahr + Rad." },
      { category: "Wortarten", question: "Welches Wort ist ein Nomen (Namenwort)?", options: ["laufen", "schoen", "Hund", "schnell"], correct: 2, explanation: "Nomen schreibt man immer gross. 'Hund' ist ein Nomen." },
      { category: "Satzzeichen", question: "Welches Satzzeichen steht am Ende einer Frage?", options: ["Punkt", "Komma", "Fragezeichen", "Ausrufezeichen"], correct: 2, explanation: "Fragen enden immer mit einem Fragezeichen (?)." },
      { category: "Sprachgebrauch", question: "Was ist das Gegenteil von 'gross'?", options: ["laut", "schnell", "lang", "klein"], correct: 3, explanation: "Das Gegenteil von 'gross' ist 'klein'." },
      { category: "Rechtschreibung", question: "Wie schreibt man das richtig?", options: ["der Apfel", "Der Apffel", "der apfel", "der Appfel"], correct: 0, explanation: "Nomen (Namenwörter) schreibt man gross, also 'der Apfel'." },
      { category: "Silben", question: "Wie viele Silben hat das Wort 'Schule'?", options: ["1", "2", "3", "4"], correct: 1, explanation: "Schu-le hat 2 Silben. Einfach klatschen beim Sprechen!" },
      { category: "Wortarten", question: "Welches Wort ist ein Verb (Tunwort)?", options: ["Baum", "gruen", "rennen", "Schule"], correct: 2, explanation: "Verben beschreiben Handlungen. 'rennen' ist ein Verb." },
      { category: "Satzzeichen", question: "Welches Zeichen steht am Ende dieses Satzes: 'Das ist toll'?", options: ["Komma", "Fragezeichen", "Ausrufezeichen oder Punkt", "Doppelpunkt"], correct: 2, explanation: "Ein Aussagesatz endet mit einem Punkt oder Ausrufezeichen." },
      { category: "Rechtschreibung", question: "Welches Wort ist richtig?", options: ["Sonne", "Sone", "Ssonne", "Sonne"], correct: 0, explanation: "Sonne schreibt man mit Doppel-n: Son-ne." },
      { category: "Sprachgebrauch", question: "Welches Wort passt? Der Hund __ laut.", options: ["bellt", "singt", "schreibt", "liest"], correct: 0, explanation: "Hunde bellen -- 'bellt' passt zu Hund." },
      { category: "Rechtschreibung", question: "Welches Wort ist falsch geschrieben?", options: ["Katze", "Hund", "Vohgel", "Maus"], correct: 2, explanation: "Es heisst 'Vogel', nicht 'Vohgel'. Das h gehoert da nicht hin." },
      { category: "Silben", question: "Wie viele Silben hat 'Mama'?", options: ["1", "2", "3", "4"], correct: 1, explanation: "Ma-ma hat 2 Silben." },
    ],

    level2: [
      { category: "Rechtschreibung", question: "Welches Wort ist richtig geschrieben?", options: ["Schmetterling", "Schmeterling", "Schmetterlink", "Schmetteling"], correct: 0, explanation: "Schmetterling -- mit Doppel-t und am Ende -ling." },
      { category: "Sprachgebrauch", question: "Welcher Satz ist grammatisch richtig?", options: ["Der Hund bellte laut.", "Den Hund bellte laut.", "Dem Hund bellte laut.", "Die Hund bellte laut."], correct: 0, explanation: "'Der Hund' ist der richtige Artikel (Nominativ: Wer bellte?)." },
      { category: "Wortarten", question: "Welches Wort ist ein Adjektiv (Wiewort)?", options: ["Tisch", "springen", "blau", "Freude"], correct: 2, explanation: "Adjektive beschreiben Eigenschaften. 'blau' ist ein Adjektiv." },
      { category: "Rechtschreibung", question: "Welche Schreibweise ist korrekt?", options: ["das Haus", "Das Haus", "daß Haus", "dass Haus"], correct: 0, explanation: "'das Haus' -- 'das' ist hier ein Artikel vor dem Nomen 'Haus'." },
      { category: "Lesen & Verstehen", question: "Was bedeutet das Wort 'fluestern'?", options: ["laut schreien", "sehr leise sprechen", "schnell rennen", "traurig weinen"], correct: 1, explanation: "Fluestern bedeutet, sehr leise zu sprechen." },
      { category: "Silben", question: "Wie viele Silben hat 'Schmetterling'?", options: ["2", "3", "4", "5"], correct: 1, explanation: "Schmet-ter-ling hat 3 Silben." },
      { category: "Wortarten", question: "In welchem Satz steckt ein Pronomen (Fuerwortt)?", options: ["Der Hund schlaeft.", "Das ist schoen.", "Er laeuft schnell.", "Blaue Blumen bluehen."], correct: 2, explanation: "'Er' ist ein Pronomen -- es ersetzt einen Namen." },
      { category: "Sprachgebrauch", question: "Was ist das Gegenteil von 'froehlich'?", options: ["laut", "schnell", "traurig", "muede"], correct: 2, explanation: "Das Gegenteil von 'froehlich' ist 'traurig'." },
      { category: "Rechtschreibung", question: "Welches Wort wird mit 'ck' geschrieben?", options: ["Ba_en (backen)", "Zu_er (Zucker)", "Bri_e (Bruecke)", "Alle drei"], correct: 3, explanation: "Alle drei werden mit 'ck' bzw. 'ck' nach kurzem Vokal geschrieben." },
      { category: "Satzarten", question: "Welcher Satz ist ein Fragesatz?", options: ["Komm sofort her!", "Ich gehe nach Hause.", "Hast du Hunger?", "Das ist schoen."], correct: 2, explanation: "Ein Fragesatz beginnt mit einem Fragewort oder wird mit dem Verb eingeleitet -- hier 'Hast du Hunger?'." },
      { category: "Wortbildung", question: "Was bedeutet das Wort 'Tischdecke'?", options: ["Ein Tisch aus Holz", "Eine Decke fuer den Tisch", "Ein Stuhl am Tisch", "Ein Tuch zum Waschen"], correct: 1, explanation: "Tischdecke = Decke + Tisch -- eine Decke, die auf den Tisch gelegt wird." },
      { category: "Rechtschreibung", question: "Welches Wort ist richtig?", options: ["schreiben", "schreieben", "schreiben", "schreiiben"], correct: 0, explanation: "schreiben schreibt man genau so: s-c-h-r-e-i-b-e-n." },
      { category: "Sprachgebrauch", question: "Welche Antwort passt? 'Wie heisst du?' -- '...'", options: ["Ich heisse Elias.", "Ich bin 9 Jahre.", "Ich gehe zur Schule.", "Ich mag Fussball."], correct: 0, explanation: "Auf die Frage 'Wie heisst du?' antwortet man mit dem Namen." },
      { category: "Lesen & Verstehen", question: "Ein Text berichtet ueber Elefanten. Was beschreibt er am besten?", options: ["Eine Anleitung zum Basteln", "Informationen ueber ein Tier", "Ein Gedicht ueber Natur", "Eine Geschichte zum Einschlafen"], correct: 1, explanation: "Ein Text ueber Elefanten ist ein Sachtext -- er informiert ueber ein Tier." },
      { category: "Wortarten", question: "Finde das Nomen: 'Die kleinen Kinder spielen froelich.'", options: ["kleine", "spielen", "Kinder", "froelich"], correct: 2, explanation: "'Kinder' ist das Nomen im Satz -- erkennbar am grossen Anfangsbuchstaben." },
    ],

    level3: [
      { category: "Sprachgebrauch", question: "Welcher Satz verwendet 'dass' korrekt?", options: ["Ich weiss, dass er kommt.", "Ich weiss das er kommt.", "Ich weiss, das er kommt.", "Ich weiß, daß er kommt."], correct: 0, explanation: "Nach 'weiss' folgt ein Nebensatz mit 'dass' (Konjunktion). Das Komma ist Pflicht." },
      { category: "Wortarten", question: "Was ist in 'Das schlaue Fuchsmaedchen lachte.' das Subjekt?", options: ["schlaue", "Das schlaue Fuchsmaedchen", "lachte", "Fuchsmaedchen"], correct: 1, explanation: "Das Subjekt ist die gesamte Nominalgruppe 'Das schlaue Fuchsmaedchen' -- also wer oder was lachte." },
      { category: "Rechtschreibung", question: "Welche Schreibweise ist richtig?", options: ["Freundschaft", "Freuntschaft", "Freundschafft", "Freundschafft"], correct: 0, explanation: "Freund-schaft -- das d bleibt, weil das Grundwort 'Freund' ist." },
      { category: "Lesen & Verstehen", question: "Was ist ein Inhaltsverzeichnis?", options: ["Ein Bild am Anfang eines Buches", "Eine Liste der Kapitel mit Seitenzahlen", "Das letzte Kapitel eines Buches", "Die Zusammenfassung einer Geschichte"], correct: 1, explanation: "Ein Inhaltsverzeichnis zeigt alle Kapitel und wo man sie findet." },
      { category: "Wortbildung", question: "Welches Wort ist ein zusammengesetztes Nomen (Kompositum)?", options: ["schreiben", "schnell", "Schulranzen", "blau"], correct: 2, explanation: "Schulranzen = Schule + Ranzen -- zwei Woerter zusammengesetzt." },
      { category: "Sprachgebrauch", question: "In welchem Satz stimmt die Zeitform (Vergangenheit)?", options: ["Gestern ich gehe in die Schule.", "Gestern bin ich in die Schule gegangen.", "Gestern ich war gehen in die Schule.", "Gestern ich ging zu Schule."], correct: 1, explanation: "'Bin gegangen' ist das Perfekt -- die korrekte Vergangenheitsform im Deutschen." },
      { category: "Rechtschreibung", question: "Wo fehlt ein Komma?", options: ["Ich gehe zum Bäcker, kaufe Brot und komme zurueck.", "Ich mag Aepfel Birnen und Bananen.", "Sie lachte, tanzte und sang.", "Er lief, stolperte und fiel hin."], correct: 1, explanation: "Bei Aufzahlungen ohne 'und' braucht man Kommas: 'Ich mag Aepfel, Birnen und Bananen.'" },
      { category: "Lesen & Verstehen", question: "Was ist eine Ueberschrift?", options: ["Das Ende einer Geschichte", "Der Name des Autors", "Ein Titel, der den Inhalt ankuendigt", "Eine Frage im Text"], correct: 2, explanation: "Die Ueberschrift steht oben und verrät, worum es im Text geht." },
      { category: "Wortarten", question: "Wie nennt man Woerter wie 'weil', 'dass', 'obwohl'?", options: ["Nomen", "Konjunktionen", "Adjektive", "Pronomen"], correct: 1, explanation: "Diese Woerter verbinden Satze miteinander -- sie heissen Konjunktionen." },
      { category: "Sprachgebrauch", question: "Welche Steigerung ist richtig?", options: ["gut -- gutiger -- am gutigsten", "gut -- besser -- am besten", "gut -- guterer -- am gutersten", "gut -- mehrgut -- am meistgut"], correct: 1, explanation: "Gut hat eine unregelmassige Steigerung: gut -- besser -- am besten." },
      { category: "Rechtschreibung", question: "Welches Wort wird mit 'ie' geschrieben?", options: ["schr_ben (schreiben)", "B_ne (Biene)", "m_de (muede)", "r_fen (rufen)"], correct: 1, explanation: "Biene schreibt man mit ie: B-i-e-n-e. Das ie klingt lang wie ein 'i'." },
      { category: "Lesen & Verstehen", question: "Elias liest: 'Der kleine Drache war sehr traurig, weil er keine Freunde hatte.' Warum war der Drache traurig?", options: ["Weil er kein Feuer speien konnte", "Weil er keine Freunde hatte", "Weil er nicht fliegen konnte", "Weil er Hunger hatte"], correct: 1, explanation: "Im Text steht: 'weil er keine Freunde hatte' -- das ist die Antwort." },
      { category: "Sprachgebrauch", question: "Was bedeutet 'bevor'?", options: ["nachdem etwas passiert ist", "zur gleichen Zeit", "frueher als etwas anderes", "weil etwas passiert"], correct: 2, explanation: "'Bevor' bedeutet: zuerst passiert das eine, dann das andere. Also frueher." },
      { category: "Wortbildung", question: "Was bedeutet die Vorsilbe 'un-'? Beispiel: unschoen, unmoegich", options: ["sehr stark", "das Gegenteil von", "ein bisschen", "besonders gross"], correct: 1, explanation: "Die Vorsilbe 'un-' dreht die Bedeutung um: unschoen = nicht schoen." },
      { category: "Rechtschreibung", question: "Welches Wort ist richtig?", options: ["Freundschaft", "freundschaft", "Freundshaft", "Freunndschaft"], correct: 0, explanation: "Freundschaft gross, mit d und schaft: Freund-schaft." },
      { category: "Sprachgebrauch", question: "Was ist ein Synonym?", options: ["Ein Gegenteil", "Ein Wort mit gleicher Bedeutung", "Ein Oberbegriff", "Ein Nomen"], correct: 1, explanation: "Synonyme sind Woerter mit gleicher Bedeutung. z.B. froh und froelich." },
      { category: "Lesen & Verstehen", question: "Welche Textsorte waere am besten, um jemandem zu erklaeren, wie man einen Drachen baut?", options: ["Gedicht", "Anleitung", "Maerchen", "Brief"], correct: 1, explanation: "Eine Anleitung erklaert Schritt fuer Schritt, wie man etwas macht." },
      { category: "Wortarten", question: "Welche Woerter gehoeren zu den Pronomenen?", options: ["rennen, laufen, springen", "Haus, Schule, Baum", "ich, du, er, sie, es", "gross, klein, schoen"], correct: 2, explanation: "ich, du, er, sie, es sind Personalpronomen -- sie ersetzen Namen oder Nomen." },
      { category: "Rechtschreibung", question: "Gross oder klein? 'Er laeuft _chnell.' (sehr)", options: ["Sehr", "sehr", "Sehhr", "sehr"], correct: 1, explanation: "Adverbien wie 'sehr' schreibt man klein, wenn sie mitten im Satz stehen." },
      { category: "Sprachgebrauch", question: "Welcher Satzteil nennt man 'Praeedikat'?", options: ["Das Nomen im Satz", "Das Verb im Satz", "Das Adjektiv im Satz", "Das Pronomen im Satz"], correct: 1, explanation: "Das Praedikat ist das Verb -- also das Tunwort in einem Satz." },
    ],

  }, // end deutsch

  mathe: {

    level1: [
      { category: "Rechnen", question: "Wie viel ist 23 + 15?", options: ["37", "38", "39", "40"], correct: 1, explanation: "23 + 15: 20 + 10 = 30, 3 + 5 = 8, also 38." },
      { category: "Rechnen", question: "Wie viel ist 45 - 20?", options: ["15", "20", "25", "30"], correct: 2, explanation: "45 - 20 = 25. Man zieht die Zehner ab: 40 - 20 = 20, dann + 5 = 25." },
      { category: "Einmaleins", question: "Wie viel ist 2 x 5?", options: ["7", "8", "10", "12"], correct: 2, explanation: "2 x 5 = 10. Zweimal fuenf Finger = 10 Finger." },
      { category: "Zahlen", question: "Welche Zahl ist am groessten?", options: ["34", "43", "40", "38"], correct: 1, explanation: "43 ist am groessten. Erstmal die Zehner vergleichen: 4 > 4 -- dann die Einer: 3 > 0." },
      { category: "Geometrie", question: "Wie viele Ecken hat ein Dreieck?", options: ["2", "3", "4", "5"], correct: 1, explanation: "Ein Dreieck hat 3 Ecken und 3 Seiten. Deshalb heisst es Drei-eck." },
      { category: "Sachaufgabe", question: "Tom hat 8 Aepfel. Er isst 3. Wie viele hat er noch?", options: ["4", "5", "6", "11"], correct: 1, explanation: "8 - 3 = 5. Tom hat noch 5 Aepfel." },
      { category: "Groessen", question: "Wie viele Minuten hat eine Stunde?", options: ["30", "60", "100", "24"], correct: 1, explanation: "Eine Stunde hat genau 60 Minuten." },
      { category: "Einmaleins", question: "Wie viel ist 5 x 3?", options: ["8", "12", "15", "18"], correct: 2, explanation: "5 x 3 = 15. Fuenf, zehn, fuenfzehn -- fertig!" },
      { category: "Zahlen", question: "Was kommt nach 99?", options: ["100", "90", "999", "101"], correct: 0, explanation: "Nach 99 kommt 100. Das ist die erste dreistellige Zahl." },
      { category: "Rechnen", question: "Wie viel ist 30 + 30?", options: ["33", "60", "66", "303"], correct: 1, explanation: "30 + 30 = 60. Drei Zehner + drei Zehner = sechs Zehner." },
      { category: "Sachaufgabe", question: "Lisa hat 4 Bonbons und bekommt noch 6. Wie viele hat sie jetzt?", options: ["2", "8", "10", "46"], correct: 2, explanation: "4 + 6 = 10. Lisa hat jetzt 10 Bonbons." },
      { category: "Geometrie", question: "Wie viele Seiten hat ein Viereck?", options: ["3", "4", "5", "6"], correct: 1, explanation: "Ein Viereck hat 4 Seiten und 4 Ecken." },
    ],

    level2: [
      { category: "Rechnen", question: "Wie viel ist 47 + 36?", options: ["73", "83", "84", "82"], correct: 1, explanation: "47 + 36 = 83. (40 + 30 = 70, 7 + 6 = 13, 70 + 13 = 83)" },
      { category: "Rechnen", question: "Wie viel ist 92 - 45?", options: ["47", "57", "53", "43"], correct: 0, explanation: "92 - 45 = 47. (92 - 40 = 52, 52 - 5 = 47)" },
      { category: "Einmaleins", question: "Wie viel ist 7 x 8?", options: ["54", "56", "63", "48"], correct: 1, explanation: "7 x 8 = 56. Merkhilfe: 5, 6, 7, 8 -- also 56 = 7 x 8!" },
      { category: "Einmaleins", question: "Wie viel ist 63 : 9?", options: ["6", "8", "7", "9"], correct: 2, explanation: "63 : 9 = 7. (Weil 9 x 7 = 63)" },
      { category: "Sachaufgabe", question: "Lisa hat 24 Aepfel und gibt die Haelfte weg. Wie viele bleiben?", options: ["10", "14", "12", "8"], correct: 2, explanation: "24 : 2 = 12. Die Haelfte von 24 ist 12." },
      { category: "Geometrie", question: "Wie viele Ecken hat ein Rechteck?", options: ["3", "5", "6", "4"], correct: 3, explanation: "Ein Rechteck hat 4 Ecken und 4 Seiten." },
      { category: "Groessen", question: "Wie viele Minuten hat eine halbe Stunde?", options: ["15", "30", "45", "60"], correct: 1, explanation: "Eine Stunde hat 60 Minuten, also eine halbe Stunde = 30 Minuten." },
      { category: "Rechnen", question: "Welche Zahl fehlt? 15 x __ = 60", options: ["3", "4", "5", "6"], correct: 1, explanation: "15 x 4 = 60. (15 + 15 + 15 + 15 = 60)" },
      { category: "Zahlen", question: "Welche Zahl ist am groessten?", options: ["287", "278", "782", "728"], correct: 2, explanation: "782 ist am groessten. Zuerst Hunderterstelle: 7 ist groesser als 2." },
      { category: "Sachaufgabe", question: "Ein Bus faehrt 8:15 ab, kommt 9:45 an. Wie lang dauert die Fahrt?", options: ["1 Std.", "1 Std. 15 Min.", "1 Std. 30 Min.", "2 Std."], correct: 2, explanation: "Von 8:15 bis 9:45 sind es 1 Stunde und 30 Minuten." },
      { category: "Rechnen", question: "Wie viel ist 125 + 75?", options: ["190", "195", "200", "210"], correct: 2, explanation: "125 + 75 = 200. (100 + 75 + 25 = 200)" },
      { category: "Einmaleins", question: "Wie viel ist 9 x 9?", options: ["72", "81", "90", "78"], correct: 1, explanation: "9 x 9 = 81. Ein wichtiges Mal-Ergebnis!" },
      { category: "Groessen", question: "Wie viele cm hat 1 Meter?", options: ["10", "100", "1000", "50"], correct: 1, explanation: "1 Meter = 100 Zentimeter. Merke: centi = Hundert." },
      { category: "Geometrie", question: "Was ist der Umfang eines Quadrats mit Seitenlaenge 5 cm?", options: ["10 cm", "15 cm", "20 cm", "25 cm"], correct: 2, explanation: "Umfang = 4 x Seite = 4 x 5 = 20 cm." },
      { category: "Sachaufgabe", question: "3 Kinder teilen sich 21 Bonbons gleichmaessig. Wie viele bekommt jedes?", options: ["6", "7", "8", "9"], correct: 1, explanation: "21 : 3 = 7. Jedes Kind bekommt 7 Bonbons." },
    ],

    level3: [
      { category: "Rechnen", question: "Wie viel ist 348 + 276?", options: ["614", "624", "624", "634"], correct: 1, explanation: "348 + 276 = 624. (300+200=500, 48+76=124, 500+124=624)" },
      { category: "Rechnen", question: "Wie viel ist 503 - 258?", options: ["245", "255", "265", "244"], correct: 0, explanation: "503 - 258 = 245. (503 - 250 = 253, 253 - 8 = 245)" },
      { category: "Einmaleins", question: "Wie viel ist 12 x 12?", options: ["124", "144", "134", "148"], correct: 1, explanation: "12 x 12 = 144. (10x12=120, 2x12=24, 120+24=144)" },
      { category: "Sachaufgabe", question: "Elias kauft 3 Hefte a 1,50 Euro und ein Lineal fuer 2,20 Euro. Wie viel zahlt er?", options: ["5,70 Euro", "6,70 Euro", "6,20 Euro", "7,20 Euro"], correct: 1, explanation: "3 x 1,50 = 4,50 Euro + 2,20 Euro = 6,70 Euro." },
      { category: "Geometrie", question: "Eine Figur hat 6 Ecken. Wie heisst sie?", options: ["Pentagon", "Hexagon", "Oktagon", "Quadrat"], correct: 1, explanation: "Ein Hexagon (oder Sechseck) hat genau 6 Ecken." },
      { category: "Groessen", question: "Wie viele Sekunden hat eine Minute?", options: ["10", "60", "100", "30"], correct: 1, explanation: "Eine Minute hat 60 Sekunden." },
      { category: "Rechnen", question: "Was ist 1000 - 387?", options: ["613", "623", "603", "617"], correct: 0, explanation: "1000 - 387 = 613. (1000 - 400 = 600, 600 + 13 = 613)" },
      { category: "Sachaufgabe", question: "Ein Buch hat 120 Seiten. Elias liest 15 Seiten pro Tag. Nach wie vielen Tagen ist er fertig?", options: ["6 Tage", "7 Tage", "8 Tage", "10 Tage"], correct: 2, explanation: "120 : 15 = 8 Tage. (15 x 8 = 120)" },
      { category: "Zahlen", question: "Was ist der Wert der 5 in der Zahl 3.524?", options: ["5", "50", "500", "5000"], correct: 2, explanation: "In 3.524 steht die 5 an der Hunderterstelle, also hat sie den Wert 500." },
      { category: "Geometrie", question: "Was ist der Flaecheninhalt eines Rechtecks mit Laenge 8 cm und Breite 5 cm?", options: ["13 cm2", "26 cm2", "40 cm2", "45 cm2"], correct: 2, explanation: "Flaeche = Laenge x Breite = 8 x 5 = 40 cm2." },
      { category: "Rechnen", question: "Wie viel ist 56 x 10?", options: ["506", "56", "560", "5600"], correct: 2, explanation: "56 x 10 = 560. Beim Mal-10 haengt man eine Null ans Ende." },
      { category: "Sachaufgabe", question: "In einem Obstkorb sind 5 Aepfel, 3 Birnen und 7 Mandarinen. Wie viel Obst ist insgesamt im Korb?", options: ["13", "14", "15", "16"], correct: 2, explanation: "5 + 3 + 7 = 15 Stueck Obst insgesamt." },
      { category: "Groessen", question: "Wie viele Gramm hat 1 Kilogramm?", options: ["100 g", "500 g", "1000 g", "10 g"], correct: 2, explanation: "1 Kilogramm = 1000 Gramm. Kilo bedeutet immer 1000." },
      { category: "Einmaleins", question: "Wie viel ist 144 : 12?", options: ["10", "11", "12", "13"], correct: 2, explanation: "144 : 12 = 12. (12 x 12 = 144)" },
      { category: "Zahlen", question: "Welche Zahl liegt genau in der Mitte zwischen 200 und 300?", options: ["240", "250", "260", "280"], correct: 1, explanation: "200 + 300 = 500, 500 : 2 = 250. Die Mitte ist 250." },
      { category: "Rechnen", question: "Wie viel ist 25 x 4?", options: ["90", "95", "100", "105"], correct: 2, explanation: "25 x 4 = 100. (25 + 25 + 25 + 25 = 100)" },
      { category: "Sachaufgabe", question: "Ein Zug faehrt 200 km in 2 Stunden. Wie weit faehrt er in 5 Stunden?", options: ["400 km", "500 km", "600 km", "1000 km"], correct: 1, explanation: "200 : 2 = 100 km pro Stunde. 100 x 5 = 500 km." },
      { category: "Geometrie", question: "Welche Figur hat keine Ecken?", options: ["Dreieck", "Quadrat", "Kreis", "Rechteck"], correct: 2, explanation: "Ein Kreis ist rund -- er hat keine Ecken und keine Seiten." },
      { category: "Groessen", question: "Wie viele Stunden hat ein Tag?", options: ["12", "20", "24", "36"], correct: 2, explanation: "Ein Tag hat 24 Stunden -- 12 Stunden am Tag und 12 Stunden in der Nacht." },
      { category: "Rechnen", question: "Was ist 999 + 1?", options: ["1000", "9991", "10000", "1001"], correct: 0, explanation: "999 + 1 = 1000. Neunhundertneunundneunzig plus eins = tausend!" },
    ],

  } // end mathe

}; // end quizData

// ==============================
// STATE
// ==============================

var currentSubject = null;
var currentLevel = null;
var currentQuestionIndex = 0;
var score = 0;
var answeredCorrectly = 0;
var answeredWrong = 0;
var shuffledQuestions = [];
var answered = false;

var levelConfig = {
  level1: { questions: 10, label: 'Level 1', desc: 'VERA Mindestniveau' },
  level2: { questions: 15, label: 'Level 2', desc: 'VERA Niveau' },
  level3: { questions: 20, label: 'Level 3', desc: 'Ueber VERA Niveau' }
};

// ==============================
// VIEW MANAGEMENT
// ==============================

function showView(view) {
  document.getElementById('home-view').style.display = 'none';
  document.getElementById('level-view').style.display = 'none';
  document.getElementById('quiz-view').style.display = 'none';
  document.getElementById('result-view').style.display = 'none';

  document.getElementById(view + '-view').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==============================
// LEVEL SELECTION
// ==============================

function selectSubject(subject) {
  currentSubject = subject;
  var heading = document.getElementById('level-subject-heading');
  var icon = document.getElementById('level-subject-icon');
  if (subject === 'deutsch') {
    heading.textContent = 'Deutsch -- Level waehlen';
    icon.textContent = 'Deutsch';
    icon.className = 'quiz-subject-badge deutsch';
  } else {
    heading.textContent = 'Mathematik -- Level waehlen';
    icon.textContent = 'Mathematik';
    icon.className = 'quiz-subject-badge mathe';
  }
  showView('level');
}

// ==============================
// QUIZ START
// ==============================

function startQuiz(level) {
  currentLevel = level;
  currentQuestionIndex = 0;
  score = 0;
  answeredCorrectly = 0;
  answeredWrong = 0;
  answered = false;

  var cfg = levelConfig[level];
  var allQ = quizData[currentSubject][level].slice();
  shuffledQuestions = shuffleArray(allQ).slice(0, cfg.questions);

  var badge = document.getElementById('quiz-subject-badge');
  var levelBadge = document.getElementById('quiz-level-badge');
  if (currentSubject === 'deutsch') {
    badge.textContent = 'Deutsch';
    badge.className = 'quiz-subject-badge deutsch';
  } else {
    badge.textContent = 'Mathematik';
    badge.className = 'quiz-subject-badge mathe';
  }
  levelBadge.textContent = cfg.label + ' -- ' + cfg.desc;

  showView('quiz');
  renderQuestion();
}

function restartSameQuiz() {
  startQuiz(currentLevel);
}

// ==============================
// QUESTION RENDERING
// ==============================

function renderQuestion() {
  answered = false;
  var q = shuffledQuestions[currentQuestionIndex];
  var total = shuffledQuestions.length;

  document.getElementById('quiz-counter').textContent = 'Frage ' + (currentQuestionIndex + 1) + ' / ' + total;

  var pct = Math.round((currentQuestionIndex / total) * 100);
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-percent').textContent = pct + '%';
  document.getElementById('progress-text').textContent = currentQuestionIndex + ' von ' + total + ' beantwortet';
  document.querySelector('.progress-bar').setAttribute('aria-valuenow', pct);

  document.getElementById('question-category').textContent = q.category;
  document.getElementById('question-text').textContent = q.question;

  var fb = document.getElementById('feedback-box');
  fb.className = 'feedback-box';
  fb.style.display = 'none';

  var optionsWithIndex = q.options.map(function(opt, i) { return { text: opt, originalIndex: i }; });
  var shuffledOptions = shuffleArray(optionsWithIndex);

  var grid = document.getElementById('answers-grid');
  grid.innerHTML = '';
  shuffledOptions.forEach(function(opt) {
    var btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = opt.text;
    btn.dataset.originalIndex = opt.originalIndex;
    btn.addEventListener('click', function() { selectAnswer(btn, q); });
    grid.appendChild(btn);
  });

  var nextBtn = document.getElementById('next-btn');
  nextBtn.disabled = true;
  nextBtn.innerHTML = currentQuestionIndex === shuffledQuestions.length - 1
    ? 'Ergebnis sehen &#x1F389;'
    : 'Weiter <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';

  var card = document.getElementById('question-card');
  card.classList.remove('fade-in');
  void card.offsetWidth;
  card.classList.add('fade-in');
}

function selectAnswer(clickedBtn, q) {
  if (answered) return;
  answered = true;

  var selectedOriginalIndex = parseInt(clickedBtn.dataset.originalIndex);
  var isCorrect = selectedOriginalIndex === q.correct;

  document.querySelectorAll('.answer-btn').forEach(function(btn) {
    btn.disabled = true;
    var idx = parseInt(btn.dataset.originalIndex);
    if (idx === q.correct) btn.classList.add('correct');
    else if (btn === clickedBtn && !isCorrect) btn.classList.add('wrong');
  });

  var fb = document.getElementById('feedback-box');
  fb.style.display = 'flex';
  if (isCorrect) {
    score++;
    answeredCorrectly++;
    fb.className = 'feedback-box correct-fb show';
    document.getElementById('feedback-icon').textContent = 'Richtig!';
    document.getElementById('feedback-text').textContent = q.explanation;
  } else {
    answeredWrong++;
    fb.className = 'feedback-box wrong-fb show';
    document.getElementById('feedback-icon').textContent = 'Leider falsch.';
    document.getElementById('feedback-text').textContent = q.explanation;
  }

  document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex >= shuffledQuestions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ==============================
// RESULTS -- Elias-personalisiert
// ==============================

function showResults() {
  var total = shuffledQuestions.length;
  var pct = Math.round((score / total) * 100);

  document.getElementById('result-score-num').textContent = score + '/' + total;
  document.getElementById('result-correct').textContent = answeredCorrectly;
  document.getElementById('result-wrong').textContent = answeredWrong;

  var emoji, title, message;
  if (pct === 100) {
    emoji = '\uD83C\uDFC6';
    title = 'Perfekt, Elias!';
    message = 'Wow -- 100%! Du hast alle Fragen richtig beantwortet. Das ist absolut beeindruckend!';
  } else if (pct >= 90) {
    emoji = '\uD83C\uDF1F';
    title = 'Fantastisch, Elias!';
    message = 'Das war super! Fast perfekt -- du weisst schon ganz viel. Noch ein bisschen ueben und du rockst VERA!';
  } else if (pct >= 75) {
    emoji = '\uD83D\uDE04';
    title = 'Sehr gut, Elias!';
    message = 'Das hast du prima gemacht! Mit ein paar weiteren Ubungsrunden bist du vollends VERA-bereit!';
  } else if (pct >= 60) {
    emoji = '\uD83D\uDCAA';
    title = 'Gut gemacht, Elias!';
    message = 'Du machst Fortschritte! Schau dir die Fehler noch einmal an und versuche es nochmal -- du wirst immer besser!';
  } else if (pct >= 40) {
    emoji = '\uD83D\uDCDA';
    title = 'Weiter so, Elias!';
    message = 'Kein Stress -- Ueben macht den Meister! Du hast schon einige Fragen richtig. Versuch es nochmal, das klappt!';
  } else {
    emoji = '\uD83E\uDD14';
    title = 'Noch mehr ueben, Elias!';
    message = 'Das war ein schwieriges Quiz. Schau dir die Erklaerungen nochmal durch und du wirst beim naechsten Versuch viel besser abschneiden!';
  }

  // Level-spezifisches Lob
  if (currentLevel === 'level3' && pct >= 70) {
    message += ' Und das auf Level 3 -- weit ueber VERA-Niveau! Elias, du bist einfach stark!';
  } else if (currentLevel === 'level1' && pct === 100) {
    message += ' Level 1 ist gemeistert -- Zeit fuer Level 2!';
  }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-message').textContent = message;

  // Score-Kreis-Farbe je nach Ergebnis
  var circle = document.getElementById('result-score-circle');
  var scoreNumEl = document.getElementById('result-score-num');
  if (pct >= 75) {
    circle.style.borderColor = 'var(--color-success)';
    scoreNumEl.style.color = 'var(--color-success)';
  } else if (pct >= 50) {
    circle.style.borderColor = 'var(--color-accent)';
    scoreNumEl.style.color = 'var(--color-accent)';
  } else {
    circle.style.borderColor = 'var(--color-primary)';
    scoreNumEl.style.color = 'var(--color-primary)';
  }

  // Level-Badge im Ergebnis anzeigen
  var cfg = levelConfig[currentLevel];
  var subj = currentSubject === 'deutsch' ? 'Deutsch' : 'Mathematik';
  document.getElementById('result-level-info').textContent = subj + ' -- ' + cfg.label;

  document.getElementById('progress-fill').style.width = '100%';
  document.getElementById('progress-percent').textContent = '100%';

  showView('result');
}

// ==============================
// UTILITY
// ==============================

function shuffleArray(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

window.startQuiz = startQuiz;
window.nextQuestion = nextQuestion;
window.showView = showView;
window.restartSameQuiz = restartSameQuiz;
window.selectSubject = selectSubject;
