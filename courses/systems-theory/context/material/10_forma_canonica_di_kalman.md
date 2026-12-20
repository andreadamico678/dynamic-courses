# 10 — Forma Canonica di Kalman

> **Syllabus di riferimento:** Modulo 4 (Lezione 12) — Decomposizione e forma canonica di Kalman per la controllabilità e stabilizzabilità  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `22 - 12-12-2023 - Forma canonica di Kalman.pdf`

- **Data:** 2023-12-12
- **Priorità:** Primaria (2023)
- **Pagine PDF totali:** 10

### Pagina 1 — ORIGINALE / P. 1  /  CONTINUAZIONE DEL FOGLIO C4

Costruire la forma canonica di Kalman
Il foglio riprende la dimostrazione del 7 dicembre. Lo spazio generato dalle colonne di MC=
[B, AB, …, AN−1B] è invariante per A. Il prodotto per A sposta in avanti le potenze. L’unico
termine nuovo, ANB, si esprime con i precedenti per Cayley–Hamilton. Si può quindi scegliere
una base che separi le direzioni controllabili dalle altre.
1 · Organizza le colonne della nuova base
Sia ρ(MC) = m. Prendi m colonne indipendenti di MC come base T1 di XC. Completa con N−
m colonne T2 indipendenti dalle prime e tra loro. Si ottiene T= [T1 T2], invertibile per
costruzione. Definisci x= Tz e partiziona l’inversa per righe.
T−1 = (U1
U2
),
T−1T= (U1T1
U2T1
U1T2
U2T2
) = (Im
0
0
IN−m
).
Le prime m righe estraggono z1 e le altre estraggono z2. In particolare U2T1 = 0.
2 · Trasforma il modello
AK= T−1AT= (U1AT1
U2AT1
U1AT2
U2AT2
) = (A11
0
A12
A22
),
BK= T−1B= (U1B
U2B) = (B1
0 ).
3 · Giustifica i due zeri
Le colonne di AT1 appartengono a XC per invarianza, dunque AT1 = T1H per una matrice H.
Ne segue U2AT1 = U2T1H= 0. Le colonne di B fanno parte di MC, perciò B= T1R per una
matrice R e U2B= 0.
Un errore da evitare
Da U2T1 = 0 da solo non segue che si possa inserire una matrice arbitraria tra U2 e T1. La
proprietà che lo permette nel nostro caso è l’invarianza di XC rispetto ad A.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 401–403, definizione 11.13 e teorema 11.14.
Forma canonica di Kalman
### Pagina 2 — ORIGINALE / PP. 2–3  /  DIMENSIONE E STABILIZZABILITÀ

Leggere i blocchi e riconoscere i modi fissi
Il blocco superiore rappresenta la parte
controllabile z1 = zC. Quello inferiore
rappresenta z2 = zNC. La matrice A11 è di
ordine m e B1 ha m righe.
ż1 = A11z1 + A12z2 + B1u,
ż2 = A22z2.
L’ingresso non può modificare z2 né direttamente né passando per z1. Invece z2 può disturbare
la parte controllabile attraverso A12. I modi non raggiungibili sono nel blocco A22. La matrice è
triangolare a blocchi e il polinomio caratteristico è il prodotto dei due polinomi diagonali.
Il rango non cambia cambiando rappresentazione
Per Ã = T−1AT, B̃ = T−1B si ha ÃkB̃ = T−1AkB. In ogni prodotto si semplificano le coppie
TT−1.
M̃C= [T−1B, T−1AB, …, T−1AN−1B] = T−1MC.
Dato che T−1 è invertibile, ρ(M̃C) = ρ(MC). Una nuova base evidenzia le direzioni già
controllabili senza crearne altre.
Quali sistemi si possono stabilizzare?
Un sistema continuo è stabilizzabile se esiste una retroazione u= −Kx con tutti gli autovalori
a ciclo chiuso a parte reale negativa. Se è completamente controllabile si possono assegnare
tutti i poli. Altrimenti ogni autovalore di A22 deve già avere parte reale strettamente negativa.
Attenzione alla frontiera
Nel foglio sono evidenziati i modi a parte reale positiva. Anche quelli con parte reale zero
devono essere controllabili per ottenere stabilità asintotica. In coordinate di Kalman la
retroazione modifica solo la prima riga di blocchi, perché la parte inferiore di BK è nulla.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 399–406 per similitudine, decomposizione e assegnazione
dei poli.
Forma canonica di Kalman

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/22 - 12-12-2023 - Forma canonica di Kalman.pdf`]*

### Pagina 3 — ORIGINALE / P. 3  /  TRE INTEGRATORI IN CASCATA

La forma canonica di controllo
La forma di Kalman separa le parti controllabile e non controllabile. La forma canonica di
controllo (FCC) organizza invece una realizzazione SISO come una catena di integratori. La
slide parte dall’equazione
y(3) + a1ÿ + a2ẏ + a3y= u.
Con condizioni iniziali nulle, (s3 + a1s2 + a2s+ a3)Y(s) = U(s). La funzione di trasferimento
è
G(s) = Y(s)
U(s) =
1
s3 + a1s2 + a2s+ a3
.
Scegli x1 = y, x2 = ẏ, x3 = ÿ. La terza derivata si calcola usando l’equazione stessa. Bastano tre
stati.
ẋ1 = x2,
ẋ2 = x3,
ẋ3 = −a3x1 −a2x2 −a1x3 + u.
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
,
Cc= (1 0 0),
D= 0.
Leggi lo schema da sinistra a destra. Il sommatore produce ẋ3. Il primo integratore restituisce
x3, il secondo x2, il terzo x1. I rami di ritorno moltiplicano rispettivamente per −a1, −a2, −a3.
L’uscita è x1, da cui Cc= [1, 0, 0].
Come controllare l’ordine dei coefficienti
Nell’ultima riga di Ac scrivi prima l’opposto del termine noto e poi gli opposti dei coefficienti
delle potenze crescenti. Qui il termine noto si chiama a3. Nella formula generale della pagina
seguente si chiamerà a0.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 6 per le realizzazioni e cap. 11 per la retroazione di stato.
Forma canonica di Kalman

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/22 - 12-12-2023 - Forma canonica di Kalman.pdf`]*

