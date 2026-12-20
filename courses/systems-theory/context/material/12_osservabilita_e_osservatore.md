# 12 — Osservabilità e Osservatore Asintotico dello Stato (Luenberger)

> **Syllabus di riferimento:** Modulo 4 (Lezione 14) — Matrice di osservabilità, Kalman/FCO, osservatore di Luenberger  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `26 - 09-01-2024 - Osservabilità e osservatore.pdf`

- **Data:** 2024-01-09
- **Priorità:** Primaria (2024 — più recente della nota 27 del 2023)
- **Pagine PDF totali:** 5

### Pagina 1 — ORIGINALE / P. 1  /  FORMA MINIMA E KALMAN DI OSSERVABILITÀ

Riconoscere i modi assenti dalla misura
La lezione riprende il foglio O2. Con A diagonale di ordine tre, gli stati sono tre rami
indipendenti. Il segnale u entra nel ramo k con peso bk e la sua uscita si somma alle altre con
peso ck.
ẋk= λkxk+ bku,
y= ∑
3
k=1
ckxk,
G(s) = ∑
3
k=1
bkck
s−λk
.
Se bk= 0 lo stato non è comandabile. Se ck= 0 non è osservabile. Con autovalori distinti questi
controlli bastano nel caso diagonale. In generale una realizzazione è minima se e solo se è
completamente controllabile e osservabile. Per provarlo su un modello assegnato verifica
entrambi i ranghi.
Note 1 e 2 · La parte che non si vede dall’uscita
Scegli per ultime in T le colonne di una base di ker MO. Il nucleo è invariante per A e le sue
colonne sono annullate da C. Questo determina la posizione degli zeri nella forma di Kalman.
AK= (A11
A21
0
A22
),
BK= (B1
B2
),
CK= (C1 0).
żO= A11zO+ B1u,
żNO= A21zO+ A22zNO+ B2u,
y= C1zO.
Una variazione di zNO(0) a parità di zO(0) non
modifica la misura in alcun istante.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 417–424 per le condizioni di osservabilità, la base di
Kalman e la dualità.
Osservabilità e osservatore

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/26 - 09-01-2024 - Osservabilità e osservatore.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  NOTA 3 E OSSERVATORE DI LUENBERGER

Come stimare lo stato a partire da ingresso e uscita
Un osservatore è un sistema dinamico che stima lo stato del sistema reale. Il punto
interrogativo nel primo disegno è il blocco da progettare quando x non è misurabile
direttamente e la legge di controllo vorrebbe usare −Kx.
Per prima cosa replica le matrici A, B, C e applica lo stesso ingresso. Anche con un modello
perfetto potresti avere x̂(0) ≠x(0). L’uscita stimata ŷ = Cx̂ può quindi differire dalla misura
y= Cx. Una semplice copia lascia l’errore libero di evolvere secondo A.
Usare la misura per correggere la previsione
Sistema
A, B, C
Modello
con correzione
u
y
ŷ
x̂
L
+
−
y − ŷ
Schema integrativo ricostruito dalle equazioni delle note e dalla figura 11.6 di Giua e Seatzu. Il libro indica con Ko il
guadagno chiamato L a lezione.
La differenza y−ŷ è misurabile. Il guadagno L la trasforma in una correzione di ogni
componente della derivata stimata.
x̂̇ = Ax̂ + Bu+ L(y−ŷ) = (A−LC)x̂ + Bu+ Ly.
Quali segnali hai davvero a disposizione?
Se x ha n componenti e misuri p uscite, C è p× n e L è n× p. Il blocco riceve u e y e restituisce
x̂. Non deve conoscere x per calcolare la correzione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 426–428, definizione 11.41 e figura 11.6.
Osservabilità e osservatore

