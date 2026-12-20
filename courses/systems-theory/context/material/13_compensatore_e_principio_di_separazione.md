# 13 — Compensatore Dinamico e Principio di Separazione

> **Syllabus di riferimento:** Modulo 4 (Lezione 14) — Compensatore basato su osservatore e Teorema della Separazione  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `28 - 09-01-2024 - Compensatore.pdf`

- **Data:** 2024-01-09
- **Priorità:** Primaria (2024)
- **Pagine PDF totali:** 6

### Pagina 1 — ORIGINALE / P. 1  /  SISTEMA CON IL SUO COMPENSATORE

Chiudere l’anello sullo stato stimato
Il compensatore combina un osservatore e un regolatore. Nel ramo di ritorno si usa −Kx̂
perché lo stato completo non è direttamente disponibile. Nel foglio v è il comando esterno, u
l’ingresso effettivo del sistema, y la misura e ŷ la sua stima.
u= v−Kx̂,
y= Cx,
ŷ = Cx̂.
Equazione del sistema reale
Sostituisci u e raccogli i termini secondo la variabile che moltiplicano.
ẋ = Ax+ B(v−Kx̂) = Ax−BKx̂ + Bv.
Equazione dell’osservatore
x̂̇ = Ax̂ + Bu+ L(y−ŷ)
= (A−LC)x̂ + B(v−Kx̂) + LCx
= LCx+ (A−BK−LC)x̂ + Bv.
Il modello complessivo
Mettendo una sotto l’altra le equazioni si ottiene un sistema di ordine 2N se la parte fisica e
l’osservatore hanno entrambi ordine N.
(ẋ
x̂̇) = ( A
LC
−BK
A−BK−LC)
⏟
Atot
(x
x̂) + (B
B)v,
y= (C0)(x
x̂).
I due blocchi d’ingresso sono entrambi B perché l’osservatore deve conoscere il medesimo
comando applicato al sistema reale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 436–438, teorema 11.50. Qui è mantenuto anche l’ingresso
esterno v del disegno.
Compensatore

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/28 - 09-01-2024 - Compensatore.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  PRODOTTO A BLOCCHI ASSEGNATO A CASA

Verifica del teorema di separazione
Scegli come nuove coordinate lo stato vero e l’errore e= x−x̂. La trasformazione è di
dimensione 2N× 2N e coincide con la propria inversa.
T= (I
I
0
−I),
T2 = (
I
I−I
0
I) = I2N,
(x
e) = T(x
x̂).
1 · Moltiplica a destra per T
AtotT= ( A
LC
−BK
A−BK−LC)(I
I
0
−I)
= (A−BK
A−BK
BK
−A+ BK+ LC).
Nella prima colonna di blocchi le due righe coincidono perché LC e −LC si elidono.
2 · Moltiplica a sinistra per l’inversa
La prima riga rimane invariata. Per la seconda fai la differenza tra la prima e la seconda riga
precedenti. Il blocco cerchiato in rosso nel foglio vale (A−BK) −(A−BK) = 0.
Ã = T−1AtotT= (A−BK
0
BK
A−LC),
B̃ = (B
0),
C̃ = (C0).
Le equazioni diventano ẋ = (A−BK)x+ BKe+ Bv e ė = (A−LC)e. L’errore influenza lo
stato e la sua equazione è autonoma.
3 · Leggi gli autovalori
Per una matrice triangolare a blocchi il determinante è il prodotto dei determinanti dei blocchi
diagonali. La similitudine conserva il polinomio caratteristico. Quindi
Ptot(s) = det(sI−A+ BK) det(sI−A+ LC) = PA−BK(s)PA−LC(s).
Teorema di separazione
Regolatore e osservatore possono essere progettati separatamente. Per combinarli bisogna
esprimere K e L nelle stesse coordinate del modello. Se entrambe le dinamiche diagonali sono
asintoticamente stabili, è stabile asintoticamente anche il sistema complessivo.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 437–438, teoremi 11.50 e 11.51.
Compensatore
### Pagina 3 — ORIGINALE / PP. 2–3  /  SISTEMA COMPLETO E SOLO COMPENSATORE

Due funzioni di trasferimento da non confondere
Dal comando esterno v all’uscita y
Definisci RK= [sI−(A−BK)]−1 e RL= [sI−(A−LC)]−1. L’asterisco nella slide indica il
blocco in alto a destra dell’inversa. Si può calcolarlo per moltiplicazione.
(sI−Ã)
−1 = (RK
0
RKBKRL
RL
).
Con stato iniziale ed errore iniziale nulli, la seconda parte di B̃ è zero. Risulta
Y(s)
V(s) = (C0)(RK
0
RKBKRL
RL
)(B
0) = CRKB.
Il risultato ha ordine al più N. I modi dell’errore non vengono eccitati da v nel modello ideale.
La frase «l’osservatore non è osservabile» del foglio va letta con cautela. Se e(0) ≠0, nell’uscita
può comparire CRKBKRLe(0). La scomparsa di questi modi da Y
V da sola non prova la non
osservabilità.
Dal segnale misurato al comando di retroazione
Considera ora il solo compensatore con v= 0. L’ingresso è y, lo
stato è x̂ e l’uscita è u= −Kx̂. Pertanto
x̂̇ = (A−BK−LC)x̂ + Ly.
Gcomp(s) = −K[sI−(A−BK−LC)]−1L.
Scelta pratica dei poli e formula di Ackermann
Il foglio consiglia poli dell’osservatore circa 5–10 volte più a sinistra di quelli del regolatore per
ridurre tempestivamente l’errore. È una regola empirica sulla velocità di decadimento. La
separazione non prescrive un rapporto fisso. Guadagni elevati possono amplificare il rumore di
misura.
Per un’uscita e MO invertibile, con Qo(s) = sN+ q1sN−1 + … + qN desiderato,
L= Qo(A)M−1
O
(
0
⋮
1)
,
Qo(A) = AN+ q1AN−1 + … + qNI.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 427–429 e 436–439. Il rapporto 5–10 è l’indicazione del
foglio 3.
Compensatore

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/28 - 09-01-2024 - Compensatore.pdf`]*


> *[Le rimanenti 3 pagine del PDF originale (4–6) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/28 - 09-01-2024 - Compensatore.pdf`.]*


---
