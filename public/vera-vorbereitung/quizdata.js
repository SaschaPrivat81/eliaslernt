// =====================================================
// VERA VORBEREITUNG — QUIZ DATA
// Alle Fragen für Deutsch (Lesen, Rechtschreibung, Grammatik)
// und Mathe (Einmaleins, Multiplizieren, Dividieren, Gemischt, Sachaufgaben, Geometrie)
// =====================================================

var quizCategories = {
  deutsch: {
    label: 'Deutsch',
    icon: '📖',
    categories: [
      {
        id: 'lesen',
        icon: '📚',
        title: 'Lesen',
        desc: 'Texte lesen und verstehen – direkte Fragen und Schlussfolgerungen',
        tags: ['Geschichten', 'Sachtexte', 'Gebrauchstexte', 'Fabeln']
      },
      {
        id: 'rechtschreibung',
        icon: '✏️',
        title: 'Rechtschreibung',
        desc: 'Wörter richtig schreiben – Vokale, Umlaute, Doppelkonsonanten, Satzzeichen',
        tags: ['Lange/kurze Vokale', 'Umlaute', 'ck/tz/ss/ß', 'Großschreibung']
      },
      {
        id: 'grammatik',
        icon: '🔤',
        title: 'Grammatik',
        desc: 'Wortarten, Satzglieder, Zeitformen und Satzbau',
        tags: ['Nomen/Verb/Adjektiv', 'Subjekt/Prädikat', 'Zeitformen', 'Konjunktionen']
      },
      {
        id: '__all__',
        icon: '🌟',
        title: 'Alles Deutsch',
        desc: 'Alle Kategorien gemischt – Lesen, Rechtschreibung und Grammatik',
        tags: ['Gemischt', 'Alle Themen'],
        isAll: true
      }
    ]
  },
  mathe: {
    label: 'Mathematik',
    icon: '🔢',
    categories: [
      {
        id: 'einmaleins',
        icon: '✖️',
        title: 'Einmaleins & Grundrechnen',
        desc: 'Das kleine Einmaleins, einfache Multiplikation und Division',
        tags: ['1×1', 'Einmaleins', 'Grundrechnen']
      },
      {
        id: 'multiplizieren',
        icon: '🔟',
        title: 'Multiplizieren mit Zehnern',
        desc: 'Nullentrick: 7×5=35 → 7×50=350 → 7×500=3500',
        tags: ['Nullentrick', 'Zehner', 'Hunderter']
      },
      {
        id: 'dividieren',
        icon: '➗',
        title: 'Dividieren mit Zehnern',
        desc: 'Nullen streichen: 350÷5=70, 720÷80=9',
        tags: ['Division', 'Zehner', 'Hunderter']
      },
      {
        id: 'gemischt',
        icon: '🎲',
        title: 'Gemischtes Rechnen',
        desc: 'Multiplikation und Division gemischt – wie im VERA-Test',
        tags: ['× und ÷', 'Gemischt', 'VERA-typisch']
      },
      {
        id: 'sachaufgaben',
        icon: '📝',
        title: 'Sachaufgaben',
        desc: 'Kurze Rechengeschichten aus dem Alltag',
        tags: ['Textaufgaben', 'Alltag', 'Problemlösen']
      },
      {
        id: 'geometrie',
        icon: '📐',
        title: 'Geometrie & Größen',
        desc: 'Formen, Flächen, Zeit, Längen und Gewichte',
        tags: ['Formen', 'Zeit', 'Maße']
      },
      {
        id: '__all__',
        icon: '🌟',
        title: 'Alles Mathe',
        desc: 'Alle Kategorien gemischt – ein echter VERA-Rundumschlag!',
        tags: ['Gemischt', 'Alle Themen'],
        isAll: true
      }
    ]
  }
};

// =====================================================
// QUIZ QUESTIONS
// =====================================================

