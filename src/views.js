/* ================= Grafiken (SVG, Raster 400 × 300) ================= */
const tri=(x,y,dir,cls)=>{ const s=7, p={up:[[x,y],[x-s/1.6,y+s],[x+s/1.6,y+s]],right:[[x,y],[x-s,y-s/1.6],[x-s,y+s/1.6]],down:[[x,y],[x-s/1.6,y-s],[x+s/1.6,y-s]]}[dir]; return `<polygon class="${cls}" points="${p.map(q=>q.join(",")).join(" ")}"/>`; };
const ln=(x1,y1,x2,y2,cls)=>`<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const tx=(x,y,s,cls="",anchor="start",size)=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}"${size?` style="font-size:${size}px"`:""}>${s}</text>`;
const dot=(x,y,cls="dot")=>`<circle class="${cls}" cx="${x}" cy="${y}" r="5"/>`;
function axes(xl,yl){ return ln(50,260,384,260,"ax")+tri(390,260,"right","arrowhead")+ln(50,260,50,16,"ax")+tri(50,10,"up","arrowhead")+tx(392,282,xl,"","end")+tx(58,18,yl); }
const GFX={
  g1:{base:()=>axes("Y<tspan baseline-shift='super' font-size='9'>A</tspan>, Y<tspan baseline-shift='super' font-size='9'>VT</tspan>","Y<tspan baseline-shift='super' font-size='9'>N</tspan>")
      +ln(50,260,285,25,"base")+tx(86,250,"45°: Y<tspan baseline-shift='super' font-size='9'>A</tspan> = Y","bt","start",12)
      +ln(50,200,380,35,"base")+tx(356,68,"Y<tspan baseline-shift='super' font-size='9'>N</tspan>","bt")+tx(2,204,"c₀+I+G","","start",11)
      +ln(170,140,170,260,"ax dash")+dot(170,140)+tx(160,134,"A","bt","end")+tx(170,278,"Y*","bt","middle"),
      sol:()=>ln(50,160,330,20,"sol")+tx(300,52,"Y<tspan baseline-shift='super' font-size='9'>N</tspan>′","st")+tx(2,164,"c₀+I+G′","st","start",11)
      +ln(64,197,64,168,"sol thin")+tri(64,161,"up","sarrow")+tx(70,180,"ΔG","st")
      +ln(250,60,250,260,"sol dash thin")+dot(250,60,"sdot")+tx(244,52,"B","st","end")+tx(252,278,"Y*neu","st","middle")
      +ln(176,240,240,240,"sol thin")+tri(246,240,"right","sarrow")+tx(208,234,"ΔY > ΔG","st","middle",11)},
  g2:{base:()=>axes("Y","i")+ln(100,40,330,230,"base")+tx(334,232,"Y<tspan baseline-shift='super' font-size='9'>N</tspan> = Y<tspan baseline-shift='super' font-size='9'>A</tspan>","bt")
      +ln(220,24,220,260,"ax dash")+tx(220,278,"Y<tspan baseline-shift='sub' font-size='9'>POT</tspan>","bt","middle")
      +ln(50,139,380,139,"base")+tx(42,143,"i₀","bt","end")+dot(220,139)+tx(228,132,"A","bt"),
      sol:()=>ln(50,48,270,230,"sol")+tx(74,94,"Y<tspan baseline-shift='super' font-size='9'>N</tspan>′","st","end")
      +dot(160,139,"sdot")+tx(152,158,"B","st","end")
      +ln(160,248,220,248,"sol thin")+ln(160,242,160,254,"sol thin")+ln(220,242,220,254,"sol thin")+tx(190,242,"Lücke","st","middle",11)
      +ln(50,189,380,189,"sol")+tx(42,193,"i₁","st","end")+dot(220,189,"sdot")+tx(212,208,"C","st","end")
      +ln(360,146,360,178,"sol thin")+tri(360,185,"down","sarrow")},
  g3:{base:()=>axes("Y","i")+ln(150,28,150,250,"base")+tx(158,40,"Y<tspan baseline-shift='super' font-size='9'>N</tspan> = Y<tspan baseline-shift='super' font-size='9'>A</tspan>","bt")
      +ln(270,24,270,260,"ax dash")+tx(270,278,"Y<tspan baseline-shift='sub' font-size='9'>POT</tspan>","bt","middle")
      +ln(50,150,380,150,"base")+tx(42,154,"i₀","bt","end")+dot(150,150),
      sol:()=>ln(50,215,380,215,"sol")+tx(42,219,"i₁","st","end")+dot(150,215,"sdot")+tx(158,236,"Output unverändert","st","start",11)
      +ln(270,28,270,250,"sol")+tx(276,48,"nach Fiskal-","st","start",11)+tx(276,62,"politik","st","start",11)
      +ln(160,100,256,100,"sol thin")+tri(263,100,"right","sarrow")}
};
const figSVG=(id,sol=true)=>`<svg class="fig" viewBox="0 0 400 300" role="img" aria-label="Grafik">${GFX[id].base()}${sol?GFX[id].sol():""}</svg>`;

/* Zeichenfläche für den Stift, wiederverwendbar */
function drawSurface(c,strokes){
  const ctx=c.getContext("2d"); let penSeen=false, cur=null;
  const color=()=>getComputedStyle(document.documentElement).getPropertyValue("--gold").trim()||"#A87B1F";
  function size(){ const r=c.getBoundingClientRect(), dpr=window.devicePixelRatio||1; c.width=r.width*dpr; c.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); draw(); }
  function draw(){ const r=c.getBoundingClientRect(); ctx.clearRect(0,0,r.width,r.height); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=color();
    for(const s of strokes){ for(let i=1;i<s.length;i++){ ctx.lineWidth=s[i][2]; ctx.beginPath(); ctx.moveTo(s[i-1][0]*r.width,s[i-1][1]*r.height); ctx.lineTo(s[i][0]*r.width,s[i][1]*r.height); ctx.stroke(); } } }
  const pt=e=>{ const r=c.getBoundingClientRect(); const p=e.pressure&&e.pointerType==="pen"?e.pressure:.5; return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,1.2+p*2.6]; };
  c.onpointerdown=e=>{ if(e.pointerType==="pen") penSeen=true; if(penSeen&&e.pointerType==="touch") return; cur=[pt(e)]; strokes.push(cur); try{c.setPointerCapture(e.pointerId);}catch(x){} };
  c.onpointermove=e=>{ if(!cur) return; const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e]; for(const ev of evs) cur.push(pt(ev)); draw(); };
  c.onpointerup=c.onpointercancel=()=>{ cur=null; };
  size(); window.addEventListener("resize",size);
  return {undo(){ strokes.pop(); draw(); }, clear(){ strokes.length=0; draw(); }};
}

/* ================= Fortschritt ================= */
function lessonState(id){ return (state.lessons||{})[id]; }
function cardBox(id){ return (state.box||{})[id]||0; }
function chapterProgress(n){
  const L=LESSONS[n]||[], K=CARDS[n]||[], C=CALC[n]||[], G=GRAPHS[n]||[], E=ESSAYS[n]||[];
  if(!L.length) return null;
  const l=L.filter(x=>lessonState(x.id)).length/L.length;
  const k=K.length? K.filter(x=>cardBox(x.id)>=3).length/K.length : 1;
  const c=C.length? C.filter(t=>lvlOf(t)===3 && (acc(t)||0)>=.6).length/C.length : 1;
  const g=G.length? G.filter(x=>(state.graphs||{})[x.id]).length/G.length : 1;
  const e=E.length? E.filter(x=>(state.essays||{})[x.id]).length/E.length : 1;
  const parts=[[l,.3,1],[k,.25,K.length],[c,.25,C.length],[g,.1,G.length],[e,.1,E.length]].filter(p=>p[2]);
  const wsum=parts.reduce((s,p)=>s+p[1],0);
  return {l,k,c,g,e,total:Math.round(parts.reduce((s,p)=>s+p[0]*p[1],0)/wsum*100)};
}
function acc(t){ const h=state.hist[t]; return h&&h.n? h.r/h.n : null; }
/* Was ist als Nächstes dran? Theorie zuerst, dann abfragen, rechnen, zeichnen, schreiben */
function nextStep(){
  for(const ch of CHAPTERS){ const n=ch.n; if(!LESSONS[n]) continue;
    const L=LESSONS[n], li=L.findIndex(x=>!lessonState(x.id));
    if(li>=0) return {label:`Kapitel ${n} · Theorie`, title:L[li].t, go:()=>openLesson(n,li)};
    if((CARDS[n]||[]).some(x=>!isSeen(x.id))) return {label:`Kapitel ${n} · Karten`, title:"Begriffe und Kurzfragen festigen", go:()=>openCards(n)};
    const ct=(CALC[n]||[]).find(t=>lvlOf(t)<3);
    if(ct) return {label:`Kapitel ${n} · Rechnen`, title:TYPES[ct].name, go:()=>startTask(ct,false)};
    const g=(GRAPHS[n]||[]).findIndex(x=>!(state.graphs||{})[x.id]);
    if(g>=0) return {label:`Kapitel ${n} · Grafik`, title:GRAPHS[n][g].t, go:()=>openGraph(n,g)};
    const e=(ESSAYS[n]||[]).findIndex(x=>!(state.essays||{})[x.id]);
    if(e>=0) return {label:`Kapitel ${n} · Essay`, title:"Klausuressay schreiben", go:()=>openEssay(n,e)};
  }
  return {label:"Wiederholen", title:"Gemischt üben hält alles frisch", go:()=>openCards(0)};
}

