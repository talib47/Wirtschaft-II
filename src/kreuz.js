/* ================= Auswahlkarten wie Lernkarten (übernommen aus BiWi II, 03.12.) =================
   Wirtschaft II hat keine Kreuzaufgaben: Die Makro-Klausur besteht aus Kurzfragen, Rechnen, Grafik und Essay.
   Der Baustein dient hier den Verständnisfragen (recall.js) und „Wer sagt das?“ (who.js).
   qcRender und die Gesten sind wortgleich mit BiWi II und Politik I. */
/* ================= Auswahlkarte: Fragen wie Lernkarten (Muster 23.11.) =================
   Gilt für Kreuzaufgaben, Verständnisfragen und Zuordnen. Gleiche Gesten wie bei den Karten:
   Tippen (auf die Karte oder daneben) deckt auf bzw. geht weiter, Wischen wie gewohnt:
   - Kreuzaufgabe: rechts wahr, links falsch (Tönung grün/rot wie bei „sicher“/„nicht sicher“).
   - Verständnisfrage: erst selbst überlegen, Tippen zeigt die Auswahl; links wischen = „Weiß ich nicht“.
   - Nach der Antwort: Tippen oder Wischen in eine Richtung, die Karte fliegt hinaus, die nächste kommt.
   Wischen, wenn noch nichts geht, lässt die Karte rot den Kopf schütteln. Auf Touch keine „Weiter“-Knöpfe. */