### Pagina 4 — ORIGINALE / P. 4  /  DERIVATE DELL’INGRESSO E TERMINE DIRETTO

Che cosa cambia con un numeratore non costante
Aggiungi alla parte destra dell’equazione le derivate dell’ingresso,
y(3) + a1ÿ + a2ẏ + a3y= β0u+ β1u̇ + β2ü.
Con dati iniziali nulli si ottiene (s3 + a1s2 + a2s+ a3)Y= (β0 + β1s+ β2s2)U. La nuova
funzione è quella della pagina precedente moltiplicata per il numeratore.
G1(s) =
β2s2 + β1s+ β0
s3 + a1s2 + a2s+ a3
= G(s)(β0 + β1s+ β2s2).
La catena resta la stessa. Con stato iniziale nullo X1 = GU, X2 = sX1 e X3 = s2X1. I tre rami
rossi producono y= β0x1 + β1x2 + β2x3. Ora x1 è la variabile interna della catena e può essere
diversa da y.
Caso generale di ordine N
Poniamo P(s) = sN+ ∑N−1
k=0 aksk. La matrice Ac ha uni sulla sopradiagonale, ultima riga
(−a0, −a1, …, −aN−1) e zeri altrove. Si pone Bc= (0, …, 0, 1)T, Cc= (β0, …, βN−1) e Dc= βN.
F(s) =
∑N−1
k=0 βksk
P(s)
+ βN.
Se numeratore e denominatore hanno lo stesso grado
Esegui prima la divisione. Per F= 2s2+7s+5
s2+3s+2 trovi 2 +
s+1
s2+3s+2. Allora D= 2 e Cc= [1, 1] usando
il resto. In generale con denominatore monico e numeratore ∑bksk si usa βk= bk−bNak per
k< N.
Forma canonica di Kalman

