/* Übernommen aus Politik I (03.12.): Tageseinheit für typische Lagen. Aufruf: node tools/pruefen/tageseinheit.js */
const {chromium}=require('playwright');
const URL=process.argv[2]||'http://localhost:8766/Wirtschaft-II/index.html';
async function scen(b,name,now,setup){
  const ctx=await b.newContext({viewport:{width:390,height:844}});
  await ctx.clock.install({time:new Date(now)});
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(400);
  const out=await p.evaluate(setup);
  console.log(`\n## ${name} (${now.slice(0,10)})`); console.log(out); if(errs.length) console.log('ERR',errs);
  await ctx.close();
}
const setup=(cfg)=>`(()=>{ const D=864e5, day=dayStart(); state.box=state.box||{}; state.due=state.due||{}; const cfg=${JSON.stringify(cfg)};
  CHAPTERS.filter(x=>LESSONS[x.n]).forEach(ch=>{ const L=LESSONS[ch.n]; L.slice(0,Math.round(L.length*cfg.read)).forEach((l,i)=>{ state.lessons[l.id]={ok:true,t:day-(cfg.age+i)*D}; });
    const K=(CARDS[ch.n]||[]); K.slice(0,Math.round(K.length*cfg.seen)).forEach((k,i)=>{ state.box[k.id]=1+(i%5); state.due[k.id]=day+((i%9)-cfg.overdue)*D; });
  });
  const S=planToday(); const min=S.reduce((a,s)=>a+s.min,0);
  return S.map(s=>s.t+" ["+s.d+", "+s.min+" Min]").join(" → ")+"  | Summe "+min+" Min | fällige Karten "+dueCards(0).length+", fällige Fragen "+qDue().length;
})()`;
(async()=>{
  const b=await chromium.launch();
  for(const t of ["2026-12-04","2026-12-05","2026-12-06","2026-12-07","2026-12-08","2026-12-09"]) await scen(b,"Neu (nichts gelernt), Drehung Schritt 3",t+"T19:00:00",setup({read:0,seen:0,age:0,overdue:0}));
  await scen(b,"Mittendrin (Hälfte gelesen, Hälfte der Karten gesehen)","2026-12-20T19:00:00",setup({read:0.5,seen:0.5,age:3,overdue:0}));
  await scen(b,"Nach einer Woche Pause","2026-12-28T19:00:00",setup({read:0.5,seen:0.5,age:10,overdue:7}));
  await scen(b,"Plantag 14 Tage vor dem Stichtag (alles gelesen)","2027-01-17T19:00:00",setup({read:1,seen:1,age:30,overdue:0}));
  await scen(b,"Kurz vor dem Stichtag (alles gelesen, alles gesehen)","2027-01-29T19:00:00",setup({read:1,seen:1,age:30,overdue:0}));
  await b.close();
})();