/* ================= Navigation ================= */
let view="home", task=null, cur={};
const TABS=[["home","Lernpfad"],["practice","Üben"],["stats","Statistik"]];
const TAB_OF={home:"home",chapter:"home",lesson:"home",graph:"home",essay:"home",cards:"practice",calc:"practice",task:"practice",practice:"practice",stats:"stats",exam:"practice",kurz:"practice",sym:"practice",recall:"practice",who:"practice",dump:"practice",sessdone:"home"};
function renderNav(){
  $("#nav").innerHTML=TABS.map(([k,l])=>`<button data-v="${k}"${TAB_OF[view]===k?' aria-current="page"':""}>${NAV_ICONS[k]||""}<span>${l}</span></button>`).join("");
  $("#nav").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.v));
}
function go(v){ view=v; const a=$("#app"); a.classList.remove("vin"); void a.offsetWidth; a.classList.add("vin"); render(); window.scrollTo(0,0); }
function render(){ renderNav(); ({home:renderHome,chapter:renderChapter,lesson:renderLesson,cards:renderCards,graph:renderGraph,essay:renderEssay,practice:renderPractice,calc:renderCalc,task:renderTask,stats:renderStats,exam:renderExam,kurz:renderKurz,sym:renderSym,recall:renderRecall,who:renderWho,dump:renderDump,sessdone:renderHome})[view](); }
const backTo=(label,fn)=>`<button class="crumb" id="crumb">← ${label}</button>`;
function bindCrumb(fn){ const b=$("#crumb"); if(b) b.onclick=fn; }

/* ================= Lernpfad ================= */
function renderHome(){
  const nx=nextStep();
  $("#app").innerHTML=`
    <p class="eyebrow">Wirtschaft II · Makroökonomik</p>
    <h1>Lernpfad</h1>
    ${countdownBlock()}
    ${uploadsBlock()}
    ${todayBlock()}
    ${leistBlock()}
    ${homeReview()}
    <div class="block">
      <p class="eyebrow">Als Nächstes · ${nx.label}</p>
      <h2>${nx.title}</h2>
      <button class="btn" id="goNext">Weiter lernen</button>
    </div>
    <p class="sect"><span>Kapitel</span><button class="allnlm" data-dl="0" aria-label="Alles herunterladen">Alle ${DL_ICON}</button></p>
    <div class="block"><div class="tlist">${CHAPTERS.map(ch=>{ const p=chapterProgress(ch.n);
      return `<div class="chaprow"><button class="chap${p?"":" off"}" data-n="${ch.n}" ${p?"":"disabled"}>
        <span class="no">${ch.n}</span><span class="t">${ch.title}</span>${p?`<span class="chip ${p.total>=80?"l3":p.total>0?"l2":""}">${p.total} %</span>`:`<span class="chip soon">folgt</span>`}
        <span class="d">${ch.teaser}</span>${p?`<span class="bar"><i style="width:${p.total}%"></i></span>`:""}
      </button>${p?`<button class="chapdl" data-dl="${ch.n}" aria-label="${ch.title} herunterladen">${DL_ICON}</button>`:"<span></span>"}</div>`;}).join("")}</div></div>
    <div class="block">
      <h2>So ist die Klausur gebaut</h2>
      <div class="klist">
        <b>Termin</b><span>${fmtDate(examDateTs())} ${new Date(examDateTs()).getFullYear()}, <b>12:30–14:00 Uhr</b>, noch ${Math.max(0,Math.ceil((examDateTs()-dayStart())/864e5))} Tage</span>
        <b>2. Termin</b><span>Do 18.03.2027, 12:30–14:00 Uhr. Ummelden vom 08. bis 12.03. Vom 1. Termin abmelden geht bis Fr 05.02., 23:59 Uhr, aber erst, wenn das Prüfungswesen den März zugesagt hat.</span>
        <b>Dauer</b><span>90 Minuten laut Modul und HISinOne. Die Altklausuren 2024 hatten 60 Minuten, also kommt eher mehr Stoff dazu.</span>
        <b>Hilfsmittel</b><span>Taschenrechner, Geodreieck, Buntstifte</span>
      </div>
      <p class="small muted" style="margin:0 0 6px">Aufbau beider Altklausuren 2024, je 60 Punkte:</p>
      <div class="partlist">
        <span>Teil I</span><span>Kurzfragen: Begriffe, BIP-Kritik, Salden, Schuldenquote</span><b>12&nbsp;P.</b>
        <span>Teil II</span><span>Rechnen: VGR-Tabelle, Modell mit Staat, eine Grafik</span><b>24&nbsp;P.</b>
        <span>Teil III</span><span>Essay: These aus mehreren Paradigmen diskutieren</span><b>24&nbsp;P.</b>
      </div>
    </div>`;
  bindReview();
  $("#goNext").onclick=nx.go;
  $("#goSess").onclick=()=>{ if(sess) runStep(); else startSession(); };
  /* Die ganze Platte „Heute“ startet die Einheit, nicht nur der Knopf */
  const td=$(".block.today"); if(td) td.onclick=e=>{ if(e.target.closest("a,button")) return; $("#goSess").click(); };
  document.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>showExportSheet(+b.dataset.dl));
  document.querySelectorAll(".chap").forEach(b=>b.onclick=()=>{ if(b.disabled) return; cur.ch=+b.dataset.n; go("chapter"); });
}

/* ================= Kapitel ================= */
function renderChapter(){
  const n=cur.ch, ch=CHAPTERS.find(c=>c.n===n), p=chapterProgress(n);
  const L=LESSONS[n]||[], K=CARDS[n]||[], C=CALC[n]||[], G=GRAPHS[n]||[], E=ESSAYS[n]||[];
  const nl=L.filter(x=>lessonState(x.id)).length, nk=K.filter(x=>cardBox(x.id)>=3).length;
  const nc=C.filter(t=>lvlOf(t)===3).length, ng=G.filter(x=>(state.graphs||{})[x.id]).length, ne=E.filter(x=>(state.essays||{})[x.id]).length;
  $("#app").innerHTML=`${backTo("Lernpfad")}
    <p class="eyebrow">Kapitel ${n} · ${p.total} % geschafft</p>
    <h1>${ch.title}</h1>
    <div class="block"><div class="modes">
      <button class="mode" id="mL"><span class="t">Theorie</span><span class="n">${nl}/${L.length}</span><span class="d">Kurz lesen, zwei Fragen beantworten.</span></button>
      ${K.length?`<button class="mode" id="mK"><span class="t">Karten</span><span class="n">${dueCards(n).length} fällig · ${K.filter(x=>!isSeen(x.id)).length} neu</span><span class="d">Kurzfragen für Teil I.</span></button>`:""}
      ${SYMBOL_GROUPS.some(g=>[].concat(g.kap).includes(n))?`<button class="mode" id="mS"><span class="t">Symbole</span><span class="n">${SYMBOL_GROUPS.filter(g=>[].concat(g.kap).includes(n)).reduce((k,g)=>k+g.items.length,0)} Zeichen</span><span class="d">Erst die Zeichen sicher kennen, dann rechnet es sich leichter.</span></button>`:""}
      ${C.length?`<button class="mode" id="mC"><span class="t">Rechnen</span><span class="n">${nc}/${C.length} frei</span><span class="d">Vorgerechnet, geführt, dann frei.</span></button>`:""}
      ${G.length?`<button class="mode" id="mG"><span class="t">Grafiken</span><span class="n">${ng}/${G.length}</span><span class="d">Zeichnen, dann vergleichen.</span></button>`:""}
      ${nl?`<button class="mode" id="mD"><span class="t">Alles aufschreiben</span><span class="n">${(state.dump||{})[n]?state.dump[n].p+"/"+state.dump[n].max:"neu"}</span><span class="d">5 Minuten aus dem Gedächtnis, dann abgleichen.</span></button>`:""}
      ${E.length?`<button class="mode" id="mE"><span class="t">Essay</span><span class="n">${ne}/${E.length}</span><span class="d">Teil III mit Erwartungshorizont.</span></button>`:""}
    </div></div>
    <div class="block"><h3>Lektionen</h3><div class="tlist">${L.map((x,i)=>{ const s=lessonState(x.id);
      return `<button class="titem" data-i="${i}"><span class="t">${i+1}. ${x.t}${HINTERGRUND.has(x.id)?' <span class="tag bg">Hintergrund</span>':""}</span>${isUnclear(x.id)?`<span class="chip unk">unklar</span>`:`<span class="chip ${s?(s.ok?"l3":"l2"):""}">${s?(s.ok?"sicher":"wiederholen"):"offen"}</span>`}</button>`;}).join("")}</div></div>
    <div class="block"><h3>Theorie mitnehmen</h3>${exportList(n)}</div>`;
  bindCrumb(()=>go("home")); bindExport(n);
  $("#mL").onclick=()=>openLesson(n,Math.max(0,L.findIndex(x=>!lessonState(x.id))));
  if($("#mK")) $("#mK").onclick=()=>openCards(n);
  if($("#mS")) $("#mS").onclick=()=>go("sym");
  if($("#mC")) $("#mC").onclick=()=>{ cur.calcCh=n; go("calc"); };
  if($("#mD")) $("#mD").onclick=()=>openDump(n);
  if($("#mG")) $("#mG").onclick=()=>openGraph(n,Math.max(0,G.findIndex(x=>!(state.graphs||{})[x.id])));
  if($("#mE")) $("#mE").onclick=()=>openEssay(n,Math.max(0,E.findIndex(x=>!(state.essays||{})[x.id])));
  document.querySelectorAll(".titem[data-i]").forEach(b=>b.onclick=()=>openLesson(n,+b.dataset.i));
}