let QC=null;
function qcRender(o){
  const ph=o.phase, done=ph==="done";
  const vcls=!done?"":o.ok===true?" ok":o.ok===null?" idk":" no";
  const v=o.verdict, compact=!o.binary&&ph!=="front";
  const plain=o.opts?o.opts.map(x=>String(x.l).replace(/<[^>]+>/g,"")):[], maxL=plain.length?Math.max(...plain.map(t=>t.length)):99,
    maxW=plain.length?Math.max(...plain.map(t=>Math.max(...t.split(/[\s\/]+/).map(w=>w.length)))):99;
  /* Zwei Spalten nur, wenn kein Wort umbrochen werden muss: Handy bis 24 Zeichen und Wörter bis 11 Zeichen, iPad bis 64 und 22 */
  const grid=maxL<=24&&maxW<=11?" g2":maxL<=64&&maxW<=22?" g2w":"";
  $("#app").innerHTML=`
    <div class="row between ctop"><p class="eyebrow" style="margin:0">${o.eye}</p>${o.right||""}</div>
    ${o.stem?`<p class="kzstem">${o.stem}</p>`:""}
    <div class="swipewrap"><div class="block card qc${vcls}${compact?" cmp":""}${QC&&QC.enter?" enter":""}" id="theCard" role="button" tabindex="0" aria-label="${ph==="front"?"Auswahl zeigen":done?"Weiter":"Karte"}"><i class="tint" aria-hidden="true"></i>
      ${o.hint&&!done?`<button class="qhint${o.idk?" two":""}" aria-label="Tipp zeigen" aria-expanded="false" title="Tipp"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg></button>`:""}
      ${o.idk&&!done?`<button class="qidk" data-qk="__idk" aria-label="Weiß ich nicht" title="Weiß ich nicht"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.6-3 4.5"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/></svg></button>`:""}
      ${o.ctx?`<p class="cctx">${o.ctx}</p>`:""}
      <div class="front">${o.front}${o.erg?` <span class="erg">Ergänzung</span>`:""}</div>
      ${o.hint&&!done?`<p class="qhtxt" hidden>${o.hint}</p>`:""}
      ${done?`<div class="kzv${vcls}${v.s.length?" lang":""}"><span class="ic" aria-hidden="true">${o.ok===true?"✓":o.ok===null?"?":"✕"}</span><div><b>${v.t}</b>${v.s.map(x=>`<span class="ls">${x}</span>`).join("")}</div></div>${o.why?`<div class="kzwhy">${o.why}</div>`:""}${o.more||""}`:""}
    </div></div>
    ${ph==="front"?`<div class="row fliprow"><button class="btn" id="qcShow" style="flex:1">Auswahl zeigen</button></div>`
      :ph==="open"?`${o.binary?`<div class="kzans" role="group" aria-label="Ist die Aussage wahr oder falsch?">${o.opts.map(x=>`<button class="btn ghost" data-qk="${x.k}">${x.l}</button>`).join("")}</div>`
          :`<div class="qcopts${grid}">${o.opts.map((x,i)=>`<button data-qk="${x.k}"><span class="ql" aria-hidden="true">${"ABCDEFGH"[i]}</span><span class="qt">${inl(String(x.l).replace(/ → /g,String(x.l).length<24?"\u00a0→\u00a0":"\u00a0→ "))}</span></button>`).join("")}</div>`}
`
      :`<div class="qnext"><button class="btn" id="qcNext">${o.next||"Weiter"}</button></div>${o.below||""}`}`;
  const cd=$("#theCard");
  QC={cd, ph, enter:false,
    tap:()=>{ if(ph==="front") o.reveal(); else if(ph==="open"&&o.reveal&&o.hide) o.hide(); else if(done) o.go(); },
    can:d=>done?"fly":ph==="open"&&o.binary?"snap":ph==="open"&&o.idk&&d<0?"snap":false,
    tint:d=>ph==="open"&&o.binary?(d>0?"ok":"no"):"",
    swipe:d=>{ if(done){ QC.enter=true; o.go(); } else if(o.binary) o.pick(o.opts[d>0?1:0].k); else if(d<0&&o.idk) o.pick("__idk"); } };
  document.querySelectorAll("[data-qk]").forEach(b=>b.onclick=()=>o.pick(b.dataset.qk));
  if($("#qcShow")) $("#qcShow").onclick=o.reveal;
  const hb=$(".qhint"); if(hb) hb.onclick=()=>{ const t=$(".qhtxt"), on=t.hidden; t.hidden=!on; hb.setAttribute("aria-expanded",on); hb.classList.toggle("on",on); };
  if($("#qcNext")) $("#qcNext").onclick=()=>{ QC.enter=true; o.go(); };
  cd.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); QC.tap(); } };
  if(o.after) o.after();
}
/* Gesten für alle Auswahlkarten: auf der Karte und daneben, wie bei den Lernkarten */
(function(){ let x0=null,y0=0,t0=0,id=null,on=false,shook=false,dx=0,hist=[],mouseOut=false;
  const views=["recall","who"];
  const ok=e=>views.includes(view)&&QC&&QC.cd&&document.body.contains(QC.cd)&&!e.target.closest("button,a,textarea,input,select,label,#sessbar,#focusbar,nav,details");
  const speed=()=>{ if(hist.length<2) return 0; const [t1,a]=hist[0],[t2,b]=hist[hist.length-1]; return t2>t1?(b-a)/(t2-t1):0; };
  document.addEventListener("pointerdown",e=>{ if(!ok(e)) return; mouseOut=e.pointerType==="mouse"&&!e.target.closest("#theCard"); x0=e.clientX; y0=e.clientY; t0=performance.now(); id=e.pointerId; on=false; shook=false; dx=0; hist=[]; },{passive:true});
  document.addEventListener("pointermove",e=>{ if(x0===null||e.pointerId!==id||mouseOut) return; const d=e.clientX-x0, cd=QC.cd;
    if(!on){ if(Math.abs(d)>12&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ if(!QC.can(d>0?1:-1)){ if(!shook){ shook=true; buzz(); } return; } on=true; x0+=d>0?12:-12; cd.style.transition="none"; cd.classList.add("drag"); } else return; }
    dx=e.clientX-x0; const t=performance.now(); hist.push([t,e.clientX]); while(hist.length>2&&t-hist[0][0]>90) hist.shift();
    const tc=QC.tint(dx>0?1:-1), tint=cd.querySelector(".tint"); if(tint){ tint.className="tint "+tc; tint.style.opacity=tc?Math.min(1,Math.abs(dx)/(cd.offsetWidth*.2)):0; }
    cd.style.transform=`translate3d(${dx}px,0,0) rotate(${dx/40}deg)`; },{passive:true});
  const up=e=>{ if(x0===null||e.pointerId!==id) return; const cd=QC.cd, was=on, far=Math.hypot(e.clientX-x0,e.clientY-y0), quick=performance.now()-t0<500; x0=null; on=false;
    if(shook){ window.__noClick=Date.now(); return; }
    if(!was){ if(!mouseOut&&far<10&&quick&&e.type==="pointerup") QC.tap(); return; }
    window.__noClick=Date.now(); const v=speed(), lim=Math.min(90,cd.offsetWidth*.22), d=Math.sign(dx)||Math.sign(v);
    const go=Math.abs(dx)>lim||(Math.abs(v)>.45&&Math.abs(dx)>24&&Math.sign(v)===Math.sign(dx)), act=go&&QC.can(d);
    const tint=cd.querySelector(".tint");
    if(act==="fly"){ const out=d*(window.innerWidth*.6+cd.offsetWidth); cd.style.transition="transform .24s cubic-bezier(.25,.8,.35,1), opacity .24s linear"; cd.style.transform=`translate3d(${out}px,0,0) rotate(${d*16}deg)`; cd.style.opacity="0";
      let f=false; const fin=()=>{ if(f) return; f=true; QC.swipe(d); }; cd.addEventListener("transitionend",fin,{once:true}); setTimeout(fin,300); return; }
    cd.classList.remove("drag"); cd.style.transition="transform .42s cubic-bezier(.2,1.5,.4,1)"; cd.style.transform=""; if(tint){ tint.style.transition="opacity .2s"; tint.style.opacity=0; }
    if(act==="snap") setTimeout(()=>QC.swipe(d),120); };
  document.addEventListener("pointerup",up,{passive:true}); document.addEventListener("pointercancel",up,{passive:true});
  /* Tastatur: Leertaste/Enter aufdecken bzw. weiter; → wahr, ← falsch bzw. „Weiß ich nicht“; 1–8 oder A–H wählt eine Antwort, ? heißt „Weiß ich nicht“ */
  document.addEventListener("keydown",e=>{
    if(!views.includes(view)||!QC||e.metaKey||e.ctrlKey||e.altKey||(e.target.closest&&e.target.closest("textarea,input,select"))||(document.activeElement===QC.cd&&(e.key===" "||e.key==="Enter"))) return;
    const k=e.key;
    if(k===" "||k==="Enter"){ if(document.activeElement&&document.activeElement.tagName==="BUTTON") return; e.preventDefault(); QC.tap(); }
    else if(/^Arrow/.test(k)&&e.repeat) e.preventDefault();
    /* Pfeiltasten (01.01.2027): zugedeckt zeigt jede die Auswahl; dann ↓ ↑ markieren eine Antwort, → nimmt sie, ← heißt „Weiß ich nicht“; danach geht jede weiter */
    else if(/^Arrow/.test(k)&&QC.ph==="front"){ e.preventDefault(); QC.tap(); }
    else if((k==="ArrowDown"||k==="ArrowUp"||k==="ArrowRight")&&QC.ph==="open"&&document.querySelector(".qcopts [data-qk]")){ e.preventDefault(); const B=[...document.querySelectorAll(".qcopts [data-qk]")], i=B.indexOf(document.activeElement); if(k==="ArrowRight"&&i>=0) B[i].click(); else B[i<0?(k==="ArrowUp"?B.length-1:0):(i+(k==="ArrowUp"?-1:1)+B.length)%B.length].focus(); }
    else if((k==="ArrowDown"||k==="ArrowUp")&&QC.ph==="done"&&document.documentElement.scrollHeight<=window.innerHeight+40){ e.preventDefault(); QC.tap(); }
    else if(k==="ArrowRight"||k==="ArrowLeft"){ const d=k==="ArrowRight"?1:-1, a=QC.can(d); if(a){ e.preventDefault(); if(a==="fly"){ QC.enter=true; } QC.swipe(d); } }
    else if(/^[1-8a-hA-H]$/.test(k)){ const ix=/\d/.test(k)?+k-1:"abcdefgh".indexOf(k.toLowerCase()), b=document.querySelectorAll(".qcopts [data-qk]")[ix]; if(b){ e.preventDefault(); b.click(); } }
    else if(k==="?"){ const b=document.querySelector(".qidk"); if(b){ e.preventDefault(); b.click(); } }
  });
})();