> *[Figura/schema originale presente a pagina 2 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/26 - 09-01-2024 - Osservabilità e osservatore.pdf`]*

### Pagina 3 — ORIGINALE / P. 2  /  DINAMICA DELL’ERRORE E SCELTA DEI POLI

Perché l’errore dipende da A meno LC
Indica l’errore di stima con e(t) = x(t) −x̂(t). L’obiettivo è e(t) →0 per ogni differenza iniziale.
Sottrai le equazioni del sistema e dell’osservatore usando y= Cx.
ė = ẋ −x̂̇
= (Ax+ Bu) −[(A−LC)x̂ + Bu+ Ly]
= Ax+ Bu−Ax̂ + LCx̂ −Bu−LCx
= (A−LC)x−(A−LC)x̂.
ė = (A−LC)e,
e(t) = e(A−LC)te(0).
I termini Bu si cancellano perché il modello e il sistema ricevono lo stesso ingresso. L’errore si
annulla asintoticamente se tutti gli autovalori di A−LC hanno parte reale negativa. Se la
coppia (A, C) è completamente osservabile, il teorema di assegnazione arbitraria consente di
scegliere tali autovalori.
Esempio integrativo · misura della sola posizione
Riprendi la matrice della dispensa 24 con C= [1, 0]. Si ha
A= ( 0
−4
1
0),
MO= ( C
CA) = (1
0
0
1).
La misura non contiene esplicitamente la seconda componente, ma ẏ = x2. Il rango è pieno. Per
L= (l1, l2)T risulta
A−LC= (
−l1
−4 −l2
1
0),
Pe(s) = s2 + l1s+ 4 + l2.
Se desideri due poli a −10, confronta con s2 + 20s+ 100. Si ricava L= (20, 96)T.
Controllo sul significato
Se la stima di posizione è troppo bassa, y−ŷ > 0. Nell’esempio il correttore agisce sia sulla
posizione sia sulla velocità. Il fatto che e tenda a zero significa che stima e stato si avvicinano
tra loro. Lo stato reale può anche essere diverso da zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 427–429, teoremi 11.42 e 11.43. La dispensa 27
approfondisce il progetto tramite il sistema duale.
Osservabilità e osservatore

> *[Le rimanenti 2 pagine del PDF originale (4–5) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/26 - 09-01-2024 - Osservabilità e osservatore.pdf`.]*


---

## Fonte: `27 - 10-01-2023 - Note aggiornate su Kalman e osservatore.pdf`

- **Data:** 2023-01-10
- **Priorità:** Integrativa (2023 — precede dispensa 26 del 2024)
- **Pagine PDF totali:** 13

### Pagina 1 — ORIGINALE / PP. 1–2  /  NOTE 1 E 2

Costruire la base di Kalman per colonne
Siano A, B, C le matrici di un sistema di ordine n. Se ρ(MO) = m< n, esistono n−m direzioni
non osservabili.
MO=
(
C
CA
CA2
⋮
CAn−1
)
,
XNO= ker MO.
Come interpretare l’indicazione «per colonne»
Le righe indipendenti di MO sono m. Trasponile per ottenere m vettori colonna e affiancali in
T1. Per una sola uscita sono le colonne CT, ATCT, …, (AT)
m−1CT. Per completare T risolvi
MOv= 0 e scegli una base del nucleo come T2.
T= [T1 T2],
T−1 = (U1
U2
),
x= T( zO
zNO
).
In particolare U1T2 = 0. Se v∈XNO allora CAkv= 0 per k= 0, …, n−1. Anche CAnv= 0 per
Cayley–Hamilton. Di conseguenza Av∈XNO. Questa invarianza dà U1AT2 = 0, mentre CT2 =
0 segue dalla definizione di nucleo.
AK= T−1AT= (A11
A21
0
A22
),
BK= T−1B= (B1
B2
),
CK= CT= (C1 0).
żO= A11zO+ B1u,
żNO= A21zO+ A22zNO+ B2u,
y= C1zO.
L’uscita dipende solo dal ramo superiore. La freccia verso il basso trasmette l’effetto di zO al
ramo non osservabile. Tornando alla misura il contributo di quest’ultimo ha peso zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 421–423, teorema 11.36. L’esempio del libro costruisce le
prime colonne proprio trasponendo righe indipendenti.
Note aggiornate su Kalman e osservatore

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/27 - 10-01-2023 - Note aggiornate su Kalman e osservatore.pdf`]*

### Pagina 2 — ORIGINALE / PP. 3–4  /  NOTA 3 E DUE ERRORI DISTINTI

La correzione di Luenberger
Controllabilità. È una proprietà del modello. Se il
rango è pieno possiamo progettare il dispositivo di
controllo con u= −Kx. Se al nodo sommatore
entra anche r, vale ẋ = (A−BK)x+ Br.
Osservabilità. Permette di progettare un
osservatore quando non accediamo direttamente
a x. Con A, B, C note costruiamo un simulatore
con le stesse matrici e lo stesso ingresso. Il
problema è che x̂0 può differire da x0. Le due
uscite possono quindi essere diverse.
Il ramo che distingue l’osservatore da una copia
Sottrai l’uscita stimata da quella misurata. La differenza viene moltiplicata per L e inserita nel
sommatore dell’osservatore prima dell’integratore.
ey= y−ŷ = Cex,
ex= x−x̂,
x̂̇ = Ax̂ + Bu+ Ley.
Quale errore si può usare?
ey si calcola con le misure disponibili. ex è la quantità che si desidera annullare, ma di solito
manca proprio il dato x per calcolarla. L’obiettivo è limt→∞ex(t) = 0 anche se lo stato iniziale è
ignoto.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 426–428, osservatore di Luenberger di ordine pieno.
Note aggiornate su Kalman e osservatore

> *[Figura/schema originale presente a pagina 2 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/27 - 10-01-2023 - Note aggiornate su Kalman e osservatore.pdf`]*