/* ================= Lektion ================= */
function openLesson(n,i){ cur.ch=n; cur.li=i; cur.ans={}; cur.shown={}; go("lesson"); }
/* Merksätze und Beispiele in der Lektion farbig (31.12.) */
function enhanceLesson(root){ root.querySelectorAll(".merk").forEach(m=>{ const b=m.querySelector(":scope>b:first-child"), t=b?b.textContent.trim():""; if(/^Beispiel/.test(t)) m.classList.add("bspk"); else if(/^(Das bleibt hängen|Kernsatz|Merksatz|Kurz gesagt)$/.test(t)) m.classList.add("kern"); }); }
function renderLesson(){
  const n=cur.ch, L=LESSONS[n], x=L[cur.li];
  const html=nb(x.html).replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figSVG(id,true));
  const allAns=x.check.every((_,j)=>cur.ans[j]!==undefined);
  $("#app").innerHTML=`${backTo("Kapitel "+n)}
    <p class="eyebrow">Kapitel ${n} · Lektion ${cur.li+1} von ${L.length}${HINTERGRUND.has(x.id)?' · <span class="tag bg">Hintergrund, einmal lesen genügt</span>':""}</p>
    <article class="block lesson"><h1>${x.t}</h1>${html}</article>
    ${wipoccBox(x.id)}
    <div class="block"><h3>Kurz prüfen</h3>${x.check.map((c,j)=>qBlock(c,j,cur.ans[j],(cur.shown||{})[j],j===0)).join("")}
    </div>
    <div class="block unc">${isUnclear(x.id)
      ?`<span class="small" style="flex:1;min-width:12rem"><b>Als unklar markiert.</b> Den Prompt kannst du in Claude einfügen.</span><button class="btn ghost small" id="uncCopy">Prompt nochmal kopieren</button><button class="btn small" id="uncOk">Jetzt verstanden</button>`
      :`<button class="qlink" id="uncSet">Verstehe ich nicht, Frage für Claude kopieren</button>`}<div id="uncBox" style="width:100%"></div></div>
    <div class="lnav">
      ${cur.li>0?`<button class="btn ghost" id="prev">← Vorherige</button>`:"<span></span>"}
      ${allAns&&sess&&sess.steps[sess.i]&&sess.steps[sess.i].k==="lesson"?sessBtn():allAns?(cur.li<L.length-1?`<button class="btn" id="next">Nächste Lektion →</button>`:`<button class="btn" id="fin">Kapitel-Übersicht</button>`):`<span class="small muted">Beantworte die Fragen, dann geht es weiter.</span>`}
    </div>`;
  enhanceLesson($("article.lesson"));
  bindCrumb(()=>go("chapter"));
  const keep=f=>{ const y=window.scrollY; f(); renderLesson(); window.scrollTo(0,y); };
  document.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>keep(()=>{ cur.shown=cur.shown||{}; cur.shown[+b.dataset.show]=true; }));
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.q, k=+b.dataset.k; if(cur.ans[j]!==undefined) return; cur.ans[j]=k; qGrade(qid(x.id,j),k===x.check[j].a);
    if(x.check.every((_,q)=>cur.ans[q]!==undefined)){ state.lessons=state.lessons||{}; const ok=x.check.every((c,q)=>cur.ans[q]===c.a);
      state.lessons[x.id]={ok, t:Date.now()}; logDay(); save(); }
    const y=window.scrollY; renderLesson(); window.scrollTo(0,y);
  });
  const unc=()=>copyText(unclearPrompt(n,x),"#uncBox");
  if($("#uncSet")) $("#uncSet").onclick=()=>{ state.unclear=state.unclear||{}; state.unclear[x.id]=Date.now(); save(); const y=window.scrollY; renderLesson(); window.scrollTo(0,y); unc(); };
  if($("#uncCopy")) $("#uncCopy").onclick=unc;
  if($("#uncOk")) $("#uncOk").onclick=()=>{ delete state.unclear[x.id]; save(); toast("Markierung entfernt"); const y=window.scrollY; renderLesson(); window.scrollTo(0,y); };
  if($("#prev")) $("#prev").onclick=()=>openLesson(n,cur.li-1);
  if($("#next")) $("#next").onclick=()=>openLesson(n,cur.li+1);
  if($("#fin")) $("#fin").onclick=()=>go("chapter");
}
/* Klausurkern oder Hintergrund (laut Altklausuren 2024 und Aufgabenblättern) */
const HINTERGRUND=new Set(["1-1","1-3","1-4","1-5","2-7","2-8","2-9","2-10","3-6","6-1","7-1","8-1","8-2","8-3","8-4"]);
function logDay(){ const k=today(); state.days[k]=(state.days[k]||0)+1; }

/* Rückmeldung (31.12.): richtig = nur die Erklärung; falsch = warum die eigene Wahl nicht passt, dann leise die Erklärung. Die Lösung ist in der Auswahl grün. */
function feedback(c,a){
  if(a===c.a) return `<div class="fb good"><p class="fh">Richtig</p><p>${inl(c.ex)}</p></div>`;
  if(a===-1) return `<div class="fb idk"><p class="fh">Kommt morgen noch einmal</p><p>${inl(c.ex)}</p></div>`;
  const why=c.w&&c.w[a];
  return `<div class="fb bad"><p class="fh">Nicht ganz</p>${why?`<p>${inl(why)}</p>`:""}<p${why?' class="leise"':""}>${inl(c.ex)}</p></div>`;
}

/* „Verstehe ich nicht“: Markierung und fertiger Prompt für Claude */
const isUnclear=id=>!!(state.unclear||{})[id];
function unclearPrompt(n,x){
  const d=document.createElement("div"); d.innerHTML=x.html.replace(/\{\{fig:\w+\}\}/g,"[Grafik]");
  d.querySelectorAll("li").forEach(li=>li.prepend("- ")); d.querySelectorAll("p,div,li,tr,h3").forEach(el=>el.append("\n"));
  d.querySelectorAll("td,th").forEach(el=>el.append(" | "));
  const txt=d.textContent.replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
  const ch=CHAPTERS.find(c=>c.n===n);
  return `Ich lerne für die Klausur „Einführung in die Makroökonomik“ (Wirtschaft II, UDE, Lehramt GyGe, Folien von Till van Treeck). Diese Lektion verstehe ich noch nicht.

Thema: ${ch.title}
Lektion: ${x.t}

Lektionstext:
${txt}

Bitte erkläre mir das einfacher: kurze Sätze, Fachbegriffe kurz erklärt, mit einem Beispiel aus dem Alltag oder aus der Schule. Bleib bei den Begriffen und Formeln der Vorlesung. Stell mir danach zwei Kontrollfragen, damit ich prüfen kann, ob ich es verstanden habe. Die Lösungen bitte erst, wenn ich geantwortet habe.`;
}
function chapterOfCard(id){ const n=+String(id).replace(/^c(\d+)-.*/,"$1"), ch=CHAPTERS.find(c=>c.n===n); return ch?ch.title:""; }

/* Startseite: unklare Lektionen und Fragen, die später wiederkommen */
function lessonRef(id){ for(const ch of CHAPTERS){ const i=(LESSONS[ch.n]||[]).findIndex(x=>x.id===id); if(i>=0) return {n:ch.n,i,t:LESSONS[ch.n][i].t,ch:ch.title}; } return null; }
function homeReview(){
  const unc=Object.keys(state.unclear||{}).map(lessonRef).filter(Boolean);
  const again=[];
  if(!unc.length) return "";
  const row=(r,lab)=>`<button class="titem rv" data-n="${r.n}" data-i="${r.i}"><span class="t">${r.t}</span><span class="chip ${lab==="unklar"?"unk":"l2"}">${lab}</span><span class="d">${r.ch}</span></button>`;
  return `<div class="block"><h3>Nochmal anschauen</h3><p class="small muted" style="margin:0 0 4px">Als unklar markiert. Tippe auf „Jetzt verstanden“ in der Lektion, wenn es sitzt.</p><div class="tlist">${unc.map(r=>row(r,"unklar")).join("")}${again.slice(0,5).map(r=>row(r,"Fragen")).join("")}</div></div>`;
}
function bindReview(){ document.querySelectorAll(".rv").forEach(b=>b.onclick=()=>openLesson(+b.dataset.n,+b.dataset.i)); }

/* ================= Karten (Karteikasten, Fächer 0–5) ================= */
/* Beispiele heben sich von Aufzählungen ab (aus BiWi II, 23.11.): eigener Absatz mit Etikett und goldener Linie.
   „Beispiel Ricardo: …“ (Name der Quelle) steht so in den Unterlagen, „Beispiel: …“ ohne Zusatz hat Claude ergänzt. */
const lvlDots=b=>`<span class="lvl" role="img" aria-label="Sitzt ${b} von 5" title="Sitzt ${b} von 5">${[1,2,3,4,5].map(k=>`<i class="${k<=b?"on":""}"></i>`).join("")}</span>`;
/* Beispiele heben sich von Aufzählungen ab: eigener Absatz mit Etikett, damit „drei Merkmale + Beispiel“ nicht wie vier Merkmale wirkt */
const EXRE=/^(Beispiele?|Bsp\.|z\. ?B\.|Merke)(\s+[^:]{1,24})?:?\s+/i;
function exHTML(l){ const m=l.match(EXRE), lab=(m[1]+(m[2]||"")).replace(/^Bsp\.$/i,"Beispiel").replace(/^z\. ?B\.$/i,"Beispiel"); return `<div class="cb-ex${m[1]==="Merke"?" mk":""}"><span class="exl">${inl(lab)}</span><span>${inl(l.slice(m[0].length))}</span></div>`; }
/* Kartenrückseite (31.12.): ein Satz ist eine Definition und steht groß, zwei Begriffe stehen nebeneinander, Listen bleiben Listen,
   ein Bild ersetzt die Liste, die es zeigt. Darunter höchstens ein Beispiel (grün). */
