/* ================= Abkürzungen zum Antippen (übernommen aus BiWi II, 03.12.) =================
   Kürzel wie NAIRU, VGR oder CME werden überall in der App dezent gepunktet unterstrichen. Tippen zeigt eine kleine Blase
   mit Langform und einem Satz Bedeutung; Tippen irgendwo sonst schließt sie. Auf Karten dreht ein Tipp
   auf ein Kürzel die Karte nicht um. In Antwortknöpfen und Formeln (.eq) wird nichts markiert.
   Bewusst nicht markiert: BIP, EU, USA (bekannt und sehr häufig, sonst wäre jede Karte gepunktet). */
const ABBR={
 "NAIRU":["Non-Accelerating Inflation Rate of Unemployment","Arbeitslosenquote, bei der die Inflation stabil bleibt; Lohn- und Preissetzung passen zusammen"],
 "NAWRU":["Non-Accelerating Wage Rate of Unemployment","wie die NAIRU, aber über die Lohnentwicklung geschätzt (EU-Kommission)"],
 "VGR":["Volkswirtschaftliche Gesamtrechnung","amtliche Buchhaltung der Volkswirtschaft: Entstehung, Verwendung und Verteilung des BIP"],
 "CME":["Coordinated Market Economy","koordinierte Marktwirtschaft, z. B. Deutschland: Verbände, Tarifverträge, Exportindustrie"],
 "LME":["Liberal Market Economy","liberale Marktwirtschaft, z. B. USA, Großbritannien: Märkte statt Absprachen"],
 "EZB":["Europäische Zentralbank","setzt den Leitzins für den Euroraum, Inflationsziel nahe 2 %"],
 "ILO":["International Labour Organization","Internationale Arbeitsorganisation; ihre Definition zählt Erwerbslose"],
 "BA":["Bundesagentur für Arbeit","zählt registrierte Arbeitslose"],
 "SWP":["Stabilitäts- und Wachstumspakt","EU-Regeln: Defizit höchstens 3 %, Schuldenstand höchstens 60 % des BIP"],
 "SOEP":["Sozio-oekonomisches Panel","große jährliche Haushaltsbefragung in Deutschland"],
 "IWF":["Internationaler Währungsfonds","internationale Organisation für Währungs- und Finanzstabilität"],
 "BS":["Budgetsaldo","Steuereinnahmen minus Staatsausgaben: BS = T − G"],
 "WAP":["Working Age Population","Bevölkerung im erwerbsfähigen Alter"],
 "POP":["Population","gesamte Bevölkerung"]
};
const ABBR_RE=new RegExp("(^|[^\\p{L}\\p{N}])("+Object.keys(ABBR).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"[ \\u00a0]")).join("|")+")(s?)(?![\\p{L}\\p{N}])","gu");
function abbrMark(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    const p=n.parentElement; if(!p||!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
    if(p.closest("abbr,button,textarea,input,select,script,style,.eq,#sessbar,#focusbar,nav,.qhtxt,.abpop")) return NodeFilter.FILTER_REJECT;
    ABBR_RE.lastIndex=0; return ABBR_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const L=[]; while(w.nextNode()) L.push(w.currentNode);
  for(const n of L){ const t=n.nodeValue, f=document.createDocumentFragment(); let last=0; ABBR_RE.lastIndex=0; let m;
    while((m=ABBR_RE.exec(t))){ const s=m.index+m[1].length, k=m[2].replace(/\u00a0/g," ");
      f.append(t.slice(last,s)); const a=document.createElement("abbr"); a.className="ab"; a.dataset.ab=k; a.textContent=m[2]+m[3]; a.tabIndex=0; a.setAttribute("role","button"); a.setAttribute("aria-label",m[2]+": "+ABBR[k][0]); f.append(a); last=s+m[2].length+m[3].length; }
    f.append(t.slice(last)); n.replaceWith(f); }
}
function abbrClose(){ document.querySelectorAll(".abpop").forEach(x=>x.remove()); }
function abbrOpen(a){ abbrClose(); const [lang,txt]=ABBR[a.dataset.ab]||[]; if(!lang) return;
  const p=document.createElement("div"); p.className="abpop"; p.setAttribute("role","tooltip");
  p.innerHTML=`<b>${a.textContent}</b> · ${lang}<span>${txt}</span>`; document.body.appendChild(p);
  const r=a.getBoundingClientRect(), pw=Math.min(300,window.innerWidth-24); p.style.width=pw+"px";
  let x=r.left+r.width/2-pw/2; x=Math.max(12,Math.min(x,window.innerWidth-pw-12));
  const below=r.bottom+8+p.offsetHeight<window.innerHeight; p.style.left=x+"px"; p.style.top=(below?r.bottom+8:r.top-8-p.offsetHeight)+window.scrollY+"px"; }
/* Tippen auf ein Kürzel: Blase zeigen und nichts anderes auslösen (Karte drehen, Weiter …) */
["pointerdown","pointerup","click"].forEach(t=>document.addEventListener(t,e=>{
  const a=e.target.closest&&e.target.closest("abbr.ab");
  if(a){ e.stopPropagation(); e.preventDefault(); window.__noClick=Date.now(); if(t==="click") abbrOpen(a); return; }
  if(t==="pointerdown"&&!e.target.closest(".abpop")) abbrClose();
},true));
document.addEventListener("keydown",e=>{ const a=document.activeElement; if(a&&a.matches&&a.matches("abbr.ab")&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); e.stopPropagation(); abbrOpen(a); } else if(e.key==="Escape") abbrClose(); },true);
window.addEventListener("scroll",abbrClose,{passive:true});
(function(){ const app=document.getElementById("app"); if(!app) return; let q=0;
  new MutationObserver(()=>{ if(q) return; q=requestAnimationFrame(()=>{ q=0; abbrMark(app); }); }).observe(app,{childList:true,subtree:true}); abbrMark(app); })();