### Pagina 3 — ORIGINALE / PP. 5–7  /  DIMOSTRAZIONE IN FORMA OSSERVABILE

Assegnare i poli dell’errore
Sottraendo al sistema reale il modello corretto si ottiene
ėx= A(x−x̂) −L(y−ŷ) = (A−LC)ex.
Il sistema dell’errore è autonomo. La matrice Ae= A−LC coincide con la matrice interna
dell’osservatore, che riceve anche Bu+ Ly. Se tutti gli autovalori di Ae hanno parte reale
negativa, l’errore converge a zero per qualsiasi condizione iniziale.
Teorema di assegnazione arbitraria
Se il sistema è completamente osservabile, per qualunque polinomio monico reale desiderato
PD di grado n esiste una matrice L tale che det(sI−A+ LC) = PD(s). Per una sola uscita lo si
vede passando alla forma canonica di osservabilità.
Sia P(s) = sn+ an−1sn−1 + … + a1s+ a0. La matrice Ao ha uni sulla sottodiagonale e ultima
colonna (−a0, …, −an−1)T, mentre Co= [0, …, 0, 1]. Il prodotto LoCo è nullo tranne che
nell’ultima colonna, uguale a Lo. Per ordine tre, per esempio,
Ao−LoCo=
(
0
1
0
0
0
1
−a0
−a1
−a2)
−
(
0
0
0
0
0
0
l0
l1
l2)
.
Perciò, in ordine generico,
Pe(s) = sn+ (an−1 + ln−1)sn−1 + … + (a1 + l1)s+ (a0 + l0).
L’identità con PD= sn+ dn−1sn−1 + … + d1s+ d0 dà una condizione per ciascun grado.
di= ai+ li
⟹
li= di−ai,
i= 0, …, n−1.
Correzione del segno nella pagina 7
A destra della freccia rossa alcuni segni sembrano «più». Per isolare li si sottrae ai. Se il
coefficiente di partenza è 4 e quello da ottenere è 100, il guadagno vale 96. La verifica è 4 +
96 = 100.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 427–430, teoremi 11.42 e 11.43. Il libro usa Ko per il
guadagno dell’osservatore.
Note aggiornate su Kalman e osservatore
### Pagina 4 — ORIGINALE / PP. 7–9  /  ACKERMANN, CAMBIO DI BASE E NOTE FINALI

Tre metodi per ottenere il guadagno L
Scegli un polinomio desiderato PD per la dinamica dell’errore. Per un sistema SISO con MO di
rango massimo la formula duale di Ackermann è
L= PD(A)M−1
Oen,
en= (0, …, 0, 1)T.
Se PD= sn+ ∑n−1
i=0 disi, allora PD(A) = An+ ∑n−1
i=0 diAi con A0 = I. Si ottiene la formula
trasponendo quella del regolatore per (AT, CT).
1 · Passare alla forma canonica di osservabilità
Con x= Tz vale Ao= T−1AT, Co= CT e MOo= MOT. Perciò T= M−1
OMOo. Ricava Lo
mediante il confronto della pagina precedente e torna alle coordinate originali.
Ao−LoCo= T−1AT−LoCT= T−1(A−TLoC)T.
Si identifica L= TLo. Per confronto il regolatore usa K= KcT−1. Un guadagno riporta la
correzione alle coordinate dello stato, l’altro trasforma lo stato in un comando.
2 · Confrontare direttamente i polinomi
Inserisci la colonna incognita L in A−LC e imponi det(sI−A+ LC) = PD(s). Si hanno n
equazioni in n incognite, in generale accoppiate.
3 · Usare Ackermann sulle matrici del problema
Per A= ( 0
−4
1
0) e C= (1 0) della dispensa 26, MO= I. Con PD= (s+ 10)2 si ha PD(A) =
96I+ 20A perché A2 = −4I. Quindi
L= ( 96
−80
20
96)(0
1) = (20
96).
Il risultato coincide con il confronto diretto della dispensa 26.
Nota finale del foglio
Il regolatore u= −Kx è una legge statica definita da una matrice. L’osservatore di ordine
pieno ha invece una propria dinamica, una condizione iniziale e lo stesso numero di stati del
sistema. La matrice L ne regola la correzione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 424–430, dualità e progetto dell’osservatore.
Note aggiornate su Kalman e osservatore

> *[Le rimanenti 9 pagine del PDF originale (5–13) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/27 - 10-01-2023 - Note aggiornate su Kalman e osservatore.pdf`.]*


---
