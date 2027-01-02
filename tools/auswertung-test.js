/* Prüft src/auswertung.js mit den Fachdaten dieser App:  NODE_PATH=<Ordner mit playwright> node tools/auswertung-test.js
   Wortgleich in BiWi II und Wirtschaft II, die Beispielsätze stehen in tools/auswertung-saetze.js. Läuft ohne Lernstand. */
const {chromium}=require("playwright"), http=require("http"), fs=require("fs"), path=require("path"), root=path.join(__dirname,"..");
const SAETZE=require("./auswertung-saetze.js"), lang=process.argv.includes("-v");
(async()=>{
  const srv=http.createServer((q,r)=>{ const f=path.join(root,decodeURIComponent(q.url.split("?")[0]).replace(/\/$/,"/index.html")); fs.readFile(f,(e,d)=>{ r.writeHead(e?404:200,{"Content-Type":f.endsWith(".html")?"text/html; charset=utf-8":"text/plain; charset=utf-8"}); r.end(e?"":d); }); }).listen(0);
  const b=await chromium.launch(), p=await (await b.newContext({serviceWorkers:"block"})).newPage(); let bad=0; const say=(ok,t)=>{ if(!ok) bad++; console.log((ok?"ok    ":"FEHLER")+" "+t); };
  p.on("pageerror",e=>say(false,"Konsole: "+e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForTimeout(500);
  const R=await p.evaluate(async S=>{ await awWoerter(); const o={}, W=["nein","leer","teil","ok"], ns=CHAPTERS.filter(c=>LESSONS[c.n]).map(c=>c.n), one=(t,n)=>{ const A=awTrennen(awTeile(t),n).map(s=>awSatz(s,n)).sort((a,b)=>W.indexOf(a.u)-W.indexOf(b.u)); return A[0]||{u:"leer"}; }, d=(n,t)=>{ const r=awDump(n,t); return awSumme(r)/r.P.length; };
    o.satz=S.map(([n,t,u])=>{ const s=one(t,n); return [n,t,u,s.u,s.note||""]; });
    const kt=n=>CARDS[n].map(c=>awPlain(c.b).split("\n").filter(l=>!/^(Beispiel|Merke|Quelle|\$|\|)/.test(l)).join(" ")).join("\n");
    o.eigen=ns.map(n=>[n,d(n,kt(n))]); o.fremd=ns.map((n,i)=>[n,d(n,kt(ns[(i+3)%ns.length]))]); o.leer=Math.max(...ns.map(n=>d(n,"Ich weiß leider gar nichts mehr und höre jetzt auf.")));
    /* Nichts Richtiges darf als falsch gelten: Lektionssätze, Karten, wahre Kreuzaussagen */
    o.les=[]; o.lz=0; ns.forEach(n=>LESSONS[n].forEach(l=>awTeile(awPlain(l.html)).forEach(s=>{ if(/^falsch|falsch\.?$|→ falsch|: falsch/.test(s.t)) return; o.lz++; const r=awSatz(s,n); if(r.u==="nein") o.les.push([n,s.t,r.note]); }))); 
    o.kar=[]; ns.forEach(n=>CARDS[n].forEach(c=>awTeile(awPlain(c.b)).forEach(s=>{ const r=awSatz(s,n); if(r.u==="nein") o.kar.push([n,s.t,r.note]); })));
    o.wahr=[]; o.wz=0; o.falsch=0; o.fz=0; KREUZ.filter(x=>LESSONS[x.ch]).forEach(x=>x.s.forEach(s=>{ const r=one(awPlain(s[0]),x.ch); if(s[1]){ o.wz++; if(r.u==="nein") o.wahr.push([x.ch,awPlain(s[0]),r.note]); } else { o.fz++; if(r.u==="ok") o.falsch++; } }));
    /* Musterlösungen schreibbarer Aufgaben (nur, wenn auswertung.js sie bewertet) */
    const A=typeof KURZ_CH!=="undefined"?ckAll():[], m=x=>[].concat(x.m).join("\n").replace(/\*\*/g,""), q=(x,t)=>awAnteil(awEssay(x,t)); o.muster=A.map(x=>[x.id,q(x,m(x)),awEssay(x,m(x)).F.length,awEssay(x,m(x)).F.map(s=>s.t+" => "+s.note+" "+s.ref).join(" || ")]); o.fremdM=A.map((x,i)=>{ const G=A.filter(y=>awLang(y)===awLang(x)), y=G[(G.indexOf(x)+5)%G.length]; return [x.id,q(x,m(y))]; });
    return o; },SAETZE);
  const mit=L=>L.length?Math.round(L.reduce((a,x)=>a+x[1],0)/L.length*100):0;
  const S=R.satz.filter(s=>![].concat(s[2]).includes(s[3])); S.forEach(s=>console.log("       ",s.join(" | "))); say(!S.length,`${R.satz.length-S.length} von ${R.satz.length} Beispielsätzen wie erwartet`);
  const e=R.eigen.filter(x=>x[1]<.5); say(!e.length,`eigener Kartenwortlaut besteht überall (Mittel ${mit(R.eigen)} %) ${e.join(" ")}`);
  const f=R.fremd.filter(x=>x[1]>=.5); say(!f.length,`fremdes Kapitel fällt durch (Mittel ${mit(R.fremd)} %) ${f.join(" ")}`); say(R.leer<.1,"leerer Text bekommt nichts");
  say(R.les.length<=R.lz*.002,`Lektionssätze als falsch gemeldet: ${R.les.length} von ${R.lz}`); say(R.kar.length<=2,`Kartensätze als falsch gemeldet: ${R.kar.length}`);
  if(R.wz){ say(R.wahr.length<=1,`wahre Kreuzaussagen als falsch gemeldet: ${R.wahr.length} von ${R.wz}`); say(R.falsch/R.fz<=.2,`falsche Kreuzaussagen als richtig gewertet: ${Math.round(R.falsch/R.fz*100)} %`); }
  if(lang) [...R.les,...R.kar,...R.wahr].forEach(x=>console.log("       ",x.join(" | ")));
  if(R.muster.length){ const u=R.muster.filter(x=>x[1]<.6), v=R.fremdM.filter(x=>x[1]>=.5), w=R.muster.filter(x=>x[2]); say(!u.length,`Musterlösungen bestehen (Mittel ${mit(R.muster)} %) ${u.map(x=>x[0]+" "+Math.round(x[1]*100)).join(", ")}`); say(v.length<=2,`fremde Musterlösungen bestehen nicht, höchstens zwei mit verwandtem Thema (Mittel ${mit(R.fremdM)} %) ${v.map(x=>x[0]+" "+Math.round(x[1]*100)).join(", ")}`); if(lang) w.forEach(x=>console.log("        "+x[0]+": "+x[3])); say(w.length<=2,`Musterlösungen mit Beanstandung: ${w.map(x=>x[0]).join(", ")||"keine"}`); }
  console.log(bad?bad+" Prüfung(en) nicht bestanden":"Alles in Ordnung"); await b.close(); srv.close(); process.exit(bad?1:0);
})();