/* Nur ein „Begriff: Erklärung“ ist ein Satz, keine Liste */
function einSatz(d){ d.querySelectorAll(".dlist").forEach(l=>{ if(l.children.length!==2) return; const p=document.createElement("p"); if(l===d.firstElementChild) p.className="def"; p.innerHTML=l.children[0].innerHTML+": "+l.children[1].innerHTML; l.replaceWith(p); }); return d; }
function cardBack(c){ const up=s=>s.replace(/^(\**)([a-zäöü])/,(m,a,b)=>a+b.toUpperCase()), punkt=s=>/[.!?“]$/.test(s)?s:s+".";
  /* Zeichen: Bedeutung als Definition, Formel, ein Beispiel, darunter leise Verwendung und Verwechslung */
  if(/(^|\n)Bedeutung: /.test(c.b)){ const Z=String(c.b).split("\n"), g=k=>{ const l=Z.find(z=>z.startsWith(k+": ")); return l?l.slice(k.length+2):""; }, eq=Z.filter(z=>z.startsWith("$ ")).map(z=>`<div class="eq">${fx(z.slice(2))}</div>`).join(""), nv=(k,t)=>t?`<p class="nv"><b>${k}</b> ${inl(t)}</p>`:"";
    return `${g("Bedeutung")?`<p class="def">${inl(punkt(up(g("Bedeutung"))))}</p>`:""}${eq}${g("Beispiel")?exHTML("Beispiel: "+g("Beispiel")):""}${nv("Achtung",g("Achtung"))}${nv("Wofür",g("Wofür"))}${nv("Kommt vor",g("Kommt vor"))}`; }
  /* Eine Aussage ist eine Definition, auch wenn ein Doppelpunkt darin steht */
  const L=String(c.b||"").split("\n").map(s=>s.trim()).filter(Boolean), ex=L.filter(l=>EXRE.test(l)), S=L.filter(l=>!EXRE.test(l));
  if(!c.rich&&S.length===1&&!/^[-•|$]|^\d+[.)] /.test(S[0])&&!(typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id])) return `<p class="def">${inl(S[0])}</p>${ex.map(exHTML).join("")}`;
  const d=document.createElement("div"); d.innerHTML=richText(c.b); const id=typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id];
  if(id){ [...d.children].forEach(x=>{ if(!x.matches(".cb-ex,p")) x.remove(); }); d.insertAdjacentHTML("afterbegin",fig(id,true)); }
  const K=[...d.children].filter(x=>!x.matches(".cb-ex,.fg"));
  if(K.length===1&&K[0].tagName==="P") K[0].className="def";
  else if(K[0]&&K[0].tagName==="P") K[0].classList.add("def");
  einSatz(d);
  d.querySelectorAll(".dlist").forEach(l=>{ const E=[...l.children], len=t=>Math.max(...E.filter(e=>(e.tagName==="B")===t).map(e=>e.textContent.length)); if(len(true)>20&&len(false)<46) l.classList.add("weit"); if(l.children.length!==4) return; const [a,b,x,y]=l.children; const p=document.createElement("div"); p.className="paar"; [[a,b],[x,y]].forEach(z=>{ const t=document.createElement("div"); t.append(...z); p.append(t); }); l.replaceWith(p); });
  return d.innerHTML; }
const deckLabel=n=>DECK_NAME[n]?"Symbole":n?"Kapitel "+n:"Üben";
const deckBack=n=>DECK_NAME[n]?go("sym"):n?go("chapter"):go("practice");
function allCards(n){ return n? (CARDS[n]||[]) : Object.values(CARDS).flat(); }
/* Wiederholung mit Fälligkeitsdatum (wie Anki): sicherer gewusst = längerer Abstand */
const INTERVAL=[0,0,1,3,7,16];   // Tage bis zur nächsten Abfrage je Fach; Fach 5 erneut gewusst: 35 Tage
const dayStart=(t=Date.now())=>{ const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
const isSeen=id=>!!(state.box||{})[id];
const isDue=id=>isSeen(id) && ((state.due||{})[id]||0)<=Date.now();
/* Roter Faden (28.12., aus BiWi II): Alles Gemischte (Tageseinheit, Üben) nimmt nur begonnene Kapitel. Begonnen heißt: eine Lektion gelesen
   oder drei Karten gesehen; das erste Kapitel gilt immer. voll=true (Übungsaufgaben): nur Kapitel ohne offene Lektion.
   Wer ein Kapitel nur über die Karten begonnen hat, bekommt alles daraus. */
const kapHalb=n=>{ const L=LESSONS[n]||[], g=L.filter(x=>lessonState(x.id)).length; return g>0&&g<L.length; };
const isRead=c=>{ const r=lessonFor(c); return !r||!!lessonState(LESSONS[r.n][r.i].id); };
const freshCards=n=>{ const F=allCards(n).filter(x=>!isSeen(x.id)); return kapHalb(n)&&!DECK_NAME[n]?F.filter(isRead):F; };
function kapSet(voll){ return new Set(CHAPTERS.filter((ch,i)=>LESSONS[ch.n]&&(i===0||LESSONS[ch.n].some(x=>lessonState(x.id))||(CARDS[ch.n]||[]).filter(x=>isSeen(x.id)).length>=3)&&(!voll||!kapHalb(ch.n))).map(ch=>ch.n)); }
let CARD_CH=null;
function cardChapter(id){ if(!CARD_CH){ CARD_CH={}; CHAPTERS.forEach(ch=>(CARDS[ch.n]||[]).forEach(c=>CARD_CH[c.id]=ch.n)); } return CARD_CH[id]||0; }
function dueCards(n){ const S=n?null:kapSet(); return allCards(n).filter(x=>isDue(x.id)&&(!S||!cardChapter(x.id)||S.has(cardChapter(x.id)))).sort((a,b)=>((state.due||{})[a.id]||0)-((state.due||{})[b.id]||0)); }
function openCards(n,free,deck){ cur.cardCh=n; cur.free=!!free; cur.deck=deck?deck.slice():(free?buildDeck(n):buildDueDeck(n)); cur.ci=0; cur.flip=false; cur.right=0; cur.unsure=0; cur.typed=""; cur.tyOpen=false; cur.hist=[]; cur.requeued={}; cur.n0=cur.deck.length;
  cur.intro={}; cur.introDone={}; if(!cur.free) cur.deck.forEach(c=>{ if(!isSeen(c.id)) cur.intro[c.id]=true; }); go("cards"); }
function buildDueDeck(n){
  const due=dueCards(n), fr=n?freshCards(n):[], fresh=n&&!fr.length&&!due.length? allCards(n).filter(x=>!isSeen(x.id)) : fr;
  return due.concat(fresh).slice(0,Math.max(10,Math.min(due.length,30)));
}
function buildDeck(n){
  const pool=allCards(n).slice(), deck=[];
  while(deck.length<Math.min(10,pool.length)){
    const w=pool.map(x=>[6,5,4,3,2,1][cardBox(x.id)]); let r=Math.random()*w.reduce((a,b)=>a+b,0), i=0;
    for(;i<pool.length;i++){ r-=w[i]; if(r<=0) break; } deck.push(pool.splice(Math.min(i,pool.length-1),1)[0]);
  }
  return deck;
}
/* Nicht sichere Karten kommen am Ende der Runde wieder, aber gedeckelt (03.12., aus BiWi II): je Karte höchstens zweimal
   und insgesamt höchstens halb so viele Wiederholungen, wie die Runde Karten hatte. Was nicht sitzt, ist morgen wieder fällig. */
const RQ_PER_CARD=2;
function canRequeue(id){ const n0=cur.n0||cur.deck.length, used=Object.values(cur.requeued||{}).reduce((a,b)=>a+b,0);
  return (cur.requeued[id]||0)<RQ_PER_CARD && used<Math.ceil(n0/2); }
/* Lernen im Spiel (03.12., aus BiWi II): Eine neue Karte zeigt sich zuerst zum Kennenlernen (umdrehen, lesen, weiter ohne
   Bewertung) und kommt am Ende der Runde als Abfrage wieder. Die Lektion bleibt als „Mehr dazu“ auf der Rückseite. */
const isIntro=c=>!cur.free && cur.intro && cur.intro[c.id] && !(cur.introDone||{})[c.id];
/* Zähler: erst „Karte x von n“ der ursprünglichen Runde, danach „Abfrage“ (neue Karten) bzw. „Nochmal“ */
function cardCount(){ const n0=cur.n0||cur.deck.length, D=cur.deck, c=D[cur.ci], ask=c&&!isSeen(c.id)&&(cur.introDone||{})[c.id];
  return cur.ci<n0? {lab:"Karte", i:cur.ci, n:n0} : {lab:ask?"Abfrage":"Nochmal", i:cur.ci-n0, n:D.length-n0}; }
function lessonFor(c){ const ch=CHAPTERS.find(x=>(CARDS[x.n]||[]).some(y=>y.id===c.id)), L=ch&&LESSONS[ch.n]; if(!L||!L.length) return null;
  const src=(c.f+" "+(c.b||"")+" "+(c.rich?JSON.stringify(c.rich):"")).toLowerCase().replace(/<[^>]+>/g," ");
  const words=[...new Set(src.match(/[a-zäöüß]{6,}/g)||[])];
  let best=null, bs=1; L.forEach((x,i)=>{ const t=(x.t+" "+x.html).toLowerCase(); const sc=words.filter(w=>t.includes(w)).length; if(sc>bs){ bs=sc; best={n:ch.n,i}; } });
  return best; }
function showLessonSheet(ref){ const x=LESSONS[ref.n][ref.i]; const el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",x.t);
  let h=nb(x.html); if(typeof figSVG==="function") h=h.replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figSVG(id,true));
  el.innerHTML=`<div class="sheetin lsheet"><div class="row between"><p class="eyebrow">aus der Lektion</p><button class="btn ghost lclose" aria-label="Schließen">Schließen</button></div><article class="lesson"><h2>${x.t}</h2>${h}</article></div>`;
  const close=()=>{ el.remove(); document.removeEventListener("keydown",esc,true); }; const esc=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } };
  el.onclick=e=>{ if(e.target===el||e.target.closest(".lclose")) close(); }; el.onpointerdown=e=>e.stopPropagation();
  enhanceLesson(el.querySelector("article.lesson")); document.addEventListener("keydown",esc,true); document.body.appendChild(el); el.querySelector(".lclose").focus({preventScroll:true}); }
