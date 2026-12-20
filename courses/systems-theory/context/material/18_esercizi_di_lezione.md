# 18 — Esercizi di Lezione (Dispensa 04)

> **Syllabus di riferimento:** Modulo 1, Parte B (Lezione 2–3) — Esercizi di lezione del 13/10/2026  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `04 - 13-10-2026 - Esercizi di lezione.pdf`

- **Data:** 2026-10-13
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 4

### Pagina 1 — ORIGINALE / FOTO  /  GRAFICO SUPERIORE

Tratto costante e rampa decrescente
La foto mostra tre segnali S(t) da leggere dall’alto verso il basso. I grafici sono ridisegnati in
scala, con la fotografia integrale in appendice. Gli svolgimenti sono aggiunti per esercitarsi sulla
trasformata di Laplace. Assumiamo i segnali nulli prima dell’origine e dopo l’ultimo tratto
disegnato.
t
S(t)
1
0
1
2
3
1. Leggi i tratti del grafico
Il segnale salta da 0 a 1 all’origine. Rimane costante fino a t= 2, poi scende da 1 a 0 in un’unità
di tempo. La pendenza è 0−1
3−2 = −1. La retta vale 1 −(t−2) = 3 −t.
S1(t) =
{
0
t< 0
1
0 ≤t< 2
3 −t
2 ≤t< 3
0
t≥3
.
2. Individua salti e cambi di pendenza
Usiamo il gradino u(t−a) per aggiungere una quantità costante a partire da a, e la rampa r(t−
a) = (t−a)u(t−a) per cambiare pendenza a partire da a.
• In 0 c’è un salto di +1. Inserisci u(t).
• In 2 la pendenza passa da 0 a −1. Sottrai r(t−2).
• In 3 passa da −1 a 0. Aggiungi r(t−3) per fermare la discesa.
S1(t) = u(t) −r(t−2) + r(t−3).
3. Trasforma ogni termine
Una traslazione di a introduce il fattore e−as. Il gradino dà 1
s e la rampa 1
s2.
S1(s) = 1
s−e−2s
s2
+ e−3s
s2 .
Verifica nel tempo
Per t= 2, 5 rimane 1 −0, 5 = 0, 5. Per t≥3 ottieni 1 −(t−2) + (t−3) = 0. Se avessi
dimenticato l’ultima rampa il segnale diventerebbe negativo.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 152–153 e 158–159 per rampa e ritardo. Si veda anche la
dispensa 03, p. 5.
Esercizi di lezione
### Pagina 2 — ORIGINALE / FOTO  /  GRAFICO CENTRALE

Un segnale a V con un salto finale
t
S(t)
1
0
1
2
3
Il segnale parte da 1, scende fino a zero in t= 1, risale fino a 1 appena prima di t= 2 e infine
cade a zero. La verticale in t= 2 indica un salto. Adottiamo il valore a destra nel punto di salto.
La scelta in un singolo punto non cambia l’integrale di Laplace.
S2(t) =
{
0
t< 0
1 −t
0 ≤t< 1
t−1
1 ≤t< 2
0
t≥2
.
Perché nel vertice compare un 2?
Il coefficiente di una rampa è la variazione di pendenza. Nel vertice la pendenza iniziale è −1 e
la pendenza finale è +1. La differenza è 1 −(−1) = 2.
Istante
Evento
Termine da aggiungere
0
Salto a 1 e discesa.
u(t) −r(t)
1
Pendenza da −1 a +1.
2r(t−1)
2
Pendenza da +1 a 0 e salto di −1.
−r(t−2) −u(t−2)
S2(t) = u(t) −r(t) + 2r(t−1) −r(t−2) −u(t−2).
S2(s) = 1
s−1
s2 + 2e−s
s2
−e−2s
s2
−e−2s
s.
Perché servono due termini alla fine?
Se fermi soltanto la salita aggiungendo −r(t−2), da 2 in poi il livello resta 1. Serve anche il
salto −u(t−2) per riportarlo a zero. Infatti 1 −t+ 2(t−1) −(t−2) −1 = 0.
Verifica indipendente con l’area
La figura è formata da due triangoli di base e altezza unitarie. L’area totale è 1
2 + 1
2 = 1. Per un
segnale a durata finita deve quindi risultare lims→0 S2(s) = ∫2
0 S2(t) dt= 1. Si può controllare
espandendo gli esponenziali fino al secondo ordine.
Esercizi di lezione
### Pagina 3 — ORIGINALE / FOTO  /  GRAFICO INFERIORE

Il trapezio e i quattro cambi di pendenza
t
S(t)
1
0
1
2
3
Il segnale sale da zero a uno, rimane a uno tra 1 e 2, poi scende a zero tra 2 e 3. Qui non ci sono
salti di livello. Bastano le rampe.
S3(t) =
{
0
t< 0
t
0 ≤t< 1
1
1 ≤t< 2
3 −t
2 ≤t< 3
0
t≥3
.
Scrivi la variazione di pendenza in ogni vertice
Tempo
Prima
Dopo
Differenza
0
0
+1
+1
1
+1
0
−1
2
0
−1
−1
3
−1
0
+1
S3(t) = r(t) −r(t−1) −r(t−2) + r(t−3).
S3(s) = 1 −e−s−e−2s+ e−3s
s2
= (1 −e−s)(1 −e−2s)
s2
.
Un secondo modo per capire la risposta
I due fattori 1−e−s
s
 e 1−e−2s
s
 sono le trasformate di due rettangoli di altezza 1 e durata
rispettivamente 1 e 2. Il loro prodotto corrisponde alla convoluzione. La sovrapposizione
cresce, resta completa per un secondo e poi diminuisce. Si ottiene proprio il trapezio disegnato.
Controllo per tutti e tre i grafici
All’origine della variabile s la trasformata coincide con l’area del segnale. Per il primo grafico è
2 + 1
2 = 2, 5, per il secondo è 1 e per il trapezio è 1
2 + 1 + 1
2 = 2. Queste sono aree, mentre i tre
valori finali nel tempo sono tutti zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 161–162 per il prodotto delle trasformate. Segue la
fotografia della lavagna.
Esercizi di lezione

> *[Le rimanenti 1 pagine del PDF originale (4–4) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/04 - 13-10-2026 - Esercizi di lezione.pdf`.]*


---