> *[Figura/schema originale presente a pagina 4 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/22 - 12-12-2023 - Forma canonica di Kalman.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  DIMOSTRAZIONE ED ESEMPIO DI ORDINE TRE

Perché la forma di controllo ha rango pieno
Nel caso cubico con Ac, Bc di pagina 3 moltiplica successivamente per Ac.
MCc= [Bc, AcBc, A2
cBc] =
(
0
0
1
0
1
−a1
1
−a1
a2
1 −a2)
.
Invertendo l’ordine delle colonne si ottiene una matrice triangolare con tutti 1 sulla diagonale.
Il rango è quindi 3 per qualunque scelta dei coefficienti. La stessa struttura vale in ordine N.
Viceversa una coppia SISO completamente controllabile si può portare in FCC con x= Pz,
Ac= P−1AP, Bc= P−1B, Cc= CP, Dc= D. Dall’invarianza della dimensione ricaviamo
anche la matrice di passaggio, P= MCM−1
Cc.
Esempio della slide
A= diag(−3, −1, 2),
B=
(
2
−1
1 )
,
C= (2 1 2).
Il sistema è instabile perché ha l’autovalore 2. Il polinomio è D(s) = (s−2)(s+ 1)(s+ 3) =
s3 + 2s2 −5s−6. Si ha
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
ρ(MC) = 3.
La diagonalità rende immediata l’inversione. Sommando i contributi si trova
G(s) =
4
s+ 3 −
1
s+ 1 +
2
s−2 =
5s2 + 3s+ 4
s3 + 2s2 −5s−6.
Ac=
(
0
0
6
1
0
5
0
1
−2)
,
Bc=
(
0
0
1)
,
Cc= (4 3 5).
Controllo aggiuntivo
Qui P= (
−4
6
3
−2
−1
4
2
−1
1
). Verifica AP= PAc, PBc= B e CP= Cc. Se ricavi la realizzazione
dalla sola funzione di trasferimento, fai attenzione alle cancellazioni. Il denominatore ridotto
può avere ordine inferiore a quello dello stato originale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 397–402 e 405–408. Il riquadro iniziale del foglio 5 è
bianco nella copia fornita.
Forma canonica di Kalman

> *[Le rimanenti 5 pagine del PDF originale (6–10) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/22 - 12-12-2023 - Forma canonica di Kalman.pdf`.]*


---

## Fonte: `23 - 12-12-2023 - Note sulla forma di Kalman.pdf`

- **Data:** 2023-12-12
- **Priorità:** Complementare (2023)
- **Pagine PDF totali:** 5

### Pagina 1 — ORIGINALE / FOGLIO UNICO  /  PRIMA DIMOSTRAZIONE

Perché le righe dell’inversa annullano lo spazio
controllabile
Dato ẋ = Ax+ Bu, A∈Rn×n, supponi ρ(MC) = m< n, dove MC= [B, AB, …, An−1B]. La
parte controllabile ha dimensione m e il complemento ha dimensione n−m. Costruisci T=
[T1 T2] mettendo prima una base di XC e poi una base complementare.
Per un solo ingresso puoi prendere le colonne B, AB, …, Am−1B finché sono indipendenti. Con
più ingressi seleziona m colonne indipendenti dall’intera matrice.
T−1 = (U1
U2
),
(U1T1
U2T1
U1T2
U2T2
) = (Im
0
0
In−m
).
Il blocco U1 ha m righe e U2 ne ha n−m. Da U2T1 = 0 segue che ogni riga di U2 è ortogonale a
ogni colonna di T1. Se v∈XC esiste una colonna w tale che v= T1w. Pertanto
U2v= U2T1w= 0
∀v∈XC.
Il passaggio segnato in rosso usa l’invarianza. Poiché anche ogni colonna di AT1 è in XC, si ha
U2AT1 = 0. Allo stesso modo U2B= 0.
Trasformazione completa, compresa l’uscita
Per x= Tz e y= Cx ottieni
AK= T−1AT= (A11
0
A12
A22
),
BK= T−1B= (B1
0 ),
CK= CT= (C1 C2),
C1 = CT1,
C2 = CT2.
Significato delle nuove coordinate
Le ultime n−m coordinate di z= T−1x sono U2x. Ogni stato raggiunto partendo da zero le ha
tutte nulle. Per questo la condizione U2v= 0 è un modo pratico per riconoscere il sottospazio
controllabile del sistema continuo.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 401–403, teorema 11.14. Per il cambio di coordinate si usa la
stessa convenzione della dispensa 22.
Note sulla forma di Kalman
### Pagina 2 — ORIGINALE / FOGLIO UNICO  /  KALMAN E CATENA DI INTEGRATORI

Due schemi che rispondono a domande diverse
La decomposizione di Kalman evidenzia quali stati sono influenzati dall’ingresso. In verde si
trova la parte controllabile di dimensione m, in azzurro la parte non controllabile di
dimensione n−m.
ż1 = A11z1 + B1u+ A12z2,
ż2 = A22z2,
y= C1z1 + C2z2.
Il ramo rosso trasferisce l’effetto di z2 su z1. Anche se il comando non può eccitare z2, un suo
valore iniziale diverso da zero può comparire nell’uscita.
La forma canonica di controllo di ordine tre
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
,
Cc= (β0 β1 β2).
La catena pura fra u e x1 dà G(s) =
1
s3+a1s2+a2s+a3. I rami aggiunti prelevano x1, x2, x3 e
formano y= β0x1 + β1x2 + β2x3. In forma ingresso–uscita,
y(3) + a1ÿ + a2ẏ + a3y= β0u+ β1u̇ + β2ü.
Con dati iniziali nulli Y(s)(s3 + a1s2 + a2s+ a3) = U(s)(β0 + β1s+ β2s2), quindi
G1(s) = G(s)(β0 + β1s+ β2s2) =
β2s2 + β1s+ β0
s3 + a1s2 + a2s+ a3
.
Note sulla forma di Kalman

> *[Figura/schema originale presente a pagina 2 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/23 - 12-12-2023 - Note sulla forma di Kalman.pdf`]*

### Pagina 3 — ORIGINALE / FOGLIO UNICO  /  ESERCIZIO SVOLTO

Costruire una realizzazione dalla funzione
assegnata
Nel foglio si chiede una realizzazione in forma canonica di controllo e la relativa matrice di
controllabilità per
G(s) =
s+ 4
(s+ 1)(s+ 2)(s+ 3).
1 · Espandi il denominatore e leggi i coefficienti
(s2 + 3s+ 2)(s+ 3) = s3 + 3s2 + 3s2 + 9s+ 2s+ 6
= s3 + 6s2 + 11s+ 6.
Nell’ultima riga di Ac vanno gli opposti dei coefficienti dal termine noto a quello in s2. Nella
riga Cc vanno i coefficienti del numeratore 4 + s+ 0s2 nello stesso ordine.
Ac=
(
0
0
−6
1
0
−11
0
1
−6)
,
Bc=
(
0
0
1)
,
Cc= (4 1 0),
D= 0.
2 · Calcola le tre colonne
AcBc=
(
0
1
−6)
,
A2
c=
(
0
−6
36
0
−11
60
1
−6
25)
,
A2
cBc=
(
1
−6
25)
.
Moltiplicare per Bc equivale a selezionare la terza colonna. Il 25 in basso a destra deriva da
−11 + 36. Affiancando i risultati si trova
MC= [Bc, AcBc, A2
cBc] =
(
0
0
1
0
1
−6
1
−6
25)
.
Il determinante è −1 e il rango è 3. La forma canonica di controllo è completamente
controllabile. La controdiagonale di uni permette la stessa conclusione in ordine generico.
Verifica sull’uscita
Il sistema fornisce X1
U=
1
s3+6s2+11s+6 e X2 = sX1. Pertanto Y= 4X1 + X2 = (4 + s)X1. Si
recupera il rapporto assegnato nell’esercizio.
Note sulla forma di Kalman

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/23 - 12-12-2023 - Note sulla forma di Kalman.pdf`]*

### Pagina 4 — ORIGINALE / FOGLIO UNICO  /  PASSAGGIO FINALE A LAPLACE

Perché il blocco non controllabile sparisce da G
Nel passaggio dallo schema nel tempo a quello in s gli integratori diventano 1
s. Lo schema di
destra assume stato iniziale nullo. Nel caso scalare indicato nelle note poniamo A11 = a11,
A22 = a22 e A12 = a12 reali. Con la retroazione interna positiva il singolo ramo si riduce a
1
s
1 −a11
s
=
1
s−a11
.
Per il ramo inferiore il segnale di ingresso è 0 ⋅U(s). La semplificazione completa si legge nei
due contributi all’uscita.
Y1(s) =
C1
s−a11
[B1U(s) +
a12
s−a22
⋅0 ⋅U(s)],
Y2(s) =
C2
s−a22
⋅0 ⋅U(s) = 0.
Poiché Y= Y1 + Y2, resta G(s) = C1
B1
s−a11. Per blocchi di dimensione qualsiasi si ottiene
G(s) = C1(sI−A11)−1B1.
Se il blocco inferiore parte da uno stato diverso da zero
Ricompare Z2(s) = (sI−A22)−1z2(0). Può influire su y attraverso C2 oppure attraverso A12 e
C1. Lo studio della sola funzione di trasferimento potrebbe quindi trascurare un modo interno
instabile.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 401–403 per la struttura di Kalman e pp. 198–201 per la
funzione di trasferimento.
Note sulla forma di Kalman

> *[Figura/schema originale presente a pagina 4 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/23 - 12-12-2023 - Note sulla forma di Kalman.pdf`]*


> *[Le rimanenti 1 pagine del PDF originale (5–5) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/23 - 12-12-2023 - Note sulla forma di Kalman.pdf`.]*


---
