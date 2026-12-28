# Übernommen aus Politik I (03.12.), für Wirtschaft II: Minuten je Abend bis zur Klausur am 12.02.2027.
# Alle 8 Kapitel sind fertig; neue Karten kommen über die Tageseinheit (5 je Tag), nicht wöchentlich.
import datetime as dt
D=dt.date; EXAM=D(2027,2,12); START=D(2026,12,4)
INTERVAL=[1,3,7,16,35]
LESSONS,CARDS,QUESTIONS,SYMBOLS=56,147,82,98   # Stand 03.12.: Kapitelkarten und Symbolkarten (beide Richtungen) getrennt
def reviews(intro):
    """Abrufe einer Karte ab Einführung bis zum Termin (Deckel: ein Drittel der Resttage, nie unter 3 Tage), ohne Fehler"""
    day=intro; n=1; k=0
    while True:
        left=(EXAM-day).days
        d=INTERVAL[min(k,4)]
        if left>2: d=min(d,max(3 if d>=3 else d,left//3))
        day=day+dt.timedelta(days=d)
        if day>=EXAM: break
        n+=1; k+=1
    return n
days=[START+dt.timedelta(days=i) for i in range((EXAM-START).days)]
weekdays=[d for d in days if d.weekday()<5]
print("Abende Mo–Fr bis zur Klausur:",len(weekdays))
# 5 neue Karten je Lerntag: wann ist der Stapel durch?
intro=[weekdays[min(i//5,len(weekdays)-1)] for i in range(CARDS)]
print("Letzte neue Karte am",intro[-1].strftime("%d.%m."),"(5 je Abend)")
fail=1.3
m_c=sum(reviews(d) for d in intro)*fail*0.4
m_q=QUESTIONS*reviews(START)*fail*0.5
m_l=LESSONS*5
m_x=3*75+ len(weekdays)//2*5 + len(weekdays)//6*7   # 3 Probeklausuren, Rechnen jeden zweiten Tag, Alles aufschreiben
tot=m_c+m_q+m_l+m_x
print(f"Minuten: Lektionen {m_l:.0f}, Karten {m_c:.0f}, Fragen {m_q:.0f}, Prüfungsformat {m_x} → gesamt {tot:.0f} Min = {tot/len(weekdays):.0f} Min je Abend (Mo–Fr)")
