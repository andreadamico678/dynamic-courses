# 11 — Regolatore Lineare di Stato (Allocazione Poli e Ackermann)

> **Syllabus di riferimento:** Modulo 4 (Lezione 13) — Forma canonica di controllo, retroazione statica dello stato, formula di Ackermann  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `25 - 14-12-2023 - Note sul regolatore di stato.pdf`

- **Data:** 2023-12-14
- **Priorità:** Primaria (2023 — più recente della dispensa 24 del 2022)
- **Pagine PDF totali:** 5

### Pagina 1 — ORIGINALE / FOGLIO UNICO  /  REGOLATORE DI STATO E NOTA 1

Dalla legge di controllo alla dinamica desiderata
Lo stato attuale torna all’ingresso attraverso la matrice dei guadagni −K. Per capire che cosa
significa controllare il sistema, riparti da
x(t) = eAtx0 + ∫
t
0
eA(t−τ)Bu(τ) dτ.
La legge di controllo deve stabilire quale ingresso applicare istante per istante. Il regolatore
lineare usa u(t) = −Kx(t). Inserendolo nella dinamica di partenza trovi
ẋ = Ax+ B(−Kx) = Ax−BKx= (A−BK)x.
Gli autovalori a ciclo chiuso sono quelli di A−BK. Cambiando K si modifica la dinamica e, se
il sistema è stabilizzabile, si può renderlo asintoticamente stabile.
Nota 1 · Scegliere anche la velocità della risposta
A sinistra sono mostrati gli autovalori iniziali e il semipiano stabile. A destra si vedono
posizioni desiderate. Se il sistema è completamente controllabile, esiste K per ogni scelta di n
autovalori compatibile con un polinomio reale. Per l’esempio di ordine tre,
eig(A) = {λ1, λ2, λ3}
→
eig(A−BK) = {λd
1, λd
2, λd
3}.
Prima di assegnare i poli
Il rango di MC stabilisce quanti stati sono controllabili. Se il rango è inferiore all’ordine, i modi
della parte non controllabile rimangono fissi e occorre verificare separatamente la loro
stabilità.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 404–407, figura 11.3 e teorema 11.16.
Note sul regolatore di stato

> *[Figura/schema originale presente a pagina 1 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/25 - 14-12-2023 - Note sul regolatore di stato.pdf`]*

### Pagina 2 — ORIGINALE / FOGLIO UNICO  /  RIPASSO E NOTA 2

Scegliere i poli e scrivere la riga dei guadagni
Il disegno del transitorio richiama tempo di salita, sovraelongazione e tempo di assestamento.
Per una coppia dominante del secondo ordine con 0 < ζ< 1,
s1,2 = −ζωn± jωn√1 −ζ2.
La distanza dall’asse immaginario è ζωn. L’inviluppo decade come e−ζωnt. Nella stima al 5% del
foglio Ta≈
3
ζωn. Per il modello standard senza zeri la sovraelongazione relativa è e
−π
ζ
√1−ζ2 .
Aumentare ζ riduce il picco. La stima del tempo è indicativa se intervengono altri modi o zeri.
Nota 2 · Eseguire il prodotto B con K nella base canonica
Con P(s) = s3 + a1s2 + a2s+ a3 si ha Bc= (0, 0, 1)T. Rispetta l’ordine scritto nelle note, Kc=
[k3c, k2c, k1c].
BcKc=
(
0
0
1)
(k3ck2ck1c) =
(
0
0
k3c
0
0
k2c
0
0
k1c)
.
Quindi cambia solo l’ultima riga e la matrice resta in forma canonica di controllo.
Ac−BcKc=
(
0
0
−a3 −k3c
1
0
−a2 −k2c
0
1
−a1 −k1c)
.
Per PD= s3 + d1s2 + d2s+ d3 il principio d’identità dei polinomi fornisce tre equazioni
indipendenti.
Kc= [d3 −a3, d2 −a2, d1 −a1].
Regola di lettura
Il primo guadagno della riga modifica il termine noto. Il secondo modifica il coefficiente di s e il
terzo quello di s2. Questo resta vero anche quando si numerano gli indici in un altro ordine.
Note sul regolatore di stato

> *[Figura/schema originale presente a pagina 2 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/25 - 14-12-2023 - Note sul regolatore di stato.pdf`]*

### Pagina 3 — ORIGINALE / FOGLIO UNICO  /  NOTA 3 E CONFRONTO FINALE

