/* ================= Tägliche Einheit „Heute“ =================
   Höchstens vier Schritte (übernommen aus BiWi II, 03.12.): 1 Karten (fällige und neue zusammen), 2 Fragen
   (Verständnisfragen und „Wer sagt das?“ gemischt, beide als Auswahlkarten), 3 abwechselnd eine Aufgabe im Klausurformat,
   4 Neu lernen, wenn eine Lektion ansteht. Schritt 3 folgt der Altklausur 2024: Rechnen (Teil II, 17 Punkte) jeden zweiten Tag,
   dazwischen reihum Alles aufschreiben (Training für den Essay, 24 Punkte), eine Kurzfrage (Teil I, 12 Punkte) und eine Grafik
   (Teil II e, 7 Punkte). Am Plantag (21, 14, 7 Tage vorher) ist die Probeklausur der Schritt, dazu nur die fälligen Karten.
   Gemischtes Üben (Interleaving) und Abstände (Spacing) ohne eigene Planung. */
let sess=null;
const dayIndex=()=>Math.floor(dayStart()/864e5);
/* Roter Faden (28.12., aus BiWi II): Neue Karten kommen nur aus begonnenen Kapiteln (kapSet in views.js), nie still aus dem nächsten.
   Ist ein Kapitel durch, beginnt das nächste mit Schritt „Kapitel x beginnt“, danach kommen dessen Karten. */
function freshChapter(){ const S=kapSet(), c=CHAPTERS.find(ch=>S.has(ch.n)&&freshCards(ch.n).length); return c?c.n:0; }
const examDaysLeft=()=>{ const T=examDateTs(); return T?Math.ceil((T-dayStart())/864e5):null; };
/* Tempo bis zur Klausur: Ungesehenes auf die Tage verteilen, die letzten 10 Tage bleiben für Wiederholung */
const paceN=(offen,min,max)=>{ const d=examDaysLeft(); return Math.min(max,Math.max(min,d==null||d<0?min:Math.ceil(offen/Math.max(1,d-10)))); };
/* Nächste Lektion der Reihe nach; ein neues Kapitel erst, wenn alle Karten der begonnenen gesehen sind (oder heute dran sind) */
function nextLesson(nFresh){ const S=kapSet();
  for(const [p,ch] of CHAPTERS.entries()){ const L=LESSONS[ch.n]; if(!L) continue; const i=L.findIndex(x=>!lessonState(x.id)); if(i<0) continue;
    const neu=!S.has(ch.n)||!L.some(x=>lessonState(x.id));
    if(neu&&CHAPTERS.slice(0,p).filter(c=>S.has(c.n)).reduce((a,c)=>a+(CARDS[c.n]||[]).filter(x=>!isSeen(x.id)).length,0)>nFresh) return null;
    return {n:ch.n, i, neu, t:L[i].t, left:L.length-i}; }
  return null; }
function graphForToday(){
  const ready=CHAPTERS.filter(ch=>(LESSONS[ch.n]||[]).length&&(LESSONS[ch.n]||[]).every(x=>lessonState(x.id))&&(GRAPHS[ch.n]||[]).length);
  const all=ready.flatMap(ch=>GRAPHS[ch.n].map((g,i)=>({n:ch.n,i,g,t:((state.graphs||{})[g.id]||{}).t||0})));
  return all.sort((a,b)=>a.t-b.t)[0]||null;
}
/* Plantag: Ein Termin aus dem Probeklausur-Plan ist heute oder höchstens drei Tage überfällig und noch nicht geschrieben.
   Danach gilt er als verpasst, damit nicht jede Einheit zur Probeklausur wird. */