/* Klausurhinweis, Fundstelle (Folie, Seite, Empfehlung) oder Jahr, das sonst nicht auf der Karte steht: leise unten auf der Rückseite; die übrigen Kontextzeilen stehen nicht mehr auf der Karte */
const cardQuelle=c=>{ const t=c.erg?(CARD_CTX[c.id]||"").replace(/^Ergänzung( · )?/,""):CARD_CTX[c.id]||""; const jahr=(t.match(/\d{4}/g)||[]).some(j=>!(c.f+c.b).includes(j)); return jahr||/Klausur|Fragenkatalog|Empfehlung|Ergänzung|Folien? \d|(^|· )S\. \d/.test(t)?`<p class="quelle">${inl(t)}</p>`:""; };
function renderCards(){
  const D=cur.deck, n=cur.cardCh;
  if(cur.ci>=D.length){
    const left=dueCards(n).length+(n?allCards(n).filter(x=>!isSeen(x.id)).length:0);
    const nextDue=allCards(n).filter(x=>isSeen(x.id)&&!isDue(x.id)).map(x=>(state.due||{})[x.id]).sort((a,b)=>a-b)[0];
    const when=nextDue? Math.round((dayStart(nextDue)-dayStart())/864e5) : null;
    $("#app").innerHTML=`${backTo(deckLabel(n))}<h1>${D.length?(left?"Runde geschafft":"Für heute erledigt"):"Nichts fällig"}</h1>
      <div class="block">${D.length?`<p>${cur.right} sicher, ${cur.unsure||0} nicht sicher.</p>`:""}
      <p class="small muted">${left?`Noch ${left} Karten fällig oder neu.`:`Alle Karten${n?" dieses Kapitels":""} sind auf dem Stand. ${when!=null?`Die nächsten werden ${when<=0?"heute":when===1?"morgen":"in "+when+" Tagen"} fällig.`:""}`}</p>
      <div class="row">${sess?sessBtn():`${left?`<button class="btn" id="again">Weiter</button>`:""}<button class="btn ghost" id="free">Freiwillig weiterüben</button><button class="btn ghost" id="out">Fertig</button>`}</div></div>`;
    bindCrumb(()=>deckBack(n)); if($("#again")) $("#again").onclick=()=>openCards(n); if($("#free")) $("#free").onclick=()=>openCards(n,true); if($("#out")) $("#out").onclick=()=>deckBack(n); return;
  }
  const c=D[cur.ci], b=cardBox(c.id);
  const wo=!n?(m=>m?"Kapitel "+m[1]:"")(String(c.id).match(/^c(\d+)-/)):"";
  const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  $("#app").innerHTML=`
    <div class="row between ctop"><p class="eyebrow" style="margin:0">${(k=>[`${k.lab} ${k.i+1} von ${k.n}`,wo].filter(Boolean).join(" · "))(cardCount())}${cur.free?" · freiwillig":isIntro(c)?` <span class="lvnew">neu · kennenlernen</span>`:isSeen(c.id)?lvlDots(b):(cur.introDone||{})[c.id]?"":` <span class="lvnew">neu</span>`}</p><span class="crt">${cur.hist.length?`<button class="cundo" id="cprev" aria-label="Eine Karte zurück" title="Eine Karte zurück"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg><span>Zurück</span></button>`:""}</span></div>
    <div class="swipewrap">
    <div class="block card${cur.enter?" enter":""}" id="theCard" style="margin-top:8px" role="button" tabindex="0" aria-label="Karte umdrehen"><i class="tint" aria-hidden="true"></i>
      ${n==="sym"?`<div class="front symf">${fx(symMain(c.f))}${symIn(c.f)?`<span class="symin">in ${fx(symIn(c.f))}</span>`:""}</div>`:`<div class="front">${inl(c.f)}${c.erg?` <span class="erg">Ergänzung</span>`:""}</div>`}
      ${cur.flip?`${cur.typed.trim()?`<div class="typed"><span class="small muted">Deine Antwort</span><p>${esc(cur.typed)}</p></div>`:""}<div class="back">${cardBack(c)}</div>${cardInfoHTML(c.id)}${cardQuelle(c)}${isIntro(c)&&lessonFor(c)?`<button class="more" id="cmore">Mehr dazu in der Lektion</button>`:""}`:""}</div></div>
    ${cur.flip&&isIntro(c)?`<div class="grade one"><button class="btn" id="yes">Weiter<span class="arr"> →</span></button></div>`:cur.flip?`<div class="grade"><button class="btn ghost" id="mid"><span class="arr">← </span>Nicht sicher</button><button class="btn" id="yes">Sicher<span class="arr"> →</span></button></div>`
      :`${cur.tyOpen||cur.typed?`<textarea id="cty" class="cty" rows="1" placeholder="Deine Antwort …" aria-label="Antwort tippen">${esc(cur.typed)}</textarea>`:""}
      <div class="row fliprow"><button class="btn" id="flip" style="flex:1">Antwort zeigen</button></div>`}`;
  bindCrumb(()=>deckBack(n));
  if($("#tyO")) $("#tyO").onclick=()=>{ cur.tyOpen=true; renderCards(); $("#cty").focus(); };
  const ta=$("#cty"); if(ta){ const fit=()=>{ ta.style.height="auto"; ta.style.height=ta.scrollHeight+"px"; }; fit(); ta.oninput=()=>{ cur.typed=ta.value; fit(); }; }
  if($("#flip")) $("#flip").onclick=()=>{ cur.flip=true; renderCards(); };
  if($("#cmore")) $("#cmore").onclick=e=>{ e.stopPropagation(); const r=lessonFor(c); if(r) showLessonSheet(r); };
  const cd=$("#theCard"); let moved=false; cur.drag=null;
  cd.onclick=e=>{ if(e.target.closest("a")||moved) return; cur.flip=!cur.flip; renderCards(); };
  cd.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); cd.click(); } };
  /* Wischen wie bei Dating-Apps, erst nach dem Aufdecken: rechts sicher, links nicht sicher.
     Die Karte folgt dem Finger, eine leichte Tönung zeigt die Richtung an. */
  /* Zugedeckt: Wischen bewertet noch nicht. Die Karte schüttelt kurz den Kopf (rot), auf Android vibriert es dazu. */
  if(!cur.flip){ let fx=null,fy=0,shook=false;
    cd.onpointerdown=e=>{ fx=e.clientX; fy=e.clientY; shook=false; };
    cd.onpointermove=e=>{ if(fx===null||shook) return; const d=e.clientX-fx; if(Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-fy)){ shook=true; buzz(); } };
    cd.onpointerup=cd.onpointercancel=()=>{ if(shook) window.__noClick=Date.now(); fx=null; };
  }
  if(cur.flip){ const tint=cd.querySelector(".tint");
    let x0=null, y0=0, dx=0, raf=0, w=360, dir=0, hist=[], done=false;
    /* Pro Bild nur transform und opacity ändern (läuft auf dem Grafikchip). Die Tönung erreicht schon bei einem Fünftel
       der Kartenbreite volle Stärke. */
    const paint=()=>{ raf=0; const k=Math.min(1,Math.abs(dx)/(w*.2)), d=dx>0?1:-1;
      if(d!==dir){ dir=d; tint.className="tint "+(d>0?"ok":"no"); }
      cd.style.transform=`translate3d(${dx}px,0,0) rotate(${dx/40}deg)`; tint.style.opacity=isIntro(c)?0:k; };
    const track=x=>{ const t=performance.now(); hist.push([t,x]); while(hist.length>2&&t-hist[0][0]>90) hist.shift(); };
    const speed=()=>{ if(hist.length<2) return 0; const [t1,x1]=hist[0],[t2,x2]=hist[hist.length-1]; return t2>t1?(x2-x1)/(t2-t1):0; };  /* px pro ms */
    const begin=()=>{ dx=0; hist=[]; w=cd.offsetWidth||360; cd.style.transition="none"; tint.style.transition="none"; cd.classList.add("drag"); };
    const release=()=>{ if(raf){ cancelAnimationFrame(raf); raf=0; paint(); }
      const v=speed(), lim=Math.min(90,w*.22);
      /* Ausgelöst wird durch Weite oder durch einen schnellen Schwung in dieselbe Richtung */
      const go=Math.abs(dx)>lim || (Math.abs(v)>.45 && Math.abs(dx)>24 && Math.sign(v)===Math.sign(dx));
      if(go&&!done){ done=true; const sgn=Math.sign(dx)||Math.sign(v), out=sgn*(window.innerWidth*.6+w);
        const ms=Math.round(Math.max(160,Math.min(320,Math.abs(out-dx)/Math.max(1.4,Math.abs(v)))));
        tint.style.opacity=isIntro(c)?0:1; cd.style.transition=`transform ${ms}ms cubic-bezier(.25,.8,.35,1), opacity ${ms}ms linear`;
        cd.style.transform=`translate3d(${out}px,0,0) rotate(${sgn*16}deg)`; cd.style.opacity="0";
        let fired=false; const fin=()=>{ if(fired) return; fired=true; cur.enter=true; grade(sgn>0?2:1); };
        cd.addEventListener("transitionend",fin,{once:true}); setTimeout(fin,ms+40); }
      else { cd.classList.remove("drag"); cd.style.transition="transform .42s cubic-bezier(.2,1.5,.4,1)"; tint.style.transition="opacity .2s"; cd.style.transform=""; tint.style.opacity="0"; setTimeout(()=>{ moved=false; },0); } };
    /* Wischen auch außerhalb der Karte (iPad: Daumen rechts neben der Karte): cur.drag nimmt die Bewegung an */
    cur.drag={start:begin, move:d=>{ dx=d; track(d); if(!raf) raf=requestAnimationFrame(paint); }, end:()=>{ moved=true; release(); }};
    cd.onpointerdown=e=>{ if(e.target.closest("a")||done) return; x0=e.clientX; y0=e.clientY; dx=0; moved=false; };
    cd.onpointermove=e=>{ if(x0===null) return; const d=e.clientX-x0;
      if(!moved){ if(Math.abs(d)>6&&Math.abs(d)>Math.abs(e.clientY-y0)){ moved=true; x0+=d>0?6:-6; try{cd.setPointerCapture(e.pointerId);}catch(x){} begin(); } else return; }
      e.preventDefault(); dx=e.clientX-x0; track(dx); if(!raf) raf=requestAnimationFrame(paint); };
    cd.onpointerup=cd.onpointercancel=()=>{ if(x0===null) return; x0=null; if(!moved) return; release(); };
  }
  /* Bewertung: 2 sicher (nächstes Fach), 1 nicht sicher (ein Fach zurück, morgen wieder, in dieser Runde noch einmal) */
  function grade(lv){ state.box=state.box||{}; state.due=state.due||{}; state.lapses=state.lapses||{};
    const b0=cardBox(c.id), old=state.due[c.id]||0;
    cur.hist.push({ci:cur.ci, id:c.id, box:state.box[c.id], due:state.due[c.id], lapse:state.lapses[c.id], right:cur.right, unsure:cur.unsure, len:D.length, rq:Object.assign({},cur.requeued), idn:Object.assign({},cur.introDone), typed:cur.typed});
    if(isIntro(c)){ cur.introDone[c.id]=true; D.push(c); logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); return; }
    const b1= lv===2? Math.min(5,Math.max(b0,1)+1) : Math.max(1,b0-1);
    const nd= lv===2? dayStart()+spaceDays(b0===5?35:INTERVAL[b1])*864e5 : dayStart()+864e5;
    if(!cur.free){ state.box[c.id]=b1; state.due[c.id]=nd; }
    else if(lv<2){ state.box[c.id]=Math.min(b0||1,b1); state.due[c.id]=Math.min(old||nd,nd); }
    if(lv===2) cur.right++;
    else { cur.unsure=(cur.unsure||0)+1; state.lapses[c.id]=(state.lapses[c.id]||0)+1; if(canRequeue(c.id)){ cur.requeued[c.id]=(cur.requeued[c.id]||0)+1; D.push(c); } }
    logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); }
  if($("#yes")) $("#yes").onclick=()=>{ cur.enter=true; grade(2); };
  if($("#mid")) $("#mid").onclick=()=>{ cur.enter=true; grade(1); };
  /* Eine Karte zurück: letzte Bewertung rückgängig machen */
  if($("#cprev")) $("#cprev").onclick=()=>{ const h=cur.hist.pop(); if(!h) return;
    const put=(o,k,v)=>{ if(v===undefined) delete o[k]; else o[k]=v; };
    put(state.box,h.id,h.box); put(state.due,h.id,h.due); put(state.lapses,h.id,h.lapse);
    cur.right=h.right; cur.unsure=h.unsure; D.length=h.len; cur.requeued=h.rq; cur.introDone=h.idn||{}; cur.ci=h.ci; cur.flip=true; cur.typed=h.typed; save(); renderCards(); };
}

