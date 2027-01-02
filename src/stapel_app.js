/* ================= Merken: was von dieser App abhängt (02.01.2027) =================
   stapel.js ist in allen vier Apps wortgleich. Hier stehen die erledigten Stellen und die Frage „Wo bin ich gerade?“. */
const STAPEL_OK={
 /* "karte:c1-04":["2027-01-05","Karte geteilt, Beispiel ergänzt"] */
};
/* Wo bin ich gerade? */
function stapelHier(){
  const mach=spMach, sh=document.querySelector(".sheet .lsheet");
  if(sh){ const t=sh.querySelector("h2").textContent, L=Object.entries(LESSONS).flatMap(([n,l])=>l.map(x=>({n:+n,x}))).find(o=>spTxt(o.x.t)===spTxt(t)); if(L) return mach("lektion",L.x.id,`${chLabel(L.n)}: ${spTxt(t)}`,""); }
  if(view==="cards"&&cur.deck&&cur.deck[cur.ci]){ const c=cur.deck[cur.ci]; return mach("karte",c.id,spKurz(c.f,140),cur.flip?"Rückseite":"Vorderseite"); }
  if(view==="recall"&&cur.rq&&cur.rq.list[cur.rq.i]){ const q=cur.rq.list[cur.rq.i]; return mach("frage",q.id,`${chLabel(q.n)}: ${spKurz(q.c.q,140)}`,cur.rq.ans===undefined?"":`gewählt: ${cur.rq.ans<0?"weiß ich nicht":spKurz(q.c.o[cur.rq.ans],80)}`); }
  if(view==="who"&&cur.wh&&cur.wh.list[cur.wh.i]){ const w=cur.wh.list[cur.wh.i].x; return mach("frage",w.id,`Wer sagt das?: ${spKurz(w.t,140)}`,""); }
  if(view==="lesson"&&LESSONS[cur.ch]&&LESSONS[cur.ch][cur.li]){ const x=LESSONS[cur.ch][cur.li], a=spAbschnitt($("#app")), da=a&&spTxt(x.t)!==a; return mach("lektion",x.id,`${chLabel(cur.ch)}: ${spTxt(x.t)}`,da?`Abschnitt „${a}“`:"",da?a:""); }
  if(view==="kurz"&&cur.kz) return mach("aufgabe",cur.kz.id,spKurz(cur.kz.q,140),cur.kzph==="schreiben"?"Aufgabe":"Auswertung");
  if(view==="graph"&&GRAPHS[cur.ch]&&GRAPHS[cur.ch][cur.gi]){ const g=GRAPHS[cur.ch][cur.gi]; return mach("aufgabe",g.id,`Grafik: ${spKurz(g.t||g.task||"",140)}`,""); }
  if(view==="dump"&&cur.dp&&cur.dp.n) return mach(cur.dp.phase==="check"?"wertung":"seite","dump-"+cur.dp.n,`Alles aufschreiben, ${chLabel(cur.dp.n)}`,cur.dp.phase==="check"?"ganze Auswertung":"Schreibfeld");
  if(view==="chapter"&&cur.ch) return mach("sitzung",String(cur.ch),`${chLabel(cur.ch)}: ${chOf(cur.ch).title}`,spBei());
  if(view==="essay"&&ESSAYS[cur.ch]&&ESSAYS[cur.ch][cur.ei]) return mach("essay",ESSAYS[cur.ch][cur.ei].id,spKurz(ESSAYS[cur.ch][cur.ei].q,140),spBei());
  if(view==="task"&&task) return mach("aufgabe","task-"+task.t,`Rechenaufgabe: ${TYPES[task.t].name}`,task.data.q?spKurz(task.data.q,160):"");
  return spSeite(view,{home:"Lernpfad",practice:"Üben",stats:"Statistik",exam:"Probeklausur",calc:"Rechenaufgaben",task:"Rechenaufgabe",sym:"Symbole und Formeln"});
}