function probeDue(){ const now=Date.now(); return examPlan().find(x=>!x.done&&x.when!=null&&x.when-now<=864e5&&now-x.when<=3*864e5)||null; }
function planToday(){
  const S=[], due=dueCards(0).slice(0,20), pr=probeDue();
  if(pr){ S.push({k:"exam", t:"Probeklausur", d:`laut Plan (${pr.lab}): alle drei Teile, 60 Minuten wie in der Klausur`, min:60});
    if(due.length) S.push({k:"cards", deck:due, t:"Karten", d:`${due.length} fällig`, min:Math.max(2,Math.round(due.length*.4))});
    return S; }
  const offen=CHAPTERS.reduce((a,c)=>a+(CARDS[c.n]||[]).filter(x=>!isSeen(x.id)).length,0), n=freshChapter(), fresh=n?freshCards(n).slice(0,paceN(offen,5,12)):[];
  due.sort((a,b)=>cardChapter(a.id)-cardChapter(b.id));   /* Wiederholung nach Kapiteln geordnet, danach Neues */
  if(due.length||fresh.length) S.push({k:"cards", deck:due.concat(fresh), t:"Karten", d:[due.length?`${due.length} fällig`:"",fresh.length?`${fresh.length} neu aus Kapitel ${n}`:""].filter(Boolean).join(", "), min:Math.max(2,Math.round((due.length+fresh.length)*.4))});
  const mx=mixPlan(); if(mx.length) S.push({k:"mix", list:mx, t:"Fragen", d:`${mx.length} Fragen gemischt: Verständnis und Wer sagt das?`, min:Math.max(3,Math.round(mx.length*.6))});
  const rot=["calc","dump","calc","kurz","calc","graph"][dayIndex()%6], gr=graphForToday(), dp=pickDump();
  const Sk=kapSet(true), hatR=CHAPTERS.some(c=>Sk.has(c.n)&&(CALC[c.n]||[]).length), hatK=KURZ.some(x=>Sk.has(KURZ_CH[x.id]));   /* erst nach der Theorie */
  if(rot==="calc"&&hatR) S.push({k:"calc", t:"Rechenaufgabe", d:"wie Teil II, bevorzugt was dir schwerfällt", min:5});
  else if(rot==="dump"&&dp) S.push({k:"dump", n:dp.n, t:"Alles aufschreiben", d:`${dumpMin(dp.n)} Minuten aus dem Gedächtnis: Kapitel ${dp.n}`, min:dumpMin(dp.n)+3});
  else if(rot==="graph"&&gr) S.push({k:"graph", n:gr.n, i:gr.i, t:"Grafik zeichnen", d:gr.g.t, min:4});
  else if(hatK) S.push({k:"kurz", t:"Kurzfrage", d:"wie Teil I der Klausur", min:4});
  const nl=nextLesson(fresh.length); if(nl){ const L0=CHAPTERS.reduce((a,c)=>a+(LESSONS[c.n]||[]).filter(x=>!lessonState(x.id)).length,0), z=Math.min(nl.left,paceN(L0,1,3));
    S.push({k:"lesson", t:nl.neu?`Kapitel ${nl.n} beginnt`:"Neu lernen", d:`${nl.neu?"":`Kapitel ${nl.n} · `}${nl.t}${z>1?` · am besten ${z} Lektionen`:""}`, min:5*z, go:()=>openLesson(nl.n,nl.i)}); }
  return S;
}
/* Fragenmix: fällige Verständnisfragen und „Wer sagt das?“, verzahnt (Interleaving) */
function mixPlan(){
  const q=qDue().slice(0,5).sort((a,b)=>a.n-b.n).map(x=>({t:"q",q:x})), w=whoPick(3).map(x=>({t:"w",x,o:whoOptions(x)}));
  const out=[], parts=[q,w]; while(parts.some(p=>p.length)) for(const p of parts) if(p.length) out.push(p.shift());
  return out;
}
function openMix(list){ cur.mx={list, i:0, right:0, n:0}; mixShow(); }
function mixShow(){ const M=cur.mx, e=M.list[M.i];
  if(!e) return mixDone();
  if(e.t==="q"){ cur.rq={list:[e.q], i:0, ans:undefined, shown:false, right:0}; go("recall"); }
  else { cur.wh={list:[{x:e.x,o:e.o}], i:0, a:null, right:0}; go("who"); }
  window.scrollTo(0,0);
}
/* Wird von den Fragenansichten aufgerufen, wenn ihr einziges Element fertig ist: ok = richtig */
function mixNext(ok){ const M=cur.mx; M.n++; if(ok) M.right++; M.i++; mixShow(); }
function mixDone(){ const M=cur.mx; cur.mx=null; view="mixdone"; renderNav();
  $("#app").innerHTML=`<h1>Fragen geschafft</h1><div class="block">
    ${M.n?`<p>${M.right} von ${M.n} Fragen richtig.</p>`:""}
    <p class="small muted">Was nicht saß, kommt morgen wieder.</p><div class="row">${sess?sessBtn():`<button class="btn" id="mxOut">Fertig</button>`}</div></div>`;
  if($("#mxOut")) $("#mxOut").onclick=()=>go("practice"); window.scrollTo(0,0);
}
function startSession(){ sess={steps:planToday(), i:0, t0:Date.now(), done:[]}; runStep(); }
function runStep(){
  if(!sess) return; const s=sess.steps[sess.i]; updateSessBar();
  if(!s){ return finishSession(); }
  ({cards:()=>openCards(0,false,s.deck),
    mix:()=>openMix(s.list),
    calc:()=>startTask(recommend(),false),
    dump:()=>openDump(s.n),
    kurz:()=>openKurz(),
    graph:()=>openGraph(s.n,s.i),
    exam:()=>openExam(),
    lesson:()=>s.go()})[s.k]();
  window.scrollTo(0,0);
}
/* done = Schritt wirklich bis zum Ende bearbeitet (Abschlussseite oder Speichern); „Nächster Schritt“ oben zählt als übersprungen */
function sessNext(done){ if(!sess) return; (sess.done=sess.done||[])[sess.i]=done===true; sess.i++; runStep(); }
function endSession(){ cur.mx=null; sess=null; updateSessBar(); go("home"); }
function finishSession(){
  const min=Math.max(1,Math.round((Date.now()-sess.t0)/60000)), n=sess.steps.length, d=(sess.done||[]).filter(Boolean).length, all=d===n;
  if(all){ state.sessions=state.sessions||{}; state.sessions[today()]=min; save(); }
  sess=null; updateSessBar(); view="sessdone"; renderNav();
  $("#app").innerHTML=all?`<p class="eyebrow">Heute</p><h1>Geschafft</h1><div class="block"><p>Deine Einheit ist fertig, etwa ${min} Minuten.</p>
    <p class="small muted">Morgen stellt die App eine neue Einheit zusammen. Was du heute nicht sicher wusstest, ist dann wieder dabei.${new Date().getHours()>=18?" Abends gelernt? Dann mach morgen früh kurz die fälligen Karten: Mit Schlaf zwischen zwei Runden sitzt der Stoff schneller und länger.":""}</p>
    <div class="row"><button class="btn" id="sdHome">Zum Lernpfad</button></div></div>`
   :`<p class="eyebrow">Heute</p><h1>${d?"Noch nicht ganz":"Nichts bearbeitet"}</h1><div class="block"><p>${d} von ${n} Schritten bearbeitet.</p>
    <p class="small muted">Übersprungenes zählt nicht als gelernt und steht weiter unter „Heute“.</p>
    <div class="row"><button class="btn" id="sdHome">Zum Lernpfad</button></div></div>`;
  $("#sdHome").onclick=()=>go("home"); window.scrollTo(0,0);
}
function updateSessBar(){
  const b=$("#sessbar"); if(!b) return;
  if(!sess||!sess.steps[sess.i]){ b.hidden=true; b.innerHTML=""; return; }
  const s=sess.steps[sess.i];
  b.hidden=false;
  b.innerHTML=`<div class="sbin"><span class="sbt"><b>Heute ${sess.i+1}/${sess.steps.length}</b> · ${s.t}</span><button class="btn ghost small" id="sbNext">${sess.i<sess.steps.length-1?"Nächster Schritt":"Abschließen"}</button><button class="btn ghost small" id="sbEnd" aria-label="Einheit beenden">✕</button></div><div class="sbs" aria-hidden="true">${sess.steps.map((_,j)=>`<i class="${j<sess.i?"on":j===sess.i?"now":""}"></i>`).join("")}</div>`;
  $("#sbNext").onclick=()=>sessNext(false); $("#sbEnd").onclick=endSession;
}
const sessBtn=()=>`<button class="btn" id="sessGo">${sess&&sess.i<sess.steps.length-1?"Weiter zum nächsten Schritt":"Einheit abschließen"}</button>`;
document.addEventListener("click",e=>{ if(e.target.closest("#sessGo")) sessNext(true); });
/* Block auf der Startseite */
function todayBlock(){
  const done=(state.sessions||{})[today()], S=planToday(), min=S.reduce((a,s)=>a+s.min,0);
  const plan=examPlanToday();
  if(sess) return `<div class="block today"><p class="eyebrow">Heute</p><h2>Einheit läuft</h2><p class="small muted" style="margin-top:0">Schritt ${sess.i+1} von ${sess.steps.length}: ${sess.steps[sess.i]?sess.steps[sess.i].t:""}</p><button class="btn" id="goSess">Fortsetzen</button></div>`;
  return `<div class="block today"><p class="eyebrow">Heute · etwa ${min} Minuten</p><h2>${done?"Für heute erledigt":"Deine Lerneinheit"}</h2>
    ${done?`<p class="small muted" style="margin-top:0">Du hast heute schon gelernt. Eine zweite Runde schadet nicht, morgen geht es mit neuen Abständen weiter.</p>`:""}
    <ol class="plan">${S.map(s=>`<li><b>${s.t}</b><span>${inl(s.d)}</span></li>`).join("")}</ol>
    ${plan?`<p class="small" style="margin:0 0 10px"><b>Probeklausur:</b> ${plan}</p>`:""}
    <button class="btn" id="goSess">${done?"Noch eine Runde":"Starten"}</button></div>`;
}