/* ================= Grafiken ================= */
let gStrokes={};
function openGraph(n,i){ cur.ch=n; cur.gi=i; cur.gshow=false; cur.gchecks={}; cur.gprev=(state.graphs||{})[GRAPHS[n][i].id]; go("graph"); }
function renderGraph(){
  const n=cur.ch, G=GRAPHS[n], g=G[cur.gi], st=cur.gprev;
  gStrokes[g.id]=gStrokes[g.id]||[];
  $("#app").innerHTML=`${backTo("Kapitel "+n)}
    <p class="eyebrow">Kapitel ${n} · Grafik ${cur.gi+1} von ${G.length}${g.klausur?" · "+g.klausur:""}</p>
    <h1>${g.t}</h1>
    <div class="block"><p style="margin:0"><b>${g.task}</b></p></div>
    <div class="gbox" id="gbox">
      <svg viewBox="0 0 400 300" aria-hidden="true">${GFX[g.id].base()}</svg>
      <canvas id="gc" aria-label="Zeichenfläche"></canvas>
      <svg class="solsvg" viewBox="0 0 400 300" ${cur.gshow?"":"hidden"}>${GFX[g.id].sol()}</svg>
    </div>
    <div class="row" style="margin:10px 0 14px"><button class="btn ghost small" id="gu">Zurück</button><button class="btn ghost small" id="gx">Leeren</button>
      <button class="btn small" id="gs" style="margin-left:auto">${cur.gshow?"Musterlösung ausblenden":"Musterlösung darüberlegen"}</button></div>
    ${cur.gshow?`<div class="block"><h3>Hast du das drin?</h3>${g.check.map((c,j)=>`<label class="check"><input type="checkbox" id="k${j}" ${cur.gchecks[j]?"checked":""}><span>${c}</span></label>`).join("")}
      <div class="row" style="margin-top:8px"><button class="btn" id="gsave">Ergebnis speichern</button>${st?`<span class="small muted">Zuletzt: ${st.p} von ${st.max}</span>`:""}</div></div>`
      :`<p class="hint">Mit dem Stift einzeichnen, die Lösung erscheint in Blau.</p>`}
    <div class="lnav">${cur.gi>0?`<button class="btn ghost" id="gp">← Vorherige</button>`:"<span></span>"}${cur.gi<G.length-1?`<button class="btn ghost" id="gn">Nächste →</button>`:""}</div>`;
  bindCrumb(()=>go("chapter"));
  const s=drawSurface($("#gc"),gStrokes[g.id]);
  $("#gu").onclick=()=>s.undo(); $("#gx").onclick=()=>s.clear();
  $("#gs").onclick=()=>{ cur.gshow=!cur.gshow; renderGraph(); };
  document.querySelectorAll(".check input").forEach(c=>c.onchange=()=>{ cur.gchecks[+c.id.slice(1)]=c.checked; });
  if($("#gsave")) $("#gsave").onclick=()=>{ const p=g.check.filter((_,j)=>cur.gchecks[j]).length; state.graphs=state.graphs||{}; state.graphs[g.id]={p,max:g.check.length,t:Date.now()}; logDay(); save(); toast(`Gespeichert: ${p} von ${g.check.length}`); if(sess){ sessNext(true); return; } renderGraph(); };
  if($("#gp")) $("#gp").onclick=()=>openGraph(n,cur.gi-1);
  if($("#gn")) $("#gn").onclick=()=>openGraph(n,cur.gi+1);
}

