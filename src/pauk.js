/* ================= Paukzettel: das Nötigste je Kapitel auf einer A4-Seite =================
   PAUK[n] = Gruppen [Titel, [Zeile, …]]. Zeile = {c: Stichwort links, a: Antwort rechts, t: Muster, k: 1 = kam in einer Altklausur vor, h: Merkhilfe unter dem Stichwort}. „ *“ am Ende eines Listenpunkts = nur dieser kam in einer Altklausur vor.
   Muster (immer gleich verwenden, die Form verrät schon die Art der Antwort):
     ohne t   ein Satzstück (a = Text)
     "seq"    Reihenfolge, Stufen, Schritte: nummeriert untereinander. a = ["Wort|Anker|Kern", …] (Kern optional)
     "stair"  wie seq, dazu treppenartig eingerückt, wenn jede Stufe auf der vorigen aufbaut
     "set"    Bestandteile ohne Reihenfolge: nebeneinander. a = ["Wort|Anker", …], 2 bis 4 Stück
     "tab"    Zuordnung ohne Reihenfolge: a = ["Wort|Erklärung|Zusatz", …] (Zusatz optional)
     "list"   kurze Aufzählung ab 5 Punkten, zweispaltig mit Punkten: a = ["Wort", …]
     "dir"    Merkmale mit Richtung: a = ["↑ …", "↓ …"], Ausnahme steht abgesetzt zuletzt
     "pair"   Gegensatz: c = "A ↔ B", a = ["zu A", "zu B"]
   [[Name]] = Forscher oder Institution, wird dezent farbig. **…** nur für das eine Schlüsselwort.
   Regeln: Telegrammstil, alles steht auch in der Lektion. Muss auf eine Seite passen, tools/pdf.py bricht sonst ab. */
