// Display spelling is kept for the word book. Only words with a clue become hunt targets.
const clues = [
  ['Hase', '🐇', 'Ich habe lange Ohren und hopple.'],
  ['Ast', '🌳', 'Ich wachse am Baum und trage Zweige.'],
  ['Maus', '🐭', 'Ich bin klein, grau und piepse.'],
  ['Hund', '🐕', 'Ich belle und wedle mit dem Schwanz.'],
  ['Esel', '🫏', 'Ich rufe I-A!'],
  ['Igel', '🦔', 'Ich rolle mich zu einer stacheligen Kugel.'],
  ['Ente', '🦆', 'Ich schwimme auf dem Teich und quake.'],
  ['Gans', '🪿', 'Ich bin ein Vogel mit langem Hals und schnattere.'],
  ['Huhn', '🐔', 'Ich gackere und lege Eier.'],
  ['Hahn', '🐓', 'Ich krähe am Morgen.'],
  ['Kuh', '🐄', 'Ich stehe auf der Weide und muhe.'],
  ['Schaf', '🐑', 'Meine Wolle hält dich warm.'],
  ['Lama', '🦙', 'Ich habe einen langen Hals und kann spucken.'],
  ['Bär', '🐻', 'Ich bin ein großes, pelziges Tier und mag Honig.'],
  ['Löwe', '🦁', 'Ich habe eine Mähne und brülle laut.'],
  ['Frosch', '🐸', 'Ich springe mit langen Hinterbeinen und rufe quak!'],
  ['Fisch', '🐟', 'Ich atme mit Kiemen und habe Flossen.'],
  ['Biene', '🐝', 'Ich sammle Nektar für Honig.'],
  ['Nase', '👃', 'Mit mir kannst du riechen.'],
  ['Ohr', '👂', 'Mit mir kannst du hören.'],
  ['Hand', '🖐️', 'An mir sitzen fünf Finger.'],
  ['Auge', '👁️', 'Mit mir kannst du sehen.'],
  ['Mund', '👄', 'Mit mir kannst du essen und sprechen.'],
  ['Zahn', '🦷', 'Ich helfe dir beim Kauen.'],
  ['Herz', '❤️', 'Ich klopfe in deiner Brust.'],
  ['Rose', '🌹', 'Ich bin eine Blume und habe oft Stacheln.'],
  ['Baum', '🌳', 'Ich habe Wurzeln, einen Stamm und eine Krone.'],
  ['Blatt', '🍃', 'Ich wachse am Zweig und werde im Herbst oft bunt.'],
  ['Sonne', '☀️', 'Ich leuchte am Tag vom Himmel.'],
  ['Mond', '🌙', 'Manchmal sehe ich aus wie eine Sichel am Nachthimmel.'],
  ['Stern', '⭐', 'Ich funkle am Nachthimmel.'],
  ['Wolke', '☁️', 'Ich schwebe am Himmel und bringe manchmal Regen.'],
  ['Regen', '🌧️', 'Ich falle in Tropfen aus den Wolken.'],
  ['Eis', '🧊', 'So heißt gefrorenes Wasser.'],
  ['Meer', '🌊', 'Ich bin riesig und mein Wasser ist salzig.'],
  ['Boot', '🛶', 'Mit mir kannst du über den See rudern.'],
  ['Auto', '🚗', 'Ich fahre auf vier Rädern über die Straße.'],
  ['Bus', '🚌', 'Viele Kinder fahren mit mir zur Schule.'],
  ['Zug', '🚆', 'Ich fahre auf Schienen.'],
  ['Haus', '🏠', 'Ich habe ein Dach, Fenster und eine Tür.'],
  ['Tür', '🚪', 'Du öffnest mich, um ins Zimmer zu gehen.'],
  ['Bett', '🛏️', 'In mir schläfst du nachts.'],
  ['Buch', '📖', 'Blättere in meinen Seiten und lies!'],
  ['Stift', '✏️', 'Mit mir schreibst du auf Papier.'],
  ['Uhr', '🕒', 'An meinen Zeigern liest du die Zeit ab.'],
  ['Ball', '⚽', 'Du kannst mich werfen, fangen oder kicken.'],
  ['Hut', '🎩', 'Setze mich auf den Kopf.'],
  ['Brot', '🍞', 'Der Bäcker backt mich als Laib.'],
  ['Nuss', '🌰', 'Knacke meine Schale, um an den Kern zu kommen.'],
  ['Apfel', '🍎', 'Ich bin rund, wachse am Baum und habe ein Kerngehäuse.'],
  ['Birne', '🍐', 'Ich bin eine Frucht, unten dick und oben schmal.'],
  ['Banane', '🍌', 'Ich bin krumm und habe eine gelbe Schale.'],
  ['Käse', '🧀', 'Ich werde aus Milch gemacht und habe manchmal Löcher.'],
];
const vocabulary = new Map(clues.map(([word]) => [word.toUpperCase(), word]));
const extraWords = `
Aal Aale Aas Acht Ader Adern Affe Affen Amsel Ampel Angel Anker Apfelsaft Arm Arme Armen Arzt Asche Atem
Aufgabe Augen Autos Baby Bach Bad Bahn Ballon Bank Bauch Bauernhof Bäume Becher Bein Beine Berg Berge
Besen Beule Bild Bilder Birken Birke Biss Bitte Blitz Blume Blumen Boden Bogen Bohne Bohnen Bombe Boote
Braten Brause Brei Brett Brief Brille Brote Bruder Brücke Bücher Bude Burg Butter Bälle Bären Bäume
Cent Dach Dächer Dachs Dame Dampf Dank Daumen Decke Decken Delfin Dinge Ding Dino Dinos Dose Dosen Dorf
Dorn Dornen Drachen Draht Dreck Ecke Ecken Eier Eimer Eule Eulen Enten Ende Erbse Erde Essen Eselsohr
Faden Fahne Fahrt Fall Farbe Farben Fass Feder Federn Fee Feen Feld Fels Fenster Ferne Fest Feuer Finger
Fische Flasche Fleck Fleisch Fliege Fliegen Floh Flöte Flug Flur Fluss Foto Fotos Frage Frau Frauen Freund
Frucht Fuchs Fuß Füße Gabel Garten Gast Gäste Geld Glas Gläser Gleis Glocke Glück Gold Gras Gräser Gummi
Gurke Haar Haare Hafen Haken Hals Hammer Hände Hasen Hecke Heft Hefte Heim Held Helm Hemd Hengst Heu Hexe
Hilfe Himmel Hirn Hitze Hobby Hof Holz Honig Hose Hosen Hunde Hühner Hütte Hüte Hörer Idee Igelchen Insel
Jacke Jacken Jahr Jahre Junge Jungen Kaffee Kamel Kamm Kanne Kante Karte Karten Kasse Kassen Kater Katze
Katzen Kauf Kegel Keim Keks Kekse Keller Kern Kerne Kerze Kette Kind Kinder Kino Kissen Kleid Kleider
Klee Knie Knopf Knoten Knut Koch Kohl Kopf Korb Körbe Korn Kraft Kran Kreis Kreide Kreuz Krieg Krone
Krug Kuckuck Kuchen Kugel Kugeln Kuli Kuss Kühe Küche König Königin Lachen Laden Lage Lager Laken Lamm
Lampe Lampen Land Länder Last Laub Lauf Laus Leder Lehm Leine Leiter Licht Lied Lieder Liebe Licht
Lift Limo Linse Lippe Loch Löffel Lohn Los Leute Luft Lupe Lust Mama Mann Mantel Mappe Markt Mauer
Mäuse Mehl Meile Meise Menge Mensch Messer Miete Milch Minute Mitte Mode Moos Motor Mund Mut Mutter Mütze
Nabel Nacht Nadel Nagel Name Namen Nasen Nest Netz Note Noten Nudeln Nudel Nüsse Obst Ofen Ohren Oma Opa
Ort Orte Otter Paar Papa Papier Park Pause Pausen Pelz Pfad Pfanne Pferd Pferde Pfote Pilz Pilze Piste
Plan Platz Pony Popo Post Preis Probe Pudel Pult Punkt Puppe Puppen Puste Rad Räder Radio Rand Rasen
Rast Rat Ratte Raum Räume Reh Rehe Reise Reis Riese Riese Ring Ringe Riss Rock Rolle Rollen Roman Rohr
Rosen Rost Ruder Ruf Ruhe Runde Rücken Sack Saft Sage Salz Sand Seil Seile See Seen Segel Seife Seite
Seiten Senf Sense Sieb Sieg Sinn Sitz Ski Socke Socken Sofa Sohn Sorte Spaß Speck Spiel Spiele Spinne
Sport Spur Stall Stamm Stange Stein Steine Sterne Stich Stiel Stille Stock Stoff Strand Strauch Stroh
Stuhl Stück Stunde Sturm Suche Suppe Sirup Tafel Tafeln Tag Tage Tal Taler Tante Tanz Tasche Tasse
Tassen Tat Tau Taxi Tee Teich Teig Teil Teile Teller Text Tier Tiere Tiger Tipp Tisch Tische Toast
Tochter Tomate Ton Töne Tonne Topf Tor Tore Torte Traum Treff Treppe Tritt Trommel Tropfen Tube Tuch
Turm Tüte Tüten Türen Ufer Uhu Uhrzeit Unfall Vase Vater Vogel Vögel Volk Wagen Wahl Wald Wand Wände
Ware Wasser Watte Weg Wege Weide Wein Welt Welle Wellen Werk Wert Weste Wetter Wiese Wind Winter Wippe
Witz Woche Wolle Wort Worte Wörter Wunde Wunsch Wurm Würmer Wurst Wurzel Zahl Zahlen Zähne Zange
Zaun Zebra Zehe Zehen Zeichen Zeit Zelt Zeug Ziel Ziege Zimmer Zimt Zitrone Zoo Zucker Züge Zunge Zweig
aber alle alles als alt am an anders auch auf aus außen bald bei beide bin bis bist blau böse braun bunt
da dabei dann das dass dein deine dem den denn der des die dies dir doch dort drei du durch eben echt
ein eine einem einen einer eines eins elf eng er erst es essen esse esst isst etwas euer eure fast faul
fein fern fest fit flach flink fort frei froh früh für ganz gar gelb gern gerne glatt gleich grau grob
groß grün gut habe haben habt hast hat hell hier hin hinten hoch holen holt hören hört ich ihr ihm ihn
ihnen ihre im immer in innen ins ist ja jede jeder jedem jeden jetzt jung kalt kam kann kaum kein keine
klar klein klug kommen kommt krumm kurz lang langsam lassen lasst laut laufen laufe läuft leben lebt leer
legen legt leicht leise lernen lerne lernt lesen lese lest liest lieb liegen liegt lila links los lustig
machen mache macht mag mal malen male malt man mehr mein meine mich mild mir mit müde muss musst müssen
nach nah nass neben nein nett neu neun nicht nie niemand noch nun nur oben oder oft ohne orange paar passt
quer raus rechts reden redet rein reiten rennt richtig rosa rot rund ruhen ruht sagen sagt sah satt sauer
schauen schaut schlau schnell schon schön schreiben schreibt schwarz schwer sechs sehr sein seine seit
sehen sehe seht sieht seid selber selbst sieben sie singen singt sind sitzen sitzt so soll Sonne sonst
spielen spiele spielt spitz springen springt stark stehen steht steil still suchen sucht super süß tief
toll tragen trägt treffen trifft treu tun tut über um und uns unser unten unter viel vier voll vom von
vor vorne wach warm war waren warten wartet was weg weil weiß weiter wem wen wenn wer werden wird wie
wieder wild will wir wo wohl wollen wunderbar wurde zehn zeigen zeigt zu zum zur zwei zwölf gehen gehe geht gehst
`;
for (const word of extraWords.trim().split(/\s+/)) {
  const key = word.toUpperCase();
  if (!vocabulary.has(key)) vocabulary.set(key, word);
}