/* ================= Essay ================= */
function openEssay(n,i){ cur.ch=n; cur.ei=i; cur.eph="schreiben"; cur.echecks={}; cur.eprev=(state.essays||{})[ESSAYS[n][i].id]; go("essay"); }
function renderEssay(){
  const n=cur.ch, E=ESSAYS[n], e=E[cur.ei], st=cur.eprev;
  state.drafts=state.drafts||{}; const txt=state.drafts[e.id]||"";
  const per=Math.round(e.pts/e.k.length*10)/10;
  const pts=()=>Math.round(e.k.filter((_,j)=>cur.echecks[j]).length*per), R=ckRun(e,txt), an=R.n>=8;
  $("#app").innerHTML=`${backTo("Kapitel "+n)}
    <p class="eyebrow">Kapitel ${n} · Essay ${cur.ei+1} von ${E.length} · ${e.pts} Punkte${e.klausur?" · "+e.klausur:""}</p>
    <div class="block"><p style="margin:0"><b>${e.q}</b></p><p class="small muted" style="margin:8px 0 0">In der Klausur hast du dafür etwa 20 bis 25 Minuten. Gliedere: These klären, Perspektiven darstellen, abwägen, Fazit.</p></div>
    <div class="essay">${cur.eph==="schreiben"?`
      <label class="small muted" for="et">Deine Antwort (Tastatur oder Stift mit Handschrift-Eingabe)</label>
      <textarea id="et" style="margin-top:6px">${esc(txt)}</textarea>
      <div class="row" style="margin-top:10px"><button class="btn" id="eDone">Fertig, Erwartungshorizont zeigen</button>${st?`<span class="small muted">Zuletzt: ${st.p} von ${e.pts} P.</span>`:""}</div>`:`
      ${ckHead(R,0,true)}
      <div class="block"><h3>Erwartungshorizont</h3><p class="small muted">Hake ab, was in deinem Text klar vorkommt. Jeder Punkt zählt etwa ${String(per).replace(".",",")} P.</p>
        ${e.k.map((k,j)=>`<label class="check"><input type="checkbox" id="q${j}" ${cur.echecks[j]?"checked":""}><span>${k}${an?ckNote(R.it[j]):""}</span></label>`).join("")}
        <p class="pts" id="ep">${pts()} von ${e.pts} Punkten</p>${st?`<p class="small muted" style="margin-top:-6px">Zuletzt: ${st.p} von ${st.max} P.</p>`:""}
        <div class="row"><button class="btn" id="eSave">Ergebnis speichern</button><button class="btn ghost" id="eCl">Für Claude kopieren</button><button class="btn ghost" id="eEdit">Text überarbeiten</button></div>
        <div id="eCopy"></div></div>
      <div class="block"><h3>Deine Antwort</h3><p style="white-space:pre-wrap">${esc(txt)||'<span class="muted">Kein Text geschrieben.</span>'}</p></div>
      <div class="block lesson"><h3>Musterlösung</h3>${e.m.split("\n\n").map(p=>`<p>${p}</p>`).join("")}</div>`}
    </div>
    <div class="lnav">${cur.ei>0?`<button class="btn ghost" id="ep2">← Vorheriger</button>`:"<span></span>"}${cur.ei<E.length-1?`<button class="btn ghost" id="en">Nächster →</button>`:""}</div>`;
  bindCrumb(()=>go("chapter"));
  const ta=$("#et"); if(ta){ let tm=null; ta.oninput=()=>{ state.drafts[e.id]=ta.value; clearTimeout(tm); tm=setTimeout(()=>save(),800); }; }
  if($("#eDone")) $("#eDone").onclick=()=>{ if(ta) state.drafts[e.id]=ta.value; save(); cur.eph="bewerten"; cur.echecks=Object.assign({},cur.echecks,ckPre(e,state.drafts[e.id]||"")); renderEssay(); window.scrollTo(0,0); };
  document.querySelectorAll(".check input").forEach(c=>c.onchange=()=>{ cur.echecks[+c.id.slice(1)]=c.checked; $("#ep").textContent=`${pts()} von ${e.pts} Punkten`; });
  if($("#eSave")) $("#eSave").onclick=()=>{ state.essays=state.essays||{}; state.essays[e.id]={p:pts(),max:e.pts,t:Date.now()}; logDay(); save(); toast(`Gespeichert: ${pts()} von ${e.pts} Punkten`); };
  if($("#eEdit")) $("#eEdit").onclick=()=>{ cur.eph="schreiben"; renderEssay(); };
  if($("#eCl")) $("#eCl").onclick=async()=>{
    const prompt=`Bewerte bitte meinen Übungsessay für die Klausur „Einführung in die Makroökonomik“ (UDE, Lehramt). Beziehe dich auf die Vorlesungsinhalte (Folien van Treeck).\n\nAufgabe (${e.pts} Punkte):\n${e.q}\n\nErwartungshorizont:\n${e.k.map(k=>"- "+k).join("\n")}\n\nMein Essay:\n${txt}\n\nGib mir: Punktzahl mit Begründung je Kriterium, was fehlt oder ungenau ist, und zwei konkrete Formulierungen, mit denen ich den Text verbessern kann.`;
    try{ await navigator.clipboard.writeText(prompt); toast("Kopiert. In den Claude-Chat einfügen."); }
    catch(x){ $("#eCopy").innerHTML=`<textarea style="width:100%;min-height:8rem;margin-top:8px" readonly>${esc(prompt)}</textarea>`; const t=$("#eCopy textarea"); t.focus(); t.select(); toast("Text markiert, jetzt kopieren"); }
  };
  if($("#ep2")) $("#ep2").onclick=()=>openEssay(n,cur.ei-1);
  if($("#en")) $("#en").onclick=()=>openEssay(n,cur.ei+1);
}

/* ================= Üben (kapitelübergreifend) ================= */
function renderPractice(){
  const ready=[...kapSet()];
  $("#app").innerHTML=`<p class="eyebrow">Wiederholen</p><h1>Üben</h1>
    <p class="muted">${ready.length>1?`Gemischt aus den Kapiteln, die du begonnen hast (${ready.join(", ")}).`:"Weitere Kapitel kommen dazu, sobald du sie beginnst."}</p>
    <div class="block"><div class="modes">
      <button class="mode" id="pK"><span class="t">Fällige Karten</span><span class="n">${dueCards(0).length} fällig</span><span class="d">Alles, was heute dran ist.</span></button>
      <button class="mode" id="pR"><span class="t">Verständnisfragen</span><span class="n">${qDue().length} fällig</span><span class="d">Fragen aus den Lektionen.</span></button>
      <button class="mode" id="pW"><span class="t">Wer sagt das?</span><span class="d">Aussage lesen, Denkschule erkennen.</span></button>
      <button class="mode" id="pS"><span class="t">Symbole und Formeln</span><span class="n">${dueCards("sym").length+dueCards("symr").length} fällig</span><span class="d">Y, Π, G, X − M, mit Lexikon.</span></button>
      <button class="mode" id="pC"><span class="t">Rechnen gemischt</span><span class="d">Vor allem, was dir schwerfällt.</span></button>
      <button class="mode" id="pL"><span class="t">Alle Rechenaufgaben</span><span class="d">Einzelne Typen gezielt üben.</span></button>
      <button class="mode" id="pKz"><span class="t">Kurzfragen schreiben</span><span class="n">${Object.keys(state.kurz||{}).length}/${KURZ.length}</span><span class="d">Kurz antworten wie in Teil I.</span></button>
      <button class="mode" id="pD"><span class="t">Alles aufschreiben</span><span class="n">${Object.keys(state.dump||{}).length}/${CHAPTERS.length}</span><span class="d">5 Minuten aus dem Gedächtnis, dann abgleichen.</span></button>
      <button class="mode" id="pX"><span class="t">Probeklausur</span><span class="n">${state.examRun?"läuft":(state.exams||[]).length+"×"}</span><span class="d">Alle drei Teile mit Timer.</span></button>
    </div></div>`;
  $("#pK").onclick=()=>openCards(0);
  $("#pS").onclick=()=>go("sym");
  $("#pR").onclick=()=>openRecall();
  $("#pW").onclick=()=>whoReady().length?openWho(8):toast("Lies zuerst Kapitel 3 zu Ende. Dort lernst du die Denkschulen kennen.");
  $("#pC").onclick=()=>startTask(recommend(),true);
  $("#pL").onclick=()=>{ cur.calcCh=0; go("calc"); };
  $("#pKz").onclick=openKurz;
  $("#pX").onclick=openExam;
  $("#pD").onclick=()=>openDump(0);
}
function calcTypes(n){ return n? (CALC[n]||[]) : [...new Set(Object.values(CALC).flat())]; }
function recommend(){
  const Sk=kapSet(true), R0=[...new Set(CHAPTERS.filter(c=>Sk.has(c.n)).flatMap(c=>calcTypes(c.n)))], T=R0.length?R0:calcTypes(0), started=T.filter(t=>state.hist[t]&&state.hist[t].n);
  const fresh=T.find(t=>!started.includes(t)), weak=started.filter(t=>acc(t)<.7).sort((a,b)=>acc(a)-acc(b))[0];
  return weak||fresh||T[Math.floor(Math.random()*T.length)];
}
function renderCalc(){
  const n=cur.calcCh||0, T=calcTypes(n);
  $("#app").innerHTML=`${backTo(n?"Kapitel "+n:"Üben")}
    <p class="eyebrow">Teil II${n?" · Kapitel "+n:""}</p><h1>Rechnen</h1>
    <p class="muted">Jede Aufgabe läuft in drei Stufen: vorgerechnet, Schritt für Schritt geführt, dann frei wie in der Klausur. Nach zwei fehlerfreien Durchgängen steigst du auf.</p>
    <button class="btn" id="mix" style="width:100%;margin:4px 0 14px">Gemischt üben</button>
    <div class="block"><div class="tlist">${T.map(t=>{ const h=state.hist[t], a=acc(t), l=lvlOf(t);
      return `<button class="titem" data-t="${t}"><span class="t">${TYPES[t].name}</span><span class="chip l${l}">${LVL[l]}</span>
        <span class="d">${TYPES[t].desc}${h&&h.n?` · ${h.n}× gerechnet, ${Math.round(a*100)} % richtig`:""}</span>
        ${h&&h.n?`<span class="bar"><i style="width:${Math.round(a*100)}%"></i></span>`:""}</button>`;}).join("")}</div></div>`;
  bindCrumb(()=>{ if(n){ cur.ch=n; go("chapter"); } else go("practice"); });
  document.querySelectorAll(".titem").forEach(b=>b.onclick=()=>startTask(b.dataset.t,false));
  $("#mix").onclick=()=>startTask(recommend(),true);
}

