/* ================= Auswertung: Wissen dieser App (02.01.2027) =================
   auswertung.js und dump.js sind in Politik I, BiWi II und Wirtschaft II wortgleich. Alles, was vom Fach abhängt, steht hier:
   Gleichbedeutendes, Namen, Ausnahmen, typische Irrtümer und wie die App ihre Aufgaben ablegt. */
const chOf=n=>CHAPTERS.find(c=>c.n===n), chLabel=n=>"Kapitel "+n, isReady=n=>!!LESSONS[n], courseChs=()=>CHAPTERS.filter(c=>LESSONS[c.n]);
const wordCount=t=>{ const s=String(t||"").trim(); return s?s.split(/\s+/).length:0; };
const TERMS=[], KERN={}, isKern=()=>true, KREUZ=[];
const isSE=()=>false, SE_WORDS=0, sePass=()=>null;
const copyForClaude=(text,holder)=>copyText(text,holder);
const AW_EINH="diesem Kapitel";
const AW_ANDER="Anderes Kapitel";
/* Richtige Aussagen, damit ein Thema sitzt: nach Zahl der Karten in der Lektion */
const AW_KZ={}; const awSoll=(n,i)=>{ const Z=AW_KZ[n]=AW_KZ[n]||(CARDS[n]||[]).reduce((a,c)=>{ const j=awLi(c,n); a[j]=(a[j]||0)+1; return a; },{}); const z=Z[i]||0; return z<=3?1:z<=6?2:3; };
const AW_SATZWEISE=true;                             /* Karten haben oft mehrere Sätze, jeder zählt für sich */
const AW_HINWEISE=false;                            /* weiche Hinweise („Prüf das“) trafen hier auch richtige Musterlösungen */
const AW_MINW=100, AW_ZIEL=150;                     /* Essay in 20 bis 25 Minuten von Hand */
/* Kurzfragen (KURZ) haben je Punkt 1 P., Essays 12 oder 24 P.; das Kapitel steht bei Essays im Schlüssel von ESSAYS */
const awCh=x=>KURZ_CH[x.id]||+(Object.keys(ESSAYS).find(n=>ESSAYS[n].includes(x))||1), awLang=x=>!KURZ_CH[x.id], awMinW=x=>KURZ_CH[x.id]?2:8, awMaxP=(x,k)=>x.pts||k.length;
/* Aufgaben, deren Punkte die App nicht über Schlüsselwörter prüfen kann: „zwei Stromgrößen und eine Bestandsgröße“ */
const AW_STROM=/\b(bip|bruttoinlandsprodukt|einkommen|(privater? )?konsum|investition(en)?|exporte?|importe?|l(o|oe)hne?|haushaltsdefizit|defizit|ersparnis|staatsausgaben|steuer(n|einnahmen)|gewinne?|abschreibungen)\b/g, AW_BESTAND=/(staatsverschuldung|staatsschulden|schuldenstand|(geld|netto|sach)?vermoegen|kapitalstock|geldmenge)/;
function awEigen(x,t){ if(x.id!=="k01") return null; const n=ckNorm(t), b=AW_BESTAND.test(n), vert=/bestands\w*\W+(?:sind |ist |z b |zb )?\W*(bip|konsum|export|lohn|loehne|haushaltsdefizit)/.test(n)||/strom\w*\W+(?:sind |ist )?\W*(staatsverschuldung|vermoegen|kapitalstock)/.test(n), s=new Set(n.match(AW_STROM)||[]).size; return [s>0&&!vert?2:0,s>1&&!vert?2:0,b&&!vert?2:0]; }
const awFalsche=()=>[];
const AW_GEGEN_X="nominal/real nominale/reale senkt/erhöht senken/erhöhen fällt/steigt fallen/steigen expansiv/restriktiv expansive/restriktive antizyklisch/prozyklisch antizyklische/prozyklische überschuss/defizit überschüsse/defizite angebot/nachfrage brutto/netto kurzfristig/langfristig verdrängung/mitziehen höher/niedriger höhere/niedrigere größer/kleiner links/rechts koordinierte/liberale lohngetrieben/gewinngetrieben waagerecht/senkrecht horizontal/senkrecht";
const AW_SYN=`bip bruttoinlandsprodukt
konsum konsumausgaben konsumieren verbrauch
investitionen investition investieren
staatsausgaben oeffentliche ausgaben
steuern steuer abgaben
loehne lohn lohneinkommen
gewinne gewinn profite
ersparnis sparen gespart ersparnisse sparquote
nachfrage gueternachfrage
arbeitslosigkeit arbeitslose arbeitslosenquote
preise preisniveau
inflation teuerung preissteigerung
zins zinsen zinssatz leitzins
zentralbank ezb notenbank geldpolitik
staatsverschuldung staatsschulden schulden
defizit haushaltsdefizit budgetdefizit
verdraengung verdraengen crowding-out verdraengt
mitziehen crowding-in
haushalte haushalt konsumenten
unternehmen firmen betriebe
arbeitnehmer beschaeftigte arbeiter gewerkschaften
neoklassik neoklassisch neoklassische mikrofundiert
keynesianismus keynesianisch keynesianische keynes
postkeynesianismus postkeynesianisch postkeynesianische
monetarismus monetaristisch monetaristen
neuklassik neuklassisch
marx marxismus marxistisch
potenzial produktionspotenzial potenzialoutput vollbeschaeftigungsoutput
output produktion einkommen
exporte export ausfuhr
importe import einfuhr
nettoexporte leistungsbilanz aussenbeitrag handelsbilanz
ausland
produktivitaet arbeitsproduktivitaet
sorgearbeit hausarbeit care-arbeit
umwelt oekosystem natur
externalitaeten umweltschaeden externe
konsumneigung konsumquote
erwartungen erwartung stimmung animal
unsicherheit ungewissheit
deregulierung flexibilisierung
wachstum wirtschaftswachstum
abschwung rezession krise
aufschwung boom
sozialstaat sozialleistungen transfers
verteilung einkommensverteilung ungleichheit
zielkonflikt zielkonflikte widerspruch
gleichgewicht schnittpunkt`.split("\n").map(z=>z.split(" "));
/* Namen, damit „Friedmann“ oder „Kaynes“ erkannt werden */
const AW_NAMEN="Friedman Hicks Kaldor Kalecki Keynes Krugman Lucas Malthus Mankiw Marx Reagan Ricardo Robinson Samuelson Say Schmidt Smith Stiglitz Thatcher Treeck".split(" ");
/* Wörter, die nur genau so zählen, weil ähnliche etwas anderes bedeuten */
const AW_GENAU=new Set("klassik klassisch klassische neoklassik neuklassik synthese beschäftigung unterbeschäftigung vollbeschäftigung nominal real nominalzins realzins nominalzinsfalle investitionsfalle inflation deflation stagflation defizit überschuss angebot nachfrage einkommen lohnsetzung preissetzung steuermultiplikator ausgabenmultiplikator erwerbslose arbeitslose stromgröße bestandsgröße ströme bestände".split(" ").map(ckNorm).map(ckStem));
/* Lektion, zu der eine Karte gehört: Wortabgleich aus views.js, Ausnahmen hier */
const AW_LI={};
const AW_DT={};
/* ---------- Typische Irrtümer von Hand ----------
   m = Muster auf dem bereinigten Text (klein, ae/oe/ue/ss, ohne Satzzeichen), not = Ausnahme, li = Lektion (ab 0).
   r 0 = stimmt nicht, 1 = halb, 2 = richtig, ohne r = Hinweis, der an das normale Urteil angehängt wird. Nur, was auf den Karten steht. */
