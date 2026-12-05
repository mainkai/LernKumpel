# 🎒 LernKumpel

Willkommen im LernKumpel Repository! Dies ist eine Sammlung von motivierenden, spielerischen Lern-Apps für Grundschulkinder. Die Apps sind so gestaltet, dass sie direkt im Browser laufen, kinderleicht zu bedienen sind und durch Gamification (Münzen, Sticker, Themes) den Spaß am Lernen fördern.

👉 **[Hier geht's zur Live-Version!](https://mainkai.github.io/LernKumpel/)**

## 🦁 Aktuelle Apps im LernKumpel-Universum

### 1. Zahlen-Safari (Mathe-App)

👉 **[Zahlen-Safari spielen](https://mainkai.github.io/LernKumpel/zahlen-safari/)**

Die Zahlen-Safari hilft Kindern, spielerisch Kopfrechnen zu üben.

**Features:**

- 🎓 **Altersgerechte Level:** Von Kindergarten (nur Plus bis 10) über Schulanfänger und 1. bis zur 4. Klasse (große Zahlen, Division).
- 🕐 **Uhrzeit-Level:** Eine analoge Uhr mit Ziffern und Zeigern wird abgelesen und die Zeit vierstellig eingetippt (z.B. `0730`). Übt den Übergang analog → digital.
- 💶 **Euro-&-Cent-Level:** Summen (`1,20 € + 0,80 €`), Rückgeld (`Du zahlst mit 5 €`) und Mehrfachkäufe (`3 × 0,70 €`). Eingegeben wird in Cent - die Anzeige formatiert live mit (`200` → `2,00 €`), was das Stellenwert-Verständnis stützt.
- 🧩 **Lücken-Modus:** Fördert das algebraische Denken (z.B. 5 + _ = 12). In den Level Uhrzeit und Euro gibt es ihn nicht.
- 🎖️ **Endlose Rangleiter:** Jede Runde bringt Erfahrungspunkte (XP = Rundenpunkte). Die Ränge hören nie auf - nach `Zahlen-Sternenkind` geht es mit `II`, `III`, … weiter. Jeder Aufstieg zahlt Münzen und Leckerli, damit Münzen auch dann noch einen Sinn haben, wenn schon alles gekauft ist.
- 🪙 **Shop-System:** Richtige Antworten bringen Münzen. Damit können Kinder neue, liebevoll gestaltete Themes (Baustelle 🚧, Weltraum 🚀, Einhorn 🦄 etc.) freischalten.
- ❄️ **Saison-Themes:** Weihnachten 🎄, Ostern 🐣, Sommer 🏖️ und Halloween 🎃 sind nur in ihrem Zeitraum im Shop. Einmal gekauft bleiben sie für immer nutzbar und belegen keinen der begrenzten Theme-Slots.
- 🐾 **Tiere, Gehege & Kunststücke:** 14 Tiere mit eigenen Lauf-Animationen (die Überraschungskisten enthalten außerdem Knöpfe und Fluggeräte für den Zahlen-Flieger). Antippen (oder von selbst, alle 14-30 Sekunden) macht das Tier ein Kunststück mit Sprechblase - und findet manchmal Münzen. Tiere sammeln Stufen (durchs Mitspielen und durch Füttern mit Leckerli 🍖), höhere Stufen finden öfter Münzen. Im **Gehege** laufen alle Tiere gemeinsam herum, dort wird gefüttert und Zubehör (12 Hüte, Brillen, Kronen …) angezogen.
- 🎁 **Stickerheft:** Besonders gute Runden werden mit zufälligen Sammel-Stickern belohnt.
- ⭐ **Abenteuerbuch & Bonus-Stern:** Ist das Stickerheft voll, wird ein neues Abenteuerbuch mit Sternen-Welten freigeschaltet. Außerdem gibt es pro Runde einen Joker-Stern, der eine schwere Aufgabe überspringen kann oder am Ende Bonuspunkte bringt.
- 👥 **Multi-User fähig:** Geschwister können sich ein Tablet teilen. Die App merkt sich alle Profile und Spielstände auf dem Gerät.
- 🏆 **Globale Bestenliste:** Echtzeit-Highscores pro Level und Spielmodus.

### 2. Lese-Fuchs (Vorlesen-App)

👉 **[Lese-Fuchs spielen](https://mainkai.github.io/LernKumpel/lese-fuchs/)**

Der Lese-Fuchs unterstützt Kinder dabei, Sätze laut vorzulesen und sicherer im Lesen zu werden.

**Features:**

- 🎤 **Vorlesen mit Mikrofon:** Kinder lesen Sätze laut vor, die App erkennt den gesprochenen Text.
- ✅ **Fehlertolerante Prüfung:** Kleine Versprecher werden durch fuzzy matching verziehen.
- ⭐ **Punktesystem:** Für korrekt vorgelesene Sätze gibt es Punkte.
- 🪙 **Gemeinsames Münzsystem:** Dieselben Profile und Münzen wie in der Zahlen-Safari.

### 3. Mal-Atelier (Malen + KI)

👉 **[Mal-Atelier spielen](https://mainkai.github.io/LernKumpel/mal-atelier/)**

Das Mal-Atelier verbindet freies Zeichnen mit kindgerechter KI-Unterstützung.

**Features:**

- 🎨 **Einfaches Zeichnen:** Fokus auf wenige Werkzeuge (Farbe + Strichdicke).
- 🧠 **KI-Bewertung:** Die KI bewertet auf einer Skala von 0–100%, wie gut die Zeichnung zur Aufgabe passt.
- 🪙 **Gemeinsames Profilsystem:** Dieselben Profile und Münzen wie in Zahlen-Safari und Lese-Fuchs.
- ✨ **KI-Zauberbild:** Gegen Münz-Einsatz wird aus der Kinderzeichnung ein KI-Bild (Image-Edit) erzeugt. Der Prompt bittet darum, die Motive des Kindes zu behalten und ein paar passende Details zu ergänzen, damit das günstige Standardmodell (MAI Image 2.6 Flash) die Zeichnung nicht nur abpaust.
- ⚔️ **Mal-Duell für 2:** Zwei Kinder malen drei Runden abwechselnd an einem Gerät. Alle drei Sekunden rät die KI, sobald sich das Bild geändert hat. Pro Kind lassen sich Motivstufe und Erkennungsschwelle (50 bis 95 %) einstellen. Das gesuchte Motiv muss die wahrscheinlichste Antwort sein und die persönliche Schwelle erreichen. Pro Bild gibt es 60 Sekunden. Wer das Motiv-Emoji ausblendet, bekommt 70 Sekunden und bei einem Treffer 10 Sekunden von der Wertungszeit abgezogen (mindestens 0 Sekunden). Die kürzere Wertungszeit gewinnt die Runde. Die App zieht auf jeder Stufe alle Motive einmal, bevor sie den Vorrat neu mischt.
- ✏️ **Schreibregel im Duell:** Bei eindeutig erkannten Buchstaben (ab 98 % Modellkonfidenz) erhält das Kind zuerst eine Warnung. Beim zweiten Verstoß kommen 10 Sekunden zur Wertungszeit des Bildes hinzu. Beim dritten gewinnt sofort das andere Kind. Wiederholte Blicke auf dieselbe sichtbare Schrift zählen als ein Verstoß. Die KI betrachtet einen Ausschnitt der Zeichnung und wählt unter allen Duellmotiven sowie „unfertig“ und „Gekritzel“. Die Erkennung läuft über `google/gemini-decision-1` am Decisions-Endpoint von OpenRouter mit demselben API-Key wie die Bewertung (ca. 0,0002 $ pro Blick). Pro Duell gibt es 3 Münzen fürs Mitmachen, 5 pro Treffer und 10 für den Sieg (5 bei Unentschieden). Gäste spielen ohne Münzen. Nach drei Siegen in Folge schlägt die App eine höhere Motivstufe vor, sofern verfügbar.
- 💰 **Münz-Belohnung zum Anschauen:** Gewonnene Münzen fallen einzeln mit Klimper-Ton in einen Behälter, der Zähler läuft mit: unter 10 Münzen ein Münzstapel, ab 10 ein Goldsack, ab 25 eine Schatztruhe.
- 🐛 **Freies Malen:** Ohne Aufgabe und ohne Bewertung. Neben Stift und Farbeimer gibt es 16 Spaß-Pinsel, die beim Ziehen Motive verstreuen und aufploppen lassen: Spiegeleier, eine Raupe, die dem Finger folgt, Regenbogen, Seifenblasen, Sterne, Herzen, Blumen, Krabbeltiere, Süßigkeiten, Party, Dinos, Weltall und mehr. Wer einen Avatar gemalt hat, kann sich mit dem Pinsel "Ich" auch selbst stempeln. Jeder Pinsel hat eigene, im Browser erzeugte Geräusche (Platschen, Knabbern, Blubbern, Glitzern …), der Regenbogen singt beim Malen mit. Das Bild lässt sich speichern oder per KI-Zauber umwandeln. Die Idee stammt vom Bilder-Schlauch aus Tate Paint; Grafiken und Sounds sind selbst gemacht.
- 🧑‍🎨 **Sonderaufgabe "Mein Avatar":** Kinder malen sich selbst in einen runden Ausschnitt. Optional (hinter einer Eltern-Frage) lässt sich ein Foto einfügen. Per KI wird daraus ein Kinderbuch-Cartoon, auf Wunsch verkleidet (Astronaut, Pirat, Ritter, Zauberer …). Fotos werden nur als KI-Cartoon gespeichert, nie das Foto selbst. Der Avatar (rund, meist 10-30 KB WebP im Profil, max. 150 KB) erscheint in allen LernKumpel-Apps.

### 4. Pose-Theater (Bewegung + Kamera)

👉 **[Pose-Theater spielen](https://mainkai.github.io/LernKumpel/pose-theater/)**

Im Pose-Theater machen Kinder pantomimische Bewegungs-Posen nach, die über die Kamera erkannt und bewertet werden.

**Features:**

- 🎭 **Pose nachmachen:** Jede Runde zeigt eine Ziel-Pose (z.B. Arme hoch, Stern, Hocke).
- 🧑‍🎨 **Avatar-Kopf:** Wer im Mal-Atelier einen Avatar gemalt hat, sieht ihn als Kopf auf dem erkannten Skelett (abschaltbar).
- 📷 **Kamera + Bilderkennung:** Die Körperhaltung wird in Echtzeit über Pose-Erkennung ausgewertet.
- ⭐ **Punktesystem:** Die Übereinstimmung zur Ziel-Pose bestimmt die Punkte.
- 🪙 **Gemeinsames Münzsystem:** Dieselben Profile und Münzen wie in den anderen LernKumpel-Apps.

### 5. Zahlen-Flieger (Belohnungs-Spiel)

👉 **[Zahlen-Flieger spielen](https://mainkai.github.io/LernKumpel/zahlen-flieger/)**

Ein Flappy-Bird für Rechen-Anfänger: Oben steht eine Aufgabe, und der Vogel fliegt durch das Tor mit der richtigen Zahl. Gespielt wird mit **Tickets**, die es nur in der Zahlen-Safari gibt - so wird aus "noch eine Runde rechnen" wieder ein Ziel, auch wenn dort schon alles gesammelt ist.

**Features:**

- 🎟️ **Ticket-Kreislauf:** Jede fertige Safari-Runde bringt 1 Ticket, eine perfekte Runde 2. Ein Flug kostet 1 Ticket. Mehr als 5 Tickets lassen sich nicht ansparen, damit sich Rechnen und Fliegen abwechseln. Jedes Profil bekommt einmalig 2 Willkommens-Tickets.
- 👆 **Ein-Finger-Steuerung:** Tippen irgendwo auf den Bildschirm (oder Leertaste) = Flattern. Boden und Decke tun nicht weh.
- 💗 **Sanfte Fehler:** 3 Herzen, kein harter "Game Over". Bei einem falschen Tor wird die richtige Lösung angezeigt und vorgelesen - die nächste Aufgabe wartet, bis der Satz zu Ende ist. Eine Runde hat 15 Tore (~1,5 Minuten).
- 🔊 **Vorlesen:** Die Aufgabe wird per Sprachausgabe des Browsers vorgelesen - auch Kinder, die noch nicht lesen, können mitspielen.
- ✈️ **Selbst fliegen:** Statt des Vogels sitzt der eigene Avatar (oder das Profil-Tier) am Steuer - im Papierflieger für alle, oder in Propeller-Flieger, Rakete, Heißluftballon, Ufo, Hubschrauber oder Zauberbesen aus den Überraschungskisten der Zahlen-Safari. Gekauftes Tier-Zubehör (Krone, Sonnenbrille, Zauberhut …) lässt sich Vogel oder Pilot aufsetzen.
- 🚀 **Zwei Tempo-Modi:** *Gemütlich* (15 Tore, fast gleichbleibendes Tempo) oder *Immer schneller* (startet langsam, ohne Torlimit, jede richtige Antwort macht schneller, ein Fehler bremst wieder etwas). Rekorde werden pro Modus getrennt gespeichert.
- 🐞 **Sechs Stufen:** Zählen (Tiere zählen, 1-10), Kindergarten, Schulanfänger, 1., 2. und 3. Klasse. Die Denkzeit pro Tor ist auf jedem Bildschirm gleich lang.
- 🪙 **Belohnung:** 2 Münzen pro richtigem Tor, +10 für eine ganze Runde, Rekord pro Stufe.
- 📱 **Alte Handys:** Reines ES5 + Canvas, ohne React/Babel/Tailwind - startet sofort.

### 6. Zahlen-Burg (Zahlenmauern und Rechendreiecke für die 2. Klasse)

[Zahlen-Burg spielen](./zahlen-burg/index.html)

Eine Runde umfasst drei Aufgaben. Im Mauerforscher-Spiel entdecken Kinder, wie ein veränderter Grundstein die Mauer beeinflusst. Bei vierstöckigen Mauern und Rechendreiecken wählen sie zwischen Plusaufgaben und kniffligen Lücken, die sie mit Minus lösen. Sie wählen den Zahlenraum bis 20 oder bis 100. Tipps zeigen die passende Rechnung. Jede fertige Runde bringt eine lokale Burgfahne. Mit einem verbundenen Zahlen-Safari-Profil gibt es 5 Münzen pro richtig eingesetztem Stein und zusätzlich 10 für die fertige Runde. Gäste können ohne Münzen mitspielen.

### Fünf weitere Lernspiele für die 2. Klasse

Alle fünf Spiele haben drei Schwierigkeitsstufen, Tipps und fünf Aufgaben pro Runde. Mit einem verknüpften Safari-Profil gibt es 8 Münzen pro gelöster Aufgabe und 10 für den Rundenabschluss (50 insgesamt). Auch Gäste können mitspielen.

| Spiel | Was Kinder üben |
| --- | --- |
| [Mal-Rakete](./mal-rakete/) | Einzelne Reihen oder Kernaufgaben mit Punktefeldern, Tauschaufgaben und Division |
| [Hunderter-Detektiv](./hunderter-detektiv/) | Wege auf der Hundertertafel, fehlende Nachbarzahlen in Tafelstücken und Schätzen am Zahlenstrahl |
| [Uhr-Werkstatt](./uhr-werkstatt/) | Analoge und digitale Zeiten, Zeiger drehen und Zeitspannen weiterzählen |
| [Münz-Markt](./muenz-markt/) | Euro und Cent passend legen und Wechselgeld zu zehn Euro herausgeben |
| [Zahlen-Waage](./zahlen-waage/) | Verdoppeln, Halbieren, Ergänzen zum Zehner oder zur Hundert und fehlende Zahlen finden |

### Wörterwurm

[Wörterwurm spielen](./woerterwurm/)

Auf einem 4×4-Feld verbinden Kinder benachbarte Buchstaben durch Antippen oder Wischen, auch diagonal. Die Wortjagd gibt Bild- und Texträtsel vor, die der Browser auf Wunsch vorliest. In der freien Suche zählt jede eigene Entdeckung aus dem Kinderwortschatz. Fünf verschiedene Wörter beenden die Runde. Mit Safari-Profil gibt es pro Wort 8 Münzen und zusätzlich 10 für die fertige Runde. Funde bleiben im lokalen Wörterbuch für das jeweilige Profil.

## 🚀 Geplante Apps (Roadmap)

- Weitere Lern-Abenteuer folgen.

Das Besondere: Dank der geteilten Datenbank können erspielte Münzen und Profile aus der Zahlen-Safari nahtlos auch in zukünftigen Apps genutzt werden!

## 💻 Tech-Stack & Architektur

Dieses Projekt ist extrem leichtgewichtig und auf minimalen Wartungsaufwand ausgelegt. Es benötigt keinen komplexen Build-Prozess (wie Node.js oder Webpack) und kann direkt über GitHub Pages gehostet werden.

- **Frontend:** React 18 & ReactDOM (via CDN eingebunden), Babel Standalone (für JSX im Browser).
- **Styling:** Tailwind CSS. Hub und Zahlen-Safari laden das fertige `assets/lernkumpel.css` (siehe unten), die übrigen Apps noch den CDN-Compiler.
- **Backend & Datenbank:** Firebase (Firestore für Highscores und Profile, Anonymous Auth für unsichtbaren Login).
- **Icons:** Inline-SVGs (Lucide React inspiriert) für absolute Unabhängigkeit von externen Font-Bibliotheken.

### 📱 Alte Handys / alte Browser

`index.html` (Hub) und `zahlen-safari/index.html` laufen bewusst auch auf sehr alten
Android-Chrome-Versionen (ca. ab Chrome 45). Dafür gilt dort:

| Nicht benutzen | Stattdessen | Grund |
| --- | --- | --- |
| `<script src="https://cdn.tailwindcss.com">` | `assets/lernkumpel.css` + `node build-css.mjs` | Der CDN-Compiler ist ES2020 und stirbt vor Chrome 80 mit einem SyntaxError - die Seite bleibt unformatiert. |
| `<script type="importmap">` + `import ... from 'firebase/app'` | Firebase als klassische `*-compat.js`-Skripte + die Shim-Schicht am Anfang des App-Skripts | Import Maps gibt es erst ab Chrome 89. Vorher scheitert der Import ("Failed to resolve module specifier") und es bleibt ein **weißer Bildschirm**. |
| `<script type="text/babel" data-type="module">` | `<script type="text/babel">` | Ohne `data-type="module"` übersetzt Babel bis auf ES5-Niveau (inkl. `?.` und `async/await`) und braucht keine Modul-Unterstützung. |

Firebase wird in der Zahlen-Safari als `11.6.1`-compat-SDK geladen; kann der Browser das
nicht parsen (vor ca. Chrome 63), lädt die Seite automatisch das ES5-SDK `8.10.1` nach.
Beide sprechen dieselbe API und dieselbe Datenbank. Startet die App gar nicht, erscheint
statt einer weißen Seite eine Fehlermeldung mit der Ursache.

### 🎨 CSS bauen

Nach **jeder** Änderung an Tailwind-Klassen in `index.html` oder `zahlen-safari/index.html`:

```bash
node build-css.mjs        # erzeugt assets/lernkumpel.css (nur Node nötig, kein npm install)
```

Das Skript ruft Tailwind per `npx` auf und schreibt anschließend modernes CSS in
altbrowsertaugliches um (`rgb(1 2 3/.5)` → `rgba(1,2,3,.5)`, `:where()`, `inset`).
Fallbacks für alte Browser (z. B. `aspect-ratio`) stehen in `assets/tailwind-input.css`.

## 📂 Ordnerstruktur

Um das "Geteilte Universum" auf GitHub Pages optimal abzubilden, ist das Repo wie folgt strukturiert:

```text
LernKumpel/
├── index.html               # Hauptmenü (Hub)
├── build-css.mjs            # baut assets/lernkumpel.css (node build-css.mjs)
├── tailwind.config.js       # welche Seiten nach Tailwind-Klassen durchsucht werden
├── assets/
│   ├── tailwind-input.css   # Tailwind-Direktiven + Alt-Browser-Fallbacks
│   └── lernkumpel.css       # generiert - nicht direkt bearbeiten
├── zahlen-safari/
│   └── index.html           # Mathe-App
├── lese-fuchs/
│   └── index.html           # Vorlesen-App
├── mal-atelier/
│   └── index.html           # Malen + KI
├── pose-theater/
│   └── index.html           # Posen + Kamera-Pose-Erkennung
└── zahlen-flieger/
    └── index.html           # Belohnungs-Spiel (Tickets aus der Zahlen-Safari)
```

## 🛠️ Lokale Entwicklung / Setup

Jeder kann dieses Projekt klonen und sofort lokal ausführen, ohne etwas installieren zu müssen!

1. **Repository klonen:**

   ```bash
   git clone https://github.com/mainkai/LernKumpel.git
   ```

2. Ordner im Code-Editor (z.B. VS Code) öffnen.
3. Die Datei `zahlen-safari/index.html` z.B. mit der Erweiterung "Live Server" öffnen.
4. Fertig! Die App läuft im Browser.

## 🔑 Eigene Firebase-Datenbank einbinden

Wenn du einen Fork (eine eigene Kopie) dieses Repositories erstellst, erstelle ein eigenes Firebase-Projekt und tausche in der `index.html` das `firebaseConfig`-Objekt gegen deine eigenen API-Keys aus:

```javascript
const firebaseConfig = {
  apiKey: "DEIN_API_KEY",
  authDomain: "dein-projekt.firebaseapp.com",
  projectId: "dein-projekt",
  storageBucket: "dein-projekt.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

**Wichtig:** Stelle sicher, dass in Firebase Firestore sowie Anonymous Authentication aktiviert sind!

### Firestore-Regeln

Im Projekt liegt eine Vorlage unter `firestore.rules`, die zu den aktuell verwendeten Collections `devices`, `global_profiles` und `app_highscores` passt.

> **⚠️ Nach einem Update der Zahlen-Safari immer zuerst die Regeln hochladen!**
> `validProfileData()` erlaubt per `hasOnly()` nur eine feste Liste von Profil-Feldern.
> Kommen neue Felder dazu (aktuell `xp`, `treats`, `petLevels`, `petOutfits`,
> `petAccessories` für Rangleiter und Tiere, `tickets` und `fliegerBest` für den Zahlen-Flieger), lehnt Firestore ohne aktualisierte
> Regeln **jeden** Profil-Schreibvorgang ab: Die Runde wird gespielt, aber Münzen,
> XP und Sticker landen nie in der Datenbank - sichtbar nur in der Browser-Konsole.

Wenn Firestore bisher im Testmodus lief, muessen diese Regeln vor Ablauf der 30 Tage in Firebase uebernommen werden. Sonst werden Client-Anfragen blockiert, obwohl die App selbst korrekt gebaut ist.

Viel Spaß beim Lernen und Rechnen! 🎒✨