const PAUK={};
const paukName=n=>pdfName(n).replace(".pdf","_Paukzettel.pdf");
PAUK[1]=[
 ["Blickwinkel",[
  {c:"Makro", a:"gesamtwirtschaftliche **Aggregate**: Haushalte, Firmen, Staat"},
  {c:"3 Sichten", t:"tab", a:["Individualismus|nur Einzelne zählen (Neoklassik)","Holismus|Ganzheiten prägen die Einzelnen","Systemismus|Subsysteme wirken zusammen (Vorlesung)"]}]],
 ["Geschichte",[
  {c:"Phasen", t:"tab", a:["bis 1923|Hyperinflation|pluralistisch","ab 1929|Deflation, Arbeitslosigkeit|danach Keynes","1970er|Stagflation|Wende zur Neoklassik","ab 2007|Finanzkrise|Ende der Dominanz"]},
  {c:"Merke", a:"Machtergreifung 1933 in der **Deflation**"}]],
 ["Denkschulen",[
  {c:"Monetarismus, Neuklassik", t:"tab", a:["Friedman, Lucas|Markt regelt sich selbst"]},
  {c:"Neuer Konsens", t:"tab", a:["kurz|keynesianisch, Konjunkturpolitik","lang|neoklassisch, Strukturpolitik"], h:"Krugman, Stiglitz, Mankiw"},
  {c:"Postkeynesianismus, 3 Punkte", t:"list", a:["Unsicherheit","Macht und Konflikt","Instabilität"]}]],
 ["Schule",[
  {c:"Beutelsbach, 3 Grundsätze", t:"seq", a:["Überwältigungsverbot|nichts aufdrängen","Kontroversität|Streit zeigen","Schülerorientierung|eigene Lage"]},
  {c:"Pluralismus, 3 Gründe", t:"set", a:["Wissen|kann falsch sein","Bildung|Beutelsbach","Krisen|seit 2007"]}]],
 ["Aus der Mikro",[
  {c:"Einstellen, solange", a:"Reallohn w/p ≤ **Grenzproduktivität**"},
  {c:"[[Ricardo]]", a:"spezialisieren, was man **relativ** am günstigsten kann"},
  {c:"Lebenszyklus", a:"Konsum folgt dem erwarteten **Lebenseinkommen**"}]],
 ["Nicht verwechseln",[
  {c:"Substitution<br>↔ Einkommen", t:"pair", a:["Lohn hoch: mehr arbeiten","Lohn hoch: weniger arbeiten"]},
  {c:"Inflation ↔ Deflation", t:"pair", a:["Preise steigen","Preise sinken"]}]]
];
PAUK[2]=[
 ["Grundbegriffe",[
  {c:"Strom oder Bestand?", t:"tab", a:["Strom|pro Zeitraum|BIP, Konsum, Defizit","Bestand|zu einem Zeitpunkt|Schulden, Vermögen"]},
  {c:"Identität", a:"gilt **immer**, sagt nichts über die Ursache"},
  {c:"Real", a:"reales Wachstum ≈ nominales Wachstum − **Inflation**"},
  {c:"Netto", a:"brutto − **Abschreibungen**"}]],
 ["BIP, 3 Seiten",[
  {c:"Formeln", k:1, t:"tab", a:["Entstehung|Y^A = (Y/H) · H","Verwendung|Y^N = C + I + G + (X − M)","Verteilung|Y = W + Π = Y_HH + Y_F + Y_St"]},
  {c:"Produktivität", a:"Y/H, Output je **Arbeitsstunde**"},
  {c:"Einkommen des Staates", a:"Y_St = T − Z (Steuern minus Transfers)"}]],
 ["Salden",[
  {c:"S = I", a:"Eine Gesellschaft spart nur, indem sie **investiert**"},
  {c:"Salden-Identität", k:1, a:"Privat + Staat + Ausland = **0**"},
  {c:"Ausführlich", k:1, a:"(Y_HH + Y_F − C − I) + (Y_St − G) + (M − X) = 0"},
  {c:"Beispiel", a:"Privat +9 %, Staat −2 % ⇒ Leistungsbilanz **+7 %**"},
  {c:"Geldvermögen", a:"Summe immer **null**: Guthaben hier, Schuld dort"}]],
 ["Anwenden",[
  {c:"Eurokrise", a:"Staatsschulden stiegen erst nach 2007: **Folge**, nicht Ursache"},
  {c:"Generationen", a:"Vererbt werden Schulden **und** Vermögen, Konflikt innerhalb"},
  {c:"Klima", a:"Entscheidend ist das **Budget**, nicht das Zieljahr"}]],
 ["Nicht verwechseln",[
  {c:"arbeitslos ↔ erwerbslos", t:"pair", a:["bei der Agentur gemeldet","sucht aktiv (ILO)"]},
  {c:"Entkopplung<br>↔ Wachstumsrücknahme", t:"pair", a:["CO₂ je Euro senken","weniger produzieren"]}]]
];
PAUK[3]=[
 ["BIP-Kritik",[
  {c:"6 Schulen", k:1, t:"tab", a:["neoklassisch|Externalitäten fehlen, Monopolpreise","keynesianisch|ohne Geldausgabe: imputierte Mieten","marxistisch|Finanzsektor ist unproduktiv","feministisch|unbezahlte Sorgearbeit fehlt","ökologisch|Ökosystem fehlt","evolutionär|Statuskonsum bringt nichts"]}]],
 ["Neoklassik",[
  {c:"[[Say]]", a:"„Das **Angebot** schafft sich seine eigene Nachfrage.“"},
  {c:"Zinsmechanismus", t:"seq", a:["mehr sparen|Zins sinkt","mehr investieren|lohnt sich","Ende|I = S"]},
  {c:"Arbeitslosigkeit", a:"zu hohe **Löhne** → deregulieren"}]],
 ["Keynes",[
  {c:"Sparparadox", t:"seq", a:["alle sparen|Nachfrage sinkt","Einkommen fällt|Multiplikator","Ende|nicht mehr gespart, S = I"]},
  {c:"Arbeitslosigkeit", a:"zu wenig **Nachfrage** auf dem Gütermarkt"},
  {c:"Geld", a:"kann **gehortet** werden, Zukunft ist unsicher"},
  {c:"Enkelkinder, 1930", a:"Prognose: **drei Stunden** Arbeit am Tag"}]],
 ["Klassik, Marx",[
  {c:"[[Marx]]", t:"tab", a:["Mehrwert|Wert über dem Lohn","Entfremdung|Produktionsmittel gehören anderen","Warenfetisch|Ware wirkt wie fremde Macht"]},
  {c:"Formel", a:"I = Π = S, denn W = C"},
  {c:"[[Ricardo]], Rente steigt", a:"Gewinne und Investitionen **sinken**"}]],
 ["Nicht verwechseln",[
  {c:"Verdrängen ↔ Mitziehen", t:"pair", a:["neoklassisch, ausgelastet","keynesianisch, Luft nach oben"]},
  {c:"S → I ↔ I → S", t:"pair", a:["Neoklassik, über den Zins","Keynes, über Einkommen"]},
  {c:"Bestimmt Y:<br>Neoklassik ↔ Keynes", t:"pair", a:["Arbeitsmarkt","Gütermarkt"]}]]
];
PAUK[4]=[
 ["Bausteine",[
  {c:"Konsumfunktion", a:"C = c₀ + c₁Y"},
  {c:"2 Teile", t:"tab", a:["c₀|autonomer Konsum, ohne Einkommen","c₁|Konsumneigung, Anteil je Extra-Euro"]},
  {c:"Investitionen", a:"exogen: **animal spirits**, die Stimmung der Unternehmen"}]],
 ["Gleichgewicht",[
  {c:"Herleitung", t:"seq", a:["ansetzen|Y = c₀ + c₁Y + I","umstellen|(1 − c₁) · Y = c₀ + I","teilen|Y* = 1/(1 − c₁) · (c₀ + I)"]},
  {c:"Kreuz", t:"tab", a:["Nachfrage|flache Gerade Y^N","Angebot|45°-Linie Y^A = Y","Schnittpunkt|Y*"]}]],
 ["Multiplikator",[
  {c:"Warum?", a:"Jede Ausgabe ist **Einkommen** für andere"},
  {c:"Beispiel c₁ = 0,8", a:"100 + 80 + 64 + … = **500**"},
  {c:"Mit Akzelerator", a:"1/(1 − c₁ − **a**), also größer"}]],
 ["Paradoxe",[
  {c:"Sparparadox", a:"c₁ von 0,8 auf 0,5: Y* fällt von 100 auf 40, S **bleibt** 15"},
  {c:"Kostenparadox", a:"höhere Löhne → mehr Nachfrage → Gewinne **können steigen**"}]],
 ["Output-Lücke",[
  {c:"Potenzial Y_POT", a:"Produktion bei **Vollbeschäftigung**"},
  {c:"Lage", t:"tab", a:["Y* links|Unterbeschäftigung","Y* genau|Vollbeschäftigung","Y* rechts|Inflation"]}]],
 ["Nicht verwechseln",[
  {c:"negative ↔ positive Lücke", t:"pair", a:["Arbeitslosigkeit","Inflation"]},
  {c:"Y* ↔ Vollbeschäftigung", t:"pair", a:["hängt an der Nachfrage","hängt an Arbeitskräften"]},
  {c:"Konsum: Neokl. ↔ Keynes", t:"pair", a:["Lebenseinkommen","laufendes Einkommen"]}]]
];
PAUK[5]=[
 ["Ziele",[
  {c:"Magisches Viereck", t:"list", a:["Beschäftigung","stabile Preise","Außenhandel im Gleichgewicht","stetiges Wachstum"], h:"magisch: nie alle zugleich"}]],
 ["Fiskalpolitik",[
  {c:"Gleichgewicht mit Staat", k:1, a:"Y* = 1/(1 − c₁) · (c₀ − c₁T + I + G)"},
  {c:"2 Multiplikatoren", k:1, t:"tab", a:["Ausgaben|1/(1 − c₁)|c₁ = 0,6: 2,5","Steuern|c₁/(1 − c₁)|c₁ = 0,6: 1,5"], h:"Differenz immer 1"},
  {c:"Budgetsaldo", a:"BS = T − G; Transfers **senken T**"},
  {c:"Automatisch oder diskretionär", t:"set", a:["automatisch|ohne Beschluss","diskretionär|beschlossen"]},
  {c:"Steuern senken für", a:"untere Einkommen: hohe **Konsumneigung**"}]],
 ["Schulden",[
  {c:"Schuldenquote", k:1, a:"D = d/g, z. B. 3 % / 5 % = **60 %**"},
  {c:"Sparen kann schaden", t:"seq", a:["Defizit sinkt|Staat spart","BIP sinkt stärker|Multiplikator","Quote steigt|Nenner schrumpft"]},
  {c:"Schuldenbremse", a:"begrenzt das **strukturelle** Defizit: Bund 0,35 % des BIP"},
  {c:"Ricardianische Äquivalenz", a:"Haushalte sparen für künftige Steuern, Multiplikator **≈ 0**"},
  {c:"Hysterese", a:"lange Schwäche senkt das **Potenzial** dauerhaft"}]],
 ["Geldpolitik",[
  {c:"Hebel", k:1, a:"I = d − n · i; je größer **n**, desto wirksamer"},
  {c:"2 Fallen", t:"tab", a:["Nominalzinsfalle|Zins ist null, real noch zu hoch","Investitionsfalle|n ≈ 0, Kurve senkrecht"], h:"Ausweg: Fiskalpolitik"}]],
 ["Nicht verwechseln",[
  {c:"antizyklisch ↔ prozyklisch", t:"pair", a:["gleicht aus","verstärkt"]},
  {c:"Staatsquote ↔ G/BIP", t:"pair", a:["mit Transfers, Zinsen","nur Güter und Dienste"]},
  {c:"strukturell<br>↔ konjunkturell", t:"pair", a:["bleibt auch bei<br>normaler Lage","durch den Abschwung"]}]]
];
PAUK[6]=[
 ["Phillips-Kurve",[
  {c:"Ursprung", t:"tab", a:["ursprünglich|weniger Arbeitslose, höhere Löhne","modifiziert|weniger Arbeitslose, mehr Inflation"]},
  {c:"[[Schmidt]]", a:"„5 % Inflation sind mir lieber als 5 % Arbeitslosigkeit“"},
  {c:"[[Friedman]]: lang vertikal", t:"seq", a:["Täuschung|Nominallohn gilt als Reallohn","Erwartung|Inflation wird eingerechnet","Verschiebung|Kurve wandert nach oben"]},
  {c:"NAIRU", a:"Arbeitslosigkeit, bei der sich Inflation **nicht beschleunigt**"}]],
 ["Lohn und Preis",[
  {c:"2 Kurven", k:1, t:"tab", a:["Lohnsetzung|steigt|was Arbeitnehmer fordern","Preissetzung|waagerecht|was Firmen zahlen"], h:"Schnittpunkt: NAIRU"},
  {c:"Y* > Y_POT", k:1, t:"seq", a:["über NAIRU|zu viel Beschäftigung","Lücke|Löhne und Preise schaukeln sich hoch","Inflation steigt|jede Periode"], h:"Reaktion: Zins rauf"}]],
 ["Neuer Konsens",[
  {c:"Frist", t:"tab", a:["kurz|Nachfrage zählt, Geldpolitik aktiv","lang|Arbeitsmarkt zählt, Y* = Y_POT"]},
  {c:"3 Säulen", t:"set", a:["Angebot|flexibel","Fiskal|passiv","Geld|aktiv"]},
  {c:"Zinsregel", a:"Inflation über Ziel: **Zins rauf**, darunter: runter"},
  {c:"Angebotspolitik", t:"tab", a:["Lohnsetzung|nach rechts: weniger Schutz","Preissetzung|nach oben: Bildung, Wettbewerb"]},
  {c:"Währungsunion", a:"Ein Zins für alle, darum nationale **Fiskalpolitik**"}]],
 ["Nicht verwechseln",[
  {c:"Synthese<br>↔ Neuer Konsens", t:"pair", a:["Samuelson, Hicks, ab 1945","Inflationsziel, vor 2007"]},
  {c:"Stagflation ↔ Deflation", t:"pair", a:["Stillstand plus Inflation","sinkende Preise"]},
  {c:"neokl. ↔ keynesianische<br>Arbeitslosigkeit", t:"pair", a:["Arbeitsmarkt:<br>Löhne zu hoch","Gütermarkt:<br>Nachfrage zu klein"]}]]
];
PAUK[7]=[
 ["Wer und was",[
  {c:"Begründer", a:"[[Robinson]], [[Kaldor]] in Cambridge, mit [[Kalecki]]"},
  {c:"Vorwurf", a:"„**Bastard-Keynesianismus**“: Keynes nur für die kurze Frist"},
  {c:"Functional Finance", a:"**Fiskalpolitik** führt, Schulden sind kein Hindernis"}]],
 ["Hysterese",[
  {c:"Definition", k:1, a:"Zustand bleibt, obwohl der **Auslöser** weg ist"},
  {c:"Grafik", k:1, t:"tab", a:["Lohnsetzung|nach oben|kein Lohndruck durch Langzeitarbeitslose","Preissetzung|nach unten|weniger Produktivität"], h:"Beschäftigung und Potenzial sinken"},
  {c:"Durch falsche Diagnose", t:"seq", a:["Abschwung|konjunkturell","Irrtum|gilt als strukturell","Sparpolitik|Austerität","Folge|wird wirklich strukturell"]},
  {c:"Randwertproblem", a:"Schätzung folgt dem **aktuellen Rand**: Lücke wirkt klein"}]],
 ["Inflation",[
  {c:"Phillips-Kurve", a:"mit **waagerechtem** Abschnitt, keine eindeutige NAIRU"},
  {c:"Einkommenspolitik", a:"Tarifpartner und Regierung **vermeiden** die Spirale"}]],
 ["Verteilung",[
  {c:"[[Kalecki]], Konsum", a:"C = a_W + a_Π + b_W · W + b_Π · Π, dabei **b_W > b_Π**"},
  {c:"Kostenparadox", t:"seq", a:["Lohnanteil steigt|0,6 auf 0,7","Nachfrage steigt|Löhne werden ausgegeben","Gewinne steigen|571 auf 600"]}]],
 ["Geldpolitik",[
  {c:"Wichtiger als der Zins", t:"list", a:["animal spirits","soziale Normen","Institutionen","Verteilung"]},
  {c:"Weitere Zweifel", t:"list", a:["Nominalzinsfalle","Investitionsfalle","Lücke nicht messbar"]}]],
 ["Nicht verwechseln",[
  {c:"Einkommenspolitik<br>↔ Deregulierung", t:"pair", a:["postkeynesianisch","Neuer Konsens"]},
  {c:"konjunkturell ↔ strukturell", t:"pair", a:["vorübergehend","dauerhaft"]}]]
];
PAUK[8]=[
 ["Spielarten",[
  {c:"CME, koordiniert", t:"list", a:["Mitbestimmung","Korporatismus","großer Sozialstaat","konservative Geldpolitik"], h:"Deutschland, Skandinavien, Japan"},
  {c:"LME, liberal", t:"list", a:["wenig Regeln","Shareholder Value","kleiner Sozialstaat","offensive Geldpolitik"], h:"USA, Vereinigtes Königreich"},
  {c:"Warum so?", t:"tab", a:["CME|Export braucht niedrige Preise, Sozialstaat fängt auf","LME|kaum Absicherung, also Nachfrage stützen"]}]],
 ["Wachstumsmodelle",[
  {c:"Fordismus bis 1970er", t:"list", a:["Löhne tragen Nachfrage","Massenkonsum","regulierte Finanzmärkte","Fiskalpolitik nach Keynes"]},
  {c:"Krise, 2 Deutungen", t:"tab", a:["Regimewechsel|von wage-led zu profit-led","Widerstand|Kapital gegen Gewerkschaften"]}]],
 ["Gewinne",[
  {c:"[[Kalecki]]", a:"Π_netto = C_Π + I − S_W + (G − T) + (X − M)"},
  {c:"Richtung", t:"dir", a:["↑ Konsum aus Gewinnen, Investitionen","↑ Staatsdefizit, Nettoexporte","↓ Ersparnis aus Löhnen"]},
  {c:"Gewinne ohne Investitionen", t:"tab", a:["USA|Ausschüttung, Schulden der Haushalte","Deutschland|Nettoexporte"]}]],
 ["Ungleichheit",[
  {c:"USA bis 2007", t:"seq", a:["Spitze|Anteil der Reichsten steigt","Mitte|hält Konsum mit Kredit","2007|private Schuldenkrise"]},
  {c:"Deutschland", t:"seq", a:["Haushalte|Anteil am Einkommen sinkt","Binnennachfrage|bleibt schwach","Ausland|muss sich verschulden"]}]],
 ["Nicht verwechseln",[
  {c:"debt-led ↔ export-led", t:"pair", a:["Kredit, Defizite (USA)","Lohnzurückhaltung,<br>Überschüsse (Deutschland)"]},
  {c:"wage-led ↔ profit-led", t:"pair", a:["Löhne treiben Wachstum","Gewinne treiben Wachstum"]}]]
];
