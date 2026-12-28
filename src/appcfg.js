/* ================= Einstellungen nur dieser App für die gemeinsamen Bausteine (status.js) ================= */
const APP={
 name:"Wirtschaft II",
 expect:()=>[],                                  /* Skript komplett: keine neuen Unterlagen erwartet */
 halves:false,
 chap:n=>CHAPTERS.find(c=>c.n===n),
 unit:()=>"Kapitel",
 unitNo:c=>c.n,
 examTs:()=>examDateTs(),
 focus:{                                        /* Lernmodus ohne Ablenkung (status.js) */
  views:["cards","recall","who","kurz","task","graph","essay","exam","dump"],
  prog:()=>{ const P={cards:()=>cur.deck&&cardCount(), recall:()=>cur.rq&&{i:cur.rq.i,n:cur.rq.list.length},
    who:()=>cur.wh&&{i:cur.wh.i,n:cur.wh.list.length}}[view];
    const r=cur.mx&&["recall","who"].includes(view)?{i:cur.mx.i,n:cur.mx.list.length}:P&&P(); return r&&r.n?r:null; },
  title:()=>cur.mx&&["recall","who"].includes(view)?"Fragen":({cards:"Karten",recall:"Verständnisfragen",who:"Wer sagt das?",kurz:"Kurzfrage",task:"Rechenaufgabe",graph:"Grafik",essay:"Essay",exam:"Probeklausur",dump:"Alles aufschreiben"})[view]||"",
  exit:()=>go(TAB_OF[view]||"home")
 },
 examAssumed:()=>examAssumed(),                 /* Termin seit 28.12. bekannt */
 /* Frühere Erledigt-ID w2-his nicht wiederverwenden. */
 count:()=>({ts:examDateTs(),bis:"bis zur Klausur",ist:"ist Klausur"}),
 leist:()=>{ const erst=(state.examDate||EXAM_DEFAULT)===EXAM_DEFAULT;
   return [...(erst?[{t:"Februar oder März klären", d:"2027-02-05", s:"Bis 23:59 Uhr abmelden, aber nur mit Zusage für den 18. März", todo:"w2-maerz", ok:"geklärt"}]:[]),
     {t:"Makro-Klausur", ts:examDateTs(), s:erst?"12:30–14:00 Uhr, 1. Termin, angemeldet":(state.examDate===EXAM_2?"12:30–14:00 Uhr, 2. Termin. Ummelden vom 8. bis 12. März":"Von dir eingetragener Termin")}]; },
 todos:{main:[
  {id:"w2-plan", t:"Entschieden: Makro in diesem Semester schreiben", d:"sonst im Sommersemester"},
  {id:"w2-maerz", t:"Beim Prüfungswesen geklärt: erst am 18.03. schreiben?", d:"vor dem 05.02., Abmeldefrist"}
 ]}
};