const AW_IRR={
 1:[
  {m:/(hitler|nationalsozialist\w*|nazis|machtergreifung).*(?<!hyper)\binflation/,not:/nicht|deflation|irrtum|falsch/,r:0,li:2,t:"Die Nationalsozialisten kamen in einer Deflation mit Massenarbeitslosigkeit an die Macht. Die Hyperinflation war schon 1923 vorbei."},
  {m:/holismus.*(individuen|einzelne\w*) (erklaer|bestimm)|methodologischer individualismus.*(klassen|ganzheit)/,not:/nicht|holismus.*individualismus|individualismus.*holismus/,r:0,li:0,t:"Umgekehrt: Der Individualismus erklärt alles aus dem Verhalten Einzelner, der Holismus aus sozialen Ganzheiten."},
  {m:/friedman.*(neuklassik|keynesian)|lucas.*monetarismus/,not:/gegen|nicht|lucas.*friedman|friedman.*lucas/,r:0,li:1,t:"Friedman steht für den Monetarismus, Lucas für die Neuklassik."},
  {m:/friedman.*monetari|lucas.*neuklass/,r:2,li:1,t:""},
  {m:/substitutionseffekt.*weniger arbeit|einkommenseffekt.*mehr arbeit/,not:/substitutionseffekt.*einkommenseffekt|einkommenseffekt.*substitutionseffekt/,r:0,li:5,t:"Umgekehrt: Beim Substitutionseffekt arbeitet man mehr (Freizeit wird teurer), beim Einkommenseffekt weniger."}],
 2:[
  {m:/\breal\w*.*basisjahr/,not:/nominal/,r:2,li:1,t:""},
  {m:/(staatsverschuldung|vermoegen|kapitalstock).*\b(ist|sind)\b.*strom|(bip|konsum|haushaltsdefizit|loehne).*\b(ist|sind)\b.*bestand/,not:/nicht|kein/,r:0,li:0,t:"Umgekehrt: Ströme misst man pro Zeitraum (BIP, Konsum, Defizit), Bestände zu einem Zeitpunkt (Staatsverschuldung, Vermögen, Kapitalstock)."},
  {m:/nominal\w*.*(preisbereinigt|basisjahr)|\breal\w*.*(laufende\w* preis|aktuelle\w* preis)/,not:/nominal.*real|real.*nominal|nicht/,r:0,li:1,t:"Umgekehrt: Nominal heißt zu laufenden Preisen, real in Preisen eines Basisjahres."},
  {m:/(staatsschulden|staatsverschuldung).*(ursache|ausloeser|grund).*eurokrise|eurokrise.*(durch|wegen).*(staatsschulden|staatsverschuldung)/,not:/nicht|folge|privat/,r:0,li:6,t:"Die Staatsschulden stiegen erst nach 2007 durch Bankenrettung und Rezession. Sie waren Folge, nicht Ursache."},
  {m:/netto.*(plus|\+) abschreibung/,r:0,li:1,t:"Netto = brutto minus Abschreibungen."}],
 3:[
  {m:/(neoklassi\w*).*(nachfrage (bestimmt|schafft)|(investitionen|i) (bestimmen|schaffen) (die )?(ersparnis|s)\b)/,not:/keynes|nicht/,r:0,li:1,t:"Das ist die Sicht von Keynes. Neoklassisch schafft sich das Angebot seine Nachfrage, und die Ersparnis bestimmt die Investitionen."},
  {m:/\bkeynes\w*.*(angebot (bestimmt|schafft)|ersparnis (bestimmt|schafft|finanziert) (die )?investition)/,not:/neoklass|nicht|say/,r:0,li:3,t:"Das ist die neoklassische Sicht. Bei Keynes bestimmt die Nachfrage die Produktion, und die Investitionen schaffen die Ersparnis."},
  {m:/(crowding out|verdraengung).*keynes|(crowding in|mitziehen).*neoklass/,not:/crowding out.*crowding in|crowding in.*crowding out|gegen|nicht/,r:0,li:2,t:"Umgekehrt: Verdrängung ist die neoklassische Sicht, Mitziehen die keynesianische."},
  {m:/neoklassi\w*.*arbeitslosigkeit.*(zu (geringe|wenig)|fehlende) (gueter)?nachfrage/,not:/keynes|nicht/,r:0,li:1,t:"Zu geringe Nachfrage ist die keynesianische Erklärung. Neoklassisch liegt es an zu hohen Löhnen auf dem Arbeitsmarkt."}],
 4:[
  {m:/multiplikator.*(kleiner|sinkt|niedriger).*(hoeher\w*|groesser\w*|steigend\w*) (marginale )?konsumneigung|(hoeher\w*|groesser\w*) (ist )?(die |eine )?(marginale )?konsumneigung.*(kleiner\w* (ist )?(der |den )?multiplikator|multiplikator.*(kleiner|sinkt))/,r:0,li:2,t:"Umgekehrt: Je höher die Konsumneigung c₁, desto größer der Multiplikator 1/(1 − c₁)."},
  {m:/keynesianische\w* arbeitslosigkeit.*(zu hohe\w* loehne|arbeitsmarkt)/,not:/nicht|neoklass/,r:0,li:5,t:"Keynesianische Arbeitslosigkeit entsteht auf dem Gütermarkt: Die Nachfrage ist zu gering."},
  {m:/sparparadox.*(mehr gespart|ersparnis steigt)/,not:/nicht|wollen|will/,r:0,li:3,t:"Am Ende wird gerade nicht mehr gespart: S = I bleibt gleich, nur das Einkommen sinkt."},
  {m:/negative\w* output luecke.*(inflation|ueber (dem )?potenzial)|positive\w* output luecke.*(arbeitslosigkeit|unterbeschaeftigung|unter (dem )?potenzial)/,not:/negative.*positive|positive.*negative|nicht/,r:0,li:5,t:"Umgekehrt: Negative Lücke heißt Y* unter dem Potenzial (Arbeitslosigkeit), positive heißt darüber (Inflation)."}],
 5:[
  {m:/automatische\w* stabilisator\w*.*(ohne (politische\w* )?(beschluss|entscheidung)|von selbst|von allein)/,r:2,li:1,t:""},
  {m:/zins\w* (senkt|senken|sinkt|runter|niedriger).*investition\w* (sinken|fallen|nehmen ab)|hoehere\w* zins\w*.*(mehr investition|investition\w* steigen)/,not:/nicht|falle/,r:0,li:5,t:"Umgekehrt: Ein niedrigerer Zins erhöht die Investitionen (I = d − n·i)."},
  {m:/steuermultiplikator.*(groesser|hoeher|staerker) als/,not:/nicht|kleiner/,r:0,li:3,t:"Umgekehrt: Der Ausgabenmultiplikator ist größer, weil von einer Steuersenkung ein Teil gespart wird."},
  {m:/antizyklisch\w*.*(abschwung|krise|rezession).*(kuerzen|sparen|steuern erhoehen|weniger ausgeben)/,not:/nicht|prozyklisch|boom/,r:0,li:0,t:"Antizyklisch heißt im Abschwung mehr ausgeben oder Steuern senken. Kürzen wäre prozyklisch."},
  {m:/(transfer\w*|arbeitslosengeld|buergergeld).*(erhoeh\w*|steigert|zaehlt zu|teil von|gehoert zu) (das |die )?(g\b|staatsausgaben)/,not:/nicht|staatsquote/,r:0,li:1,t:"Transfers senken im Modell T. G ist nur die staatliche Nachfrage nach Gütern und Dienstleistungen."},
  {m:/(automatische\w* stabilisator\w*).*(beschlossen|beschluss|konjunkturprogramm)/,not:/ohne|nicht|kein/,r:0,li:1,t:"Automatische Stabilisatoren wirken ohne Beschluss. Ein beschlossenes Programm ist diskretionär."},
  {m:/(investitionsfalle|nominalzinsfalle|zinsfalle).*(hilft|loesung|ausweg).*(geldpolitik|zins\w* senk)/,not:/nicht|nur fiskal/,r:0,li:6,t:"In der Falle wirkt Geldpolitik nicht. Der Ausweg ist expansive Fiskalpolitik."}],
 6:[
  {m:/langfristig\w* phillips kurve.*(fallend|sinkend|waagerecht|horizontal)/,not:/nicht|postkeynes/,r:0,li:2,t:"Laut Monetarismus ist die langfristige Phillips-Kurve vertikal, bei der NAIRU."},
  {m:/inflation\w* (ueber|hoeher als) (dem |das )?ziel.*zins\w* (runter|senk|sink)|inflation\w* (unter|niedriger als) (dem |das )?ziel.*zins\w* (rauf|erhoeh|anheb)/,not:/nicht|unter.*ueber|ueber.*unter/,r:0,li:5,t:"Umgekehrt: Inflation über dem Ziel heißt Zins rauf, darunter Zins runter."},
  {m:/neuer konsens.*aktive\w* fiskalpolitik|inflation targeting.*fiskalpolitik.*(aktiv|zentral)/,not:/nicht|passiv/,r:0,li:5,t:"Im Neuen Konsens ist die Fiskalpolitik passiv. Aktiv steuert die Geldpolitik über das Inflationsziel."},
  {m:/stagflation.*(wachstum|aufschwung|sinkende preise|deflation)/,not:/ohne|kein|nicht|stillstand/,r:0,li:2,t:"Stagflation heißt Stillstand der Wirtschaft bei gleichzeitiger Inflation."}],
 7:[
  {m:/hysterese.*(nur )?(kurzfristig|voruebergehend)\b(?!.*(dauer|potenzial|strukturell))/,not:/nicht/,r:0,li:2,t:"Hysterese heißt gerade, dass ein kurzfristiger Nachfragemangel dauerhaft nachwirkt und das Potenzial senkt."},
  {m:/postkeynes\w*.*(eindeutige|feste) nairu/,not:/keine|nicht/,r:0,li:4,t:"Postkeynesianisch gibt es keine eindeutige NAIRU: Die Kurve hat einen horizontalen Abschnitt."},
  {m:/functional finance.*(geldpolitik|schuldenbremse|ausgeglichen)/,not:/nicht|statt/,r:0,li:0,t:"Functional Finance setzt auf Fiskalpolitik. Staatsverschuldung ist dabei kein Hindernis."}],
 8:[
  {m:/(deutschland).*(schuldengetrieben|debt led|liberale)|(usa|grossbritannien).*(exportgetrieben|export led|koordinierte)/,not:/deutschland.*usa|usa.*deutschland|nicht/,r:0,li:1,t:"Umgekehrt: Deutschland ist koordiniert und exportgetrieben, die USA liberal und schuldengetrieben."},
  {m:/(cme|koordinierte marktwirtschaft).*(shareholder|hohe ungleichheit|kleiner sozialstaat)|(lme|liberale marktwirtschaft).*(mitbestimmung|korporatismus|ausgebauter sozialstaat)/,not:/(cme|koordinierte).*(lme|liberale)|(lme|liberale).*(cme|koordinierte)|nicht/,r:0,li:0,t:"Umgekehrt: Mitbestimmung und Sozialstaat gehören zur koordinierten, Shareholder Value und Ungleichheit zur liberalen Marktwirtschaft."},
  {m:/fordismus.*(exportgetrieben|schuldengetrieben|deregulierte finanz)/,not:/nicht|danach/,r:0,li:1,t:"Der Fordismus war lohngetrieben, mit Massenkonsum und regulierten Finanzmärkten."}]
};