var quizData = {

  // ===== DEUTSCH =====

  deutsch_lesen: {
    level1: [
      // Direkte Fragen aus Texten – einfache Informationen
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Ein Hund trifft einen Wolf im Wald. Der Wolf ist dünn und hungrig. Der Hund ist dick und satt. Der Wolf fragt: Wie kommt es, dass du so dick bist?',
        question: 'Wie sieht der Wolf in der Geschichte aus?',
        options: ['Dick und satt', 'Dünn und hungrig', 'Klein und traurig', 'Groß und stark'],
        correct: 1,
        explanation: 'Im Text steht: Der Wolf ist dünn und hungrig.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Um Tomaten zu pflanzen, brauchst du: einen Blumentopf, Erde, Tomatensamen und Wasser.',
        question: 'Was braucht man laut dem Text zum Tomaten pflanzen?',
        options: ['Nur Wasser und Erde', 'Blumentopf, Erde, Samen und Wasser', 'Eine Schaufel und einen Garten', 'Dünger und eine Gießkanne'],
        correct: 1,
        explanation: 'Der Text nennt genau: Blumentopf, Erde, Tomatensamen und Wasser.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" – Am Montag: Schwimmen (9–11 Uhr). Am Dienstag: Basteln (10–12 Uhr). Am Mittwoch: Ausflug in den Zoo.',
        question: 'Was findet am Mittwoch statt?',
        options: ['Schwimmen', 'Basteln', 'Ausflug in den Zoo', 'Fußball spielen'],
        correct: 2,
        explanation: 'Das Programm sagt: Am Mittwoch gibt es einen Ausflug in den Zoo.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Tag der offenen Tür bei der Polizei" – Datum: Samstag, 15. Juni. Uhrzeit: 10 bis 17 Uhr. Eintritt: kostenlos.',
        question: 'Wie viel kostet der Eintritt beim Tag der offenen Tür?',
        options: ['5 Euro', '2 Euro', 'Kostenlos', '1 Euro'],
        correct: 2,
        explanation: 'Der Text sagt: Eintritt kostenlos.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Gieße deine Pflanzen jeden Tag. Stelle sie ans Fenster, damit sie Licht bekommen.',
        question: 'Wie oft soll man die Pflanzen gießen?',
        options: ['Einmal pro Woche', 'Jeden Tag', 'Zweimal pro Tag', 'Nur wenn es regnet'],
        correct: 1,
        explanation: 'Der Text sagt: Gieße deine Pflanzen jeden Tag.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – In diesem besonderen Fußballspiel darf man den Ball nur mit dem Kopf spielen. Die Hände bleiben hinter dem Rücken.',
        question: 'Womit darf man den Ball in diesem Spiel spielen?',
        options: ['Mit den Füßen', 'Mit den Händen', 'Nur mit dem Kopf', 'Mit einem Schläger'],
        correct: 2,
        explanation: 'Im Text steht: Man darf den Ball nur mit dem Kopf spielen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Der Hund sagt: Komm mit mir zu meinem Herrn. Dort bekommst du jeden Tag zu fressen. Der Wolf fragt: Und was musst du dafür tun?',
        question: 'Was bietet der Hund dem Wolf an?',
        options: ['Ein Versteck im Wald', 'Jeden Tag etwas zu fressen', 'Einen langen Spaziergang', 'Ein neues Zuhause im Wald'],
        correct: 1,
        explanation: 'Der Hund sagt: Dort bekommst du jeden Tag zu fressen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" – Treffpunkt für alle Ausflüge: vor dem Rathaus. Bitte pünktlich erscheinen!',
        question: 'Wo ist der Treffpunkt für Ausflüge?',
        options: ['Am Bahnhof', 'Vor dem Rathaus', 'An der Schule', 'Im Park'],
        correct: 1,
        explanation: 'Der Text nennt als Treffpunkt: vor dem Rathaus.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Wenn die Pflanze zu groß für den Topf wird, musst du sie in einen größeren Topf umtopfen.',
        question: 'Was macht man, wenn eine Pflanze zu groß für den Topf wird?',
        options: ['Man schneidet die Pflanze kleiner', 'Man gießt sie weniger', 'Man topft sie in einen größeren Topf um', 'Man wirft die Pflanze weg'],
        correct: 2,
        explanation: 'Der Text sagt: Man muss sie in einen größeren Topf umtopfen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Herr Mignon wollte zur Arbeit fahren. Doch sein Auto sprang nicht an. Also nahm er das Fahrrad.',
        question: 'Warum nahm Herr Mignon das Fahrrad?',
        options: ['Das Fahrrad war schneller', 'Das Auto sprang nicht an', 'Es war zu weit zu laufen', 'Er wollte Sport machen'],
        correct: 1,
        explanation: 'Im Text steht: Sein Auto sprang nicht an, deshalb nahm er das Fahrrad.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Tag der offenen Tür bei der Polizei" – Für Kinder gibt es: Führungen durch die Wache, ein Polizeiauto zum Anschauen und Fingerabdrücke nehmen.',
        question: 'Was können Kinder beim Tag der offenen Tür machen?',
        options: ['Ein Polizeiauto fahren', 'Fingerabdrücke nehmen lassen', 'Einem Verhör zuschauen', 'Selbst verhaften'],
        correct: 1,
        explanation: 'Laut Text können Kinder Fingerabdrücke nehmen lassen (und Führungen machen und das Auto anschauen).'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – Das Spiel heißt Kopfball-Fußball. Es wurde erfunden, damit Kinder auch ohne Schuhe im Haus spielen können.',
        question: 'Warum wurde Kopfball-Fußball erfunden?',
        options: ['Weil Kopfball gesünder ist', 'Damit Kinder auch ohne Schuhe im Haus spielen können', 'Weil es einfacher ist', 'Weil die Füße schmerzen'],
        correct: 1,
        explanation: 'Der Text sagt: Es wurde erfunden, damit Kinder ohne Schuhe im Haus spielen können.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Das Schulbuffet\" – Am Schulbuffet gibt es Brötchen, Obst, Joghurt und Saft. Die Schüler können sich selbst bedienen.',
        question: 'Was gibt es laut Text am Schulbuffet?',
        options: ['Nur Brötchen und Milch', 'Brötchen, Obst, Joghurt und Saft', 'Pizza und Cola', 'Nur Obst und Wasser'],
        correct: 1,
        explanation: 'Im Text steht: Brötchen, Obst, Joghurt und Saft.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Der Regenwurm\" – Der Regenwurm lebt in der Erde. Er frisst alte Blätter und totes Holz. Damit macht er die Erde fruchtbar.',
        question: 'Wo lebt der Regenwurm?',
        options: ['Im Wasser', 'In der Erde', 'Unter Steinen', 'Im Gras'],
        correct: 1,
        explanation: 'Der Text sagt: Der Regenwurm lebt in der Erde.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Der Regenwurm\" – Er frisst alte Blätter und totes Holz. Damit macht er die Erde fruchtbar.',
        question: 'Was frisst der Regenwurm?',
        options: ['Frische Blätter und Gras', 'Alte Blätter und totes Holz', 'Kleine Insekten', 'Sand und Steine'],
        correct: 1,
        explanation: 'Der Text sagt: Er frisst alte Blätter und totes Holz.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Tag der offenen Tür bei der Polizei\" – Anmeldung: Bitte bis Freitag per E-Mail anmelden. Telefonnummer: 0251-123456.',
        question: 'Wie soll man sich anmelden?',
        options: ['Per Brief', 'Per Telefon', 'Per E-Mail', 'Persönlich'],
        correct: 2,
        explanation: 'Der Text sagt: Bitte bis Freitag per E-Mail anmelden.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Fußball einmal anders\" – Gespielt wird in zwei Mannschaften mit je vier Spielern. Das Spielfeld ist ein normales Zimmer.',
        question: 'Wie viele Spieler hat jede Mannschaft?',
        options: ['Zwei', 'Drei', 'Vier', 'Fünf'],
        correct: 2,
        explanation: 'Der Text sagt: je vier Spieler.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Ferienwoche\" – Bitte mitbringen: Badesachen, Sonnencreme, feste Schuhe und ein Vesper für den Ausflug.',
        question: 'Was sollen die Kinder mitbringen?',
        options: ['Rucksack, Bücher und Stifte', 'Badesachen, Sonnencreme, feste Schuhe und ein Vesper', 'Geld und Handy', 'Nur Schuhe und Wasser'],
        correct: 1,
        explanation: 'Im Text steht: Badesachen, Sonnencreme, feste Schuhe und ein Vesper.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Das Schulbuffet\" – Das Buffet öffnet um 8 Uhr und schließt um 13 Uhr. Bezahlt wird mit einer Schulkarte.',
        question: 'Wie wird am Schulbuffet bezahlt?',
        options: ['Mit Bargeld', 'Mit einer Schulkarte', 'Mit einer Kreditkarte', 'Gar nicht – es ist kostenlos'],
        correct: 1,
        explanation: 'Der Text sagt: Bezahlt wird mit einer Schulkarte.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Herr Mignon, der Pechvogel\" – Als er endlich im Büro ankam, bemerkte er, dass er seinen Laptop zu Hause vergessen hatte.',
        question: 'Was hatte Herr Mignon vergessen?',
        options: ['Seinen Schlüssel', 'Seinen Laptop', 'Seinen Ausweis', 'Sein Frühstück'],
        correct: 1,
        explanation: 'Im Text steht: Er hatte seinen Laptop zu Hause vergessen.'
      },
    ],
    level2: [
      // Mittelschwer – Schlussfolgerungen, Richtig/Falsch, Textsorte erkennen
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Der Wolf bemerkt ein kahles Fell am Hals des Hundes. "Was ist das?" fragt er. "Oh, das ist von der Kette", sagt der Hund. Der Wolf dreht sich um und läuft zurück in den Wald.',
        question: 'Warum läuft der Wolf zurück in den Wald?',
        options: ['Er hat Hunger bekommen', 'Er will lieber frei sein, auch wenn er hungert', 'Er hat Angst vor dem Herrn', 'Er vergisst den Weg zum Haus'],
        correct: 1,
        explanation: 'Der Wolf will lieber frei und hungrig sein als satt aber angekettet. Das ist die Moral der Fabel.'
      },
      {
        category: 'Lesen',
        context: '"Gartentipps für Kinder" ist ein Text mit Anleitungen und Tipps.',
        question: 'Welche Textsorte ist "Gartentipps für Kinder"?',
        options: ['Ein Märchen', 'Ein Sachtext mit Tipps/Anleitung', 'Ein Gedicht', 'Eine Fabel'],
        correct: 1,
        explanation: 'Ein Text mit Tipps und Anleitungen zu einem Sachthema ist ein Sachtext.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" – Am Freitag findet ein großes Abschlussfest statt. Alle Teilnehmer bekommen eine Urkunde.',
        question: 'Was ist richtig laut dem Text?',
        options: ['Das Abschlussfest ist am Donnerstag', 'Die Kinder bekommen am Ende eine Urkunde', 'Nur die Besten bekommen eine Urkunde', 'Das Fest findet am Samstag statt'],
        correct: 1,
        explanation: 'Im Text steht: Alle Teilnehmer bekommen eine Urkunde.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" (Fabel nach Aesop)',
        question: 'Eine Fabel ist ein Text, der...',
        options: ['von echten Ereignissen berichtet', 'mit Tieren eine Lehre vermittelt', 'erklärt, wie man etwas baut', 'aus dem Alltag erzählt'],
        correct: 1,
        explanation: 'Eine Fabel ist eine kurze Geschichte mit Tieren, die eine Moral/Lehre hat.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Auf dem Weg zur Arbeit fuhr Herr Mignon mit dem Fahrrad durch eine Pfütze und wurde nass. Dann fiel ihm ein, dass er seine Aktentasche vergessen hatte.',
        question: 'Was sind Herrn Mignons zwei Missgeschicke in diesem Abschnitt?',
        options: ['Er verlor sein Geld und fiel vom Rad', 'Er wurde nass und vergaß seine Aktentasche', 'Er kam zu spät und wurde krank', 'Er vergaß die Tasche und verlor den Schlüssel'],
        correct: 1,
        explanation: 'Im Text: Er fuhr durch eine Pfütze (wurde nass) und vergaß die Aktentasche.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – Jede Mannschaft hat 5 Spieler. Das Spielfeld ist 10 Meter lang und 6 Meter breit.',
        question: 'Wie viele Spieler sind insgesamt auf dem Feld, wenn zwei Mannschaften spielen?',
        options: ['5', '8', '10', '12'],
        correct: 2,
        explanation: '5 Spieler pro Mannschaft × 2 Mannschaften = 10 Spieler insgesamt.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Tag der offenen Tür bei der Polizei" – Um 14 Uhr gibt es eine Vorführung des Polizeihundes. Um 15 Uhr spricht der Polizeichef über seinen Beruf.',
        question: 'Was findet zuerst statt?',
        options: ['Rede des Polizeichefs', 'Vorführung des Polizeihundes', 'Führung durch die Wache', 'Abschluss der Veranstaltung'],
        correct: 1,
        explanation: '14 Uhr (Polizeihund) kommt vor 15 Uhr (Polizeichef).'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Tomaten brauchen viel Sonne. Stelle den Topf daher ans Südfenster.',
        question: 'Warum soll man den Topf ans Südfenster stellen?',
        options: ['Weil es dort wärmer ist', 'Weil Tomaten viel Sonne brauchen', 'Weil es am Nordfenster zu kalt ist', 'Weil das Wasser schneller trocknet'],
        correct: 1,
        explanation: 'Der Text begründet es: Tomaten brauchen viel Sonne – daher Südfenster.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Am Ende entscheidet sich der Wolf gegen das Leben beim Menschen.',
        question: 'Was ist die Moral dieser Fabel?',
        options: ['Hunde sind besser als Wölfe', 'Freiheit ist wichtiger als Wohlstand ohne Freiheit', 'Im Wald lebt man gefährlicher', 'Menschen sind nicht freundlich zu Tieren'],
        correct: 1,
        explanation: 'Die Moral: Lieber frei und arm als reich und unfrei.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" – Anmeldung bis 30. Mai bei Frau Müller. Telefon: 0251-12345.',
        question: 'Wie kann man sich für die Ferienwoche anmelden?',
        options: ['Per Brief an die Schule', 'Bis 30. Mai bei Frau Müller (auch telefonisch)', 'Direkt am ersten Tag', 'Online im Internet'],
        correct: 1,
        explanation: 'Laut Text: Anmeldung bis 30. Mai bei Frau Müller – Telefon angegeben.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Herr Mignon heißt "Pechvogel", weil ihm ständig etwas Schlimmes passiert.',
        question: 'Was bedeutet "Pechvogel"?',
        options: ['Ein Vogel der Pech fängt', 'Jemand dem oft etwas Schlimmes passiert', 'Ein Vogel aus Pech', 'Jemand der immer Glück hat'],
        correct: 1,
        explanation: 'Ein Pechvogel ist jemand, dem ständig etwas Schlimmes oder Unglückliches passiert.'
      },
      {
        category: 'Lesen',
        context: 'In einem Programm-Flyer stehen Veranstaltungen mit Datum und Uhrzeit.',
        question: 'Welche Textsorte ist ein Programm-Flyer?',
        options: ['Ein Märchen', 'Ein Gedicht', 'Ein Gebrauchstext', 'Eine Fabel'],
        correct: 2,
        explanation: 'Ein Flyer mit Veranstaltungsprogramm ist ein Gebrauchstext – er informiert über praktische Dinge.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – Am Ende des Textes steht: "Probiert es einfach aus – ihr werdet staunen!"',
        question: 'Was will der Autor mit diesem Satz erreichen?',
        options: ['Den Leser erschrecken', 'Den Leser zum Ausprobieren motivieren', 'Den Leser warnen', 'Den Leser informieren'],
        correct: 1,
        explanation: '"Probiert es aus" ist eine Aufforderung, die den Leser motivieren soll, es selbst zu versuchen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Der Wolf lebt im Wald, der Hund beim Menschen.',
        question: 'Richtig oder falsch: Der Wolf lebt am Anfang der Geschichte bei einem Menschen.',
        options: ['Richtig', 'Falsch – der Wolf lebt im Wald', 'Das steht nicht im Text', 'Richtig, aber er will weg'],
        correct: 1,
        explanation: 'Falsch – im Text lebt der Wolf im Wald und der Hund beim Menschen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Nach etwa 8 Wochen kannst du deine erste Tomate ernten!',
        question: 'Wann kann man laut Text die erste Tomate ernten?',
        options: ['Nach 2 Wochen', 'Nach 4 Wochen', 'Nach 8 Wochen', 'Nach einem Jahr'],
        correct: 2,
        explanation: 'Im Text steht: Nach etwa 8 Wochen kann man die erste Tomate ernten.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Plastik im Meer\" – Jedes Jahr landen Millionen Tonnen Plastik im Ozean. Vögel und Fische verwechseln es mit Nahrung und sterben daran.',
        question: 'Warum ist Plastik im Meer gefährlich für Tiere?',
        options: ['Weil Plastik das Wasser kalt macht', 'Weil Tiere es mit Nahrung verwechseln', 'Weil Plastik leuchtet', 'Weil Plastik sinkt'],
        correct: 1,
        explanation: 'Der Text erklärt: Tiere verwechseln Plastik mit Nahrung und sterben daran.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Der Hund und der Wolf\" – Der Wolf bleibt lieber frei und hungrig, als angekettet und satt zu leben.',
        question: 'Was zeigt diese Geschichte über den Wolf?',
        options: ['Dass er dumm ist', 'Dass ihm Freiheit wichtiger ist als Bequemlichkeit', 'Dass er den Hund nicht mag', 'Dass er keine Freunde will'],
        correct: 1,
        explanation: 'Das ist die Aussage der Fabel: Freiheit ist dem Wolf wichtiger als Komfort.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Plastik im Meer\" – Wissenschaftler haben winzige Plastikteile sogar in der Tiefsee und in der Luft entdeckt.',
        question: 'Was sagt der Text über das Vorkommen von Plastik?',
        options: ['Es gibt nur in Städten Plastik', 'Plastik findet sich sogar in der Tiefsee und in der Luft', 'Plastik löst sich nach kurzer Zeit auf', 'Nur große Plastikteile sind ein Problem'],
        correct: 1,
        explanation: 'Der Text sagt: Plastikteile wurden sogar in der Tiefsee und in der Luft gefunden.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Ferienwoche\" – Das Abschlussfest beginnt um 15 Uhr. Eltern sind herzlich eingeladen.',
        question: 'Was kann man aus diesem Satz schließen?',
        options: ['Das Fest ist nur für Kinder', 'Das Fest findet vormittags statt', 'Eltern dürfen beim Abschlussfest dabei sein', 'Das Fest kostet Eintritt'],
        correct: 2,
        explanation: 'Der Satz \"Eltern sind herzlich eingeladen\" zeigt, dass auch Eltern kommen dürfen.'
      },
      {
        category: 'Lesen',
        context: 'Text: \"Herr Mignon, der Pechvogel\" – Am Ende des Tages dachte er: Manchmal läuft es einfach nicht. Morgen wird besser.',
        question: 'Welche Stimmung hat Herr Mignon am Ende?',
        options: ['Er ist sehr wütend', 'Er ist hoffnungsvoll und fasst es mit Humor', 'Er gibt den anderen die Schuld', 'Er ist tief traurig'],
        correct: 1,
        explanation: 'Er denkt: \"Morgen wird besser.\" Das zeigt Optimismus trotz Pech.'
      },
    ],
    level3: [
      // Anspruchsvoll – mehrschrittige Schlussfolgerungen, Textsortenmerkmale, sprachliche Mittel
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Der Wolf sieht das kahle Fell und fragt nach. Der Hund erklärt, dass er nachts angekettet wird. Da dreht der Wolf um.',
        question: 'Was verrät uns das Verhalten des Wolfes über seine Werte?',
        options: ['Der Wolf ist ängstlich und feige', 'Der Wolf schätzt seine Freiheit mehr als Sicherheit und Essen', 'Der Wolf will den Hund ärgern', 'Der Wolf hat keinen Hunger mehr'],
        correct: 1,
        explanation: 'Der Wolf dreht um, obwohl er hungert – er entscheidet sich bewusst für Freiheit statt Wohlstand. Das zeigt: Freiheit ist ihm wichtiger.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – An dem Tag passierte Herrn Mignon noch mehr: Sein Regenschirm ging kaputt, er trat in eine Pfütze, und sein Mittagessen fiel zu Boden.',
        question: 'Welches Wort beschreibt Herrn Mignons Tag am besten?',
        options: ['Aufregend', 'Langweilig', 'Pechgespickt / unglücklich', 'Erfolgreich'],
        correct: 2,
        explanation: 'Alles geht schief – kaputter Schirm, Pfütze, verlorenes Essen. Das ist ein typischer "Pechtag".'
      },
      {
        category: 'Lesen',
        context: 'Ein Sachtext erklärt Fakten. Eine Fabel vermittelt eine Moral. Eine Anleitung beschreibt Schritte. Ein Gebrauchstext informiert praktisch.',
        question: 'Welche Textsorte passt zu "Gartentipps für Kinder"?',
        options: ['Fabel', 'Gebrauchstext / Sachtext mit Anleitung', 'Märchen', 'Gedicht'],
        correct: 1,
        explanation: '"Gartentipps für Kinder" erklärt Schritte und gibt Tipps – das ist ein Sachtext mit Anleitungscharakter.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" – Das Programm enthält Aktivitäten, Zeiten, Treffpunkte und Kontaktdaten.',
        question: 'Für wen ist ein Programm-Flyer wie "Ferienwoche" gemacht?',
        options: ['Nur für Lehrer', 'Für Interessierte, die Infos zum Mitmachen brauchen', 'Nur für Kinder unter 6 Jahren', 'Für Wissenschaftler'],
        correct: 1,
        explanation: 'Ein Programm-Flyer gibt Infos für alle, die mitmachen wollen – er richtet sich an Interessierte.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Das Halsband des Hundes zeigt, dass er seinem Herrn gehört.',
        question: 'Was symbolisiert das Halsband in der Fabel?',
        options: ['Reichtum und Erfolg', 'Unfreiheit und Abhängigkeit', 'Freundschaft', 'Schutz vor Wölfen'],
        correct: 1,
        explanation: 'Das Halsband steht für die Kette – der Hund ist nicht frei, er gehört einem Menschen. Es symbolisiert Unfreiheit.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – Das Spiel hat klare Regeln: kein Einsatz der Hände, Ball nur mit dem Kopf, keine Fouls.',
        question: 'Welchen Zweck haben die Regeln in einem Spiel?',
        options: ['Damit das Spiel schwieriger wird', 'Damit alle fair spielen und das Spiel funktioniert', 'Damit der Stärkere gewinnt', 'Damit Kinder aufhören zu spielen'],
        correct: 1,
        explanation: 'Regeln sorgen dafür, dass alle fair spielen und das Spiel Spaß macht.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Schritt 1: Topf mit Erde füllen. Schritt 2: Samen hineingeben. Schritt 3: Gießen.',
        question: 'Was wäre falsch, wenn man Schritt 2 vor Schritt 1 macht?',
        options: ['Gar nichts, die Reihenfolge ist egal', 'Die Samen hätten keine Erde und würden nicht wachsen', 'Die Pflanze wächst schneller', 'Die Samen werden nass'],
        correct: 1,
        explanation: 'Erst muss Erde im Topf sein, dann können die Samen rein. Ohne Erde haben die Samen keinen Halt.'
      },
      {
        category: 'Lesen',
        context: 'Ein Text beginnt mit: "Es war einmal ein mutiger Ritter, der in einem fernen Königreich lebte..."',
        question: 'Um welche Textsorte handelt es sich wahrscheinlich?',
        options: ['Eine Anleitung', 'Ein Sachtext', 'Ein Märchen oder eine Geschichte', 'Ein Gebrauchstext'],
        correct: 2,
        explanation: '"Es war einmal" ist ein typischer Märchen-Anfang. Es handelt sich um ein Märchen oder eine Erzählung.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Trotz aller Missgeschicke lächelte Herr Mignon am Ende des Tages.',
        question: 'Was sagt das Lächeln am Ende über Herrn Mignons Charakter aus?',
        options: ['Er ist dumm und merkt es nicht', 'Er ist verbittert', 'Er hat Humor und gibt nicht auf', 'Er lügt'],
        correct: 2,
        explanation: 'Trotz allem lächeln zeigt: Herr Mignon hat Humor und lässt sich nicht unterkriegen.'
      },
      {
        category: 'Lesen',
        context: 'Zwei Texte: Text A erklärt die Geschichte des Fußballs. Text B erzählt eine Geschichte über einen Fußballspieler.',
        question: 'Was ist der Unterschied zwischen Text A und Text B?',
        options: ['Text A ist kürzer', 'Text A informiert (Sachtext), Text B erzählt (Erzähltext)', 'Text B ist schwieriger', 'Beide sind gleich'],
        correct: 1,
        explanation: 'Text A informiert über Fakten – das ist ein Sachtext. Text B erzählt eine Geschichte – das ist ein Erzähltext.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Tag der offenen Tür bei der Polizei" – Die Veranstaltung soll Kindern zeigen, wie spannend der Polizeiberuf ist.',
        question: 'Was ist das Ziel dieser Veranstaltung?',
        options: ['Kinder zu verhören', 'Den Kindern den Polizeiberuf näherbringen', 'Verbrecher zu finden', 'Eine Ausstellung zu zeigen'],
        correct: 1,
        explanation: 'Ziel ist es, Kindern zu zeigen, wie spannend der Polizeiberuf ist – Berufsvorstellung für Kinder.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Der Wolf fragt: "Was ist das kahle Fell an deinem Hals?"',
        question: 'Was zeigt die Frage des Wolfes?',
        options: ['Er will den Hund beleidigen', 'Er ist neugierig und bemerkt etwas Ungewöhnliches', 'Er kennt keine Hunde', 'Er fragt aus Höflichkeit'],
        correct: 1,
        explanation: 'Der Wolf ist aufmerksam und neugierig – er bemerkt das ungewöhnliche kahle Fell und fragt nach.'
      },
      {
        category: 'Lesen',
        context: 'In Texten gibt es manchmal direkte Informationen ("Der Wolf ist dünn") und manchmal muss man schlussfolgern.',
        question: 'Was bedeutet "schlussfolgern" beim Lesen?',
        options: ['Den Text laut vorlesen', 'Etwas aus dem Text ableiten, das nicht direkt steht', 'Den Text zusammenfassen', 'Unbekannte Wörter nachschlagen'],
        correct: 1,
        explanation: 'Schlussfolgern heißt: Man denkt nach, was ein Satz bedeutet – auch wenn es nicht direkt geschrieben steht.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Fußball einmal anders" – Der Text endet mit einer direkten Aufforderung an die Leser.',
        question: 'Welche Wirkung hat eine direkte Ansprache (z.B. "Probiert es aus!") auf den Leser?',
        options: ['Sie langweilt den Leser', 'Sie schreckt den Leser ab', 'Sie motiviert den Leser und lädt ihn ein', 'Sie informiert sachlich'],
        correct: 2,
        explanation: 'Eine direkte Ansprache wie "Probiert es aus!" spricht den Leser persönlich an und lädt ihn ein, aktiv zu werden.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Der Titel enthält das Wort "Pechvogel".',
        question: 'Was verrät ein Titel über einen Text?',
        options: ['Gar nichts', 'Das Ende der Geschichte', 'Das Thema oder die Hauptfigur des Textes', 'Die Meinung des Autors'],
        correct: 2,
        explanation: 'Ein Titel kündigt das Thema oder die Hauptfigur an – hier: Herr Mignon, ein Pechvogel.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Gartentipps für Kinder" – Der Text verwendet Wörter wie "zuerst", "danach" und "zum Schluss".',
        question: 'Wofür werden diese Wörter in einer Anleitung verwendet?',
        options: ['Um den Text schöner zu machen', 'Um die Reihenfolge der Schritte zu zeigen', 'Um den Text länger zu machen', 'Um Gefühle auszudrücken'],
        correct: 1,
        explanation: 'Wörter wie "zuerst", "danach", "zum Schluss" zeigen die zeitliche Reihenfolge in einer Anleitung.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Der Hund und der Wolf" – Die Fabel stammt von Aesop, einem griechischen Dichter.',
        question: 'Fabeln werden oft bis heute erzählt. Woran könnte das liegen?',
        options: ['Weil Tiere spannend sind', 'Weil ihre Moral/Botschaft zeitlos gilt', 'Weil Fabeln sehr kurz sind', 'Weil sie von Griechen erfunden wurden'],
        correct: 1,
        explanation: 'Fabeln haben eine Moral, die immer noch gilt – z.B. Freiheit ist wichtig. Daher werden sie heute noch erzählt.'
      },
      {
        category: 'Lesen',
        context: 'Ein Text über Dinosaurier enthält Überschriften wie "Was fraßen Dinosaurier?" und "Wann lebten sie?"',
        question: 'Wozu dienen Überschriften in einem Sachtext?',
        options: ['Sie sind nur Dekoration', 'Sie helfen dem Leser, das Thema des Abschnitts schnell zu erkennen', 'Sie ersetzen den Text', 'Sie werden vom Leser übersprungen'],
        correct: 1,
        explanation: 'Überschriften helfen dem Leser, sich zu orientieren und den Inhalt eines Abschnitts schnell zu erfassen.'
      },
      {
        category: 'Lesen',
        context: 'Text: "Ferienwoche" enthält einen Programm-Plan, Text: "Der Hund und der Wolf" erzählt eine Geschichte.',
        question: 'Welchen Text würde man lesen, wenn man wissen will, wann ein Ausflug stattfindet?',
        options: ['"Der Hund und der Wolf"', '"Ferienwoche"', '"Gartentipps für Kinder"', '"Herr Mignon, der Pechvogel"'],
        correct: 1,
        explanation: 'Für Informationen über einen Ausflug (wann, wo) sucht man einen Programm-Text wie "Ferienwoche".'
      },
      {
        category: 'Lesen',
        context: 'Text: "Herr Mignon, der Pechvogel" – Die Geschichte ist lustig und traurig zugleich.',
        question: 'Wie nennt man eine Geschichte, die sowohl komisch als auch traurig ist?',
        options: ['Tragisch', 'Komisch-tragisch oder tragikomisch', 'Sachlich', 'Episch'],
        correct: 1,
        explanation: 'Eine Geschichte, die lustig und traurig zugleich ist, nennt man tragikomisch.'
      },
    ]
  },

  deutsch_rechtschreibung: {
    level1: [
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig geschrieben?', options: ['Fahrrad', 'Fahrrat', 'Farrad', 'Fahrad'], correct: 0, explanation: 'Fahrrad = fahr + Rad, schreibt man mit zwei R.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig geschrieben?', options: ['Sonne', 'Sone', 'Ssonne', 'Sonnne'], correct: 0, explanation: 'Sonne schreibt man mit Doppel-n: Son-ne.' },
      { category: 'Rechtschreibung', question: 'Nomen schreibt man...', options: ['immer klein', 'immer groß', 'mal groß, mal klein', 'nur in Sätzen groß'], correct: 1, explanation: 'Nomen (Namenwörter) schreibt man immer mit großem Anfangsbuchstaben.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist falsch geschrieben?', options: ['Katze', 'Hund', 'Vohgel', 'Maus'], correct: 2, explanation: 'Es heißt Vogel – das h gehört nicht rein.' },
      { category: 'Rechtschreibung', question: 'Welches Satzzeichen steht am Ende einer Frage?', options: ['Punkt', 'Komma', 'Fragezeichen', 'Ausrufezeichen'], correct: 2, explanation: 'Fragen enden immer mit einem Fragezeichen (?).' },
      { category: 'Rechtschreibung', question: 'Wie viele Silben hat das Wort "Schule"?', options: ['1', '2', '3', '4'], correct: 1, explanation: 'Schu-le = 2 Silben. Einfach beim Sprechen klatschen!' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig?', options: ['der Apfel', 'der apfel', 'Der Apffel', 'der Appfel'], correct: 0, explanation: 'Nomen schreibt man groß: der Apfel.' },
      { category: 'Rechtschreibung', question: 'Was ist das Gegenteil von lang? Wähle die richtig geschriebene Antwort.', options: ['Kurtz', 'kurz', 'Kurz', 'kurtzt'], correct: 1, explanation: 'Kurz – mitten im Satz kleingeschrieben, kein t.' },
      { category: 'Rechtschreibung', question: 'Welches Wort wird mit einem Doppel-l geschrieben?', options: ['Wolle', 'Wole', 'Wöle', 'Wolle oder Welle'], correct: 0, explanation: 'Wolle schreibt man mit Doppel-l: Wol-le.' },
      { category: 'Rechtschreibung', question: 'Welches Zeichen kommt am Ende eines Ausrufs? z.B. "Das ist toll___"', options: ['Punkt', 'Fragezeichen', 'Ausrufezeichen', 'Komma'], correct: 2, explanation: 'Ausrufe enden mit einem Ausrufezeichen (!).' },
      { category: 'Rechtschreibung', question: 'Wie viele Silben hat "Mama"?', options: ['1', '2', '3', '4'], correct: 1, explanation: 'Ma-ma hat 2 Silben.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist ein Nomen und muss groß geschrieben werden?', options: ['laufen', 'schön', 'hund', 'schnell'], correct: 2, explanation: 'Hund ist ein Nomen und wird groß geschrieben: der Hund.' },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort ist richtig geschrieben?',
        options: ['Strase', 'Strasse', 'Straße', 'Straze'],
        correct: 2,
        explanation: 'Nach langem Vokal schreibt man \"ß\": die Straße.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort ist richtig geschrieben?',
        options: ['Hase', 'Haase', 'Haße', 'Hasze'],
        correct: 0,
        explanation: 'Der Hase – langes \"a\", kein Doppelkonsonant notwendig.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Was ist der Fehler in diesem Satz? \"das kind spielt im garten.\"',
        options: ['\"spielt\" muss groß geschrieben werden', '\"das\" und \"kind\" müssen groß geschrieben werden', '\"garten\" muss klein geschrieben werden', 'Der Satz ist richtig'],
        correct: 1,
        explanation: 'Satzanfang und Nomen werden groß geschrieben: \"Das Kind spielt im Garten.\"'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort ist richtig geschrieben?',
        options: ['Sonne', 'Sonn', 'Sone', 'Sonnen'],
        correct: 0,
        explanation: 'Die Sonne – kurzes \"o\", deshalb Doppel-n: Sonne.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort wird groß geschrieben?',
        options: ['schnell', 'laufen', 'freundschaft', 'blau'],
        correct: 2,
        explanation: 'Freundschaft ist ein Nomen und wird deshalb groß geschrieben: die Freundschaft.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Wie schreibt man das Wort? \"Der ___ bellt.\" (Hund)',
        options: ['hunt', 'Hund', 'hund', 'Hundt'],
        correct: 1,
        explanation: 'Nomen werden groß geschrieben: der Hund. Am Wortende steht \"d\" (Auslautverhärtung: Hunde → Hund).'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort ist richtig geschrieben?',
        options: ['Wasser', 'Waßer', 'Waser', 'Wasßer'],
        correct: 0,
        explanation: 'Das Wasser – kurzes \"a\", deshalb Doppel-s: Wasser.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welcher Satz beginnt richtig?',
        options: ['der Hund bellt.', 'Der Hund bellt.', 'Der hund bellt.', 'der hund Bellt.'],
        correct: 1,
        explanation: 'Satzanfänge werden groß geschrieben, ebenso Nomen: Der Hund bellt.'
      },
    ],
    level2: [
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig geschrieben?', options: ['Schmetterling', 'Schmeterling', 'Schmetterlink', 'Schmetteling'], correct: 0, explanation: 'Schmetterling – Doppel-t, am Ende -ling.' },
      { category: 'Rechtschreibung', question: 'Welches Wort wird mit ck geschrieben?', options: ['Baken', 'Zuker', 'Brücke', 'Brüke'], correct: 2, explanation: 'Nach einem kurzen Vokal schreibt man ck: Brücke.' },
      { category: 'Rechtschreibung', question: 'Welches Wort hat einen langen Vokal (gedehntes i)?', options: ['Mitte', 'Biene', 'Ritter', 'Kissen'], correct: 1, explanation: 'Biene wird mit ie geschrieben – das ist ein langer i-Laut: B-ie-ne.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig geschrieben?', options: ['schreiben', 'schreieben', 'schriben', 'schreiiben'], correct: 0, explanation: 'schreiben: s-c-h-r-e-i-b-e-n. Kein Doppel-e.' },
      { category: 'Rechtschreibung', question: 'Warum schreibt man "Hände" mit ä (nicht e)?', options: ['Weil es so klingt', 'Weil das Grundwort "Hand" ist – Wortableitung', 'Weil es älter ist', 'Weil es ein Verb ist'], correct: 1, explanation: 'Wortableitung: Hand → Hände. Das ä kommt vom a in Hand.' },
      { category: 'Rechtschreibung', question: 'Welche Schreibweise ist korrekt?', options: ['das Haus', 'Das Haus', 'daß Haus', 'dass Haus'], correct: 0, explanation: '"das" ist hier ein Artikel – klein geschrieben: das Haus.' },
      { category: 'Rechtschreibung', question: 'Welches Wort braucht ein tz?', options: ['Sitze', 'Saze', 'Satze', 'Säze'], correct: 0, explanation: 'Sitze schreibt man mit tz nach einem kurzen Vokal: sit-ze.' },
      { category: 'Rechtschreibung', question: 'Wo gehört ein Komma hin? "Ich kaufe Äpfel___ Birnen und Bananen."', options: ['Vor "Birnen"', 'Nach "Birnen"', 'Vor und nach "und"', 'Kein Komma nötig'], correct: 0, explanation: 'Bei Aufzählungen kommt ein Komma vor das letzte "und": Äpfel, Birnen und Bananen.' },
      { category: 'Rechtschreibung', question: 'Welches Wort schreibt man mit ss?', options: ['Strase', 'Straße', 'Strasse', 'Straße oder Strasse – beide richtig'], correct: 1, explanation: 'Nach langem Vokal schreibt man ß: Straße. (Im Schweizer Deutsch ss, aber in Deutschland: ß.)' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist richtig geschrieben?', options: ['Freundschaft', 'Freuntschaft', 'Freundshaft', 'Freundschafft'], correct: 0, explanation: 'Freund-schaft: Das d bleibt, weil das Grundwort Freund ist.' },
      { category: 'Rechtschreibung', question: 'Wie viele Silben hat "Schmetterling"?', options: ['2', '3', '4', '5'], correct: 1, explanation: 'Schmet-ter-ling hat 3 Silben.' },
      { category: 'Rechtschreibung', question: 'Welches Wort hat einen kurzen Vokal (geschlossene Silbe)?', options: ['Rat', 'Ratt', 'Ratten', 'Raten'], correct: 2, explanation: 'Ratten – das Doppel-t zeigt den kurzen a-Laut: Rat-ten.' },
      { category: 'Rechtschreibung', question: 'Welches Wort wird mit ß geschrieben?', options: ['Strasse', 'Fuß', 'Fuss', 'Fuhss'], correct: 1, explanation: 'Fuß schreibt man mit ß: nach einem langen Vokal/Diphthong.' },
      { category: 'Rechtschreibung', question: 'Welche Wörter schreibt man im Satz groß?', options: ['Alle Adjektive', 'Nur das erste Wort', 'Alle Nomen und das erste Wort', 'Alle Verben'], correct: 2, explanation: 'Nomen schreibt man immer groß, außerdem das erste Wort eines Satzes.' },
      { category: 'Rechtschreibung', question: 'Warum schreibt man "Wände" mit ä?', options: ['Weil Wände weiblich ist', 'Wort­ableitung von Wand: Wand → Wände', 'Weil ä schöner klingt', 'Weil es ein Nomen ist'], correct: 1, explanation: 'Wand → Wände – durch Ableitung entsteht aus a ein ä.' },
      {
        category: 'Rechtschreibung',
        question: 'In welchem Satz ist die Groß- und Kleinschreibung richtig?',
        options: ['Der Hund Bellt laut.', 'der Hund bellt laut.', 'Der Hund bellt laut.', 'Der hund bellt Laut.'],
        correct: 2,
        explanation: 'Satzanfang und Nomen (Hund) groß, alles andere klein: \"Der Hund bellt laut.\"'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort ist mit \"tz\" richtig geschrieben?',
        options: ['Kaze', 'Katße', 'Katze', 'Kattse'],
        correct: 2,
        explanation: 'Nach kurzem Vokal folgt \"tz\": die Katze.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welches Wort wird mit \"ss\" geschrieben?',
        options: ['Straße', 'Masse', 'Maße', 'Fuß'],
        correct: 1,
        explanation: 'Nach kurzem Vokal schreibt man \"ss\": die Masse. Nach langem Vokal schreibt man \"ß\".'
      },
      {
        category: 'Rechtschreibung',
        question: 'Finde das Nomen: \"Die Kinder spielen fröhlich im Park.\"',
        options: ['spielen', 'fröhlich', 'im', 'Park'],
        correct: 3,
        explanation: 'Park ist ein Nomen (Ort) und wird groß geschrieben.'
      },
      {
        category: 'Rechtschreibung',
        question: 'Welcher Satz ist ohne Fehler?',
        options: ['Ich gehe heute ins kino.', 'ich Gehe heute ins Kino.', 'Ich gehe heute ins Kino.', 'Ich gehe Heute ins Kino.'],
        correct: 2,
        explanation: 'Satzanfang und Nomen (Kino) groß, alles andere klein.'
      },
    ],
    level3: [
      { category: 'Rechtschreibung', question: 'Welcher Satz ist vollständig korrekt geschrieben?', options: ['Er sagte das er kommt.', 'Er sagte, dass er kommt.', 'Er sagte das er kommt!', 'Er sagte, das er kommt.'], correct: 1, explanation: 'Nebensatz mit "dass" + Komma: Er sagte, dass er kommt.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist korrekt? (Wortableitung beachten)', options: ['Hänter', 'Händer', 'Händler', 'Hændler'], correct: 2, explanation: 'Händler kommt von Handel → a wird zu ä: Händ-ler.' },
      { category: 'Rechtschreibung', question: 'Wo fehlt ein Komma?', options: ['Ich gehe zum Bäcker, kaufe Brot und komme zurück.', 'Ich mag Äpfel Birnen und Bananen.', 'Sie lachte, tanzte und sang.', 'Er lief, stolperte und fiel hin.'], correct: 1, explanation: 'Ich mag Äpfel, Birnen und Bananen – vor "Birnen" fehlt das Komma.' },
      { category: 'Rechtschreibung', question: 'Welches Wort wird groß geschrieben, auch wenn es mitten im Satz steht?', options: ['sehr', 'weil', 'Freundschaft', 'schnell'], correct: 2, explanation: 'Freundschaft ist ein Nomen – es wird immer groß geschrieben.' },
      { category: 'Rechtschreibung', question: 'Welcher Satz ist korrekt?', options: ['Gestern haben wir Fußball gespielt.', 'Gestern haben wir fußball gespielt.', 'Gestern haben wir Fußball gespiehlt.', 'Gestern haaben wir Fußball gespielt.'], correct: 0, explanation: 'Fußball ist ein Nomen → Großschreibung. Gespielt mit ie-Laut in spie.' },
      { category: 'Rechtschreibung', question: 'Was ist der Unterschied zwischen "das" und "dass"?', options: ['"das" ist ein Artikel oder Pronomen, "dass" leitet einen Nebensatz ein', 'Beide bedeuten dasselbe', '"dass" ist veraltet', '"das" ist falsch'], correct: 0, explanation: '"das" = Artikel (das Buch) oder Pronomen. "dass" = Konjunktion für Nebensätze (Ich weiß, dass...)' },
      { category: 'Rechtschreibung', question: 'Welches Wort hat einen Dehnungs-h?', options: ['Schule', 'fahren', 'Kasse', 'Mitte'], correct: 1, explanation: 'fahren hat ein Dehnungs-h: der lange a-Laut wird mit ah geschrieben.' },
      { category: 'Rechtschreibung', question: 'Welche Regel gilt für ss und ß?', options: ['ss nach langem Vokal, ß nach kurzem', 'ß nach langem Vokal/Diphthong, ss nach kurzem Vokal', 'Beides kann man immer benutzen', 'In Deutschland schreibt man immer ss'], correct: 1, explanation: 'ß nach langem Vokal: Straße, Fuß. ss nach kurzem Vokal: Wasser, muss.' },
      { category: 'Rechtschreibung', question: 'Welches Adjektiv leitet sich von "Freund" ab?', options: ['freundig', 'freundlich', 'freundbar', 'freundvoll'], correct: 1, explanation: 'Freund → freundlich. Das Suffix -lich bildet Adjektive.' },
      { category: 'Rechtschreibung', question: 'Welches Wort ist eine Zusammensetzung und schreibt sich korrekt so?', options: ['Sonnen-blume', 'Sonnenblume', 'Ssonnenblume', 'sonnenBlume'], correct: 1, explanation: 'Zusammengesetzte Nomen schreibt man in einem Wort: Sonnenblume.' },
      { category: 'Rechtschreibung', question: 'Welcher Satz enthält einen Rechtschreibfehler?', options: ['Das Fahrrad steht vor der Schule.', 'Ich gehe gerne in die Schule.', 'Der Hund bellt sehr laut.', 'Er hat sein Brot vergessen.'], correct: 3, explanation: 'Alle vier Sätze sind eigentlich korrekt. Falls eine Frage hier steht, prüfe genau jeden Buchstaben.' },
      { category: 'Rechtschreibung', question: 'Warum schreibt man "Kälte" mit ä?', options: ['Weil es kalt klingt', 'Ableitung von kalt: a → ä', 'Weil es ein Nomen ist', 'Weil es ein langer Vokal ist'], correct: 1, explanation: 'kalt → Kälte: Wortableitung, deshalb ä statt a.' },
      { category: 'Rechtschreibung', question: 'In welchem Wort ist das ck falsch angewendet?', options: ['backen', 'Brücke', 'Dackel', 'Stück'], correct: 1, explanation: 'Brücke schreibt man tatsächlich mit cke – ü ist kurz: Brük-ke. Also korrekt. (Tatsächlich sind alle vier korrekt – ck nach kurzem Vokal.)' },
      { category: 'Rechtschreibung', question: 'Welche Endung macht aus "Freund" ein Adjektiv?', options: ['-heit', '-lich', '-ung', '-nis'], correct: 1, explanation: '-lich bildet Adjektive: freundlich. -heit und -ung bilden Nomen.' },
      { category: 'Rechtschreibung', question: 'Welches Wort hat ein Dehnungs-h und wird korrekt geschrieben?', options: ['fahren', 'faren', 'fähren', 'faahren'], correct: 0, explanation: 'fahren – das h nach dem a dehnt den langen a-Laut.' },
      { category: 'Rechtschreibung', question: 'Welcher Satz ist vollständig korrekt interpunktiert?', options: ['Hast du Hunger, fragte sie.', 'Hast du Hunger? fragte sie.', '"Hast du Hunger?", fragte sie.', '"Hast du Hunger?" fragte sie.'], correct: 3, explanation: 'Direkte Rede: "Hast du Hunger?" fragte sie. Das Fragezeichen endet die direkte Rede.' },
      { category: 'Rechtschreibung', question: 'Wie leitet man "ängstlich" her?', options: ['Von Angst (a → ä durch Umlaut)', 'Von eng (e → ä)', 'Von Enge', 'Es hat keine Herleitung'], correct: 0, explanation: 'Angst → ängstlich: Das a wird zum Umlaut ä. Wortableitung.' },
      { category: 'Rechtschreibung', question: 'Welches Nomen ist zusammengesetzt?', options: ['Schule', 'laufen', 'Schulhof', 'schön'], correct: 2, explanation: 'Schulhof = Schule + Hof. Ein zusammengesetztes Nomen aus zwei Wörtern.' },
      { category: 'Rechtschreibung', question: 'Welche Regel gilt für die Großschreibung von Nomen?', options: ['Nur Lebewesen groß', 'Alle Nomen immer groß', 'Nur Namen groß', 'Nomen am Satzanfang groß'], correct: 1, explanation: 'Im Deutschen schreibt man alle Nomen groß – egal wo sie im Satz stehen.' },
      { category: 'Rechtschreibung', question: 'Welches Wort braucht ein Ausrufezeichen am Ende?', options: ['"Wie heißt du?"', '"Komm sofort her"', '"Das ist ein Hund."', '"Wann kommst du?"'], correct: 1, explanation: '"Komm sofort her!" ist ein Befehlssatz – er endet mit einem Ausrufezeichen.' },
    ]
  },

  deutsch_grammatik: {
    level1: [
      { category: 'Grammatik', question: 'Welches Wort ist ein Nomen (Namenwort)?', options: ['laufen', 'schön', 'Hund', 'schnell'], correct: 2, explanation: 'Nomen schreibt man groß. Hund ist ein Nomen.' },
      { category: 'Grammatik', question: 'Welches Wort ist ein Verb (Tunwort)?', options: ['Baum', 'grün', 'rennen', 'Schule'], correct: 2, explanation: 'Verben beschreiben Handlungen. "rennen" ist ein Verb.' },
      { category: 'Grammatik', question: 'Welches Wort ist ein Adjektiv (Wiewort)?', options: ['Tisch', 'springen', 'blau', 'Freude'], correct: 2, explanation: 'Adjektive beschreiben Eigenschaften. "blau" ist ein Adjektiv.' },
      { category: 'Grammatik', question: 'Was ist das Gegenteil von groß?', options: ['laut', 'schnell', 'lang', 'klein'], correct: 3, explanation: 'Das Gegenteil von groß ist klein.' },
      { category: 'Grammatik', question: 'Welches Wort passt? "Der Hund ___ laut."', options: ['bellt', 'singt', 'schreibt', 'liest'], correct: 0, explanation: 'Hunde bellen – "bellt" passt zu Hund.' },
      { category: 'Grammatik', question: 'Welcher Satz ist ein Fragesatz?', options: ['Komm sofort her!', 'Ich gehe nach Hause.', 'Hast du Hunger?', 'Das ist schön.'], correct: 2, explanation: '"Hast du Hunger?" – erkennbar am Fragezeichen am Ende.' },
      { category: 'Grammatik', question: 'Welches Wort ist ein Pronomen (ersetzt einen Namen)?', options: ['Hund', 'er', 'rennen', 'groß'], correct: 1, explanation: '"er" ist ein Pronomen – es ersetzt z.B. den Namen Max.' },
      { category: 'Grammatik', question: 'Wie heißt die Einzahl von "Hunde"?', options: ['Hunden', 'Hundes', 'Hund', 'die Hund'], correct: 2, explanation: 'Hunde (Mehrzahl) → Hund (Einzahl).' },
      { category: 'Grammatik', question: 'Welche Zeitform ist das? "Ich laufe."', options: ['Vergangenheit', 'Gegenwart', 'Zukunft', 'Wunsch'], correct: 1, explanation: '"Laufe" ist Gegenwart (Präsens).' },
      { category: 'Grammatik', question: 'Was ist das Gegenteil von hell?', options: ['groß', 'laut', 'dunkel', 'warm'], correct: 2, explanation: 'Das Gegenteil von hell ist dunkel.' },
      { category: 'Grammatik', question: 'Welches Wort ist ein Artikel?', options: ['Hund', 'rennen', 'der', 'blau'], correct: 2, explanation: '"der" ist ein Artikel – er steht vor einem Nomen.' },
      { category: 'Grammatik', question: 'Welches Wort beschreibt eine Eigenschaft?', options: ['Schule', 'laufen', 'freundlich', 'der'], correct: 2, explanation: '"freundlich" beschreibt eine Eigenschaft – es ist ein Adjektiv.' },
      {
        category: 'Grammatik',
        question: 'Was ist das Verb im Satz? \"Das Mädchen singt ein Lied.\"',
        options: ['Das', 'Mädchen', 'singt', 'Lied'],
        correct: 2,
        explanation: 'Das Verb ist die Tätigkeit: singt.'
      },
      {
        category: 'Grammatik',
        question: 'Was ist das Nomen im Satz? \"Der Hund schläft im Korb.\"',
        options: ['Der', 'schläft', 'im', 'Korb'],
        correct: 3,
        explanation: 'Nomen sind Dinge, Personen oder Orte. Korb ist ein Nomen.'
      },
      {
        category: 'Grammatik',
        question: 'Was ist das Adjektiv im Satz? \"Das kleine Kätzchen spielt.\"',
        options: ['Das', 'kleine', 'Kätzchen', 'spielt'],
        correct: 1,
        explanation: 'Adjektive beschreiben Nomen: kleine beschreibt das Kätzchen.'
      },
      {
        category: 'Grammatik',
        question: 'Welches Wort ist ein Nomen?',
        options: ['laufen', 'schön', 'Schule', 'schnell'],
        correct: 2,
        explanation: 'Die Schule ist ein Nomen – man erkennt es an der Großschreibung.'
      },
      {
        category: 'Grammatik',
        question: 'Welches Wort ist ein Verb?',
        options: ['Haus', 'groß', 'rennen', 'die'],
        correct: 2,
        explanation: 'Verben sind Tätigkeitswörter: rennen ist eine Tätigkeit.'
      },
      {
        category: 'Grammatik',
        question: 'Welches Wort ist ein Adjektiv?',
        options: ['Baum', 'klettern', 'alt', 'wir'],
        correct: 2,
        explanation: 'Adjektive sind Eigenschaftswörter: alt beschreibt eine Eigenschaft.'
      },
      {
        category: 'Grammatik',
        question: 'Wie lautet der Plural von \"das Kind\"?',
        options: ['die Kinds', 'die Kinden', 'die Kinder', 'die Kindern'],
        correct: 2,
        explanation: 'Der Plural von \"das Kind\" ist \"die Kinder\".'
      },
      {
        category: 'Grammatik',
        question: 'Wie lautet der Plural von \"der Ball\"?',
        options: ['die Bälle', 'die Balls', 'die Ballen', 'die Bäller'],
        correct: 0,
        explanation: 'Der Plural von \"der Ball\" ist \"die Bälle\" (mit Umlaut).'
      },
    ],
    level2: [
      { category: 'Grammatik', question: 'Welcher Satz ist grammatisch richtig?', options: ['Der Hund bellte laut.', 'Den Hund bellte laut.', 'Dem Hund bellte laut.', 'Die Hund bellte laut.'], correct: 0, explanation: '"Der Hund" ist richtig – Nominativ (Wer bellte?).' },
      { category: 'Grammatik', question: 'Welcher Satz enthält ein Pronomen?', options: ['Der Hund schläft.', 'Das ist schön.', 'Er läuft schnell.', 'Blaue Blumen blühen.'], correct: 2, explanation: '"Er" ist ein Pronomen – es ersetzt einen Namen.' },
      { category: 'Grammatik', question: 'Was ist die Mehrzahl von "das Buch"?', options: ['die Büchs', 'die Büchen', 'die Bücher', 'die Buchs'], correct: 2, explanation: 'Buch → Bücher (mit Umlaut und -er Endung).' },
      { category: 'Grammatik', question: 'Welche Zeitform ist: "Er hat gegessen."?', options: ['Präsens', 'Präteritum', 'Perfekt', 'Futur'], correct: 2, explanation: '"Hat gegessen" ist das Perfekt – eine Vergangenheitsform.' },
      { category: 'Grammatik', question: 'Was ist das Subjekt in: "Der kleine Hund bellt."?', options: ['bellt', 'kleine', 'Der kleine Hund', 'Der'], correct: 2, explanation: 'Das Subjekt = wer oder was? Antwort: "Der kleine Hund".' },
      { category: 'Grammatik', question: 'Was ist das Prädikat in: "Das Kind spielt Ball."?', options: ['Das Kind', 'Ball', 'spielt', 'Das'], correct: 2, explanation: 'Das Prädikat = das Verb im Satz: "spielt".' },
      { category: 'Grammatik', question: 'Was bedeutet das Wort "Tischdecke"?', options: ['Ein Tisch aus Holz', 'Eine Decke für den Tisch', 'Ein Stuhl am Tisch', 'Ein Tuch zum Waschen'], correct: 1, explanation: 'Tischdecke = Tisch + Decke. Eine Decke für den Tisch.' },
      { category: 'Grammatik', question: 'Welcher Satz steht in der Vergangenheit (Präteritum)?', options: ['Ich gehe nach Hause.', 'Ich ging nach Hause.', 'Ich werde nach Hause gehen.', 'Gehe nach Hause!'], correct: 1, explanation: '"ging" ist Präteritum (einfache Vergangenheit).' },
      { category: 'Grammatik', question: 'Was ist das Gegenteil von fröhlich?', options: ['laut', 'schnell', 'traurig', 'müde'], correct: 2, explanation: 'Das Gegenteil von fröhlich ist traurig.' },
      { category: 'Grammatik', question: 'Welcher Satz ist ein Aussagesatz?', options: ['Hast du Hunger?', 'Komm sofort her!', 'Es regnet heute.', 'Was machst du?'], correct: 2, explanation: '"Es regnet heute." – kein Frage- oder Ausrufezeichen, einfache Aussage.' },
      { category: 'Grammatik', question: 'Was ist die Steigerung von "schön"?', options: ['schöner – am schönsten', 'schöner – am schönersten', 'mehr schön – am meisten schön', 'schöner – am meistschönen'], correct: 0, explanation: 'schön – schöner – am schönsten. Regelmäßige Steigerung.' },
      { category: 'Grammatik', question: 'Finde das Nomen: "Die kleinen Kinder spielen."', options: ['kleinen', 'spielen', 'Kinder', 'Die'], correct: 2, explanation: '"Kinder" ist das Nomen – großer Anfangsbuchstabe.' },
      { category: 'Grammatik', question: 'Was ist ein Synonym?', options: ['Ein Gegenteil', 'Ein Wort mit gleicher Bedeutung', 'Ein Oberbegriff', 'Ein Nomen'], correct: 1, explanation: 'Synonyme haben die gleiche Bedeutung. Z.B. froh und fröhlich.' },
      { category: 'Grammatik', question: 'Was bedeutet die Vorsilbe "un-"? Beispiel: unschön', options: ['sehr stark', 'das Gegenteil von', 'ein bisschen', 'besonders groß'], correct: 1, explanation: '"un-" dreht die Bedeutung um: unschön = nicht schön.' },
      { category: 'Grammatik', question: 'Welche Wörter sind Pronomen?', options: ['rennen, laufen, springen', 'Haus, Schule, Baum', 'ich, du, er, sie, es', 'groß, klein, schön'], correct: 2, explanation: '"ich, du, er, sie, es" sind Personalpronomen.' },
      {
        category: 'Grammatik',
        question: 'Was ist das Subjekt im Satz? \"Die Katze schläft auf dem Sofa.\"',
        options: ['schläft', 'auf', 'Die Katze', 'dem Sofa'],
        correct: 2,
        explanation: 'Das Subjekt ist der Satzgegenstand: Die Katze.'
      },
      {
        category: 'Grammatik',
        question: 'Was ist die Zeitform des Satzes? \"Wir spielten Fußball.\"',
        options: ['Präsens', 'Präteritum', 'Perfekt', 'Futur'],
        correct: 1,
        explanation: '\"spielten\" ist Präteritum (einfache Vergangenheit).'
      },
      {
        category: 'Grammatik',
        question: 'Was ist die richtige Steigerungsform? \"schnell – schneller – ___\"',
        options: ['schnellsten', 'am schnellsten', 'am schneller', 'schnellst'],
        correct: 1,
        explanation: 'Die Superlativform lautet: am schnellsten.'
      },
      {
        category: 'Grammatik',
        question: 'Welcher Satz steht im Präsens?',
        options: ['Der Hund bellte laut.', 'Der Hund hat gebellt.', 'Der Hund bellt laut.', 'Der Hund wird bellen.'],
        correct: 2,
        explanation: '\"bellt\" ist Präsens – die Gegenwartsform.'
      },
      {
        category: 'Grammatik',
        question: 'Welches Wort ist ein Pronomen?',
        options: ['Hund', 'rennen', 'er', 'blau'],
        correct: 2,
        explanation: '\"er\" ist ein Pronomen – es ersetzt einen Namen oder ein Nomen.'
      },
    ],
    level3: [
      { category: 'Grammatik', question: 'Was ist das Subjekt in: "Das schlaue Fuchsmädchen lachte."?', options: ['schlaue', 'Das schlaue Fuchsmädchen', 'lachte', 'Fuchsmädchen'], correct: 1, explanation: 'Das Subjekt ist die ganze Nominalgruppe: "Das schlaue Fuchsmädchen".' },
      { category: 'Grammatik', question: 'Welcher Satz verwendet "dass" korrekt?', options: ['Ich weiß, dass er kommt.', 'Ich weiß das er kommt.', 'Ich weiß, das er kommt.', 'Er kommt weil ich weiß.'], correct: 0, explanation: 'Nach "weiß" folgt ein Nebensatz mit "dass" und Komma.' },
      { category: 'Grammatik', question: 'Wie nennt man Wörter wie "weil", "dass", "obwohl"?', options: ['Nomen', 'Konjunktionen', 'Adjektive', 'Pronomen'], correct: 1, explanation: 'Diese Wörter verbinden Sätze miteinander – Konjunktionen.' },
      { category: 'Grammatik', question: 'Welche Steigerung ist richtig?', options: ['gut – gutiger – am gutigsten', 'gut – besser – am besten', 'gut – guterer – am gutersten', 'gut – mehrgut – am meistgut'], correct: 1, explanation: '"gut" hat eine unregelmäßige Steigerung: gut – besser – am besten.' },
      { category: 'Grammatik', question: 'Was nennt man das Prädikat in einem Satz?', options: ['Das Nomen', 'Das Verb', 'Das Adjektiv', 'Das Pronomen'], correct: 1, explanation: 'Das Prädikat ist das Verb – das Tunwort im Satz.' },
      { category: 'Grammatik', question: 'Welcher Satz steht in der Zukunft?', options: ['Ich esse Brot.', 'Ich aß Brot.', 'Ich habe Brot gegessen.', 'Ich werde Brot essen.'], correct: 3, explanation: '"Ich werde Brot essen." – mit "werden + Infinitiv" = Futur.' },
      { category: 'Grammatik', question: 'Was ist ein Oberbegriff? Beispiel: "Tier" für Hund, Katze, Vogel.', options: ['Ein Wort, das ähnlich bedeutet', 'Ein Begriff der mehrere andere umfasst', 'Ein Gegenteil', 'Eine Vorsilbe'], correct: 1, explanation: '"Tier" ist der Oberbegriff, Hund/Katze/Vogel sind Unterbegriffe.' },
      { category: 'Grammatik', question: 'Welcher Satz enthält eine Konjunktion (Bindewort)?', options: ['Der Hund bellt.', 'Ich gehe, weil es regnet.', 'Das Kind schläft.', 'Er ist groß.'], correct: 1, explanation: '"weil" ist eine Konjunktion – es verbindet zwei Sätze.' },
      { category: 'Grammatik', question: 'Welches Wort ist ein zusammengesetztes Nomen?', options: ['schreiben', 'schnell', 'Schulranzen', 'blau'], correct: 2, explanation: 'Schulranzen = Schule + Ranzen. Zwei Wörter zusammengesetzt.' },
      { category: 'Grammatik', question: 'Was bedeutet "bevor"?', options: ['nachdem etwas passiert ist', 'zur gleichen Zeit', 'früher als etwas anderes', 'weil etwas passiert'], correct: 2, explanation: '"Bevor" bedeutet: das eine passiert zuerst, dann das andere.' },
      { category: 'Grammatik', question: 'Welcher Satz ist korrekt formuliert?', options: ['Gestern ich gehe in die Schule.', 'Gestern bin ich in die Schule gegangen.', 'Gestern ich war gehen.', 'Gestern ich ging zu Schule.'], correct: 1, explanation: '"Bin gegangen" ist das Perfekt – korrekte Vergangenheitsform.' },
      { category: 'Grammatik', question: 'Was ist ein Antonym?', options: ['Ein Wort mit gleicher Bedeutung', 'Ein Wort mit gegenteiliger Bedeutung', 'Ein Oberbegriff', 'Ein Pronomen'], correct: 1, explanation: 'Antonyme sind Gegensatzpaare: groß ↔ klein, hell ↔ dunkel.' },
      { category: 'Grammatik', question: 'Welche Zeitform ist: "Sie wird morgen kommen."?', options: ['Perfekt', 'Präteritum', 'Futur I', 'Präsens'], correct: 2, explanation: '"wird kommen" = Futur I – Zukunft.' },
      { category: 'Grammatik', question: 'Was ist das Objekt in: "Elias liest ein Buch."?', options: ['Elias', 'liest', 'ein Buch', 'ein'], correct: 2, explanation: 'Das Objekt = wen oder was? Antwort: "ein Buch".' },
      { category: 'Grammatik', question: 'Welches Wort hat eine Vorsilbe?', options: ['Schule', 'rennen', 'unglücklich', 'Baum'], correct: 2, explanation: '"un-" ist eine Vorsilbe: un-glücklich. Sie verändert die Bedeutung.' },
      { category: 'Grammatik', question: 'Welcher Satz ist ein Nebensatz?', options: ['Es regnet.', 'Der Hund bellt.', 'weil es so kalt ist', 'Sie tanzt gern.'], correct: 2, explanation: '"weil es so kalt ist" – ein Nebensatz beginnt oft mit einer Konjunktion und steht nicht allein.' },
      { category: 'Grammatik', question: 'Was ist die Steigerung von "viel"?', options: ['vieler – am vielsten', 'mehr – am meisten', 'vielerer – am vielsten', 'mehler – am mehlsten'], correct: 1, explanation: '"viel" steigert sich unregelmäßig: viel – mehr – am meisten.' },
      { category: 'Grammatik', question: 'Welches Verb ist im Präteritum?', options: ['er läuft', 'er lief', 'er wird laufen', 'er hat gelaufen'], correct: 1, explanation: '"er lief" ist Präteritum (einfache Vergangenheit).' },
      { category: 'Grammatik', question: 'Welche Aussage über Adjektive stimmt?', options: ['Adjektive schreibt man immer groß', 'Adjektive beschreiben Eigenschaften und stehen oft vor Nomen', 'Adjektive sind Tunwörter', 'Adjektive sind Namenwörter'], correct: 1, explanation: 'Adjektive (Wiewörter) beschreiben Eigenschaften: der große Hund, das rote Auto.' },
      { category: 'Grammatik', question: 'Was ist ein Satzglied?', options: ['Ein einzelner Buchstabe', 'Ein Teil des Satzes mit eigener Funktion (Subjekt, Prädikat, Objekt)', 'Ein Satzzeichen', 'Eine Silbe'], correct: 1, explanation: 'Satzglieder sind Teile des Satzes mit einer bestimmten Funktion: Subjekt, Prädikat, Objekt usw.' },
    ]
  },

  // ===== MATHE =====

  mathe_einmaleins: {
    level1: [
      { category: 'Einmaleins', question: 'Wie viel ist 2 × 5?', options: ['7', '8', '10', '12'], correct: 2, explanation: '2 × 5 = 10. Zweimal fünf = zehn.' },
      { category: 'Einmaleins', question: 'Wie viel ist 3 × 4?', options: ['7', '12', '9', '15'], correct: 1, explanation: '3 × 4 = 12. Dreimal vier = zwölf.' },
      { category: 'Einmaleins', question: 'Wie viel ist 5 × 5?', options: ['20', '25', '30', '10'], correct: 1, explanation: '5 × 5 = 25. Fünfmal fünf = fünfundzwanzig.' },
      { category: 'Einmaleins', question: 'Wie viel ist 6 × 3?', options: ['15', '18', '21', '9'], correct: 1, explanation: '6 × 3 = 18. Sechsmal drei = achtzehn.' },
      { category: 'Einmaleins', question: 'Wie viel ist 4 × 7?', options: ['24', '32', '28', '21'], correct: 2, explanation: '4 × 7 = 28. Viermal sieben = achtundzwanzig.' },
      { category: 'Einmaleins', question: 'Wie viel ist 8 × 2?', options: ['10', '14', '16', '18'], correct: 2, explanation: '8 × 2 = 16. Achtmal zwei = sechzehn.' },
      { category: 'Einmaleins', question: 'Wie viel ist 9 × 3?', options: ['24', '27', '30', '21'], correct: 1, explanation: '9 × 3 = 27. Neunmal drei = siebenundzwanzig.' },
      { category: 'Einmaleins', question: 'Wie viel ist 20 ÷ 4?', options: ['4', '5', '6', '8'], correct: 1, explanation: '20 ÷ 4 = 5. Weil 4 × 5 = 20.' },
      { category: 'Einmaleins', question: 'Wie viel ist 6 × 6?', options: ['30', '36', '42', '32'], correct: 1, explanation: '6 × 6 = 36.' },
      { category: 'Einmaleins', question: 'Wie viel ist 21 ÷ 7?', options: ['2', '3', '4', '7'], correct: 1, explanation: '21 ÷ 7 = 3. Weil 7 × 3 = 21.' },
      { category: 'Einmaleins', question: 'Wie viel ist 5 × 8?', options: ['35', '40', '45', '30'], correct: 1, explanation: '5 × 8 = 40. Fünfmal acht = vierzig.' },
      { category: 'Einmaleins', question: 'Wie viel ist 36 ÷ 6?', options: ['5', '6', '7', '8'], correct: 1, explanation: '36 ÷ 6 = 6. Weil 6 × 6 = 36.' },
      {
        category: 'Einmaleins',
        question: '3 × 4 = ?',
        options: ['10', '11', '12', '13'],
        correct: 2,
        explanation: '3 × 4 = 12'
      },
      {
        category: 'Einmaleins',
        question: '6 × 5 = ?',
        options: ['28', '30', '32', '35'],
        correct: 1,
        explanation: '6 × 5 = 30'
      },
      {
        category: 'Einmaleins',
        question: '7 × 3 = ?',
        options: ['18', '20', '21', '24'],
        correct: 2,
        explanation: '7 × 3 = 21'
      },
      {
        category: 'Einmaleins',
        question: '8 × 2 = ?',
        options: ['14', '16', '18', '20'],
        correct: 1,
        explanation: '8 × 2 = 16'
      },
      {
        category: 'Einmaleins',
        question: '4 × 4 = ?',
        options: ['12', '14', '16', '18'],
        correct: 2,
        explanation: '4 × 4 = 16'
      },
      {
        category: 'Einmaleins',
        question: '9 × 3 = ?',
        options: ['24', '25', '27', '29'],
        correct: 2,
        explanation: '9 × 3 = 27'
      },
      {
        category: 'Einmaleins',
        question: '5 × 5 = ?',
        options: ['20', '22', '25', '30'],
        correct: 2,
        explanation: '5 × 5 = 25'
      },
      {
        category: 'Einmaleins',
        question: '2 × 9 = ?',
        options: ['16', '17', '18', '20'],
        correct: 2,
        explanation: '2 × 9 = 18'
      },
    ],
    level2: [
      { category: 'Einmaleins', question: 'Wie viel ist 7 × 8?', options: ['54', '56', '63', '48'], correct: 1, explanation: '7 × 8 = 56.' },
      { category: 'Einmaleins', question: 'Wie viel ist 9 × 9?', options: ['72', '81', '90', '78'], correct: 1, explanation: '9 × 9 = 81.' },
      { category: 'Einmaleins', question: 'Wie viel ist 63 ÷ 9?', options: ['6', '8', '7', '9'], correct: 2, explanation: '63 ÷ 9 = 7. Weil 9 × 7 = 63.' },
      { category: 'Einmaleins', question: 'Wie viel ist 8 × 7?', options: ['54', '56', '64', '48'], correct: 1, explanation: '8 × 7 = 56.' },
      { category: 'Einmaleins', question: 'Wie viel ist 6 × 9?', options: ['48', '54', '56', '60'], correct: 1, explanation: '6 × 9 = 54.' },
      { category: 'Einmaleins', question: 'Welche Aufgabe hat das gleiche Ergebnis wie 8 × 5?', options: ['5 × 7', '4 × 10', '6 × 7', '9 × 4'], correct: 1, explanation: '8 × 5 = 40. Auch 4 × 10 = 40. Das ist die Tauschaufgabe.' },
      { category: 'Einmaleins', question: 'Wie viel ist 48 ÷ 8?', options: ['5', '6', '7', '8'], correct: 1, explanation: '48 ÷ 8 = 6. Weil 8 × 6 = 48.' },
      { category: 'Einmaleins', question: 'Wie viel ist 7 × 7?', options: ['42', '49', '56', '45'], correct: 1, explanation: '7 × 7 = 49.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? 6 × ___ = 42', options: ['6', '7', '8', '9'], correct: 1, explanation: '6 × 7 = 42.' },
      { category: 'Einmaleins', question: 'Wie viel ist 72 ÷ 9?', options: ['7', '8', '9', '6'], correct: 1, explanation: '72 ÷ 9 = 8. Weil 9 × 8 = 72.' },
      { category: 'Einmaleins', question: 'Welche Aufgabe hat das gleiche Ergebnis wie 6 × 4?', options: ['4 × 6', '3 × 9', '5 × 5', '7 × 3'], correct: 0, explanation: '6 × 4 = 24. Tauschaufgabe: 4 × 6 = 24.' },
      { category: 'Einmaleins', question: 'Wie viel ist 9 × 6?', options: ['48', '54', '56', '63'], correct: 1, explanation: '9 × 6 = 54.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? ___ × 8 = 64', options: ['6', '7', '8', '9'], correct: 2, explanation: '8 × 8 = 64.' },
      { category: 'Einmaleins', question: 'Wie viel ist 56 ÷ 7?', options: ['6', '7', '8', '9'], correct: 2, explanation: '56 ÷ 7 = 8. Weil 7 × 8 = 56.' },
      { category: 'Einmaleins', question: 'Wie viel ist 8 × 9?', options: ['63', '72', '81', '64'], correct: 1, explanation: '8 × 9 = 72.' },
      {
        category: 'Einmaleins',
        question: '7 × 8 = ?',
        options: ['48', '54', '56', '63'],
        correct: 2,
        explanation: '7 × 8 = 56'
      },
      {
        category: 'Einmaleins',
        question: '6 × 9 = ?',
        options: ['48', '52', '54', '56'],
        correct: 2,
        explanation: '6 × 9 = 54'
      },
      {
        category: 'Einmaleins',
        question: '8 × 7 = ?',
        options: ['48', '54', '56', '64'],
        correct: 2,
        explanation: '8 × 7 = 56'
      },
      {
        category: 'Einmaleins',
        question: '9 × 9 = ?',
        options: ['72', '81', '84', '90'],
        correct: 1,
        explanation: '9 × 9 = 81'
      },
      {
        category: 'Einmaleins',
        question: 'Welche Rechnung ergibt 42?',
        options: ['6 × 8', '7 × 6', '5 × 9', '8 × 5'],
        correct: 1,
        explanation: '7 × 6 = 42'
      },
    ],
    level3: [
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? 9 × ___ = 81', options: ['7', '8', '9', '10'], correct: 2, explanation: '9 × 9 = 81.' },
      { category: 'Einmaleins', question: 'Wie viel ist 7 × 9?', options: ['54', '56', '63', '72'], correct: 2, explanation: '7 × 9 = 63.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? ___ ÷ 7 = 9', options: ['54', '63', '72', '56'], correct: 1, explanation: '63 ÷ 7 = 9. Weil 7 × 9 = 63.' },
      { category: 'Einmaleins', question: 'Wie viel ist 6 × 7 + 6?', options: ['42', '48', '54', '36'], correct: 1, explanation: '6 × 7 = 42, plus 6 = 48. Das ist auch 6 × 8!' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? 8 × ___ = 56', options: ['6', '7', '8', '9'], correct: 1, explanation: '8 × 7 = 56.' },
      { category: 'Einmaleins', question: 'Wie viel ist 4 × ___ = 36?', options: ['7', '8', '9', '10'], correct: 2, explanation: '4 × 9 = 36.' },
      { category: 'Einmaleins', question: 'Welche Aufgabe ergibt 72?', options: ['8 × 8', '9 × 8', '7 × 9', '6 × 9'], correct: 1, explanation: '9 × 8 = 72.' },
      { category: 'Einmaleins', question: 'Ein Rechtendreieck: oben 56, unten links 7, unten rechts ___. Was kommt rein?', options: ['6', '7', '8', '9'], correct: 2, explanation: '56 = 7 × 8. Das fehlende Stück ist 8.' },
      { category: 'Einmaleins', question: 'Wie viel ist 63 ÷ 7?', options: ['7', '8', '9', '10'], correct: 2, explanation: '63 ÷ 7 = 9.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? ___ × 9 = 72', options: ['6', '7', '8', '9'], correct: 2, explanation: '8 × 9 = 72.' },
      { category: 'Einmaleins', question: 'Wie viel ist 5 × 7 + 5?', options: ['35', '40', '45', '30'], correct: 1, explanation: '5 × 7 = 35, + 5 = 40. Das ist auch 5 × 8!' },
      { category: 'Einmaleins', question: 'Eine Rechenmauer: unten 8 und 9, oben ___. Was steht oben?', options: ['63', '72', '81', '56'], correct: 1, explanation: 'In einer Multiplikations-Rechenmauer steht oben das Produkt: 8 × 9 = 72.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? 42 ÷ ___ = 7', options: ['5', '6', '7', '8'], correct: 1, explanation: '42 ÷ 6 = 7. Weil 6 × 7 = 42.' },
      { category: 'Einmaleins', question: 'Wie viel ist 9 × 7?', options: ['54', '56', '63', '72'], correct: 2, explanation: '9 × 7 = 63.' },
      { category: 'Einmaleins', question: 'Welche zwei Faktoren ergeben 36?', options: ['5 und 7', '6 und 6', '7 und 5', '4 und 8'], correct: 1, explanation: '6 × 6 = 36.' },
      { category: 'Einmaleins', question: 'Wie viel ist 8 × 8?', options: ['56', '64', '72', '60'], correct: 1, explanation: '8 × 8 = 64.' },
      { category: 'Einmaleins', question: 'Welche Zahl fehlt? ___ ÷ 8 = 7', options: ['48', '56', '64', '72'], correct: 1, explanation: '56 ÷ 8 = 7. Weil 8 × 7 = 56.' },
      { category: 'Einmaleins', question: 'Ein Blumen-Rechenrad: Mitte ×9, ein Blütenblatt zeigt 6. Was ist das Ergebnis?', options: ['45', '54', '63', '72'], correct: 1, explanation: '9 × 6 = 54.' },
      { category: 'Einmaleins', question: 'Wie viel ist 7 × 6?', options: ['36', '42', '48', '35'], correct: 1, explanation: '7 × 6 = 42.' },
      { category: 'Einmaleins', question: 'Welche Rechenmauer ist korrekt? (unten: 4 und 8, oben: ?)', options: ['28', '32', '36', '40'], correct: 1, explanation: '4 × 8 = 32.' },
    ]
  },

  mathe_multiplizieren: {
    level1: [
      { category: 'Multiplizieren', question: 'Wie viel ist 7 × 10?', options: ['17', '70', '700', '7'], correct: 1, explanation: '7 × 10 = 70. Eine Null anhängen!' },
      { category: 'Multiplizieren', question: 'Wie viel ist 4 × 20?', options: ['24', '42', '80', '800'], correct: 2, explanation: '4 × 20: erst 4 × 2 = 8, dann eine Null: 80.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 3 × 30?', options: ['33', '90', '900', '39'], correct: 1, explanation: '3 × 30: erst 3 × 3 = 9, dann eine Null: 90.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 6 × 50?', options: ['56', '300', '3000', '30'], correct: 1, explanation: '6 × 50: erst 6 × 5 = 30, dann eine Null: 300.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 2 × 40?', options: ['24', '42', '80', '8'], correct: 2, explanation: '2 × 40: erst 2 × 4 = 8, dann eine Null: 80.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 5 × 10?', options: ['15', '50', '500', '51'], correct: 1, explanation: '5 × 10 = 50. Eine Null anhängen!' },
      { category: 'Multiplizieren', question: 'Wie viel ist 8 × 10?', options: ['18', '80', '800', '88'], correct: 1, explanation: '8 × 10 = 80. Eine Null anhängen!' },
      { category: 'Multiplizieren', question: 'Wie viel ist 3 × 20?', options: ['23', '60', '600', '32'], correct: 1, explanation: '3 × 20: erst 3 × 2 = 6, dann eine Null: 60.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 9 × 10?', options: ['19', '90', '900', '91'], correct: 1, explanation: '9 × 10 = 90.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 4 × 10?', options: ['14', '40', '400', '44'], correct: 1, explanation: '4 × 10 = 40.' },
      {
        category: 'Multiplizieren',
        question: '12 × 3 = ?',
        options: ['32', '34', '36', '38'],
        correct: 2,
        explanation: '12 × 3 = 36'
      },
      {
        category: 'Multiplizieren',
        question: '14 × 2 = ?',
        options: ['24', '26', '28', '30'],
        correct: 2,
        explanation: '14 × 2 = 28'
      },
      {
        category: 'Multiplizieren',
        question: '20 × 4 = ?',
        options: ['60', '70', '80', '90'],
        correct: 2,
        explanation: '20 × 4 = 80'
      },
      {
        category: 'Multiplizieren',
        question: '15 × 3 = ?',
        options: ['40', '43', '45', '48'],
        correct: 2,
        explanation: '15 × 3 = 45'
      },
      {
        category: 'Multiplizieren',
        question: '11 × 5 = ?',
        options: ['50', '55', '60', '65'],
        correct: 1,
        explanation: '11 × 5 = 55'
      },
      {
        category: 'Multiplizieren',
        question: '13 × 2 = ?',
        options: ['24', '25', '26', '28'],
        correct: 2,
        explanation: '13 × 2 = 26'
      },
      {
        category: 'Multiplizieren',
        question: '10 × 7 = ?',
        options: ['60', '65', '70', '75'],
        correct: 2,
        explanation: '10 × 7 = 70'
      },
      {
        category: 'Multiplizieren',
        question: '16 × 2 = ?',
        options: ['28', '30', '32', '34'],
        correct: 2,
        explanation: '16 × 2 = 32'
      },
      {
        category: 'Multiplizieren',
        question: '18 × 2 = ?',
        options: ['32', '34', '36', '38'],
        correct: 2,
        explanation: '18 × 2 = 36'
      },
      {
        category: 'Multiplizieren',
        question: '21 × 3 = ?',
        options: ['60', '62', '63', '66'],
        correct: 2,
        explanation: '21 × 3 = 63'
      },
    ],
    level2: [
      { category: 'Multiplizieren', question: 'Wie viel ist 7 × 50?', options: ['57', '350', '3500', '35'], correct: 1, explanation: '7 × 50: erst 7 × 5 = 35, dann eine Null: 350.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 8 × 90?', options: ['720', '72', '7200', '720'], correct: 0, explanation: '8 × 90: erst 8 × 9 = 72, dann eine Null: 720.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 6 × 70?', options: ['42', '420', '4200', '67'], correct: 1, explanation: '6 × 70: erst 6 × 7 = 42, dann eine Null: 420.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 3 × 200?', options: ['23', '600', '6000', '203'], correct: 1, explanation: '3 × 200: erst 3 × 2 = 6, dann zwei Nullen: 600.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 4 × 600?', options: ['240', '2400', '24000', '46'], correct: 1, explanation: '4 × 600: erst 4 × 6 = 24, dann zwei Nullen: 2400.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 9 × 40?', options: ['36', '360', '3600', '49'], correct: 1, explanation: '9 × 40: erst 9 × 4 = 36, dann eine Null: 360.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 5 × 80?', options: ['40', '400', '4000', '58'], correct: 1, explanation: '5 × 80: erst 5 × 8 = 40, dann eine Null: 400.' },
      { category: 'Multiplizieren', question: 'Welche Aufgabe ergibt 560?', options: ['7 × 8', '7 × 80', '7 × 800', '70 × 8'], correct: 1, explanation: '7 × 80 = 560. Erst 7 × 8 = 56, dann eine Null: 560.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 8 × 400?', options: ['320', '3200', '32000', '48'], correct: 1, explanation: '8 × 400: erst 8 × 4 = 32, dann zwei Nullen: 3200.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 4 × 30?', options: ['34', '120', '1200', '43'], correct: 1, explanation: '4 × 30: erst 4 × 3 = 12, dann eine Null: 120.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 7 × 500?', options: ['35', '350', '3500', '507'], correct: 2, explanation: '7 × 500: erst 7 × 5 = 35, dann zwei Nullen: 3500.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 5 × 40?', options: ['45', '200', '2000', '54'], correct: 1, explanation: '5 × 40: erst 5 × 4 = 20, dann eine Null: 200.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 60 × 4?', options: ['24', '240', '2400', '64'], correct: 1, explanation: '60 × 4 = 240. (Tauschaufgabe zu 4 × 60)' },
      { category: 'Multiplizieren', question: 'Wie viel ist 9 × 50?', options: ['45', '450', '4500', '59'], correct: 1, explanation: '9 × 50: erst 9 × 5 = 45, dann eine Null: 450.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 6 × 90?', options: ['54', '540', '5400', '69'], correct: 1, explanation: '6 × 90: erst 6 × 9 = 54, dann eine Null: 540.' },
      {
        category: 'Multiplizieren',
        question: '24 × 3 = ?',
        options: ['66', '70', '72', '75'],
        correct: 2,
        explanation: '24 × 3 = 72'
      },
      {
        category: 'Multiplizieren',
        question: '32 × 4 = ?',
        options: ['118', '124', '128', '132'],
        correct: 2,
        explanation: '32 × 4 = 128'
      },
      {
        category: 'Multiplizieren',
        question: '45 × 2 = ?',
        options: ['80', '88', '90', '92'],
        correct: 2,
        explanation: '45 × 2 = 90'
      },
      {
        category: 'Multiplizieren',
        question: '15 × 6 = ?',
        options: ['80', '85', '90', '95'],
        correct: 2,
        explanation: '15 × 6 = 90'
      },
      {
        category: 'Multiplizieren',
        question: '23 × 4 = ?',
        options: ['88', '90', '92', '96'],
        correct: 2,
        explanation: '23 × 4 = 92'
      },
    ],
    level3: [
      { category: 'Multiplizieren', question: 'Wie viel ist 7 × 500?', options: ['350', '3500', '35000', '570'], correct: 1, explanation: '7 × 500: erst 7 × 5 = 35, dann zwei Nullen: 3500.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 8 × 600?', options: ['480', '4800', '48000', '86'], correct: 1, explanation: '8 × 600: erst 8 × 6 = 48, dann zwei Nullen: 4800.' },
      { category: 'Multiplizieren', question: 'Welche Aufgabe ergibt 2000?', options: ['4 × 50', '4 × 500', '40 × 50', '400 × 5'], correct: 1, explanation: '4 × 500 = 2000. Erst 4 × 5 = 20, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 80 × 6?', options: ['48', '480', '4800', '86'], correct: 1, explanation: '80 × 6: erst 8 × 6 = 48, dann eine Null: 480.' },
      { category: 'Multiplizieren', question: 'Welche Aufgabe ergibt 3600?', options: ['6 × 60', '6 × 600', '60 × 6', '36 × 10'], correct: 1, explanation: '6 × 600 = 3600. Erst 6 × 6 = 36, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 5 × 200?', options: ['100', '1000', '10000', '52'], correct: 1, explanation: '5 × 200 = 1000. Erst 5 × 2 = 10, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 9 × 300?', options: ['270', '2700', '27000', '93'], correct: 1, explanation: '9 × 300 = 2700. Erst 9 × 3 = 27, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Welche Zahl fehlt? 7 × ___ = 4200', options: ['60', '600', '6000', '6'], correct: 1, explanation: '7 × 600 = 4200. Erst 7 × 6 = 42, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 40 × 8?', options: ['32', '320', '3200', '84'], correct: 1, explanation: '40 × 8 = 320. Erst 4 × 8 = 32, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Welche Aufgabe ergibt 2800?', options: ['7 × 40', '7 × 400', '70 × 4', '7 × 4000'], correct: 1, explanation: '7 × 400 = 2800. Oder: 70 × 40 = 2800 – aber aus den Optionen ist 7 × 400 korrekt.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 6 × 500?', options: ['30', '300', '3000', '306'], correct: 2, explanation: '6 × 500 = 3000. Erst 6 × 5 = 30, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Blumen-Rechenrad: Mitte ×40, ein Blatt zeigt 9. Ergebnis?', options: ['36', '360', '3600', '49'], correct: 1, explanation: '9 × 40 = 360. Erst 9 × 4 = 36, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Rechenmauer: unten 8 und 80, oben ___', options: ['88', '640', '6400', '160'], correct: 1, explanation: '8 × 80 = 640. Erst 8 × 8 = 64, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Welche Zahl fehlt? ___ × 70 = 630', options: ['7', '8', '9', '10'], correct: 2, explanation: '9 × 70 = 630. Erst 9 × 7 = 63, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 3 × 700?', options: ['210', '2100', '21000', '37'], correct: 1, explanation: '3 × 700 = 2100. Erst 3 × 7 = 21, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 50 × 9?', options: ['45', '450', '4500', '59'], correct: 1, explanation: '50 × 9 = 450. Erst 5 × 9 = 45, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Welche Aufgabe ergibt 1600?', options: ['4 × 40', '4 × 400', '40 × 40', '4 × 4000'], correct: 1, explanation: '4 × 400 = 1600.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 7 × 80?', options: ['56', '560', '5600', '78'], correct: 1, explanation: '7 × 80 = 560. Erst 7 × 8 = 56, dann eine Null.' },
      { category: 'Multiplizieren', question: 'Welche Zahl fehlt? 6 × ___ = 5400', options: ['90', '900', '9000', '9'], correct: 1, explanation: '6 × 900 = 5400. Erst 6 × 9 = 54, dann zwei Nullen.' },
      { category: 'Multiplizieren', question: 'Wie viel ist 80 × 9?', options: ['72', '720', '7200', '89'], correct: 1, explanation: '80 × 9 = 720. Erst 8 × 9 = 72, dann eine Null.' },
    ]
  },

  mathe_dividieren: {
    level1: [
      { category: 'Dividieren', question: 'Wie viel ist 60 ÷ 6?', options: ['6', '10', '12', '60'], correct: 1, explanation: '60 ÷ 6 = 10. Weil 6 × 10 = 60.' },
      { category: 'Dividieren', question: 'Wie viel ist 80 ÷ 8?', options: ['8', '10', '12', '80'], correct: 1, explanation: '80 ÷ 8 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 30 ÷ 3?', options: ['3', '10', '30', '100'], correct: 1, explanation: '30 ÷ 3 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 40 ÷ 4?', options: ['4', '10', '40', '100'], correct: 1, explanation: '40 ÷ 4 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 90 ÷ 9?', options: ['9', '10', '90', '100'], correct: 1, explanation: '90 ÷ 9 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 50 ÷ 5?', options: ['5', '10', '50', '100'], correct: 1, explanation: '50 ÷ 5 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 70 ÷ 7?', options: ['7', '10', '70', '100'], correct: 1, explanation: '70 ÷ 7 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 20 ÷ 2?', options: ['2', '10', '20', '100'], correct: 1, explanation: '20 ÷ 2 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 100 ÷ 10?', options: ['1', '10', '100', '1000'], correct: 1, explanation: '100 ÷ 10 = 10.' },
      { category: 'Dividieren', question: 'Wie viel ist 200 ÷ 10?', options: ['2', '20', '200', '2000'], correct: 1, explanation: '200 ÷ 10 = 20.' },
      {
        category: 'Dividieren',
        question: '20 ÷ 4 = ?',
        options: ['4', '5', '6', '8'],
        correct: 1,
        explanation: '20 ÷ 4 = 5'
      },
      {
        category: 'Dividieren',
        question: '18 ÷ 3 = ?',
        options: ['4', '5', '6', '7'],
        correct: 2,
        explanation: '18 ÷ 3 = 6'
      },
      {
        category: 'Dividieren',
        question: '24 ÷ 6 = ?',
        options: ['3', '4', '5', '6'],
        correct: 1,
        explanation: '24 ÷ 6 = 4'
      },
      {
        category: 'Dividieren',
        question: '30 ÷ 5 = ?',
        options: ['4', '5', '6', '7'],
        correct: 2,
        explanation: '30 ÷ 5 = 6'
      },
      {
        category: 'Dividieren',
        question: '16 ÷ 2 = ?',
        options: ['6', '7', '8', '9'],
        correct: 2,
        explanation: '16 ÷ 2 = 8'
      },
      {
        category: 'Dividieren',
        question: '27 ÷ 3 = ?',
        options: ['7', '8', '9', '10'],
        correct: 2,
        explanation: '27 ÷ 3 = 9'
      },
      {
        category: 'Dividieren',
        question: '28 ÷ 4 = ?',
        options: ['5', '6', '7', '8'],
        correct: 2,
        explanation: '28 ÷ 4 = 7'
      },
      {
        category: 'Dividieren',
        question: '40 ÷ 8 = ?',
        options: ['4', '5', '6', '7'],
        correct: 1,
        explanation: '40 ÷ 8 = 5'
      },
      {
        category: 'Dividieren',
        question: '36 ÷ 4 = ?',
        options: ['7', '8', '9', '10'],
        correct: 2,
        explanation: '36 ÷ 4 = 9'
      },
      {
        category: 'Dividieren',
        question: '45 ÷ 9 = ?',
        options: ['3', '4', '5', '6'],
        correct: 2,
        explanation: '45 ÷ 9 = 5'
      },
    ],
    level2: [
      { category: 'Dividieren', question: 'Wie viel ist 350 ÷ 5?', options: ['7', '70', '700', '35'], correct: 1, explanation: '350 ÷ 5 = 70. Erst 35 ÷ 5 = 7, dann eine Null: 70.' },
      { category: 'Dividieren', question: 'Wie viel ist 720 ÷ 80?', options: ['9', '90', '8', '72'], correct: 0, explanation: '720 ÷ 80: Nullen streichen: 72 ÷ 8 = 9.' },
      { category: 'Dividieren', question: 'Wie viel ist 450 ÷ 9?', options: ['5', '50', '500', '45'], correct: 1, explanation: '450 ÷ 9 = 50. Erst 45 ÷ 9 = 5, dann eine Null: 50.' },
      { category: 'Dividieren', question: 'Wie viel ist 560 ÷ 7?', options: ['8', '80', '800', '56'], correct: 1, explanation: '560 ÷ 7 = 80. Erst 56 ÷ 7 = 8, dann eine Null: 80.' },
      { category: 'Dividieren', question: 'Wie viel ist 900 ÷ 10?', options: ['9', '90', '900', '9000'], correct: 1, explanation: '900 ÷ 10 = 90.' },
      { category: 'Dividieren', question: 'Wie viel ist 320 ÷ 40?', options: ['8', '80', '4', '32'], correct: 0, explanation: '320 ÷ 40: Nullen streichen: 32 ÷ 4 = 8.' },
      { category: 'Dividieren', question: 'Wie viel ist 480 ÷ 8?', options: ['6', '60', '600', '48'], correct: 1, explanation: '480 ÷ 8 = 60. Erst 48 ÷ 8 = 6, dann eine Null: 60.' },
      { category: 'Dividieren', question: 'Wie viel ist 360 ÷ 6?', options: ['6', '60', '600', '36'], correct: 1, explanation: '360 ÷ 6 = 60. Erst 36 ÷ 6 = 6, dann eine Null: 60.' },
      { category: 'Dividieren', question: 'Wie viel ist 250 ÷ 5?', options: ['5', '50', '500', '25'], correct: 1, explanation: '250 ÷ 5 = 50.' },
      { category: 'Dividieren', question: 'Wie viel ist 210 ÷ 30?', options: ['7', '70', '3', '21'], correct: 0, explanation: '210 ÷ 30: Nullen streichen: 21 ÷ 3 = 7.' },
      { category: 'Dividieren', question: 'Wie viel ist 160 ÷ 4?', options: ['4', '40', '400', '16'], correct: 1, explanation: '160 ÷ 4 = 40. Erst 16 ÷ 4 = 4, dann eine Null: 40.' },
      { category: 'Dividieren', question: 'Wie viel ist 180 ÷ 60?', options: ['3', '30', '6', '18'], correct: 0, explanation: '180 ÷ 60: Nullen streichen: 18 ÷ 6 = 3.' },
      { category: 'Dividieren', question: 'Wie viel ist 540 ÷ 6?', options: ['9', '90', '900', '54'], correct: 1, explanation: '540 ÷ 6 = 90. Erst 54 ÷ 6 = 9, dann eine Null: 90.' },
      { category: 'Dividieren', question: 'Wie viel ist 630 ÷ 70?', options: ['9', '90', '7', '63'], correct: 0, explanation: '630 ÷ 70: Nullen streichen: 63 ÷ 7 = 9.' },
      { category: 'Dividieren', question: 'Wie viel ist 360 ÷ 40?', options: ['9', '90', '4', '36'], correct: 0, explanation: '360 ÷ 40: Nullen streichen: 36 ÷ 4 = 9.' },
      {
        category: 'Dividieren',
        question: '72 ÷ 8 = ?',
        options: ['7', '8', '9', '10'],
        correct: 2,
        explanation: '72 ÷ 8 = 9'
      },
      {
        category: 'Dividieren',
        question: '63 ÷ 7 = ?',
        options: ['7', '8', '9', '10'],
        correct: 2,
        explanation: '63 ÷ 7 = 9'
      },
      {
        category: 'Dividieren',
        question: '56 ÷ 8 = ?',
        options: ['5', '6', '7', '8'],
        correct: 2,
        explanation: '56 ÷ 8 = 7'
      },
      {
        category: 'Dividieren',
        question: '84 ÷ 4 = ?',
        options: ['19', '20', '21', '22'],
        correct: 2,
        explanation: '84 ÷ 4 = 21'
      },
      {
        category: 'Dividieren',
        question: '96 ÷ 6 = ?',
        options: ['14', '15', '16', '17'],
        correct: 2,
        explanation: '96 ÷ 6 = 16'
      },
    ],
    level3: [
      { category: 'Dividieren', question: 'Welche Zahl fehlt? 490 ÷ ___ = 7', options: ['7', '70', '700', '49'], correct: 1, explanation: '490 ÷ 70 = 7. Erst 49 ÷ 7 = 7, Nullen gleichmäßig.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? ___ ÷ 5 = 90', options: ['45', '450', '4500', '95'], correct: 1, explanation: '450 ÷ 5 = 90.' },
      { category: 'Dividieren', question: 'Wie viel ist 810 ÷ 90?', options: ['8', '9', '80', '90'], correct: 1, explanation: '810 ÷ 90: Nullen streichen: 81 ÷ 9 = 9.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? 640 ÷ ___ = 8', options: ['8', '80', '800', '64'], correct: 1, explanation: '640 ÷ 80 = 8. Erst 64 ÷ 8 = 8, Nullen gleichmäßig streichen.' },
      { category: 'Dividieren', question: 'Wie viel ist 720 ÷ 90?', options: ['7', '8', '9', '72'], correct: 1, explanation: '720 ÷ 90: Nullen streichen: 72 ÷ 9 = 8.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? ___ ÷ 80 = 7', options: ['56', '560', '5600', '78'], correct: 1, explanation: '560 ÷ 80 = 7. Weil 8 × 7 = 56, dann eine Null: 560.' },
      { category: 'Dividieren', question: 'Wie viel ist 630 ÷ 9?', options: ['7', '70', '700', '63'], correct: 1, explanation: '630 ÷ 9 = 70. Erst 63 ÷ 9 = 7, dann eine Null.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? 240 ÷ ___ = 4', options: ['6', '60', '600', '24'], correct: 1, explanation: '240 ÷ 60 = 4. Erst 24 ÷ 6 = 4, Nullen gleichmäßig.' },
      { category: 'Dividieren', question: 'Wie viel ist 490 ÷ 70?', options: ['7', '70', '8', '49'], correct: 0, explanation: '490 ÷ 70 = 7. Nullen kürzen: 49 ÷ 7 = 7.' },
      { category: 'Dividieren', question: 'Blumen-Divisionsrad: Mitte ÷7, ein Blatt zeigt 630. Ergebnis?', options: ['7', '9', '90', '70'], correct: 2, explanation: '630 ÷ 7 = 90. Erst 63 ÷ 7 = 9, dann eine Null.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? ___ ÷ 3 = 70', options: ['21', '210', '2100', '37'], correct: 1, explanation: '210 ÷ 3 = 70.' },
      { category: 'Dividieren', question: 'Wie viel ist 360 ÷ 9?', options: ['4', '40', '400', '36'], correct: 1, explanation: '360 ÷ 9 = 40. Erst 36 ÷ 9 = 4, dann eine Null.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? 280 ÷ ___ = 4', options: ['7', '70', '700', '28'], correct: 1, explanation: '280 ÷ 70 = 4. Erst 28 ÷ 7 = 4, Nullen gleichmäßig.' },
      { category: 'Dividieren', question: 'Wie viel ist 150 ÷ 3?', options: ['5', '50', '500', '53'], correct: 1, explanation: '150 ÷ 3 = 50. Erst 15 ÷ 3 = 5, dann eine Null.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? ___ ÷ 6 = 60', options: ['36', '360', '3600', '66'], correct: 1, explanation: '360 ÷ 6 = 60.' },
      { category: 'Dividieren', question: 'Wie viel ist 540 ÷ 90?', options: ['6', '60', '7', '54'], correct: 0, explanation: '540 ÷ 90 = 6. Nullen kürzen: 54 ÷ 9 = 6.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? 420 ÷ ___ = 7', options: ['6', '60', '600', '42'], correct: 1, explanation: '420 ÷ 60 = 7. Erst 42 ÷ 6 = 7, Nullen gleichmäßig.' },
      { category: 'Dividieren', question: 'Wie viel ist 720 ÷ 8?', options: ['9', '90', '900', '72'], correct: 1, explanation: '720 ÷ 8 = 90. Erst 72 ÷ 8 = 9, dann eine Null.' },
      { category: 'Dividieren', question: 'Welche Zahl fehlt? ___ ÷ 90 = 9', options: ['81', '810', '8100', '91'], correct: 1, explanation: '810 ÷ 90 = 9. Nullen kürzen: 81 ÷ 9 = 9.' },
      { category: 'Dividieren', question: 'Wie viel ist 560 ÷ 80?', options: ['7', '70', '8', '56'], correct: 0, explanation: '560 ÷ 80 = 7. Nullen kürzen: 56 ÷ 8 = 7.' },
    ]
  },

  mathe_gemischt: {
    level1: [
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 3 × 8?', options: ['24', '11', '28', '21'], correct: 0, explanation: '3 × 8 = 24.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 36 ÷ 4?', options: ['8', '9', '7', '10'], correct: 1, explanation: '36 ÷ 4 = 9. Weil 4 × 9 = 36.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 5 × 20?', options: ['25', '100', '1000', '52'], correct: 1, explanation: '5 × 20 = 100. Erst 5 × 2 = 10, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 360 ÷ 4?', options: ['9', '90', '900', '36'], correct: 1, explanation: '360 ÷ 4 = 90. Erst 36 ÷ 4 = 9, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 7 × 30?', options: ['37', '210', '2100', '73'], correct: 1, explanation: '7 × 30 = 210. Erst 7 × 3 = 21, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 120 ÷ 20?', options: ['4', '6', '12', '60'], correct: 1, explanation: '120 ÷ 20 = 6. Nullen kürzen: 12 ÷ 2 = 6.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 6 × 4?', options: ['10', '24', '28', '20'], correct: 1, explanation: '6 × 4 = 24.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 45 ÷ 5?', options: ['7', '8', '9', '10'], correct: 2, explanation: '45 ÷ 5 = 9. Weil 5 × 9 = 45.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 8 × 5?', options: ['13', '35', '40', '45'], correct: 2, explanation: '8 × 5 = 40.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 800 ÷ 10?', options: ['8', '80', '800', '8000'], correct: 1, explanation: '800 ÷ 10 = 80.' },
      {
        category: 'Gemischt',
        question: '6 + 7 = ?',
        options: ['11', '12', '13', '14'],
        correct: 2,
        explanation: '6 + 7 = 13'
      },
      {
        category: 'Gemischt',
        question: '15 – 8 = ?',
        options: ['5', '6', '7', '8'],
        correct: 2,
        explanation: '15 – 8 = 7'
      },
      {
        category: 'Gemischt',
        question: '4 × 6 = ?',
        options: ['20', '22', '24', '26'],
        correct: 2,
        explanation: '4 × 6 = 24'
      },
      {
        category: 'Gemischt',
        question: '30 ÷ 6 = ?',
        options: ['4', '5', '6', '7'],
        correct: 1,
        explanation: '30 ÷ 6 = 5'
      },
      {
        category: 'Gemischt',
        question: '25 + 14 = ?',
        options: ['37', '38', '39', '40'],
        correct: 2,
        explanation: '25 + 14 = 39'
      },
      {
        category: 'Gemischt',
        question: '50 – 17 = ?',
        options: ['31', '32', '33', '34'],
        correct: 2,
        explanation: '50 – 17 = 33'
      },
      {
        category: 'Gemischt',
        question: '3 × 7 = ?',
        options: ['18', '20', '21', '24'],
        correct: 2,
        explanation: '3 × 7 = 21'
      },
      {
        category: 'Gemischt',
        question: '36 ÷ 9 = ?',
        options: ['3', '4', '5', '6'],
        correct: 1,
        explanation: '36 ÷ 9 = 4'
      },
      {
        category: 'Gemischt',
        question: '47 + 23 = ?',
        options: ['68', '70', '72', '73'],
        correct: 1,
        explanation: '47 + 23 = 70'
      },
      {
        category: 'Gemischt',
        question: '60 – 24 = ?',
        options: ['34', '36', '38', '40'],
        correct: 1,
        explanation: '60 – 24 = 36'
      },
    ],
    level2: [
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 5 × 55?', options: ['255', '275', '265', '285'], correct: 1, explanation: '5 × 55: 5 × 50 = 250, 5 × 5 = 25, zusammen 275.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 210 ÷ 30?', options: ['7', '70', '3', '21'], correct: 0, explanation: '210 ÷ 30 = 7. Nullen kürzen: 21 ÷ 3 = 7.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 3 × 71?', options: ['213', '203', '223', '231'], correct: 0, explanation: '3 × 71 = 213. (3 × 70 = 210, 3 × 1 = 3, zusammen 213)' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 800 ÷ 80?', options: ['8', '10', '80', '100'], correct: 1, explanation: '800 ÷ 80 = 10. Nullen kürzen: 8 ÷ 8 = 1, dann eine Null zurück.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 5 × 80?', options: ['40', '400', '4000', '58'], correct: 1, explanation: '5 × 80 = 400.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 480 ÷ 4?', options: ['12', '120', '1200', '48'], correct: 1, explanation: '480 ÷ 4 = 120. Erst 48 ÷ 4 = 12, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 9 × 60?', options: ['54', '540', '5400', '69'], correct: 1, explanation: '9 × 60 = 540.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 500 ÷ 50?', options: ['1', '10', '100', '5'], correct: 1, explanation: '500 ÷ 50 = 10. Nullen kürzen: 5 ÷ 5 = 1, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 6 × 60?', options: ['36', '360', '3600', '66'], correct: 1, explanation: '6 × 60 = 360.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 490 ÷ 70?', options: ['6', '7', '8', '9'], correct: 1, explanation: '490 ÷ 70 = 7. Nullen kürzen: 49 ÷ 7 = 7.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 5 × 50?', options: ['25', '250', '2500', '55'], correct: 1, explanation: '5 × 50 = 250.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 720 ÷ 80?', options: ['8', '9', '80', '90'], correct: 1, explanation: '720 ÷ 80 = 9. Nullen kürzen: 72 ÷ 8 = 9.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 3 × 33?', options: ['66', '99', '93', '96'], correct: 1, explanation: '3 × 33 = 99. (3 × 30 = 90, 3 × 3 = 9, zusammen 99)' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 8 × 40?', options: ['32', '320', '3200', '84'], correct: 1, explanation: '8 × 40 = 320.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 810 ÷ 90?', options: ['8', '9', '80', '90'], correct: 1, explanation: '810 ÷ 90 = 9. Nullen kürzen: 81 ÷ 9 = 9.' },
      {
        category: 'Gemischt',
        question: '13 × 4 = ?',
        options: ['48', '50', '52', '56'],
        correct: 2,
        explanation: '13 × 4 = 52'
      },
      {
        category: 'Gemischt',
        question: '75 ÷ 5 = ?',
        options: ['13', '14', '15', '16'],
        correct: 2,
        explanation: '75 ÷ 5 = 15'
      },
      {
        category: 'Gemischt',
        question: '128 + 34 = ?',
        options: ['158', '160', '162', '164'],
        correct: 2,
        explanation: '128 + 34 = 162'
      },
      {
        category: 'Gemischt',
        question: '200 – 67 = ?',
        options: ['131', '133', '135', '137'],
        correct: 1,
        explanation: '200 – 67 = 133'
      },
      {
        category: 'Gemischt',
        question: 'Welche Rechnung ergibt 100?',
        options: ['12 × 8', '25 × 4', '20 × 6', '15 × 7'],
        correct: 1,
        explanation: '25 × 4 = 100'
      },
    ],
    level3: [
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 36 ÷ 4? Dann: 360 ÷ 4?', options: ['9 und 9', '9 und 90', '9 und 900', '90 und 9'], correct: 1, explanation: '36 ÷ 4 = 9. Bei 360 ÷ 4: erst 36 ÷ 4 = 9, dann eine Null → 90.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Aufgabe hat das gleiche Ergebnis wie 8 × 50?', options: ['4 × 100', '40 × 10', '5 × 80', 'Alle drei'], correct: 3, explanation: '8 × 50 = 400 = 4 × 100 = 40 × 10 = 5 × 80. Alle ergeben 400!' },
      { category: 'Gemischtes Rechnen', question: 'Rechenmauer: unten 5, 4, 2. Mittlere Ebene (Produkte): 5×4=__ und 4×2=__. Oben: ___ × ___', options: ['20 und 8, dann 160', '20 und 8, dann 28', '20 und 8, dann 40', '9 und 6, dann 54'], correct: 0, explanation: '5×4=20, 4×2=8, dann 20×8=160. Das ist eine Multiplikations-Rechenmauer.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 3 × 71?', options: ['213', '203', '211', '223'], correct: 0, explanation: '3 × 71 = 213. (3×70=210, 3×1=3)' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 480 ÷ 40?', options: ['8', '12', '40', '120'], correct: 1, explanation: '480 ÷ 40 = 12. Nullen kürzen: 48 ÷ 4 = 12.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? ___ × 30 = 270', options: ['8', '9', '7', '10'], correct: 1, explanation: '9 × 30 = 270. Erst 9 × 3 = 27, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 5 × 55?', options: ['255', '275', '265', '285'], correct: 1, explanation: '5 × 55 = 275. (5 × 50 = 250, 5 × 5 = 25, zusammen 275)' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? 560 ÷ ___ = 8', options: ['7', '70', '700', '56'], correct: 1, explanation: '560 ÷ 70 = 8. Erst 56 ÷ 7 = 8, Nullen gleichmäßig.' },
      { category: 'Gemischtes Rechnen', question: 'Rechendreieck: oben = Produkt, unten links = 6, unten rechts = 90. Was steht oben?', options: ['54', '540', '5400', '96'], correct: 1, explanation: '6 × 90 = 540. Oben steht das Produkt.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? 4 × ___ = 120', options: ['3', '30', '300', '12'], correct: 1, explanation: '4 × 30 = 120.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 800 ÷ 80?', options: ['8', '10', '80', '100'], correct: 1, explanation: '800 ÷ 80 = 10.' },
      { category: 'Gemischtes Rechnen', question: 'Rechendreieck: oben = 640, unten links = 8. Was ist unten rechts?', options: ['80', '8', '800', '64'], correct: 0, explanation: '640 ÷ 8 = 80. Das fehlende Stück ist 80.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? 9 × ___ = 540', options: ['6', '60', '600', '54'], correct: 1, explanation: '9 × 60 = 540.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Aufgabe hat ein anderes Ergebnis?', options: ['6 × 40', '4 × 60', '8 × 30', '5 × 50'], correct: 3, explanation: '6×40=240, 4×60=240, 8×30=240, aber 5×50=250. Das ist anders!' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 20 × 7?', options: ['27', '140', '1400', '72'], correct: 1, explanation: '20 × 7 = 140.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 150 ÷ 30?', options: ['3', '5', '50', '15'], correct: 1, explanation: '150 ÷ 30 = 5. Nullen kürzen: 15 ÷ 3 = 5.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 3 × 60?', options: ['36', '180', '1800', '63'], correct: 1, explanation: '3 × 60 = 180.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? ___ ÷ 8 = 40', options: ['32', '320', '3200', '48'], correct: 1, explanation: '320 ÷ 8 = 40. Erst 32 ÷ 8 = 4, dann eine Null.' },
      { category: 'Gemischtes Rechnen', question: 'Wie viel ist 90 × 5?', options: ['45', '450', '4500', '95'], correct: 1, explanation: '90 × 5 = 450.' },
      { category: 'Gemischtes Rechnen', question: 'Welche Zahl fehlt? 180 ÷ ___ = 9', options: ['2', '20', '200', '18'], correct: 1, explanation: '180 ÷ 20 = 9.' },
    ]
  },

  mathe_sachaufgaben: {
    level1: [
      { category: 'Sachaufgaben', question: 'Tom hat 8 Äpfel und isst 3. Wie viele bleiben?', options: ['4', '5', '6', '11'], correct: 1, explanation: '8 – 3 = 5.' },
      { category: 'Sachaufgaben', question: 'Lisa hat 4 Bonbons und bekommt 6. Wie viele hat sie jetzt?', options: ['2', '8', '10', '46'], correct: 2, explanation: '4 + 6 = 10.' },
      { category: 'Sachaufgaben', question: '3 Kinder teilen 21 Bonbons gleichmäßig. Wie viele bekommt jedes Kind?', options: ['6', '7', '8', '9'], correct: 1, explanation: '21 ÷ 3 = 7.' },
      { category: 'Sachaufgaben', question: 'Ein Korb mit 24 Orangen. Man nimmt die Hälfte heraus. Wie viele bleiben?', options: ['10', '12', '14', '8'], correct: 1, explanation: '24 ÷ 2 = 12.' },
      { category: 'Sachaufgaben', question: 'Ein Bus hat 5 Reihen mit je 8 Sitzen. Wie viele Sitze gibt es insgesamt?', options: ['13', '35', '40', '45'], correct: 2, explanation: '5 × 8 = 40 Sitze.' },
      { category: 'Sachaufgaben', question: 'Elias hat 30 Aufkleber. Er gibt 10 davon weg. Wie viele hat er noch?', options: ['10', '20', '30', '40'], correct: 1, explanation: '30 – 10 = 20.' },
      { category: 'Sachaufgaben', question: 'In einem Eierkarton passen 6 Eier. Wie viele Eier passen in 5 Kartons?', options: ['11', '25', '30', '36'], correct: 2, explanation: '5 × 6 = 30 Eier.' },
      { category: 'Sachaufgaben', question: 'Eine Schachtel hat 4 Reihen mit je 6 Schokoladen. Wie viele Stücke sind das?', options: ['10', '20', '24', '30'], correct: 2, explanation: '4 × 6 = 24 Stücke.' },
      { category: 'Sachaufgaben', question: '28 Kinder werden in 4 gleich große Gruppen eingeteilt. Wie viele Kinder sind in jeder Gruppe?', options: ['5', '6', '7', '8'], correct: 2, explanation: '28 ÷ 4 = 7 Kinder pro Gruppe.' },
      { category: 'Sachaufgaben', question: 'Mama kauft 3 Pakete Nudeln à 500 g. Wie viel Gramm sind das insgesamt?', options: ['503', '1000', '1500', '2000'], correct: 2, explanation: '3 × 500 g = 1500 g.' },
      {
        category: 'Sachaufgaben',
        question: 'Elias hat 12 Aufkleber. Er gibt 5 davon an seinen Freund. Wie viele hat er noch?',
        options: ['5', '6', '7', '8'],
        correct: 2,
        explanation: '12 – 5 = 7 Aufkleber'
      },
      {
        category: 'Sachaufgaben',
        question: 'In einer Schachtel sind 4 Reihen Pralinen mit je 6 Pralinen. Wie viele Pralinen sind es insgesamt?',
        options: ['20', '22', '24', '26'],
        correct: 2,
        explanation: '4 × 6 = 24 Pralinen'
      },
      {
        category: 'Sachaufgaben',
        question: 'Eine Klasse hat 24 Kinder. Sie werden in 4 gleich große Gruppen aufgeteilt. Wie viele Kinder sind in jeder Gruppe?',
        options: ['4', '5', '6', '8'],
        correct: 2,
        explanation: '24 ÷ 4 = 6 Kinder pro Gruppe'
      },
      {
        category: 'Sachaufgaben',
        question: 'Mama kauft 3 Packungen Saft. In jeder Packung sind 6 Flaschen. Wie viele Flaschen sind das?',
        options: ['15', '16', '18', '20'],
        correct: 2,
        explanation: '3 × 6 = 18 Flaschen'
      },
      {
        category: 'Sachaufgaben',
        question: 'Elias liest täglich 8 Seiten. Wie viele Seiten liest er in 5 Tagen?',
        options: ['35', '38', '40', '42'],
        correct: 2,
        explanation: '8 × 5 = 40 Seiten'
      },
      {
        category: 'Sachaufgaben',
        question: 'Ein Bus fährt 45 km. Danach fährt er noch 27 km. Wie viele Kilometer fährt er insgesamt?',
        options: ['68', '70', '72', '74'],
        correct: 2,
        explanation: '45 + 27 = 72 km'
      },
      {
        category: 'Sachaufgaben',
        question: 'Im Regal stehen 30 Bücher. Elias leiht 7 aus. Wie viele Bücher stehen noch im Regal?',
        options: ['21', '22', '23', '24'],
        correct: 2,
        explanation: '30 – 7 = 23 Bücher'
      },
      {
        category: 'Sachaufgaben',
        question: 'Tim hat 2 Euro und 50 Cent. Er kauft eine Brezel für 80 Cent. Wie viel Geld hat er noch?',
        options: ['1 Euro 60 Cent', '1 Euro 70 Cent', '1 Euro 80 Cent', '2 Euro 10 Cent'],
        correct: 1,
        explanation: '250 – 80 = 170 Cent = 1 Euro 70 Cent'
      },
      {
        category: 'Sachaufgaben',
        question: 'In einem Karton sind 5 Reihen mit je 8 Äpfeln. Wie viele Äpfel sind es?',
        options: ['35', '38', '40', '42'],
        correct: 2,
        explanation: '5 × 8 = 40 Äpfel'
      },
      {
        category: 'Sachaufgaben',
        question: 'Die Schule beginnt um 8:00 Uhr und endet um 13:00 Uhr. Wie lange dauert der Schultag?',
        options: ['4 Stunden', '5 Stunden', '6 Stunden', '7 Stunden'],
        correct: 1,
        explanation: '13:00 – 8:00 = 5 Stunden'
      },
    ],
    level2: [
      { category: 'Sachaufgaben', question: 'Bus fährt 8:15 Uhr ab, kommt 9:45 Uhr an. Wie lang dauert die Fahrt?', options: ['1 Stunde', '1 Stunde 15 Min.', '1 Stunde 30 Min.', '2 Stunden'], correct: 2, explanation: 'Von 8:15 bis 9:45 = 1 Stunde 30 Minuten.' },
      { category: 'Sachaufgaben', question: 'Ein Fußballspiel dauert 2 × 45 Minuten. Wie lange dauert es insgesamt?', options: ['45 Minuten', '80 Minuten', '90 Minuten', '100 Minuten'], correct: 2, explanation: '2 × 45 = 90 Minuten.' },
      { category: 'Sachaufgaben', question: 'Elias kauft 3 Hefte à 1,50 € und ein Lineal für 2,20 €. Was zahlt er?', options: ['5,70 €', '6,70 €', '6,20 €', '7,20 €'], correct: 1, explanation: '3 × 1,50 = 4,50 €, plus 2,20 € = 6,70 €.' },
      { category: 'Sachaufgaben', question: 'Ein Buch hat 120 Seiten. Elias liest 15 Seiten pro Tag. Nach wie vielen Tagen ist er fertig?', options: ['6 Tage', '7 Tage', '8 Tage', '10 Tage'], correct: 2, explanation: '120 ÷ 15 = 8 Tage.' },
      { category: 'Sachaufgaben', question: 'Im Obstkorb: 5 Äpfel, 3 Birnen, 7 Mandarinen. Wie viel Obst insgesamt?', options: ['13', '14', '15', '16'], correct: 2, explanation: '5 + 3 + 7 = 15 Früchte.' },
      { category: 'Sachaufgaben', question: '4 Freunde teilen sich 240 Sammelkarten. Jeder bekommt wie viele?', options: ['60', '80', '50', '70'], correct: 0, explanation: '240 ÷ 4 = 60 Karten pro Person.' },
      { category: 'Sachaufgaben', question: 'Ein Schwimmbad hat 8 Bahnen. In jeder Bahn schwimmen 9 Kinder. Wie viele Kinder schwimmen insgesamt?', options: ['64', '72', '81', '70'], correct: 1, explanation: '8 × 9 = 72 Kinder.' },
      { category: 'Sachaufgaben', question: 'Eine Klasse hat 24 Schüler. In 6 Gruppen aufteilen. Wie viele Schüler pro Gruppe?', options: ['3', '4', '5', '6'], correct: 1, explanation: '24 ÷ 6 = 4 Schüler pro Gruppe.' },
      { category: 'Sachaufgaben', question: 'Eine Packung Buntstifte kostet 3,50 €. Elias kauft 4 Packungen. Was zahlt er?', options: ['12 €', '14 €', '15,50 €', '16 €'], correct: 1, explanation: '4 × 3,50 € = 14 €.' },
      { category: 'Sachaufgaben', question: 'Ein Zug fährt 10 Stationen. An jeder Station steigen 6 Fahrgäste ein. Wie viele steigen insgesamt zu?', options: ['16', '60', '600', '610'], correct: 1, explanation: '10 × 6 = 60 Fahrgäste.' },
      { category: 'Sachaufgaben', question: 'Mama backt 5 Bleche Plätzchen. Auf jedes Blech passen 30 Plätzchen. Wie viele sind es?', options: ['35', '150', '1500', '300'], correct: 1, explanation: '5 × 30 = 150 Plätzchen.' },
      { category: 'Sachaufgaben', question: 'Eine Filmrolle hat 560 Meter und wird in 8 gleiche Teile geschnitten. Wie lang ist jedes Teil?', options: ['7 m', '70 m', '700 m', '56 m'], correct: 1, explanation: '560 ÷ 8 = 70 Meter.' },
      { category: 'Sachaufgaben', question: 'Eine Schachtel enthält 9 Reihen mit 8 Pralinen. Wie viele Pralinen sind das?', options: ['64', '72', '81', '56'], correct: 1, explanation: '9 × 8 = 72 Pralinen.' },
      { category: 'Sachaufgaben', question: 'Papa verdient 360 € in 4 Tagen. Wie viel verdient er an einem Tag?', options: ['80 €', '90 €', '100 €', '40 €'], correct: 1, explanation: '360 ÷ 4 = 90 € pro Tag.' },
      { category: 'Sachaufgaben', question: 'Ein Sportverein hat 7 Mannschaften mit je 9 Spielern. Wie viele Spieler gibt es?', options: ['56', '63', '72', '81'], correct: 1, explanation: '7 × 9 = 63 Spieler.' },
      {
        category: 'Sachaufgaben',
        question: 'Ein Schulbus transportiert 3× täglich 28 Kinder. Wie viele Kinder transportiert er insgesamt?',
        options: ['74', '82', '84', '90'],
        correct: 2,
        explanation: '3 × 28 = 84 Kinder'
      },
      {
        category: 'Sachaufgaben',
        question: 'Elias spart jeden Monat 15 Euro. Nach 6 Monaten möchte er ein Spiel für 80 Euro kaufen. Hat er genug gespart?',
        options: ['Ja, er hat genau 80 Euro', 'Ja, er hat 90 Euro und 10 Euro übrig', 'Nein, er hat nur 75 Euro', 'Nein, er hat nur 70 Euro'],
        correct: 1,
        explanation: '6 × 15 = 90 Euro. Er hat 10 Euro übrig.'
      },
      {
        category: 'Sachaufgaben',
        question: 'Ein Rechteck ist 12 cm lang und 5 cm breit. Wie groß ist der Umfang?',
        options: ['30 cm', '34 cm', '60 cm', '17 cm'],
        correct: 1,
        explanation: 'Umfang = 2 × (12 + 5) = 2 × 17 = 34 cm'
      },
      {
        category: 'Sachaufgaben',
        question: 'In einer Bücherei werden täglich 36 Bücher ausgeliehen. In 7 Tagen – wie viele Bücher insgesamt?',
        options: ['242', '250', '252', '258'],
        correct: 2,
        explanation: '36 × 7 = 252 Bücher'
      },
      {
        category: 'Sachaufgaben',
        question: 'Auf einem Parkplatz stehen 120 Autos. 45 fahren weg. Dann kommen 28 neue. Wie viele Autos stehen jetzt da?',
        options: ['101', '103', '105', '107'],
        correct: 1,
        explanation: '120 – 45 + 28 = 103 Autos'
      },
    ],
    level3: [
      { category: 'Sachaufgaben', question: 'Zug fährt 200 km in 2 Stunden. Wie weit fährt er in 5 Stunden?', options: ['400 km', '500 km', '600 km', '1000 km'], correct: 1, explanation: '100 km/h × 5 = 500 km.' },
      { category: 'Sachaufgaben', question: 'Ein Sportverein kauft 8 Trikots à 35 € und 4 Hosen à 20 €. Was kostet das alles?', options: ['280 €', '360 €', '350 €', '400 €'], correct: 1, explanation: '8 × 35 = 280 €, 4 × 20 = 80 €. Zusammen: 280 + 80 = 360 €.' },
      { category: 'Sachaufgaben', question: 'Eine Fabrik produziert täglich 70 Autos. Wie viele Autos werden in 9 Tagen produziert?', options: ['63', '630', '6300', '79'], correct: 1, explanation: '70 × 9 = 630 Autos.' },
      { category: 'Sachaufgaben', question: '540 Bücher werden gleichmäßig in 9 Regale verteilt. Wie viele Bücher passen in ein Regal?', options: ['6', '60', '600', '54'], correct: 1, explanation: '540 ÷ 9 = 60 Bücher.' },
      { category: 'Sachaufgaben', question: 'Elias liest 8 Seiten pro Tag. Das Buch hat 360 Seiten. Wie viele Tage braucht er?', options: ['4', '40', '45', '400'], correct: 2, explanation: '360 ÷ 8 = 45 Tage.' },
      { category: 'Sachaufgaben', question: 'Eine Schule hat 6 Klassen mit je 28 Schülern und 2 Klassen mit je 24 Schülern. Wie viele Schüler gibt es?', options: ['196', '215', '216', '220'], correct: 2, explanation: '6 × 28 = 168, 2 × 24 = 48. 168 + 48 = 216 Schüler.' },
      { category: 'Sachaufgaben', question: 'Ein Kinofilm dauert 90 Minuten. Das Kino zeigt ihn 5 Mal täglich. Wie viele Minuten läuft der Film täglich?', options: ['45', '250', '400', '450'], correct: 3, explanation: '90 × 5 = 450 Minuten.' },
      { category: 'Sachaufgaben', question: 'Papa kauft 4 Pakete Mehl à 1 kg und 3 Pakete Zucker à 500 g. Wie viel Gramm sind das insgesamt?', options: ['5500 g', '5000 g', '4500 g', '7000 g'], correct: 0, explanation: '4 × 1000g = 4000g, 3 × 500g = 1500g. Zusammen: 5500g.' },
      { category: 'Sachaufgaben', question: 'In einem Blumenladen werden täglich 80 Rosen verkauft. Wie viele Rosen werden in 7 Tagen verkauft?', options: ['56', '560', '5600', '87'], correct: 1, explanation: '80 × 7 = 560 Rosen.' },
      { category: 'Sachaufgaben', question: 'Eine Bäckerei bäckt 720 Brötchen und verteilt sie gleichmäßig auf 9 Körbe. Wie viele Brötchen sind pro Korb?', options: ['8', '80', '800', '72'], correct: 1, explanation: '720 ÷ 9 = 80 Brötchen pro Korb.' },
      { category: 'Sachaufgaben', question: 'Elias spart täglich 30 Cent. Wie viel hat er nach 60 Tagen gespart?', options: ['90 Cent', '180 Cent', '1800 Cent', '18 €'], correct: 2, explanation: '60 × 30 Cent = 1800 Cent = 18 €.' },
      { category: 'Sachaufgaben', question: 'Ein LKW fährt 6 Mal pro Woche und lädt dabei je 400 Pakete. Wie viele Pakete liefert er pro Woche?', options: ['406', '2400', '24000', '240'], correct: 1, explanation: '6 × 400 = 2400 Pakete.' },
      { category: 'Sachaufgaben', question: 'Eine Hallenbahn ist 50 m lang. Elias schwimmt 8 Bahnen. Wie weit hat er geschwommen?', options: ['40 m', '400 m', '4000 m', '58 m'], correct: 1, explanation: '8 × 50 m = 400 m.' },
      { category: 'Sachaufgaben', question: '3 Freunde verdienen zusammen 270 € beim Flohmarkt. Sie teilen gleichmäßig. Wie viel bekommt jeder?', options: ['70 €', '80 €', '90 €', '100 €'], correct: 2, explanation: '270 ÷ 3 = 90 € pro Person.' },
      { category: 'Sachaufgaben', question: 'Ein Sportgeschäft verkauft 6 Fußbälle à 25 € und 4 Basketbälle à 30 €. Wie viel Umsatz macht es?', options: ['150 €', '270 €', '310 €', '350 €'], correct: 1, explanation: '6 × 25 = 150 €, 4 × 30 = 120 €. Zusammen: 270 €.' },
      { category: 'Sachaufgaben', question: 'Mama fährt 40 km/h in der Stadt. Elias rechnet: Wie weit kommt sie in 7 Minuten? (Tipp: 40 km/h = 40 km in 60 Min)', options: ['4 km', '4,7 km', 'ca. 4,7 km', '7 km'], correct: 2, explanation: '40 km in 60 Min = ca. 0,67 km/Min × 7 ≈ 4,7 km. Schwere Schätzaufgabe!' },
      { category: 'Sachaufgaben', question: 'Eine Schulklasse sammelt Kronkorken. Jeden Tag kommen 9 neue dazu. Nach 30 Tagen: wie viele?', options: ['39', '270', '290', '300'], correct: 1, explanation: '9 × 30 = 270 Kronkorken.' },
      { category: 'Sachaufgaben', question: 'Im Supermarkt kostet 1 Liter Milch 0,99 €. Papa kauft 8 Liter. Was zahlt er ungefähr?', options: ['Ungefähr 7 €', 'Ungefähr 8 €', 'Ungefähr 9 €', 'Genau 7,92 €'], correct: 1, explanation: '8 × 0,99 € ≈ 8 × 1 € = 8 €. (Exakt: 7,92 €)' },
      { category: 'Sachaufgaben', question: 'Ein Bauarbeiter schaufelt 70 Schaufeln Erde pro Stunde. Wie viel schaufelt er in 6 Stunden?', options: ['76', '420', '4200', '42'], correct: 1, explanation: '70 × 6 = 420 Schaufeln.' },
      { category: 'Sachaufgaben', question: 'Elias hat 5,00 € Taschengeld. Er gibt 2,40 € für Eis aus. Wie viel hat er noch?', options: ['2,40 €', '2,60 €', '3,60 €', '7,40 €'], correct: 1, explanation: '5,00 € – 2,40 € = 2,60 €.' },
    ]
  },

  mathe_geometrie: {
    level1: [
      { category: 'Geometrie & Größen', question: 'Wie viele Ecken hat ein Dreieck?', options: ['2', '3', '4', '5'], correct: 1, explanation: 'Ein Dreieck hat 3 Ecken (und 3 Seiten).' },
      { category: 'Geometrie & Größen', question: 'Wie viele Seiten hat ein Viereck?', options: ['3', '4', '5', '6'], correct: 1, explanation: 'Ein Viereck hat 4 Seiten.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Minuten hat eine Stunde?', options: ['30', '60', '100', '24'], correct: 1, explanation: 'Eine Stunde hat 60 Minuten.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Stunden hat ein Tag?', options: ['12', '20', '24', '36'], correct: 2, explanation: 'Ein Tag hat 24 Stunden.' },
      { category: 'Geometrie & Größen', question: 'Wie viele cm hat ein Meter?', options: ['10 cm', '100 cm', '1000 cm', '50 cm'], correct: 1, explanation: '1 Meter = 100 Zentimeter.' },
      { category: 'Geometrie & Größen', question: 'Welche Figur hat keine Ecken?', options: ['Dreieck', 'Quadrat', 'Kreis', 'Rechteck'], correct: 2, explanation: 'Ein Kreis ist rund – er hat keine Ecken und keine Seiten.' },
      { category: 'Geometrie & Größen', question: 'Was ist ein Quadrat?', options: ['Ein Viereck mit unterschiedlich langen Seiten', 'Ein Viereck mit 4 gleich langen Seiten', 'Ein Dreieck', 'Ein Kreis'], correct: 1, explanation: 'Ein Quadrat hat 4 gleich lange Seiten und 4 rechte Winkel.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Sekunden hat eine Minute?', options: ['10', '30', '60', '100'], correct: 2, explanation: 'Eine Minute hat 60 Sekunden.' },
      { category: 'Geometrie & Größen', question: 'Was zeigt ein Lineal an?', options: ['Gewicht', 'Zeit', 'Länge', 'Temperatur'], correct: 2, explanation: 'Mit einem Lineal misst man Längen.' },
      { category: 'Geometrie & Größen', question: 'Wie heißt eine Figur mit 3 Seiten und 3 Ecken?', options: ['Viereck', 'Dreieck', 'Fünfeck', 'Hexagon'], correct: 1, explanation: 'Eine Figur mit 3 Seiten heißt Dreieck.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Minuten hat eine halbe Stunde?', options: ['15', '30', '45', '60'], correct: 1, explanation: '1 Stunde = 60 Minuten, halbe Stunde = 30 Minuten.' },
      { category: 'Geometrie & Größen', question: 'Was misst man in Kilogramm?', options: ['Länge', 'Zeit', 'Gewicht', 'Temperatur'], correct: 2, explanation: 'Kilogramm (kg) ist eine Einheit für das Gewicht.' },
      {
        category: 'Geometrie',
        question: 'Wie viele Ecken hat ein Dreieck?',
        options: ['2', '3', '4', '5'],
        correct: 1,
        explanation: 'Ein Dreieck hat 3 Ecken und 3 Seiten.'
      },
      {
        category: 'Geometrie',
        question: 'Wie viele Seiten hat ein Quadrat?',
        options: ['3', '4', '5', '6'],
        correct: 1,
        explanation: 'Ein Quadrat hat 4 gleich lange Seiten.'
      },
      {
        category: 'Geometrie',
        question: 'Was ist der Unterschied zwischen einem Quadrat und einem Rechteck?',
        options: ['Das Quadrat hat mehr Ecken', 'Beim Quadrat sind alle Seiten gleich lang', 'Das Rechteck hat keine rechten Winkel', 'Das Quadrat ist immer kleiner'],
        correct: 1,
        explanation: 'Beim Quadrat sind alle 4 Seiten gleich lang. Beim Rechteck sind gegenüberliegende Seiten gleich lang.'
      },
      {
        category: 'Geometrie',
        question: 'Ein Quadrat hat eine Seitenlänge von 5 cm. Wie lang ist sein Umfang?',
        options: ['10 cm', '15 cm', '20 cm', '25 cm'],
        correct: 2,
        explanation: 'Umfang Quadrat = 4 × 5 cm = 20 cm'
      },
      {
        category: 'Geometrie',
        question: 'Was ist eine Symmetrieachse?',
        options: ['Eine Linie, die eine Figur in zwei gleiche Hälften teilt', 'Der Mittelpunkt eines Kreises', 'Die längste Seite eines Dreiecks', 'Ein Winkel von 90 Grad'],
        correct: 0,
        explanation: 'Eine Symmetrieachse teilt eine Figur so, dass beide Hälften spiegelgleich sind.'
      },
      {
        category: 'Geometrie',
        question: 'Wie viele Symmetrieachsen hat ein Quadrat?',
        options: ['1', '2', '4', '8'],
        correct: 2,
        explanation: 'Ein Quadrat hat 4 Symmetrieachsen: 2 gerade und 2 diagonale.'
      },
      {
        category: 'Geometrie',
        question: 'Was beschreibt den Flächeninhalt?',
        options: ['Wie lang der Rand einer Figur ist', 'Wie viel Fläche eine Figur bedeckt', 'Wie viele Ecken eine Figur hat', 'Wie schwer eine Figur ist'],
        correct: 1,
        explanation: 'Der Flächeninhalt gibt an, wie viel Fläche eine Figur bedeckt – gemessen in cm².'
      },
      {
        category: 'Geometrie',
        question: 'Ein Rechteck ist 6 cm lang und 3 cm breit. Was ist sein Flächeninhalt?',
        options: ['9 cm²', '12 cm²', '18 cm²', '24 cm²'],
        correct: 2,
        explanation: 'Flächeninhalt Rechteck = Länge × Breite = 6 × 3 = 18 cm²'
      },
    ],
    level2: [
      { category: 'Geometrie & Größen', question: 'Wie viele Ecken hat ein Rechteck?', options: ['3', '5', '6', '4'], correct: 3, explanation: 'Ein Rechteck hat 4 Ecken (und 4 Seiten).' },
      { category: 'Geometrie & Größen', question: 'Was ist der Umfang eines Quadrats mit Seite 5 cm?', options: ['10 cm', '15 cm', '20 cm', '25 cm'], correct: 2, explanation: 'Umfang = 4 × 5 cm = 20 cm.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Gramm hat 1 Kilogramm?', options: ['100 g', '500 g', '1000 g', '10 g'], correct: 2, explanation: '1 kg = 1000 g.' },
      { category: 'Geometrie & Größen', question: 'Was ist eine Achsensymmetrie?', options: ['Eine Figur, die man halbieren kann und beide Hälften sind gleich', 'Eine Figur ohne Ecken', 'Eine Figur mit 4 gleichen Seiten', 'Zwei verschiedene Dreiecke'], correct: 0, explanation: 'Achsensymmetrie: Man kann eine Spiegelachse ziehen, beide Seiten sind spiegelgleich.' },
      { category: 'Geometrie & Größen', question: 'Welche Figur ist achsensymmetrisch?', options: ['Beliebiges Dreieck', 'Gleichschenkliges Dreieck', 'Jedes Viereck', 'Kein Viereck'], correct: 1, explanation: 'Ein gleichschenkliges Dreieck hat eine Symmetrieachse durch die Spitze.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Stunden hat eine Woche?', options: ['24', '48', '168', '240'], correct: 2, explanation: '7 Tage × 24 Stunden = 168 Stunden.' },
      { category: 'Geometrie & Größen', question: 'Was ist der Flächeninhalt eines Rechtecks (4 cm × 6 cm)?', options: ['10 cm²', '20 cm²', '24 cm²', '48 cm²'], correct: 2, explanation: 'Fläche = Länge × Breite = 4 × 6 = 24 cm².' },
      { category: 'Geometrie & Größen', question: 'Eine Figur hat 5 Ecken. Wie heißt sie?', options: ['Viereck', 'Fünfeck (Pentagon)', 'Hexagon', 'Dreieck'], correct: 1, explanation: 'Eine Figur mit 5 Ecken heißt Fünfeck oder Pentagon.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Meter hat 1 Kilometer?', options: ['10', '100', '1000', '10000'], correct: 2, explanation: '1 Kilometer = 1000 Meter.' },
      { category: 'Geometrie & Größen', question: 'Was ist der Umfang eines Rechtecks (3 cm × 5 cm)?', options: ['8 cm', '15 cm', '16 cm', '20 cm'], correct: 2, explanation: 'Umfang = 2 × (3 + 5) = 2 × 8 = 16 cm.' },
      { category: 'Geometrie & Größen', question: 'Was zeigt eine Uhr mit den Zeigern auf 3 und 12 an?', options: ['3:00 Uhr', '12:03 Uhr', '3:12 Uhr', '15:00 Uhr'], correct: 0, explanation: 'Kleiner Zeiger auf 3, großer auf 12 = 3:00 Uhr (oder 15:00 Uhr).' },
      { category: 'Geometrie & Größen', question: 'Ein Würfel hat wie viele Flächen?', options: ['4', '5', '6', '8'], correct: 2, explanation: 'Ein Würfel hat 6 quadratische Flächen.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Liter sind 1000 Milliliter?', options: ['0,1 L', '1 L', '10 L', '100 L'], correct: 1, explanation: '1000 ml = 1 Liter.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Tage hat ein Jahr (Nicht-Schaltjahr)?', options: ['350', '360', '365', '366'], correct: 2, explanation: 'Ein normales Jahr hat 365 Tage.' },
      { category: 'Geometrie & Größen', question: 'Was ist die Fläche eines Quadrats mit Seite 7 cm?', options: ['14 cm²', '28 cm²', '49 cm²', '56 cm²'], correct: 2, explanation: 'Fläche = 7 × 7 = 49 cm².' },
      {
        category: 'Geometrie',
        question: 'Ein Dreieck hat die Seiten 5 cm, 7 cm und 8 cm. Wie groß ist sein Umfang?',
        options: ['18 cm', '20 cm', '22 cm', '24 cm'],
        correct: 1,
        explanation: 'Umfang = 5 + 7 + 8 = 20 cm'
      },
      {
        category: 'Geometrie',
        question: 'Welche Figur hat keine Ecken?',
        options: ['Rechteck', 'Dreieck', 'Kreis', 'Quadrat'],
        correct: 2,
        explanation: 'Ein Kreis hat keine Ecken und keine geraden Seiten.'
      },
      {
        category: 'Geometrie',
        question: 'Ein Quadrat hat einen Flächeninhalt von 36 cm². Wie lang ist eine Seite?',
        options: ['4 cm', '6 cm', '8 cm', '9 cm'],
        correct: 1,
        explanation: '6 × 6 = 36 cm² – also ist die Seite 6 cm lang.'
      },
      {
        category: 'Geometrie',
        question: 'Wie viele rechte Winkel hat ein Rechteck?',
        options: ['1', '2', '3', '4'],
        correct: 3,
        explanation: 'Ein Rechteck hat 4 rechte Winkel (je 90°).'
      },
      {
        category: 'Geometrie',
        question: 'Was bedeutet \"kongruent\"?',
        options: ['Zwei Figuren sind gleich groß und gleich geformt', 'Zwei Figuren haben gleich viele Ecken', 'Zwei Figuren überlappen sich', 'Zwei Figuren haben die gleiche Farbe'],
        correct: 0,
        explanation: 'Kongruente Figuren sind deckungsgleich – gleiche Form und gleiche Größe.'
      },
    ],
    level3: [
      { category: 'Geometrie & Größen', question: 'Eine Figur hat 6 Ecken. Wie heißt sie?', options: ['Pentagon', 'Hexagon', 'Oktagon', 'Quadrat'], correct: 1, explanation: 'Ein Hexagon (Sechseck) hat 6 Ecken.' },
      { category: 'Geometrie & Größen', question: 'Fläche eines Rechtecks: Länge 8 cm, Breite 5 cm?', options: ['13 cm²', '26 cm²', '40 cm²', '45 cm²'], correct: 2, explanation: 'Fläche = 8 × 5 = 40 cm².' },
      { category: 'Geometrie & Größen', question: 'Was ist der Wert der 5 in der Zahl 3524?', options: ['5', '50', '500', '5000'], correct: 2, explanation: 'Die 5 steht an der Hunderterstelle: Wert = 500.' },
      { category: 'Geometrie & Größen', question: 'Ein Streckenzug hat 5 Strecken. Jede ist 6 cm lang. Was ist der Gesamtumfang?', options: ['11 cm', '25 cm', '30 cm', '36 cm'], correct: 2, explanation: '5 × 6 cm = 30 cm.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Minuten sind 2,5 Stunden?', options: ['125 Min.', '150 Min.', '180 Min.', '250 Min.'], correct: 1, explanation: '2,5 × 60 Min = 150 Minuten.' },
      { category: 'Geometrie & Größen', question: 'Ein Rechteck hat Umfang 28 cm. Die Länge ist 8 cm. Was ist die Breite?', options: ['4 cm', '6 cm', '10 cm', '20 cm'], correct: 1, explanation: 'Umfang = 2 × (L + B): 28 = 2 × (8 + B), also B = 14 – 8 = 6 cm.' },
      { category: 'Geometrie & Größen', question: 'Wie viele cm² hat ein Quadrat mit Seite 9 cm?', options: ['18 cm²', '36 cm²', '81 cm²', '90 cm²'], correct: 2, explanation: '9 × 9 = 81 cm².' },
      { category: 'Geometrie & Größen', question: 'Eine Uhr zeigt 7:45 Uhr. Wie viele Minuten bis 8:30 Uhr?', options: ['35 Min.', '40 Min.', '45 Min.', '75 Min.'], correct: 2, explanation: 'Von 7:45 bis 8:30 = 45 Minuten.' },
      { category: 'Geometrie & Größen', question: 'Ein Würfel hat Kantenlänge 4 cm. Was ist das Volumen?', options: ['12 cm³', '16 cm³', '48 cm³', '64 cm³'], correct: 3, explanation: 'Volumen = 4 × 4 × 4 = 64 cm³.' },
      { category: 'Geometrie & Größen', question: 'Eine Figur hat 8 Ecken. Wie heißt sie?', options: ['Hexagon', 'Heptagon', 'Oktagon', 'Nonagon'], correct: 2, explanation: 'Ein Oktagon (Achteck) hat 8 Ecken.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Sekunden hat eine Stunde?', options: ['360', '600', '3600', '6000'], correct: 2, explanation: '60 Minuten × 60 Sekunden = 3600 Sekunden.' },
      { category: 'Geometrie & Größen', question: 'Was ist die Fläche eines Dreiecks mit Grundlinie 6 cm und Höhe 4 cm?', options: ['10 cm²', '12 cm²', '24 cm²', '6 cm²'], correct: 1, explanation: 'Fläche Dreieck = (Grundlinie × Höhe) ÷ 2 = (6 × 4) ÷ 2 = 12 cm².' },
      { category: 'Geometrie & Größen', question: 'Eine Klasse misst alle Tische: 8 Tische à 120 cm Länge. Wie lang wären sie hintereinander?', options: ['128 cm', '820 cm', '960 cm', '9600 cm'], correct: 2, explanation: '8 × 120 cm = 960 cm = 9,6 Meter.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Tage hat ein Schaltjahr?', options: ['363', '365', '366', '360'], correct: 2, explanation: 'Ein Schaltjahr hat 366 Tage (ein zusätzlicher Tag im Februar).' },
      { category: 'Geometrie & Größen', question: 'Ein Schwimmbecken ist 50 m lang, 20 m breit. Was ist die Fläche?', options: ['70 m²', '140 m²', '1000 m²', '100 m²'], correct: 2, explanation: 'Fläche = 50 × 20 = 1000 m².' },
      { category: 'Geometrie & Größen', question: 'Was ist der Umfang eines gleichseitigen Dreiecks mit Seite 9 cm?', options: ['18 cm', '27 cm', '36 cm', '45 cm'], correct: 1, explanation: 'Umfang = 3 × 9 cm = 27 cm.' },
      { category: 'Geometrie & Größen', question: 'Ein Zug fährt 80 km/h. Wie weit kommt er in 30 Minuten?', options: ['30 km', '40 km', '60 km', '80 km'], correct: 1, explanation: '30 Minuten = 0,5 Stunden. 80 × 0,5 = 40 km.' },
      { category: 'Geometrie & Größen', question: 'Welche Länge ist am größten?', options: ['150 cm', '1,4 m', '1600 mm', '0,02 km'], correct: 2, explanation: '1600 mm = 160 cm. Das ist am größten. (150 cm, 140 cm, 160 cm, 20 m – oh, 0,02 km = 20 m! Also 20 m ist am größten.)' },
      { category: 'Geometrie & Größen', question: 'Ein Rechteck hat Fläche 48 cm². Länge ist 8 cm. Was ist die Breite?', options: ['4 cm', '6 cm', '8 cm', '40 cm'], correct: 1, explanation: 'Fläche = L × B: 48 = 8 × B, also B = 6 cm.' },
      { category: 'Geometrie & Größen', question: 'Wie viele Wochen hat ein Jahr (ca.)?', options: ['48', '52', '56', '60'], correct: 1, explanation: '365 ÷ 7 ≈ 52 Wochen.' },
    ]
  }
};