Tre metodi per progettare il regolatore
Nel disegno la retroazione è già espressa in FCC. In
generale le matrici A, B sono date in un’altra base. Si
assume un solo ingresso e ρ(MC) = n per poter
assegnare tutti i poli.
Metodo 1 · Forma canonica e ritorno alla base originale
1. Ricava Ac, Bc dal polinomio caratteristico di A.
2. Trova Kc tramite l’identità fra polinomi.
3. Confronta la matrice di controllabilità originale con quella canonica.
4. Trasforma il guadagno nella base fisica con K= KcT−1.
Infatti, per x= Tz, Ã = T−1AT e B̃ = T−1B. In ogni colonna le coppie TT−1 si semplificano e
si ottiene
M̃C= [T−1B, T−1AB, …, T−1An−1B] = T−1MC.
Ponendo M̃C= MCc si ricava direttamente T−1 = MCcM−1
C.
Metodo 2 · Formula di Ackermann
Si lavora sulle matrici iniziali. Con la numerazione per potenze usata in fondo alle note, PD=
s3 + d2s2 + d1s+ d0 dà PD(A) = A3 + d2A2 + d1A+ d0I.
K= [0, …, 0, 1]M−1
CPD(A).
Metodo 3 · Confronto diretto
Poni la riga incognita K nella matrice A−BK, sviluppa det(sI−A+ BK) e imponi l’identità
con PD(s). Risolvi le equazioni nei guadagni.
Perché la slide distingue il primo e il terzo metodo
Nel primo, in FCC, ogni equazione determina un solo guadagno. Nel terzo, in coordinate
generiche, le n equazioni lineari possono contenere più guadagni insieme. La prossima pagina
mostra questa differenza sui numeri.
Note sul regolatore di stato

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/25 - 14-12-2023 - Note sul regolatore di stato.pdf`]*

### Pagina 4 — ORIGINALE / INTEGRAZIONE  /  SISTEMA DELLA DISPENSA 22

Un unico progetto verificato con i tre metodi
Riprendiamo A= diag(−3, −1, 2) e B= (2, −1, 1)T. Scegliamo come esempio i poli
−2, −4, −5, dunque PD= (s+ 2)(s+ 4)(s+ 5) = s3 + 11s2 + 38s+ 40. Il polinomio iniziale è
P= s3 + 2s2 −5s−6.
1 · Con la forma di controllo
Le differenze, dal termine noto verso i gradi maggiori, sono 40 −(−6) = 46, 38 −(−5) = 43 e
11 −2 = 9. Perciò Kc= [46, 43, 9]. Con la matrice della dispensa 22,
T=
(
−4
6
3
−2
−1
4
2
−1
1 )
,
K= KcT−1 = (−1
10 2
56
5 ).
Controllo rapido senza invertire di nuovo T. Moltiplicando la riga trovata per le tre colonne di T
devi riottenere 46, 43, 9.
2 · Con Ackermann
MC=
(
2
−1
1
−6
1
2
18
−1
4 )
,
[0, 0, 1]M−1
C
= ( 1
20
1
6
1
15).
Essendo A diagonale, PD(A) = diag(PD(−3), PD(−1), PD(2)) = diag(−2, 12, 168).
Moltiplicando la riga per la matrice diagonale si ottiene ancora [−1
10, 2, 56
5 ].
3 · Nelle coordinate di partenza
Scrivendo K= [a, b, c], lo sviluppo del determinante dà
det(sI−A+ BK) = P(s) + 2a(s+ 1)(s−2) −b(s+ 3)(s−2) + c(s+ 3)(s+ 1).
Dal confronto con PD−P= 9s2 + 43s+ 46 risultano
{
2a−b+ c= 9
−2a−b+ 4c= 43
−4a+ 6b+ 3c= 46
.
K= (−1
10 2
56
5 ),
u= −Kx= 1
10x1 −2x2 −56
5 x3.
I guadagni coincidono. Usando direttamente Kc sullo stato fisico si perderebbe questa verifica,
perché le due righe si riferiscono a coordinate diverse.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 405–408 per l’assegnazione dei poli. I poli numerici di
questa pagina sono una scelta didattica.
Note sul regolatore di stato

> *[Le rimanenti 1 pagine del PDF originale (5–5) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/25 - 14-12-2023 - Note sul regolatore di stato.pdf`.]*


---

