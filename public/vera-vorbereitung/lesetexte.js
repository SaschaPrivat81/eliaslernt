// =====================================================
// VERA VORBEREITUNG — LESETEXTE
// Vollständige Texte mit gruppierten Fragen
// Format: Text bleibt während der Fragen sichtbar
// =====================================================

var lesetexte = [

  // =====================================================
  // TEXT 1: Der Hund und der Wolf (Fabel nach Aesop)
  // LEVEL: 2 (mittelschwer, Schlussfolgerungen, Moral)
  // =====================================================
  {
    id: 'hund-wolf',
    level: 'level2',
    title: 'Der Hund und der Wolf',
    typ: 'Fabel (nach Aesop)',
    text: `Es war einmal ein Wolf, der sehr hungrig war. Sein Fell lag ihm schon fast an den Knochen, so dünn war er geworden. Eines Tages begegnete er einem Hund, der kräftig und wohlgenährt aussah.

„Wie kommt es, dass du so dick und rund bist?", fragte der Wolf. „Du siehst aus, als hättest du nie Hunger."

„Das ist ganz einfach", antwortete der Hund freundlich. „Ich bewache das Haus meines Herrn, und er gibt mir jeden Tag genug zu fressen."

„Das klingt wunderbar!", rief der Wolf. „Darf ich mitkommen? Ich würde auch so gerne satt sein!"

„Natürlich", sagte der Hund. „Komm einfach mit mir."

Die beiden liefen gemeinsam durch den Wald. Nach einer Weile bemerkte der Wolf etwas Seltsames. Am Hals des Hundes war das Fell abgerieben und kahl.

„Was ist das an deinem Hals?", fragte der Wolf neugierig.

Der Hund antwortete ruhig: „Ach das? Das kommt von der Kette. Nachts werde ich angekettet, damit ich nicht weglaufe."

„Angekettet?!", rief der Wolf erschrocken. Er blieb sofort stehen. „Du meinst, du kannst nicht gehen, wohin du möchtest?"

„Na ja, nicht immer", sagte der Hund. „Aber dafür habe ich immer etwas zu fressen."

Der Wolf schüttelte den Kopf. „Nein, danke", sagte er bestimmt. „Lieber hungere ich in Freiheit, als dass ich satt und angekettet lebe." Damit drehte er sich um und lief zurück in den Wald.`,
    fragen: [
      {
        frage: 'Warum sieht der Wolf am Anfang der Geschichte so dünn aus?',
        options: ['Er ist krank', 'Er hat großen Hunger', 'Er mag kein Fleisch', 'Er hat gerade geschlafen'],
        correct: 1,
        erklaerung: "Im Text steht: Der Wolf war sehr hungrig, sein Fell lag fast an den Knochen."
      },
      {
        frage: 'Was macht der Hund für seinen Herrn?',
        options: ['Er jagt im Wald', 'Er trägt Pakete', 'Er bewacht das Haus', 'Er holt Wasser'],
        correct: 2,
        erklaerung: "Der Hund sagt: „Ich bewache das Haus meines Herrn.\""
      },
      {
        frage: 'Woran erkennt der Wolf, dass der Hund angekettet wird?',
        options: ['Der Hund erzählt es sofort', 'Das Fell am Hals des Hundes ist abgerieben und kahl', 'Der Hund trägt ein Halsband mit Schloss', 'Der Herr des Hundes erklärt es dem Wolf'],
        correct: 1,
        erklaerung: "Der Wolf bemerkt das abgeriebene, kahle Fell am Hals – das kommt von der Kette."
      },
      {
        frage: 'Warum läuft der Wolf am Ende zurück in den Wald?',
        options: ['Er hat Angst vor dem Herrn des Hundes', 'Er will lieber frei sein, auch wenn er hungert', 'Er hat plötzlich keinen Hunger mehr', 'Er findet den Weg zum Haus nicht'],
        correct: 1,
        erklaerung: "Der Wolf sagt: „Lieber hungere ich in Freiheit, als dass ich satt und angekettet lebe.\""
      },
      {
        frage: 'Was ist die Botschaft (Moral) dieser Fabel?',
        options: ['Hunde sind klüger als Wölfe', 'Freiheit ist wichtiger als Wohlstand ohne Freiheit', 'Man sollte immer beim Menschen leben', 'Im Wald ist es gefährlicher als zu Hause'],
        correct: 1,
        erklaerung: "Der Wolf entscheidet sich für Freiheit statt Wohlstand. Die Moral: Freiheit ist wertvoller als ein bequemes, aber unfreies Leben."
      },
      {
        frage: 'Welche Textsorte ist „Der Hund und der Wolf"?',
        options: ['Ein Sachtext über Tiere', 'Eine Anleitung', 'Eine Fabel', 'Ein Gedicht'],
        correct: 2,
        erklaerung: "Eine Fabel ist eine kurze Geschichte mit Tieren, die eine Moral (Lebensweisheit) vermittelt."
      }
    ]
  },

  // =====================================================
  // TEXT 2: Gartentipps für Kinder
  // LEVEL: 1 (direkte Informationen, einfach)
  // =====================================================
  {
    id: 'gartentipps',
    level: 'level1',
    title: 'Gartentipps für Kinder',
    typ: 'Sachtext / Anleitung',
    text: `Tomaten selber züchten – so geht's!

Tomaten sind leckere Früchte, die du ganz einfach selbst züchten kannst. Alles, was du brauchst, sind ein Blumentopf, etwas Erde, Tomatensamen und Wasser.

So pflanzt du deine Tomate:
Zuerst füllst du den Blumentopf mit Erde. Dann drückst du zwei oder drei Tomatensamen etwa einen Zentimeter tief in die Erde. Gieße danach vorsichtig etwas Wasser darüber – nicht zu viel, sonst faulen die Samen!

Pflege deine Pflanze:
Stelle den Topf ans Fenster, denn Tomaten brauchen viel Sonne. Am besten ans Südfenster, dort scheint die Sonne am längsten. Gieße deine Pflanze jeden Tag ein bisschen. Wenn die Pflanze zu groß für den Topf wird, topfe sie in einen größeren Topf um.

Deine erste Ernte:
Nach etwa acht Wochen siehst du erste kleine Früchte. Wenn sie schön rot sind, kannst du sie ernten. Frische Tomaten aus dem eigenen Topf schmecken viel besser als die aus dem Supermarkt!

Viel Spaß beim Gärtnern!`,
    fragen: [
      {
        frage: 'Was brauchst du laut dem Text, um Tomaten zu züchten?',
        options: ['Schaufel, Garten, Dünger und Regen', 'Blumentopf, Erde, Tomatensamen und Wasser', 'Gießkanne, Garten, Sonne und Dünger', 'Topf, Sand, Samen und Milch'],
        correct: 1,
        erklaerung: "Der Text nennt: Blumentopf, Erde, Tomatensamen und Wasser."
      },
      {
        frage: 'Wie tief soll man die Samen in die Erde drücken?',
        options: ['Fünf Zentimeter tief', 'Nur obendrauf legen', 'Etwa einen Zentimeter tief', 'So tief wie möglich'],
        correct: 2,
        erklaerung: "Im Text steht: „etwa einen Zentimeter tief in die Erde\"."
      },
      {
        frage: 'Warum soll man den Topf ans Südfenster stellen?',
        options: ['Weil es dort kühler ist', 'Weil dort die Sonne am längsten scheint', 'Weil Tomaten kein Licht mögen', 'Weil der Topf dort nicht umfallen kann'],
        correct: 1,
        erklaerung: "Der Text erklärt: Am Südfenster scheint die Sonne am längsten – Tomaten brauchen viel Sonne."
      },
      {
        frage: 'Was soll man tun, wenn die Pflanze zu groß für den Topf wird?',
        options: ['Die Pflanze schneiden', 'Weniger gießen', 'In einen größeren Topf umtopfen', 'Die Pflanze wegwerfen'],
        correct: 2,
        erklaerung: "Der Text sagt: „topfe sie in einen größeren Topf um\"."
      },
      {
        frage: 'Wann kann man die Tomaten ernten?',
        options: ['Wenn sie noch grün sind', 'Nach ungefähr acht Wochen, wenn sie rot sind', 'Schon nach einer Woche', 'Nur im Winter'],
        correct: 1,
        erklaerung: "Im Text steht: „Nach etwa acht Wochen ... Wenn sie schön rot sind, kannst du sie ernten.\""
      },
      {
        frage: 'Um welche Art von Text handelt es sich bei „Gartentipps für Kinder"?',
        options: ['Ein Märchen', 'Ein Gedicht', 'Eine Anleitung / ein Sachtext', 'Eine Fabel mit Tieren'],
        correct: 2,
        erklaerung: "Der Text erklärt Schritt für Schritt, wie man etwas macht – das ist eine Anleitung, also ein Sachtext."
      }
    ]
  },

  // =====================================================
  // TEXT 3: Herr Mignon, der Pechvogel
  // LEVEL: 2 (Erzähltext, Schlussfolgerungen)
  // =====================================================
  {
    id: 'herr-mignon',
    level: 'level2',
    title: 'Herr Mignon, der Pechvogel',
    typ: 'Erzähltext / Geschichte',
    text: `Herr Mignon hatte wirklich kein Glück. An diesem Dienstagmorgen wollte er pünktlich zur Arbeit kommen – doch schon beim Aufstehen begann das Unglück.

Als er in die Küche kam, um Kaffee zu kochen, stellte er fest: die Kaffeemaschine war kaputt. „Na gut", seufzte er und trank stattdessen ein Glas Wasser.

Dann wollte er mit dem Auto zur Arbeit fahren. Er stieg ein, drehte den Zündschlüssel – aber der Motor sprang nicht an. Die Batterie war leer. „Dann nehme ich eben das Fahrrad", sagte Herr Mignon und versuchte, positiv zu bleiben.

Er holte sein Fahrrad aus dem Keller und fuhr los. Doch nach drei Minuten fuhr er durch eine große Pfütze und wurde von Kopf bis Fuß nass. Ausgerechnet in seinem neuen Anzug!

An der nächsten Kreuzung bemerkte er, dass er seine Aktentasche zu Hause vergessen hatte. Er musste umkehren. Als er schließlich mit nasser Kleidung und Aktentasche wieder aufbrach, fing es auch noch an zu regnen.

In der Arbeit angekommen – eine Stunde zu spät – lächelte sein Chef ihn an und sagte: „Herr Mignon, heute ist doch Feiertag! Sie müssen gar nicht arbeiten."

Herr Mignon schaute ihn an, holte tief Luft – und lachte dann herzhaft los.`,
    fragen: [
      {
        frage: 'Warum konnte Herr Mignon keinen Kaffee kochen?',
        options: ['Er hatte keinen Kaffee mehr', 'Die Kaffeemaschine war kaputt', 'Er hatte keine Zeit', 'Er mochte keinen Kaffee'],
        correct: 1,
        erklaerung: "Im Text steht: „die Kaffeemaschine war kaputt\"."
      },
      {
        frage: 'Warum nahm Herr Mignon das Fahrrad und nicht das Auto?',
        options: ['Er wollte Sport machen', 'Das Auto hatte einen platten Reifen', 'Die Batterie des Autos war leer', 'Das Auto war in der Werkstatt'],
        correct: 2,
        erklaerung: "Der Text sagt: „der Motor sprang nicht an. Die Batterie war leer.\""
      },
      {
        frage: 'Was sind die zwei Missgeschicke auf dem Fahrradweg?',
        options: ['Er fiel vom Rad und verlor seinen Hut', 'Er fuhr durch eine Pfütze und vergaß die Aktentasche', 'Er hatte einen Platten und verlor den Schlüssel', 'Es regnete und er kam nicht weiter'],
        correct: 1,
        erklaerung: "Er fuhr durch eine Pfütze (wurde nass) und vergaß die Aktentasche – zwei Missgeschicke hintereinander."
      },
      {
        frage: 'Was erfährt Herr Mignon, als er endlich in der Arbeit ankommt?',
        options: ['Dass er gefeuert wird', 'Dass heute ein Feiertag ist und er gar nicht arbeiten muss', 'Dass eine wichtige Besprechung stattfindet', 'Dass sein Chef auch zu spät ist'],
        correct: 1,
        erklaerung: "Sein Chef sagt: „Heute ist doch Feiertag! Sie müssen gar nicht arbeiten.\""
      },
      {
        frage: 'Wie reagiert Herr Mignon am Ende der Geschichte?',
        options: ['Er wird wütend', 'Er weint', 'Er lacht herzhaft', 'Er geht sofort wieder nach Hause'],
        correct: 2,
        erklaerung: "Im Text steht: „Herr Mignon ... lachte dann herzhaft los.\""
      },
      {
        frage: 'Warum heißt Herr Mignon „der Pechvogel"?',
        options: ['Er hat ein Haustier, einen Vogel', 'Er sammelt Pech', 'Ihm passieren ständig unglückliche Dinge', 'Er wohnt neben einem Wald'],
        correct: 2,
        erklaerung: "Ein „Pechvogel\" ist jemand, dem ständig etwas Schlimmes oder Pechliches passiert – genau wie Herrn Mignon."
      },
      {
        frage: 'Was sagt Herrn Mignons Reaktion am Ende über seinen Charakter?',
        options: ['Er ist unfreundlich', 'Er kann über sich selbst lachen und gibt nicht auf', 'Er ist gleichgültig', 'Er ist sehr ordentlich'],
        correct: 1,
        erklaerung: "Statt zu verzweifeln lacht er – das zeigt: Er hat Humor und lässt sich nicht unterkriegen."
      }
    ]
  },

  // =====================================================
  // TEXT 4: Ferienwoche (Programm-Flyer)
  // LEVEL: 1 (direkte Informationen aus Gebrauchstext)
  // =====================================================
  {
    id: 'ferienwoche',
    level: 'level1',
    title: 'Ferienwoche im Naturpark',
    typ: 'Gebrauchstext / Programm',
    text: `Ferienwoche im Naturpark Teutoburger Wald
Für Kinder von 8 bis 12 Jahren

Wann: Montag, 21. Juli bis Freitag, 25. Juli
Treffpunkt: Jeden Morgen um 9:00 Uhr vor dem Rathaus
Anmeldung: Bis 10. Juli bei Frau Müller, Telefon: 0251-98765

Das Programm:

Montag: Wanderung durch den Wald (ca. 5 km). Wir lernen Bäume und Tiere kennen. Bitte festes Schuhwerk mitbringen!

Dienstag: Basteln am Waldsee. Wir bauen Flöße aus Naturmaterialien und testen sie auf dem Wasser. Alte Kleidung empfohlen.

Mittwoch: Ausflug in den Tierpark Olderdissen. Wir fahren mit dem Bus. Abfahrt 9:30 Uhr, Rückkehr ca. 17:00 Uhr.

Donnerstag: Lagerfeuer und Nachtwanderung. Taschenlampen und warme Kleidung nicht vergessen!

Freitag: Großes Abschlussfest mit Vorführungen. Eltern sind herzlich eingeladen! Alle Teilnehmer bekommen eine Urkunde.

Kosten: 25 Euro pro Kind (inklusive Bus und Eintritte)
Mittagessen: Wird jeden Tag mitgebracht oder kann vor Ort gekauft werden.`,
    fragen: [
      {
        frage: 'Für welche Kinder ist die Ferienwoche gedacht?',
        options: ['Für alle Kinder ab 5 Jahren', 'Für Kinder von 8 bis 12 Jahren', 'Nur für Schulkinder aus Münster', 'Für Kinder von 6 bis 10 Jahren'],
        correct: 1,
        erklaerung: "Im Flyer steht: „Für Kinder von 8 bis 12 Jahren\"."
      },
      {
        frage: 'Bis wann muss man sich anmelden?',
        options: ['Bis 21. Juli', 'Bis 25. Juli', 'Bis 10. Juli', 'Bis 1. August'],
        correct: 2,
        erklaerung: "Der Flyer sagt: „Anmeldung: Bis 10. Juli bei Frau Müller\"."
      },
      {
        frage: 'Was passiert am Dienstag?',
        options: ['Wanderung durch den Wald', 'Ausflug in den Tierpark', 'Lagerfeuer und Nachtwanderung', 'Basteln am Waldsee'],
        correct: 3,
        erklaerung: "Dienstag: „Basteln am Waldsee. Wir bauen Flöße aus Naturmaterialien.\""
      },
      {
        frage: 'Was sollte man für die Donnerstagsnacht-Wanderung mitbringen?',
        options: ['Festes Schuhwerk und eine Jacke', 'Taschenlampe und warme Kleidung', 'Alte Kleidung und Gummistiefel', 'Essen und Trinken'],
        correct: 1,
        erklaerung: "Der Text sagt: „Taschenlampen und warme Kleidung nicht vergessen!\""
      },
      {
        frage: 'Was bekommen alle Kinder am Ende der Ferienwoche?',
        options: ['Ein Geschenk vom Naturpark', 'Eine Medaille', 'Eine Urkunde', 'Ein T-Shirt'],
        correct: 2,
        erklaerung: "Im Text steht: „Alle Teilnehmer bekommen eine Urkunde.\""
      },
      {
        frage: 'Wie viel kostet die Ferienwoche pro Kind?',
        options: ['10 Euro', '20 Euro', '25 Euro', '30 Euro'],
        correct: 2,
        erklaerung: "Im Flyer steht: „25 Euro pro Kind (inklusive Bus und Eintritte)\"."
      }
    ]
  },

  // =====================================================
  // TEXT 5: Fußball einmal anders
  // LEVEL: 2 (Informationen entnehmen + schlussfolgern)
  // =====================================================
  {
    id: 'fussball-anders',
    level: 'level2',
    title: 'Fußball einmal anders',
    typ: 'Sachtext / Spielbeschreibung',
    text: `Kopfball-Fußball – das verrückteste Fußballspiel der Welt

Stell dir vor: Fußball spielen – aber ohne die Füße zu benutzen! Das klingt verrückt, ist aber wirklich möglich. Das Spiel heißt Kopfball-Fußball und macht riesigen Spaß.

Wie funktioniert es?
Beim Kopfball-Fußball darf man den Ball nur mit dem Kopf spielen. Die Hände müssen hinter dem Rücken verschränkt bleiben. Wer den Ball mit den Händen oder Füßen berührt, hat eine Regel gebrochen.

Das Spielfeld:
Jede Mannschaft hat fünf Spieler. Das Spielfeld ist klein: zehn Meter lang und sechs Meter breit. Es gibt zwei Tore, die etwa einen Meter hoch sind. Gespielt wird zweimal fünf Minuten.

Wozu ist das gut?
Kopfball-Fußball wurde erfunden, damit Kinder auch drinnen – zum Beispiel im Wohnzimmer oder in der Turnhalle – Fußball spielen können, ohne etwas kaputtzumachen. Durch die kleinen Tore und das langsame Kopfspiel geht nichts zu Bruch.

Regeln auf einen Blick:
– Nur mit dem Kopf spielen
– Hände hinter dem Rücken
– Kein Rempeln oder Schubsen
– Bei Regelverstoß: Freistoß für die andere Mannschaft

Probiert es einfach aus – ihr werdet staunen, wie schwierig und lustig das gleichzeitig ist!`,
    fragen: [
      {
        frage: 'Was ist beim Kopfball-Fußball die wichtigste Regel?',
        options: ['Man darf nur mit den Füßen spielen', 'Man darf nur mit dem Kopf spielen', 'Man darf nur mit einer Hand spielen', 'Man muss immer sitzen'],
        correct: 1,
        erklaerung: "Die wichtigste Regel: „Beim Kopfball-Fußball darf man den Ball nur mit dem Kopf spielen.\""
      },
      {
        frage: 'Wie viele Spieler hat jede Mannschaft?',
        options: ['Drei', 'Vier', 'Fünf', 'Sechs'],
        correct: 2,
        erklaerung: "Im Text steht: „Jede Mannschaft hat fünf Spieler.\""
      },
      {
        frage: 'Wie viele Spieler sind insgesamt auf dem Feld, wenn zwei Mannschaften spielen?',
        options: ['5', '8', '10', '12'],
        correct: 2,
        erklaerung: "5 Spieler × 2 Mannschaften = 10 Spieler insgesamt."
      },
      {
        frage: 'Warum wurde Kopfball-Fußball erfunden?',
        options: ['Weil Kopfspielen gesünder ist als Fußspielen', 'Damit Kinder auch drinnen spielen können, ohne etwas kaputtzumachen', 'Weil Füße beim Fußball verboten sind', 'Damit das Spiel schwieriger wird'],
        correct: 1,
        erklaerung: "Im Text: „damit Kinder auch drinnen Fußball spielen können, ohne etwas kaputtzumachen\"."
      },
      {
        frage: 'Was passiert, wenn ein Spieler den Ball mit der Hand berührt?',
        options: ['Er wird ausgewechselt', 'Das Spiel wird abgebrochen', 'Die andere Mannschaft bekommt einen Freistoß', 'Er bekommt eine Gelbe Karte'],
        correct: 2,
        erklaerung: "Bei Regelverstoß: „Freistoß für die andere Mannschaft\"."
      },
      {
        frage: 'Was will der Autor mit dem letzten Satz „Probiert es einfach aus!" erreichen?',
        options: ['Er will die Leser warnen', 'Er will die Leser zum Mitmachen motivieren', 'Er will das Spiel verbieten', 'Er will die Regeln nochmal erklären'],
        correct: 1,
        erklaerung: "„Probiert es aus!\" ist eine direkte Aufforderung, die die Leser zum Ausprobieren motivieren soll."
      }
    ]
  },

  // =====================================================
  // TEXT 6: Tag der offenen Tür bei der Polizei
  // LEVEL: 1 (Gebrauchstext, direkte Informationen)
  // =====================================================
  {
    id: 'polizei-tag',
    level: 'level1',
    title: 'Tag der offenen Tür bei der Polizei',
    typ: 'Gebrauchstext / Einladung',
    text: `Polizeipräsidium Münster lädt ein:

Tag der offenen Tür

Wann: Samstag, 14. September
Uhrzeit: 10:00 bis 17:00 Uhr
Wo: Polizeipräsidium Münster, Friedrich-Ebert-Straße 5
Eintritt: Kostenlos für alle

Das erwartet euch:

Für Kinder:
• Führungen durch die Polizeiwache
• Ein echtes Polizeiauto zum Anschauen und Fotografieren
• Fingerabdrücke nehmen – wie ein echter Detektiv!
• Verkehrssicherheitsparcours mit dem Fahrrad

Für alle:
• 13:00 Uhr: Vorführung des Polizeihundes Bruno
• 14:30 Uhr: Vortrag von Polizeichef Herrn Becker über den Polizeiberuf
• 15:30 Uhr: Fragen und Antworten mit Polizistinnen und Polizisten

Essen und Trinken:
Ab 11:00 Uhr gibt es Würstchen, Kuchen und Getränke am Imbissstand.

Parken:
Kostenlose Parkplätze sind auf dem Gelände vorhanden.

Wir freuen uns auf euren Besuch!`,
    fragen: [
      {
        frage: 'An welchem Tag findet der Tag der offenen Tür statt?',
        options: ['Freitag, 13. September', 'Samstag, 14. September', 'Sonntag, 15. September', 'Montag, 16. September'],
        correct: 1,
        erklaerung: "Im Flyer steht: „Samstag, 14. September\"."
      },
      {
        frage: 'Wie viel kostet der Eintritt?',
        options: ['2 Euro pro Person', '5 Euro für Erwachsene', 'Kostenlos für alle', '1 Euro für Kinder'],
        correct: 2,
        erklaerung: "Im Text steht: „Eintritt: Kostenlos für alle\"."
      },
      {
        frage: 'Was können Kinder bei der Veranstaltung tun?',
        options: ['Ein Polizeiauto selbst fahren', 'Fingerabdrücke nehmen wie ein Detektiv', 'An einem Verhör teilnehmen', 'Einen Hund kaufen'],
        correct: 1,
        erklaerung: "Laut Flyer: „Fingerabdrücke nehmen – wie ein echter Detektiv!\" ist eine der Aktivitäten für Kinder."
      },
      {
        frage: 'Was findet um 13:00 Uhr statt?',
        options: ['Vortrag von Polizeichef Herrn Becker', 'Fragen und Antworten mit Polizisten', 'Vorführung des Polizeihundes Bruno', 'Eröffnung der Veranstaltung'],
        correct: 2,
        erklaerung: "Um 13:00 Uhr: „Vorführung des Polizeihundes Bruno\"."
      },
      {
        frage: 'Was passiert nach der Vorführung des Polizeihundes zuerst?',
        options: ['Fragen und Antworten mit Polizisten', 'Vortrag von Polizeichef Herrn Becker', 'Führung durch die Wache', 'Würstchen essen'],
        correct: 1,
        erklaerung: "13:00 Uhr = Polizeihund, 14:30 Uhr = Vortrag Polizeichef. Der Vortrag kommt also direkt danach."
      },
      {
        frage: 'Wofür ist diese Art von Text gemacht?',
        options: ['Um eine Geschichte zu erzählen', 'Um eine Lebensweisheit zu vermitteln', 'Um Menschen über eine Veranstaltung zu informieren', 'Um zu erklären, wie die Polizei funktioniert'],
        correct: 2,
        erklaerung: "Ein Einladungsflyer ist ein Gebrauchstext – er soll Menschen über eine Veranstaltung informieren."
      }
    ]
  },

  // =====================================================
  // TEXT 7: Das Eichhörnchen (Sachtext, selbst erstellt im VERA-Stil)
  // LEVEL: 3 (anspruchsvoll, mehrschichtig)
  // =====================================================
  {
    id: 'eichhoernchen',
    level: 'level3',
    title: 'Das Eichhörnchen',
    typ: 'Sachtext / Tierbeschreibung',
    text: `Das Eichhörnchen – ein Meister des Überlebens

Das Eichhörnchen gehört zu den bekanntesten Tieren in deutschen Wäldern und Parks. Mit seinem roten oder grauen Fell, den großen Augen und dem buschigen Schwanz ist es leicht zu erkennen. Doch das Eichhörnchen ist nicht nur hübsch anzusehen – es ist auch ein erstaunliches Tier.

Nahrung und Vorräte
Eichhörnchen fressen vor allem Nüsse, Samen, Pilze und Beeren. Im Herbst sind sie besonders fleißig: Sie vergraben Vorräte im Boden, um im Winter etwas zu fressen zu haben. Ein einziges Eichhörnchen kann bis zu mehrere tausend Verstecke anlegen! Doch es erinnert sich nicht immer an alle Verstecke. Vergessene Nüsse keimen dann im Frühling aus – so pflanzt das Eichhörnchen ohne es zu wissen neue Bäume.

Leben im Baum
Eichhörnchen leben in Nestern, die sie hoch oben in Bäumen bauen. Das Nest heißt Kobel. Es ist aus Zweigen gebaut und innen mit Moos und Blättern gepolstert – so bleibt es warm. Im Kobel bringen die Eichhörnchen auch ihre Jungen zur Welt. Ein Wurf hat meist zwei bis vier Jungtiere.

Feinde und Schutz
Der größte Feind des Eichhörnchens ist der Marder, der in die Kobel einbricht. Auch Greifvögel wie der Habicht sind gefährlich. Zum Schutz ist das Eichhörnchen sehr wendig und kann blitzschnell von Ast zu Ast springen. Sein buschiger Schwanz hilft ihm beim Balancieren.

Eichhörnchen halten keinen echten Winterschlaf – sie werden nur etwas träger und schlafen mehr. An wärmeren Wintertagen sind sie aber wieder aktiv.`,
    fragen: [
      {
        frage: 'Warum ist das Eichhörnchen besonders im Herbst fleißig?',
        options: ['Weil es dann am liebsten spielt', 'Weil es Vorräte für den Winter vergräbt', 'Weil es im Herbst seine Jungen bekommt', 'Weil es im Herbst am meisten frisst'],
        correct: 1,
        erklaerung: "Im Text steht: „Im Herbst sind sie besonders fleißig: Sie vergraben Vorräte im Boden, um im Winter etwas zu fressen zu haben.\""
      },
      {
        frage: 'Wie hilft das Eichhörnchen – ohne es zu wissen – dem Wald?',
        options: ['Es frisst schädliche Insekten', 'Es vergrabene, vergessene Nüsse keimen aus und werden neue Bäume', 'Es baut Nester für andere Tiere', 'Es warnt andere Tiere vor Feinden'],
        correct: 1,
        erklaerung: "Der Text erklärt: Vergessene Nüsse keimen im Frühling aus – so pflanzt das Eichhörnchen neue Bäume."
      },
      {
        frage: 'Wie heißt das Nest des Eichhörnchens?',
        options: ['Höhle', 'Bau', 'Kobel', 'Horst'],
        correct: 2,
        erklaerung: "Im Text steht: „Das Nest heißt Kobel.\""
      },
      {
        frage: 'Was ist der größte Feind des Eichhörnchens laut dem Text?',
        options: ['Der Fuchs', 'Der Habicht', 'Der Marder', 'Die Katze'],
        correct: 2,
        erklaerung: "Im Text: „Der größte Feind des Eichhörnchens ist der Marder, der in die Kobel einbricht.\""
      },
      {
        frage: 'Hält das Eichhörnchen Winterschlaf?',
        options: ['Ja, es schläft den ganzen Winter durch', 'Nein, es ist im Winter genauso aktiv wie im Sommer', 'Nein, es schläft mehr und ist träger, ist aber an warmen Tagen aktiv', 'Ja, aber nur im Januar'],
        correct: 2,
        erklaerung: "Der Text sagt: „Eichhörnchen halten keinen echten Winterschlaf – sie werden nur etwas träger.\""
      },
      {
        frage: 'Wofür nutzt das Eichhörnchen seinen buschigen Schwanz?',
        options: ['Um damit zu schwimmen', 'Um seine Jungen warm zu halten', 'Um sich beim Springen zu balancieren', 'Um Feinde zu erschrecken'],
        correct: 2,
        erklaerung: "Im Text: „Sein buschiger Schwanz hilft ihm beim Balancieren.\""
      },
      {
        frage: 'Was lässt sich über das Eichhörnchen schlussfolgern, wenn es sich nicht an alle Verstecke erinnert?',
        options: ['Das Eichhörnchen ist nicht sehr intelligent', 'Die vergessenen Verstecke haben keinen Nutzen', 'Die Vergesslichkeit hat einen unbeabsichtigten positiven Effekt für den Wald', 'Das Eichhörnchen verhungert deshalb im Winter'],
        correct: 2,
        erklaerung: "Die vergessenen Nüsse keimen aus und werden zu Bäumen – die Vergesslichkeit hilft dem Wald, auch wenn das Eichhörnchen das nicht absichtlich tut."
      },
      {
        frage: 'Welche Überschrift würde zu diesem Text passen?',
        options: ['Wie man Eichhörnchen füttert', 'Das Eichhörnchen – Leben, Nahrung und Überleben', 'Warum Eichhörnchen gefährlich sind', 'Eichhörnchen als Haustier'],
        correct: 1,
        erklaerung: "Der Text behandelt Nahrung, Leben im Baum, Feinde und Winter – also Leben, Nahrung und Überleben."
      }
    ]
  },

  // =====================================================
  // TEXT 8: Die Biene (Sachtext, VERA-Stil)
  // LEVEL: 3 (anspruchsvoll)
  // =====================================================
  {
    id: 'biene',
    level: 'level3',
    title: 'Die Honigbiene',
    typ: 'Sachtext / Tierbeschreibung',
    text: `Die Honigbiene – fleißiger als du denkst

Wenn du im Sommer an Blumen schnupperst, bist du bestimmt schon einer Biene begegnet. Bienen sind kleine Insekten, aber ihre Bedeutung für die Natur ist riesengroß.

Ein Bienenstaat
Bienen leben in einem Staat zusammen. In einem Bienenstock leben bis zu 50.000 Bienen. An der Spitze steht die Königin – sie ist die einzige Biene im Staat, die Eier legt. Alle anderen Bienen sind Arbeiterinnen. Ihre Aufgabe ist es, Nektar zu sammeln, Honig herzustellen, das Nest zu bauen und die Jungen zu pflegen.

Wie entsteht Honig?
Bienen fliegen von Blüte zu Blüte und saugen Nektar ein. Den Nektar tragen sie in einem besonderen Magen, dem Honigmagen, zurück zum Stock. Dort geben sie ihn an andere Bienen weiter, die ihn weiterverarbeiten. Nach mehreren Tagen ist aus dem Nektar Honig geworden. Dann wird er in Waben eingelagert und mit Wachs versiegelt.

Eine Biene fliegt in ihrem Leben etwa 140.000 Kilometer – das entspricht fast viermal um die Erde. Dennoch produziert sie in ihrem ganzen Leben nur etwa einen Teelöffel Honig. Ein Glas Honig braucht also die Arbeit von hunderten Bienen.

Bienen und Pflanzen
Beim Sammeln von Nektar nehmen die Bienen Blütenstaub (Pollen) auf. Diesen tragen sie von Blüte zu Blüte. So bestäuben sie die Pflanzen – ohne Bestäubung können viele Pflanzen keine Früchte bilden. Ohne Bienen gäbe es also viel weniger Obst und Gemüse auf der Welt.`,
    fragen: [
      {
        frage: 'Wie viele Bienen können in einem Bienenstock leben?',
        options: ['Bis zu 500', 'Bis zu 5.000', 'Bis zu 50.000', 'Bis zu 500.000'],
        correct: 2,
        erklaerung: "Im Text steht: „In einem Bienenstock leben bis zu 50.000 Bienen.\""
      },
      {
        frage: 'Was ist die besondere Aufgabe der Königin?',
        options: ['Nektar sammeln', 'Honig herstellen', 'Eier legen', 'Das Nest bewachen'],
        correct: 2,
        erklaerung: "Im Text: „sie ist die einzige Biene im Staat, die Eier legt.\""
      },
      {
        frage: 'Wie transportieren Bienen den Nektar zurück zum Stock?',
        options: ['In einer Tasche am Bein', 'In einem besonderen Magen, dem Honigmagen', 'Im Mund, den sie fest zuhalten', 'In einer Wabe, die sie tragen'],
        correct: 1,
        erklaerung: "Im Text: „Den Nektar tragen sie in einem besonderen Magen, dem Honigmagen, zurück zum Stock.\""
      },
      {
        frage: 'Wie viel Honig produziert eine einzige Biene in ihrem ganzen Leben?',
        options: ['Ein ganzes Glas', 'Etwa einen Esslöffel', 'Etwa einen Teelöffel', 'Gar keinen – das machen nur Königinnen'],
        correct: 2,
        erklaerung: "Im Text: „produziert sie in ihrem ganzen Leben nur etwa einen Teelöffel Honig.\""
      },
      {
        frage: 'Warum sind Bienen für Pflanzen so wichtig?',
        options: ['Sie gießen die Pflanzen', 'Sie tragen Blütenstaub von Blüte zu Blüte und bestäuben so die Pflanzen', 'Sie schützen die Pflanzen vor Feinden', 'Sie produzieren Dünger für die Pflanzen'],
        correct: 1,
        erklaerung: "Bienen nehmen Pollen auf und tragen ihn von Blüte zu Blüte – das nennt man Bestäubung."
      },
      {
        frage: 'Was würde laut dem Text ohne Bienen passieren?',
        options: ['Es gäbe keinen Honig mehr', 'Viele Pflanzen könnten keine Früchte bilden – weniger Obst und Gemüse', 'Die Bäume würden absterben', 'Es würde keine Insekten mehr geben'],
        correct: 1,
        erklaerung: "Im Text: „Ohne Bienen gäbe es also viel weniger Obst und Gemüse auf der Welt.\""
      },
      {
        frage: 'Was bedeutet es, dass eine Biene 140.000 km fliegt, aber nur einen Teelöffel Honig produziert?',
        options: ['Bienen sind langsam und wenig effektiv', 'Honig herzustellen ist unglaublich viel Arbeit', 'Bienen sollten weniger fliegen', 'Nektar ist sehr schwer zu finden'],
        correct: 1,
        erklaerung: "Diese Zahl zeigt: Für ein kleines bisschen Honig braucht es enormen Aufwand. Ein Glas Honig erfordert die Arbeit von hunderten Bienen."
      },
      {
        frage: 'Welcher Satz aus dem Text ist eine Schlussfolgerung (steht nicht direkt so im Text, ergibt sich aber daraus)?',
        options: ['„Die Biene ist ein Insekt."', '„Bienen sind für die Landwirtschaft und unsere Ernährung unverzichtbar."', '„Eine Biene legt keine Eier."', '„Honig wird in Waben gelagert."'],
        correct: 1,
        erklaerung: "Der Text sagt, dass Bienen Pflanzen bestäuben und ohne sie weniger Obst/Gemüse gäbe – daraus folgt: Sie sind für Ernährung unverzichtbar."
      }
    ]
  }


  // =====================================================
  // TEXT 9: Das Schulbuffet (Gebrauchstext, Level 1)
  // =====================================================
  ,{
    id: 'schulbuffet',
    level: 'level1',
    title: 'Das neue Schulbuffet',
    typ: 'Gebrauchstext / Aushang',
    text: `Neues Schulbuffet ab September!

Liebe Schülerinnen und Schüler,

ab dem 1. September haben wir ein neues Buffet in unserer Schule. Hier könnt ihr von Montag bis Freitag frische Brote, Obstbecher und warme Mahlzeiten kaufen.

Das Buffet ist geöffnet:
• Vor der Schule: 7:30 bis 8:00 Uhr
• In der großen Pause: 10:00 bis 10:20 Uhr
• In der Mittagspause: 12:30 bis 13:15 Uhr

Was gibt es?
Jeden Tag frische belegte Brote (ab 1,20 Euro), Obstbecher mit Äpfeln, Bananen oder Trauben (1,00 Euro) und ein warmes Tagesgericht (2,50 Euro). Getränke wie Wasser und Apfelsaft kosten 0,50 Euro.

Wichtig: Bringt bitte immer Wechselgeld mit! Das Buffet kann leider kein Handy-Bezahlen anbieten.

Wir wünschen euch guten Appetit!
Eure Schulleitung`,
    fragen: [
      {
        frage: 'Ab wann gibt es das neue Schulbuffet?',
        options: ['Ab dem 1. August', 'Ab dem 1. September', 'Ab dem 1. Oktober', 'Ab dem 1. Januar'],
        correct: 1,
        erklaerung: "Im Text steht: „ab dem 1. September haben wir ein neues Buffet\"."
      },
      {
        frage: 'Wie lange ist das Buffet in der großen Pause geöffnet?',
        options: ['15 Minuten', '20 Minuten', '30 Minuten', '45 Minuten'],
        correct: 1,
        erklaerung: "Die große Pause dauert von 10:00 bis 10:20 Uhr – das sind 20 Minuten."
      },
      {
        frage: 'Was kostet ein warmes Tagesgericht?',
        options: ['1,00 Euro', '1,20 Euro', '2,50 Euro', '0,50 Euro'],
        correct: 2,
        erklaerung: "Im Text steht: „ein warmes Tagesgericht (2,50 Euro)\"."
      },
      {
        frage: 'Warum sollen die Kinder Wechselgeld mitbringen?',
        options: ['Weil das Buffet teuer ist', 'Weil Handy-Bezahlen nicht möglich ist', 'Weil es keine Kasse gibt', 'Weil die Lehrer das verlangen'],
        correct: 1,
        erklaerung: "Im Text steht: „Das Buffet kann leider kein Handy-Bezahlen anbieten.\""
      },
      {
        frage: 'An welchen Tagen ist das Buffet geöffnet?',
        options: ['Nur montags und freitags', 'Montag bis Donnerstag', 'Montag bis Freitag', 'Jeden Tag außer Mittwoch'],
        correct: 2,
        erklaerung: "Im Text steht: „von Montag bis Freitag\"."
      },
      {
        frage: 'Wer hat diesen Aushang geschrieben?',
        options: ['Ein Schüler aus Klasse 4', 'Die Köchin des Buffets', 'Die Schulleitung', 'Der Hausmeister'],
        correct: 2,
        erklaerung: "Am Ende des Textes steht: „Eure Schulleitung\"."
      },
      {
        frage: 'Wofür ist dieser Text gemacht?',
        options: ['Um eine Geschichte zu erzählen', 'Um Schüler über das neue Angebot zu informieren', 'Um Eltern um Geld zu bitten', 'Um Rezepte zu erklären'],
        correct: 1,
        erklaerung: "Ein Aushang ist ein Gebrauchstext – er informiert über etwas Neues oder Wichtiges."
      }
    ]
  },

  // =====================================================
  // TEXT 10: Der Regenwurm (Sachtext, Level 1)
  // =====================================================
  ,{
    id: 'regenwurm',
    level: 'level1',
    title: 'Der Regenwurm',
    typ: 'Sachtext / Tierbeschreibung',
    text: `Der Regenwurm – ein kleiner Helfer im Boden

Der Regenwurm ist ein kleines, schlankes Tier ohne Beine. Er lebt im Boden und wird zwischen fünf und dreißig Zentimeter lang. Sein Körper besteht aus vielen kleinen Ringen.

Regenwürmer fressen abgestorbene Blätter und Pflanzenreste. Diese wandeln sie in nährstoffreiche Erde um – das ist sehr gut für Pflanzen. Ein Regenwurm frisst jeden Tag ungefähr so viel, wie er selbst wiegt.

Regenwürmer brauchen feuchten Boden. Bei zu viel Trockenheit gehen sie tiefer in die Erde. Nach dem Regen kommen sie oft an die Oberfläche – daher kommt auch ihr Name!

Vögel, Igel und Maulwürfe fressen Regenwürmer. Um sich zu schützen, können sich Regenwürmer sehr schnell in die Erde zurückziehen.

Regenwürmer haben keine Augen, aber sie spüren Licht und Erschütterungen sehr gut.`,
    fragen: [
      {
        frage: 'Wie lang kann ein Regenwurm werden?',
        options: ['Bis zu 3 Zentimeter', 'Zwischen 5 und 30 Zentimeter', 'Bis zu 50 Zentimeter', 'Immer genau 10 Zentimeter'],
        correct: 1,
        erklaerung: "Im Text steht: „wird zwischen fünf und dreißig Zentimeter lang\"."
      },
      {
        frage: 'Was fressen Regenwürmer?',
        options: ['Erde und Sand', 'Andere Würmer', 'Abgestorbene Blätter und Pflanzenreste', 'Kleine Insekten'],
        correct: 2,
        erklaerung: "Im Text: „Regenwürmer fressen abgestorbene Blätter und Pflanzenreste.\""
      },
      {
        frage: 'Warum sind Regenwürmer gut für Pflanzen?',
        options: ['Sie gießen den Boden', 'Sie wandeln Pflanzenreste in nährstoffreiche Erde um', 'Sie schützen Pflanzen vor Feinden', 'Sie graben Löcher für die Wurzeln'],
        correct: 1,
        erklaerung: "Im Text: „Diese wandeln sie in nährstoffreiche Erde um – das ist sehr gut für Pflanzen.\""
      },
      {
        frage: 'Warum kommen Regenwürmer nach dem Regen an die Oberfläche?',
        options: ['Weil sie Hunger haben', 'Weil sie Sonne mögen', 'Daher kommt ihr Name – sie sind mit dem Regen verbunden', 'Weil ihre Feinde dann nicht da sind'],
        correct: 2,
        erklaerung: "Im Text: „Nach dem Regen kommen sie oft an die Oberfläche – daher kommt auch ihr Name!\""
      },
      {
        frage: 'Wie schützen sich Regenwürmer vor Feinden?',
        options: ['Sie beißen', 'Sie spritzen Gift', 'Sie ziehen sich schnell in die Erde zurück', 'Sie verstecken sich unter Blättern'],
        correct: 2,
        erklaerung: "Im Text: „können sich Regenwürmer sehr schnell in die Erde zurückziehen.\""
      },
      {
        frage: 'Was stimmt über die Sinne des Regenwurms?',
        options: ['Er hat große Augen', 'Er hört sehr gut', 'Er hat keine Augen, spürt aber Licht und Erschütterungen', 'Er riecht Feinde von weitem'],
        correct: 2,
        erklaerung: "Im Text: „Regenwürmer haben keine Augen, aber sie spüren Licht und Erschütterungen sehr gut.\""
      },
      {
        frage: 'Was würde passieren, wenn es keine Regenwürmer gäbe?',
        options: ['Es gäbe weniger Regen', 'Der Boden wäre weniger nährstoffreich für Pflanzen', 'Vögel würden verschwinden', 'Es gäbe mehr Blätter auf dem Boden'],
        correct: 1,
        erklaerung: "Regenwürmer wandeln Pflanzenreste in nährstoffreiche Erde um – ohne sie wäre der Boden weniger gut für Pflanzen."
      }
    ]
  },

  // =====================================================
  // TEXT 11: Das Tagebuch (Erzähltext, Level 2)
  // =====================================================
  ,{
    id: 'tagebuch',
    level: 'level2',
    title: 'Das rote Tagebuch',
    typ: 'Erzähltext / Geschichte',
    text: `Lena hatte immer gedacht, Tagebücher seien nur etwas für Mädchen, die von Jungs schreiben. Aber dann bekam sie eins zu Weihnachten – knallrot mit einem kleinen goldenen Schloss.

Die ersten Wochen lag es unbeachtet auf ihrem Schreibtisch. Einmal wischte sie Staub davon ab, dann legte sie es wieder weg.

Doch eines Tages, nach einem langen, schrecklichen Schultag – ihr bester Freund Tobias hatte sich mit ihr gestritten, ihre Lehrerin hatte sie vor der ganzen Klasse zurechtgewiesen, und beim Mittagessen hatte sie ihr Tablett fallen gelassen – da nahm sie das Tagebuch und begann zu schreiben.

Sie schrieb alles auf. Den Streit mit Tobias. Den Blick der Lehrerin. Das Klirren des Tabletts, während alle lachten. Und dann – seltsamerweise – schrieb sie auch über den Moment, als Tobias ihr heimlich ein „Tut mir leid"-Zettelchen zugesteckt hatte. Den hatte sie fast vergessen.

Als sie fertig war, fühlte sie sich leichter. Nicht weil der Tag besser geworden war. Sondern weil er jetzt irgendwie … geordnet war.

Von da an schrieb sie jeden Abend. Nicht immer viel. Manchmal nur einen Satz: „Heute war der Himmel besonders blau."`,
    fragen: [
      {
        frage: 'Was dachte Lena am Anfang über Tagebücher?',
        options: ['Dass sie sehr nützlich sind', 'Dass sie nur etwas für bestimmte Mädchen sind', 'Dass sie zu teuer sind', 'Dass sie langweilig aussehen'],
        correct: 1,
        erklaerung: "Im Text: „Lena hatte immer gedacht, Tagebücher seien nur etwas für Mädchen, die von Jungs schreiben.\""
      },
      {
        frage: 'Warum fing Lena an, in das Tagebuch zu schreiben?',
        options: ['Weil ihre Mutter es verlangte', 'Weil sie Langeweile hatte', 'Nach einem besonders schlechten Schultag', 'Weil Tobias ihr das empfohlen hatte'],
        correct: 2,
        erklaerung: "Nach dem schlimmen Tag mit Streit, Zurechtweisung und dem Tablett-Missgeschick griff sie zum Tagebuch."
      },
      {
        frage: 'Was sind die drei schlechten Dinge, die an diesem Schultag passierten?',
        options: ['Streit, Regen, schlechte Note', 'Streit mit Tobias, Zurechtweisung durch die Lehrerin, gefallenes Tablett', 'Vergessenes Heft, Streit, Kopfschmerzen', 'Zu spät kommen, Streit, Hausaufgaben vergessen'],
        correct: 1,
        erklaerung: "Im Text: Streit mit Tobias, Lehrerin wies sie zurecht, Tablett fiel beim Mittagessen."
      },
      {
        frage: 'Was fand Lena beim Schreiben heraus, das sie fast vergessen hatte?',
        options: ['Dass Tobias ihr Lieblingsbuch mitgenommen hatte', 'Dass Tobias ihr heimlich einen Entschuldigungszettel gegeben hatte', 'Dass die Lehrerin sich später entschuldigt hatte', 'Dass sie ihr Tagebuch schon früher bekommen hatte'],
        correct: 1,
        erklaerung: "Im Text: Tobias hatte ihr heimlich einen Entschuldigungszettel zugesteckt - den hatte sie fast vergessen."
      },
      {
        frage: 'Warum fühlte sich Lena nach dem Schreiben leichter?',
        options: ['Weil der Tag rückwirkend besser wurde', 'Weil sie sich ausgeschlafen hatte', 'Weil der Tag jetzt geordnet war', 'Weil Tobias angerufen hatte'],
        correct: 2,
        erklaerung: "Im Text: „weil er jetzt irgendwie … geordnet war.\" – nicht weil der Tag besser wurde."
      },
      {
        frage: 'Was zeigt der letzte Satz des Textes?',
        options: ['Dass Lena nur an schlechten Tagen schreibt', 'Dass Lena jetzt auch kleine, schöne Momente festhalten will', 'Dass das Wetter ihr wichtig ist', 'Dass sie aufgehört hat zu schreiben'],
        correct: 1,
        erklaerung: "„Heute war der Himmel besonders blau\" zeigt: Lena schreibt jetzt auch über kleine, schöne Beobachtungen – nicht nur über Probleme."
      },
      {
        frage: 'Welches Wort beschreibt Lenas Einstellung zum Tagebuch am Ende am besten?',
        options: ['Gleichgültig', 'Gezwungen', 'Verwandelt / überzeugt', 'Enttäuscht'],
        correct: 2,
        erklaerung: "Lena, die das Tagebuch zuerst ignorierte, schreibt nun jeden Abend – sie hat ihre Meinung völlig geändert."
      }
    ]
  },

  // =====================================================
  // TEXT 12: Plastik im Meer (Sachtext, Level 2)
  // =====================================================
  ,{
    id: 'plastik-meer',
    level: 'level2',
    title: 'Plastik im Meer',
    typ: 'Sachtext / Umwelttext',
    text: `Plastik im Meer – ein riesiges Problem

Jedes Jahr landen Millionen Tonnen Plastik im Meer. Plastikflaschen, Plastiktüten, Strohhalme und viele andere Plastikgegenstände werden ins Wasser gespült oder achtlos weggeworfen.

Warum ist das so gefährlich?
Plastik löst sich nicht auf wie ein Apfelkern. Es zerfällt über Jahrzehnte in immer kleinere Teile – sogenannte Mikroplastik-Partikel. Diese winzigen Teilchen sind so klein, dass Fische und andere Meerestiere sie mit echter Nahrung verwechseln. Sie fressen das Plastik und können daran erkranken oder sterben.

Was passiert mit dem Plastik danach?
Wenn Menschen Fisch essen, können die Mikroplastik-Partikel auch in den menschlichen Körper gelangen. Wissenschaftler haben Mikroplastik schon im Blut von Menschen gefunden.

Was kann man tun?
Jeder kann helfen: Plastikverpackungen vermeiden, Mehrwegflaschen benutzen und Müll immer in den Mülleimer werfen – auch am Strand. In manchen Ländern gibt es auch „Beach Cleanups": freiwillige Aktionen, bei denen Menschen Müll vom Strand sammeln.

Jede einzelne Plastikflasche, die nicht ins Meer gelangt, zählt.`,
    fragen: [
      {
        frage: 'Was ist Mikroplastik?',
        options: ['Eine spezielle Plastiksorte für Flaschen', 'Sehr kleine Plastikteile, die entstehen wenn Plastik zerfällt', 'Eine neue Erfindung der Wissenschaftler', 'Plastik, das im Meer schwimmt'],
        correct: 1,
        erklaerung: "Im Text: „Es zerfällt über Jahrzehnte in immer kleinere Teile – sogenannte Mikroplastik-Partikel.\""
      },
      {
        frage: 'Warum fressen Meerestiere Mikroplastik?',
        options: ['Weil es gut schmeckt', 'Weil sie Hunger haben', 'Weil sie es mit echter Nahrung verwechseln', 'Weil sie es brauchen'],
        correct: 2,
        erklaerung: "Im Text: „Fische und andere Meerestiere sie mit echter Nahrung verwechseln.\""
      },
      {
        frage: 'Wie unterscheidet sich Plastik von einem Apfelkern?',
        options: ['Plastik ist leichter', 'Plastik löst sich nicht auf, sondern zerfällt nur in kleinere Teile', 'Plastik sinkt schneller', 'Ein Apfelkern ist schwerer'],
        correct: 1,
        erklaerung: "Im Text: „Plastik löst sich nicht auf wie ein Apfelkern. Es zerfällt über Jahrzehnte in immer kleinere Teile.\""
      },
      {
        frage: 'Was haben Wissenschaftler im Blut von Menschen gefunden?',
        options: ['Kleine Fischteile', 'Meeressalz', 'Mikroplastik-Partikel', 'Seewasser'],
        correct: 2,
        erklaerung: "Im Text: „Wissenschaftler haben Mikroplastik schon im Blut von Menschen gefunden.\""
      },
      {
        frage: 'Was sind „Beach Cleanups"?',
        options: ['Maschinen die den Strand säubern', 'Freiwillige Aktionen bei denen Menschen Müll vom Strand sammeln', 'Strände ohne Plastik', 'Gesetze gegen Plastikmüll'],
        correct: 1,
        erklaerung: "Im Text: „freiwillige Aktionen, bei denen Menschen Müll vom Strand sammeln.\""
      },
      {
        frage: 'Was ist die Hauptaussage des letzten Satzes?',
        options: ['Nur große Aktionen helfen der Umwelt', 'Auch kleine Handlungen jedes Einzelnen machen einen Unterschied', 'Plastikflaschen sind am schlimmsten', 'Man sollte nie an den Strand gehen'],
        correct: 1,
        erklaerung: "„Jede einzelne Plastikflasche, die nicht ins Meer gelangt, zählt.\" – das bedeutet: Jeder Beitrag hilft, auch kleine."
      },
      {
        frage: 'Welche Überschrift passt am besten zu diesem Text?',
        options: ['Wie man Plastikflaschen herstellt', 'Plastik im Meer: Ursachen, Folgen und was jeder tun kann', 'Warum Fische Plastik mögen', 'Beach Cleanup: Spaß am Strand'],
        correct: 1,
        erklaerung: "Der Text erklärt, woher das Plastik kommt, was es anrichtet und was man dagegen tun kann – das passt zur zweiten Überschrift."
      }
    ]
  },

  // =====================================================
  // TEXT 13: Der Leuchtturm (Erzähltext, Level 3)
  // =====================================================
  ,{
    id: 'leuchtturm',
    level: 'level3',
    title: 'Der alte Leuchtturmwärter',
    typ: 'Erzähltext / Kurzgeschichte',
    text: `Jeden Abend, wenn die Sonne hinter dem Horizont versank, stieg Emil die 127 Stufen hoch. Er hatte sie nie gezählt – er wusste es einfach.

Seit vierzig Jahren war Emil Leuchtturmwärter auf der kleinen Insel Gråsten. Er kannte jeden Stein, jeden Vogel, jeden Laut des Meeres. Er kannte die Stimme des Nordwindes und das Schweigen vor dem Sturm.

In diesem Jahr würde alles anders werden. Die Behörde hatte ihm einen Brief geschickt: Der Leuchtturm würde automatisiert. Computer und Sensoren würden seine Arbeit übernehmen. Emil würde nicht mehr gebraucht.

Er faltete den Brief zusammen und steckte ihn in seine Jackentasche. Dann stieg er die 127 Stufen hoch, zündete das Licht an – obwohl es noch hell draußen war – und schaute aufs Meer.

Ein Schiff kam. Klein zuerst, dann größer. Emil kannte es: die „Möwe", ein Fischerboot aus dem Nachbardorf. Der Kapitän hob die Hand. Emil hob zurück.

Er dachte an all die Schiffe, die er gesehen hatte. An die stürmischen Nächte, in denen sein Licht vielleicht ein Leben gerettet hatte – vielleicht. Er würde es nie wissen.

Beim Hinuntersteigen zählte er zum ersten Mal die Stufen. Einhundertsiebenundzwanzig. Er hatte recht gehabt.`,
    fragen: [
      {
        frage: 'Wie lange ist Emil schon Leuchtturmwärter?',
        options: ['Seit zehn Jahren', 'Seit zwanzig Jahren', 'Seit vierzig Jahren', 'Seit seinem ganzen Leben'],
        correct: 2,
        erklaerung: "Im Text: „Seit vierzig Jahren war Emil Leuchtturmwärter auf der kleinen Insel Gråsten.\""
      },
      {
        frage: 'Was steht in dem Brief, den Emil erhält?',
        options: ['Dass er befördert wird', 'Dass der Leuchtturm abgerissen wird', 'Dass der Leuchtturm automatisiert wird und man ihn nicht mehr braucht', 'Dass ein neuer Assistent kommt'],
        correct: 2,
        erklaerung: "Im Text: „Der Leuchtturm würde automatisiert. Computer und Sensoren würden seine Arbeit übernehmen.\""
      },
      {
        frage: 'Warum zündet Emil das Licht an, obwohl es noch hell ist?',
        options: ['Weil er die Regel nicht kennt', 'Weil ein Sturm kommt', 'Der Text erklärt es nicht – es ist eine emotionale Geste', 'Weil das Schiff es braucht'],
        correct: 2,
        erklaerung: "Der Text erklärt es nicht direkt. Es wirkt wie eine emotionale Reaktion – als ob er betonen will: Das ist meine Arbeit, mein Leben."
      },
      {
        frage: 'Was bedeutet es, dass Emil die Stufen „nie gezählt hatte – er wusste es einfach"?',
        options: ['Er ist sehr vergesslich', 'Er kennt den Leuchtturm so gut, dass er Teil von ihm geworden ist', 'Er hat schlechtes Gedächtnis', 'Er lügt über die Anzahl'],
        correct: 1,
        erklaerung: "Das zeigt, wie tief vertraut Emil mit seinem Leuchtturm ist – er hat ihn so oft bestiegen, dass er alles intuitiv weiß."
      },
      {
        frage: 'Was denkt Emil über seine Wirkung als Leuchtturmwärter?',
        options: ['Er ist sicher, viele Leben gerettet zu haben', 'Er glaubt, er hat nie wirklich geholfen', 'Er weiß nicht, ob sein Licht je ein Leben gerettet hat', 'Er denkt, Computer machen es besser'],
        correct: 2,
        erklaerung: "Im Text: „in denen sein Licht vielleicht ein Leben gerettet hatte – vielleicht. Er würde es nie wissen.\""
      },
      {
        frage: 'Warum zählt Emil beim Hinuntergehen zum ersten Mal die Stufen?',
        options: ['Weil er sie vergessen hat', 'Weil er überprüfen will ob er recht hatte', 'Es ist ein symbolischer Moment – er verabschiedet sich innerlich', 'Weil er sich langweilt'],
        correct: 2,
        erklaerung: "Das Zählen ist symbolisch: Er nimmt Abschied von etwas, das er so lange selbstverständlich kannte. Zum ersten Mal bewusst wahrnehmen, was man verlieren wird."
      },
      {
        frage: 'Welches Thema steht im Mittelpunkt dieser Geschichte?',
        options: ['Die Gefährlichkeit des Meeres', 'Der technische Fortschritt und das Ende einer langen, persönlichen Arbeit', 'Wie Leuchttürme funktionieren', 'Die Freundschaft zwischen Emil und dem Kapitän'],
        correct: 1,
        erklaerung: "Die Geschichte handelt davon, dass ein Mensch durch Technik ersetzt wird – und was das emotional bedeutet, wenn man sein ganzes Leben einer Aufgabe gewidmet hat."
      },
      {
        frage: 'Was lässt sich über Emils Charakter schlussfolgern?',
        options: ['Er ist bitter und wütend', 'Er ist würdevoll und akzeptiert sein Schicksal, auch wenn es schmerzt', 'Er ist gleichgültig', 'Er freut sich auf die Rente'],
        correct: 1,
        erklaerung: "Emil faltet den Brief ruhig zusammen, steigt hoch, zündet das Licht an. Keine Wut, kein Drama – nur stille Würde angesichts des Endes."
      }
    ]
  },

  // =====================================================
  // TEXT 14: Warum schlafen wir? (Sachtext, Level 3)
  // =====================================================
  ,{
    id: 'schlaf',
    level: 'level3',
    title: 'Warum schlafen wir?',
    typ: 'Sachtext / Wissenschaftstext',
    text: `Warum schlafen wir? – Was im Körper passiert, wenn wir träumen

Ungefähr ein Drittel unseres Lebens verbringen wir schlafend. Für viele klingt das wie verschwendete Zeit. Doch Schlaf ist alles andere als das: Er ist eine der wichtigsten Aktivitäten unseres Körpers.

Was passiert im Schlaf?
Während wir schlafen, repariert unser Körper sich selbst. Wunden heilen schneller, das Immunsystem wird gestärkt und das Gehirn sortiert die Erlebnisse des Tages. Informationen, die wir tagsüber gelernt haben, werden im Schlaf ins Langzeitgedächtnis übertragen. Deshalb lernt man besser, wenn man nach dem Lernen schläft – nicht wenn man bis tief in die Nacht wach bleibt.

Die Schlafphasen
Schlaf ist nicht immer gleich. In der Tiefschlafphase erholt sich der Körper am stärksten. In der sogenannten REM-Phase – REM steht für „Rapid Eye Movement", also schnelle Augenbewegungen – sind wir besonders aktiv im Kopf. In dieser Phase träumen wir am meisten.

Wie viel Schlaf braucht man?
Kinder im Schulalter brauchen etwa 9 bis 11 Stunden Schlaf pro Nacht. Erwachsene kommen mit 7 bis 8 Stunden aus. Wer zu wenig schläft, hat Schwierigkeiten beim Konzentrieren, wird leichter krank und ist öfter schlecht gelaunt.

Schlaf ist kein Luxus – er ist eine Notwendigkeit.`,
    fragen: [
      {
        frage: 'Wie viel unseres Lebens verbringen wir schlafend?',
        options: ['Ein Viertel', 'Ein Drittel', 'Die Hälfte', 'Zwei Drittel'],
        correct: 1,
        erklaerung: "Im Text: „Ungefähr ein Drittel unseres Lebens verbringen wir schlafend.\""
      },
      {
        frage: 'Was passiert laut dem Text im Schlaf mit Informationen, die wir gelernt haben?',
        options: ['Sie werden vergessen', 'Sie werden ins Langzeitgedächtnis übertragen', 'Sie werden gelöscht und neu gespeichert', 'Nichts – Lernen passiert nur im Wachzustand'],
        correct: 1,
        erklaerung: "Im Text: „Informationen ... werden im Schlaf ins Langzeitgedächtnis übertragen.\""
      },
      {
        frage: 'Was bedeutet „REM" laut dem Text?',
        options: ['Ruhiger Erholsamer Morgenschlaf', 'Rapid Eye Movement – schnelle Augenbewegungen', 'Reguläre Erholungsminuten', 'Ruhephase extra morgens'],
        correct: 1,
        erklaerung: "Im Text: „REM steht für \"Rapid Eye Movement', also schnelle Augenbewegungen.\""
      },
      {
        frage: 'In welcher Schlafphase erholt sich der Körper am stärksten?',
        options: ['In der REM-Phase', 'In der Einschlafphase', 'In der Tiefschlafphase', 'In der Traumphase'],
        correct: 2,
        erklaerung: "Im Text: „In der Tiefschlafphase erholt sich der Körper am stärksten.\""
      },
      {
        frage: 'Warum lernt man besser, wenn man nach dem Lernen schläft?',
        options: ['Weil man dann ausgeruht ist', 'Weil das Gehirn im Schlaf Gelerntes ins Langzeitgedächtnis überträgt', 'Weil man im Schlaf nochmal träumt, was man gelernt hat', 'Weil der Körper dann mehr Energie hat'],
        correct: 1,
        erklaerung: "Im Text: Informationen werden im Schlaf ins Langzeitgedächtnis übertragen – deshalb hilft Schlaf nach dem Lernen."
      },
      {
        frage: 'Was sind laut dem Text Folgen von zu wenig Schlaf?',
        options: ['Nur Müdigkeit', 'Konzentrationsprobleme, leichter krank werden, schlechte Laune', 'Nur schlechte Laune', 'Man träumt mehr'],
        correct: 1,
        erklaerung: "Im Text: „hat Schwierigkeiten beim Konzentrieren, wird leichter krank und ist öfter schlecht gelaunt.\""
      },
      {
        frage: 'Was bedeutet der letzte Satz „Schlaf ist kein Luxus – er ist eine Notwendigkeit"?',
        options: ['Schlafen kostet viel Geld', 'Schlaf ist schön, aber nicht nötig', 'Schlaf ist nicht optional, sondern für den Körper unbedingt notwendig', 'Nur reiche Menschen können gut schlafen'],
        correct: 2,
        erklaerung: "Der Satz betont: Schlaf ist keine angenehme Zugabe, sondern grundlegend für Gesundheit und Leistungsfähigkeit."
      },
      {
        frage: 'Welche Schlussfolgerung lässt sich aus dem Text ziehen?',
        options: ['Kinder sollten weniger schlafen als Erwachsene', 'Bis spät in die Nacht lernen ist effektiver als früh schlafen zu gehen', 'Ausreichend Schlaf ist wichtig für Lernerfolg und Gesundheit', 'Träumen ist wichtiger als Tiefschlaf'],
        correct: 2,
        erklaerung: "Der gesamte Text zeigt: Schlaf ist für Körper, Gehirn und Lernen entscheidend. Zu wenig Schlaf hat klare negative Folgen."
      }
    ]
  }
];