/* ================= Statistik ================= */
let statsArmed=false;
function renderStats(){
  const days=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); return [d,state.days[k]||0]; });
  const mx=Math.max(1,...days.map(x=>x[1])), wd=["So","Mo","Di","Mi","Do","Fr","Sa"];
  const ready=CHAPTERS.filter(c=>LESSONS[c.n]);
  $("#app").innerHTML=`<h1>Statistik</h1>
    <div class="block"><h2>Letzte 7 Tage</h2>
      <p class="small muted" style="margin:0">Aktionen pro Tag: jede beantwortete Karte, Frage oder Rechenaufgabe zählt.</p>
      <div class="week7">${days.map(([d,n],i)=>`<div class="d${i===6?" today":""}" title="${n===1?"1 Aktion":n+" Aktionen"}">
        <div class="bw"><i style="height:${n?Math.max(4,Math.round(n/mx*100)):0}%"></i></div>
        <span class="wd">${wd[d.getDay()]}</span><span class="dt">${d.getDate()}.${d.getMonth()+1}.</span>
        <span class="n">${n||"–"}</span><span class="u">${n?(n===1?"Aktion":"Aktionen"):""}</span></div>`).join("")}</div>${motivLine()}</div>
    ${leistBlock()}
    ${todoBlock()}
    ${examPlanBlock()}
    ${weakBlock()}
    <div class="block"><h2>Nach Kapitel</h2>${ready.map(c=>{ const p=chapterProgress(c.n);
      return `<div class="srow ch"><span>${c.title}</span><span class="small muted">${[["Theorie",p.l,1],["Karten",p.k,(CARDS[c.n]||[]).length],["Rechnen",p.c,(CALC[c.n]||[]).length]].filter(x=>x[2]).map(x=>x[0]+" "+Math.round(x[1]*100)).join(" · ")}</span><span class="pts">${p.total} %</span></div>`;}).join("")}</div>
    <div class="block"><h2>Rechenaufgaben</h2>${calcTypes(0).map(t=>{ const h=state.hist[t]; return `<div class="srow"><span>${TYPES[t].short}</span><span class="chip l${lvlOf(t)}">${LVL[lvlOf(t)]}</span><span>${h&&h.n?`${h.r}/${h.n}`:"–"}</span></div>`;}).join("")}</div>
    ${bridgeBlock()}
    ${syncBox()}
    <div class="block"><h3>Fortschritt zurücksetzen</h3><p class="small muted">Löscht deinen gesamten Lernstand, auch auf den verbundenen Geräten.</p>
      <button class="btn warn" id="rst">${statsArmed?"Wirklich zurücksetzen":"Zurücksetzen"}</button></div>`;
  bindSync(); bindExamPlan(); bindWeak(); bindTodo();
  $("#rst").onclick=()=>{ if(!statsArmed){ statsArmed=true; renderStats(); return; } state={resetAt:Date.now()}; norm(); save(); flushPush(); statsArmed=false; toast("Zurückgesetzt"); renderStats(); };
}

/* Tastatur (iPad mit Tastatur): Leertaste, Enter oder eine Pfeiltaste dreht die Karte, danach → sicher, ← nicht sicher, Z eine Karte zurück */
document.addEventListener("keydown",e=>{
  if(view!=="cards"||document.querySelector(".lsheet")||e.metaKey||e.ctrlKey||e.altKey||(e.target.closest&&e.target.closest("textarea,input,select"))) return;
  const c=$("#theCard"); if(!c||(document.activeElement===c&&(e.key===" "||e.key==="Enter"))) return;
  const k=e.key, hit=id=>{ const b=$(id); if(b){ e.preventDefault(); b.click(); } return !!b; };
  /* Pfeiltasten (01.01.2027): Auf der zugedeckten Karte dreht jede Pfeiltaste um, erst danach bewertet → sicher, ← nicht sicher.
     Gedrückt halten zählt nur einmal, sonst würde die Karte umgedreht und gleich bewertet. */
  const pf=/^Arrow/.test(k); if(pf&&e.repeat){ e.preventDefault(); return; }
  if(k===" "||k==="Enter"||(pf&&!cur.flip)){ e.preventDefault(); c.click(); }
  else if(k==="ArrowRight") hit("#yes"); else if(k==="ArrowLeft") hit("#mid")||hit("#yes"); else if(k==="z"||k==="Z") hit("#cprev");
});

/* Tippen und Wischen getrennt (Muster 17.11.): Auf dem Touch-Bildschirm dreht ein Tippen irgendwo außerhalb der Karte
   die Karte um, hin und zurück, genau wie ein Tipp auf die Karte. Waagerechtes Wischen bewertet nur
   die aufgedeckte Karte, auf oder neben ihr: rechts sicher, links nicht sicher. Zugedeckt bewirkt Wischen nichts. */
/* Kurzes Kopfschütteln der Karte: Hinweis, dass sie noch zugedeckt ist */
function buzz(){ const cd=$("#theCard"); if(!cd||cd.classList.contains("buzz")) return;
  cd.classList.add("buzz"); try{ navigator.vibrate&&navigator.vibrate([18,40,18]); }catch(x){}
  setTimeout(()=>cd.classList.remove("buzz"),420); }
(function(){ let x0=null,y0=0,t0=0,on=false,id=null,shook=false;
  const ok=e=>view==="cards"&&!document.querySelector(".lsheet")&&e.pointerType!=="mouse"&&$("#theCard")&&!e.target.closest("#theCard,textarea,input,a,button,#sessbar,#focusbar,nav");
  document.addEventListener("pointerdown",e=>{ if(!ok(e)) return; x0=e.clientX; y0=e.clientY; t0=performance.now(); on=false; shook=false; id=e.pointerId; },{passive:true});
  document.addEventListener("pointermove",e=>{ if(x0===null||e.pointerId!==id) return;
    if(!cur.flip){ const d=e.clientX-x0; if(!shook&&Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ shook=true; buzz(); } return; }
    const d=e.clientX-x0;
    if(!on){ if(Math.abs(d)>12&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ on=true; x0+=d>0?12:-12; if(cur.drag) cur.drag.start(); } else return; }
    if(cur.drag) cur.drag.move(e.clientX-x0); },{passive:true});
  const up=e=>{ if(x0===null) return; if(shook){ x0=null; shook=false; window.__noClick=Date.now(); return; } const was=on, far=Math.hypot(e.clientX-x0,e.clientY-y0), quick=performance.now()-t0<500; x0=null; on=false;
    if(was){ window.__noClick=Date.now(); if(cur.drag) cur.drag.end(); return; }
    if(e.type==="pointerup"&&far<10&&quick){ window.__noClick=Date.now(); cur.flip=!cur.flip; renderCards(); } };
  document.addEventListener("pointerup",up); document.addEventListener("pointercancel",up);
  /* Nach einem Wisch oder Tipp kein zusätzlicher Klick auf etwas darunter */
  document.addEventListener("click",e=>{ if(window.__noClick&&Date.now()-window.__noClick<400){ e.stopPropagation(); e.preventDefault(); } },true);
})();

/* ================= Ebene Zeilen (31.12.) =================
   Nach jedem Zeichnen, vor dem Anzeigen: Abkürzungen kleben an ihrer Zahl (nbx), und Listen, in denen ein Begriff nicht ganz in
   seine Spalte passt, stellen den Begriff über die Erklärung (.stapel), statt das Wort zu trennen. */
function ebnen(root){ const gross=document.documentElement.classList.contains("gross");
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){ const v=n.nodeValue; if(v.length>3&&/[\d.\u00ad-]/.test(v)&&!n.parentElement.closest("textarea,script")){ const z=nbx(gross?v:v.replace(/\u00ad/g,"")); if(z!==v) n.nodeValue=z; } }
  if(gross) return;
  const zu=e=>e&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+1;
  root.querySelectorAll(".dlist,.klist,.paar,.mrows>div").forEach(l=>{ if(l.classList.contains("stapel")) return;
    const T=l.matches(".mrows>div")?[l.firstElementChild]:l.matches(".paar")?[...l.querySelectorAll("b,span")]:[...l.children].filter(e=>e.tagName==="B");
    if(T.some(zu)||l.matches(".mrows>div")&&[...l.children].some(zu)) (l.matches(".mrows>div")?[...l.parentElement.children]:[l]).forEach(e=>e.classList.add("stapel")); });
  /* Tabellen: erst freie Spaltenbreite, dann bei zwei Spalten untereinander, erst zuletzt trennen */
  root.querySelectorAll("table.kvq").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>[...t.querySelectorAll("td,th")].some(zu)||zu(t.parentElement);
    if(!C()) return; t.classList.add("frei"); if(!C()) return; t.classList.remove("frei");
    if([...t.rows].every(r=>r.cells.length<=2)&&!t.querySelector("th")) t.classList.add("stapel"); if(C()) t.classList.add("brich"); });
  /* Gegenüberstellung breiter als ihr Platz: erst enger setzen, dann je Zeile untereinander */
  root.querySelectorAll("table.cmp").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>t.offsetWidth>t.parentElement.clientWidth+1||zu(t.parentElement)||[...t.querySelectorAll("td,th")].some(zu);
    if(!C()) return; t.classList.add("eng"); if(!C()) return; t.classList.remove("eng","tight"); t.classList.add("gestapelt"); });
  root.querySelectorAll("h1,h2,h3").forEach(e=>{ if(zu(e)) e.classList.add("schmal"); });
  root.querySelectorAll("h1,h2,h3,.front,.dlist>*,.klist>*,.mrows span,p,li").forEach(e=>{ if(zu(e)) e.classList.add("brich"); }); }
new MutationObserver(M=>{ if(M.some(m=>m.addedNodes.length)) document.querySelectorAll("#app,.sheet").forEach(ebnen); }).observe(document.body,{childList:true,subtree:true});
document.addEventListener("toggle",e=>{ if(e.target.open) ebnen(e.target); },true);