## Fonte: `24 - 01-12-2022 - Regolatore lineare e osservabilità.pdf`

- **Data:** 2022-12-01
- **Priorità:** Secondaria/integrativa (2022 — conservata per parti non coperte in 25 e 26)
- **Pagine PDF totali:** 8

### Pagina 1 — ORIGINALE / P. 1  /  ASSEGNAZIONE DEGLI AUTOVALORI

Progettare un regolatore lineare di stato
Controllabilità e stabilità sono proprietà indipendenti. Un sistema instabile può essere
completamente controllabile. Ad esempio ẋ = 2x+ u è instabile a ingresso nullo, ma con u=
−3x diventa ẋ = −x.
Nel disegno il ramo −K riporta lo stato al
nodo d’ingresso. Chiamando r il comando
esterno, u= r−Kx. Per la regolazione
all’origine si pone r= 0.
Teorema di assegnazione arbitraria
Se la coppia (A, B) è completamente controllabile, per ogni polinomio monico reale desiderato
PD di grado n esiste una matrice K tale che det(sI−(A−BK)) = PD(s). Gli eventuali poli
complessi vanno scelti in coppie coniugate per ottenere guadagni reali.
Dimostrazione della slide per un ingresso e tre stati
Passa in forma canonica di controllo con x= Tz. Con P(s) = s3 + a1s2 + a2s+ a3 si ha
Ac=
(
0
0
−a3
1
0
−a2
0
1
−a1)
,
Bc=
(
0
0
1)
.
Nel foglio gli indici dei guadagni seguono quelli dei coefficienti. Scriviamo quindi Kc=
[k3, k2, k1]. Con u= −Kcz si ottiene
Ac−BcKc=
(
0
0
−(a3 + k3)
1
0
−(a2 + k2)
0
1
−(a1 + k1))
.
È ancora una FCC. Il suo polinomio è s3 + (a1 + k1)s2 + (a2 + k2)s+ (a3 + k3). Uguagliando i
coefficienti a quelli di PD= s3 + d1s2 + d2s+ d3,
k1 = d1 −a1,
k2 = d2 −a2,
k3 = d3 −a3.
Se il modello iniziale era già in FCC, il calcolo finisce qui. Altrimenti occorre ancora trasformare
la riga dei guadagni. La pagina seguente sviluppa il passaggio indicato in fondo al foglio.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 404–408, teorema 11.16. Le annotazioni aggiuntive sono
riprese nella dispensa 25.
Regolatore lineare e osservabilità

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/24 - 01-12-2022 - Regolatore lineare e osservabilità.pdf`]*

### Pagina 2 — ORIGINALE / PP. 1–2  /  DUE METODI SULLO STESSO SISTEMA

Ritornare alle coordinate fisiche e usare Ackermann
Se x= Tz, allora u= −Kcz= −KcT−1x. Si legge subito K= KcT−1. La stessa relazione si
ottiene sviluppando
Ac−BcKc= T−1AT−T−1BKcT−1T
= T−1(A−BKcT−1)T= T−1(A−BK)T.
La formula di Ackermann per un solo ingresso e MC invertibile fornisce direttamente K nelle
coordinate iniziali.
K= [0, …, 0, 1]M−1
CPD(A).
Per valutare PD(A) sostituisci s con A e il termine costante con quel numero per I.
1 · Esempio del foglio con Ackermann
A= ( 0
−4
1
0),
B= (0
1),
λ1 = λ2 = −4.
Il polinomio attuale è s2 + 4, quello desiderato (s+ 4)2 = s2 + 8s+ 16. La matrice MC=
[B, AB] = (0
1
1
0) è la propria inversa. Poiché A2 = −4I,
PD(A) = A2 + 8A+ 16I= ( 12
−32
8
12),
K= (0 1)M−1
CPD(A) = (1 0)PD(A) = (12 8).
2 · Confronto in FCC
La matrice di partenza è già canonica. Ora il foglio usa gli indici nell’ordine della riga K=
[k1, k2]. Il primo coefficiente pesa x1.
A−BK= (
0
−4 −k1
1
−k2
),
PA−BK(s) = s2 + k2s+ (4 + k1).
Confronta con s2 + 8s+ 16. Da k2 = 8 e 4 + k1 = 16 ottieni nuovamente K= [12, 8].
Verifica del segno
La legge è u= −12x1 −8x2. La matrice chiusa ha ultima riga [−16, −8], traccia −8 e
determinante 16. Entrambi gli autovalori sono −4. Nel prodotto intermedio di Ackermann la
prima matrice da sommare è A2 = −4I.
Regolatore lineare e osservabilità
### Pagina 3 — ORIGINALE / P. 3  /  QUALI STATI SI DISTINGUONO DALL’USCITA?

Osservabilità e principio di dualità
Con ingresso nullo la risposta libera è yL(t) = CeAtx0. Uno stato x0 ≠0 è non osservabile se su
tutto un intervallo [0, T], T> 0, produce esattamente la stessa uscita dello stato zero, cioè
yL(t) = 0. Per due stati iniziali distinti basta applicare lo stesso ragionamento alla loro
differenza.
La matrice di osservabilità
All’origine le derivate dell’uscita libera sono Cx0, CAx0, CA2x0, … Per Cayley–Hamilton
bastano le prime N condizioni.
MO=
(
C
CA
⋮
CAN−1)
,
XNO= ker MO,
dim XNO= N−ρ(MO).
L’osservabilità completa equivale a ρ(MO) = N. Per il complemento osservabile si può
scegliere XO= Im(MT
O), lo spazio generato dalle righe di MO considerate come vettori
colonna.
Scambiare ingresso e uscita
Al sistema Σ con matrici (A, B, C) si associa il duale Σ̃ con Ã = AT, B̃ = CT, C̃ = BT. La sua
matrice di controllabilità è MT
O. Di conseguenza
• Σ è controllabile se e solo se Σ̃ è osservabile.
• Σ è osservabile se e solo se Σ̃ è controllabile.
• Gli autovalori coincidono perché il determinante è invariante per trasposizione.
Forma canonica di osservabilità
Per G(s) = b0+b1s+…+bN−1sN−1
sN+a1sN−1+…+aN trasponi la forma di controllo. Ao= AT
c ha uni sotto la diagonale
e ultima colonna (−aN, …, −a1)T. Per esempio a ordine tre
Ao=
(
0
1
0
0
0
1
−a3
−a2
−a1)
,
Bo=
(
b0
b1
b2)
,
Co= (0 0 1).
In generale Bo raccoglie i coefficienti del numeratore in ordine crescente e Co= [0, …, 0, 1]. Per
dualità MO ha sempre rango massimo in questa forma.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 414–424, teoremi 11.28 e 11.38.
Regolatore lineare e osservabilità
### Pagina 4 — ORIGINALE / P. 4  /  RAMI IN PARALLELO E KALMAN

Controllabilità, osservabilità e forma minima
Per visualizzare i modi prendi A= diag(λ1, λ2, λ3), B= (b1, b2, b3)T e C= (c1, c2, c3). Ogni
integratore ha una dinamica indipendente ẋk= λkxk+ bku. A destra sono disegnati i
trasferimenti equivalenti.
G(s) = ∑
3
k=1
bkck
s−λk
.
Se bk= 0 il ramo non viene eccitato. Se ck= 0 la sua variabile non si vede nell’uscita. In
entrambi i casi scompare il relativo contributo. Con autovalori distinti basta controllare tutti i
bk e ck. Con autovalori ripetuti occorre tornare ai ranghi. Una realizzazione è minima se e solo
se è completamente controllabile e osservabile.
Forma di Kalman per l’osservabilità
Dopo il segno di fine lezione nella scansione compare la scomposizione in coordinate
osservabili e non osservabili, qui ordinate come nel disegno.
AK= (A11
A21
0
A22
),
BK= (B1
B2
),
CK= (C1 0),
y= C1zO.
żO= A11zO+ B1u,
żNO= A21zO+ A22zNO+ B2u.
Il ramo inferiore può ricevere sia l’ingresso sia il segnale dal blocco superiore. Manca ogni
percorso di ritorno verso l’uscita. Per questo la condizione iniziale della parte inferiore è
invisibile.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 398–399 e 418–423 per il caso diagonale e la
scomposizione. La scritta interna di fine lezione reca la data 03/12/2020. Il nome del file segue la raccolta del 2022.
Regolatore lineare e osservabilità

> *[Figura/schema originale presente a pagina 4 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/24 - 01-12-2022 - Regolatore lineare e osservabilità.pdf`]*


> *[Le rimanenti 4 pagine del PDF originale (5–8) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/24 - 01-12-2022 - Regolatore lineare e osservabilità.pdf`.]*


---
