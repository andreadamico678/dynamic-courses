# 09 — Linearizzazione e Controllabilità (Raggiungibilità)

> **Syllabus di riferimento:** Modulo 3 (Lezione 10) e Modulo 4 (Lezione 12) — Linearizzazione, raggiungibilità, controllabilità a zero, A-invarianza  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `21 - 07-12-2023 - Linearizzazione e controllabilità.pdf`

- **Data:** 2023-12-07
- **Priorità:** Primaria (2023 — nessuna dispensa 2026 presente)
- **Pagine PDF totali:** 12

### Pagina 1 — ORIGINALE / PP. 1–2  /  LEZIONE DEL 2023

Linearizzare intorno a un equilibrio
La linearizzazione sostituisce un modello non lineare con un’approssimazione lineare vicino a
uno specifico punto di lavoro. Si guadagna la possibilità di usare le matrici studiate finora, ma si
perdono informazioni sui termini di ordine superiore.
1 · Scegli l’equilibrio e misura gli scostamenti
Nel modello ẋ = f(x, u) fissa u= 0 e indica con f(x) la dinamica risultante. Sia x=
(x1, …, xN)T tale che f(x) = 0. Al tempo t0 applica una perturbazione δx(t0). Per ogni istante
scrivi x(t) = x+ δx(t).
d
dt(x+ δx) = f(x+ δx).
La funzione f ha N componenti. In ciascuna riga, per i= 1, …, N,
d
dtxi
⏞
0
+ d
dtδxi= fi(x1 + δx1, …, xN+ δxN).
2 · Sviluppa le componenti di f con Taylor
Poni z= δx. Per f sufficientemente regolare,
żi= fi(x)
⏟
0
+ ∑
N
j=1
∂fi
∂xj
(x)zj+ ri(z).
Il resto ri è trascurabile rispetto a ‖z‖ quando z tende a zero. Il termine costante è nullo perché
il punto scelto è un equilibrio. Nel modello al primo ordine restano solo i termini lineari.
3 · Disponi le derivate nella matrice jacobiana
ż = J(x)z,
J(x) =
(
∂f1
∂x1
⋮
∂fN
∂x1
…
⋱
…
∂f1
∂xN
⋮
∂fN
∂xN)x=x
.
Ogni riga corrisponde a un’equazione. Ogni colonna corrisponde alla variabile rispetto a cui si
deriva. Calcola prima le derivate e poi sostituisci le coordinate di equilibrio. Sostituendole
subito perderesti la dipendenza da x.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 461–463, equazioni 12.8–12.14.
Linearizzazione e controllabilità
### Pagina 2 — ORIGINALE / P. 2  /  PRIMO CRITERIO DI LYAPUNOV

Che cosa dice la jacobiana sulla stabilità
Il sistema lineare delle perturbazioni ż = J(x)z si studia con gli autovalori. Per il sistema non
lineare originario, con f di classe C1 vicino all’equilibrio, le conclusioni sono locali.
Spettro della jacobiana
Conclusione sul punto scelto
Tutte le parti reali sono negative.
Equilibrio localmente asintoticamente stabile.
Almeno una parte reale è positiva.
Equilibrio instabile, anche se altri autovalori
hanno parte reale nulla.
Nessuna parte reale è positiva e almeno una è
nulla.
Il solo primo ordine non permette di decidere.
Servono altri strumenti.
Esempio integrativo · un equilibrio per volta
Per ẋ = x−x3 risolvi x(1 −x2) = 0. Trovi −1, 0, 1. La jacobiana scalare è J(x) = 1 −3x2. Nei
punti −1 e 1 assume il valore −2. In zero vale 1. Gli equilibri esterni sono quindi localmente
asintoticamente stabili e quello centrale è instabile. Lo stesso sistema presenta tre
comportamenti locali da studiare separatamente.
Perché il caso nullo è diverso
Confronta tre modelli scalari nell’origine. Tutti hanno J(0) = 0 e dunque danno lo stesso
modello al primo ordine, ż = 0.
Modello
Che cosa succede davvero
ẋ = −x3
A destra di zero lo stato decresce, a sinistra cresce. Si avvicina all’origine
da entrambe le parti.
ẋ = 0
Ogni perturbazione rimane costante. L’origine è stabile senza essere
attrattiva.
ẋ = x3
Lo stato si allontana da zero da entrambi i lati. L’origine è instabile.
Collegamento con Taylor
Nei due esempi cubici il termine che decide il verso del movimento è proprio quello che manca
nel primo ordine. Il criterio per un sistema già lineare e quello per il sistema approssimato
vanno quindi applicati con ipotesi diverse.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF p. 463, teorema 12.15.
Linearizzazione e controllabilità
### Pagina 3 — ORIGINALE / P. 3  /  SOTTOSPAZIO DI RAGGIUNGIBILITÀ

Quali stati posso raggiungere partendo da zero?
Considera ẋ = Ax+ Bu con x(0) = 0. L’evoluzione libera è nulla. Fissa un istante t> 0 e
assegna uno stato obiettivo xf. Lo stato è raggiungibile da zero al tempo t se esiste un
ingresso ammesso tale che
xf= xF(t) = ∫
t
0
eA(t−τ)Bu(τ) dτ.
Il simbolo x usato sul foglio ora indica l’obiettivo. Non è necessario che sia un equilibrio.
Indichiamo con XR(t) l’insieme degli stati raggiungibili al tempo t. Nel modello lineare con
ingressi senza vincoli di ampiezza è un sottospazio. Se u1, u2 portano rispettivamente a v1, v2,
l’ingresso αu1 + βu2 porta a αv1 + βv2.
Calcolo senza scegliere una funzione di ingresso
Il foglio indica che oltre un opportuno t l’insieme si stabilizza, XR(t) = XR(t). Nel modello LTI
continuo qui considerato si ottiene già lo stesso sottospazio per qualunque durata positiva.
MR= (BABA2B… AN−1B),
XR= Im(MR).
L’immagine è lo spazio generato dalle colonne. La lettera ρ della slide indica il rango.
• dim XR= ρ(MR). Ogni colonna indipendente aggiunge una direzione.
• ρ(MR) = N implica XR= X. Il sistema è completamente raggiungibile.
• ρ(MR) < N implica XR≠X. Esistono stati che nessun ingresso realizza da zero.
La parte complementare
Si può scegliere XNR= X⟂
R e scrivere X= XR⊕XNR. Ogni stato è somma unica di una
componente raggiungibile e una ortogonale.
Come interpretare il simbolo di somma diretta
La scelta ortogonale è comoda e si calcola risolvendo MT
Rv= 0. Sono possibili anche altri
complementi diretti. L’insieme di tutti i punti esterni a XR da solo non sarebbe un sottospazio,
perché non contiene lo zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 393–398, in particolare teorema 11.6. Il libro usa
«controllabilità» per il test di rango nel continuo.
Linearizzazione e controllabilità
### Pagina 4 — ORIGINALE / P. 4  /  CONTROLLABILITÀ E REVERSIBILITÀ

Raggiungere uno stato e riportarlo a zero
A sinistra si parte dall’origine e si arriva allo stato assegnato. A destra si parte da uno stato dato
e lo si vuole portare all’origine in un tempo finito. Il secondo problema definisce la
controllabilità a zero. Il sottospazio di tali stati iniziali è XC⊆X.
Le due condizioni nella formula di Lagrange
Con Ft(u) = ∫t
0 eA(t−τ)Bu(τ) dτ le equazioni diventano
Problema
Vincolo
Contributo richiesto
Raggiungibilità
x(0) = 0
Ft(u) = xf
Controllabilità
x(t) = 0
Ft(u) = −eAtx0
Per controllare a zero occorre compensare il moto libero. Le frecce dei due disegni esprimono il
cambio di obiettivo. L’ingresso che riporta all’origine può essere diverso da quello dell’andata.
Perché i due sottospazi coincidono nel continuo
XR è invariante per A, come si dimostra nell’ultima pagina. Anche eAt ed e−At mandano XR in
sé. Quindi x0 ∈XR se e solo se −eAtx0 ∈XR. A tempo continuo la matrice di transizione è
sempre invertibile, anche per A singolare. Si ottiene XR= XC.
Nel discreto la transizione è Ak. In generale XR⊆XC. Se A è invertibile, anche le sue potenze
lo sono e si ha nuovamente uguaglianza.
Controesempio discreto
Per x(k+ 1) = 0x(k) + 0u(k) da zero si raggiunge solo zero. Da qualunque stato iniziale si
arriva però a zero in un passo. Dunque XR= {0} e XC= R nel caso scalare. La dinamica
cancella lo stato precedente.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 4 per l’invertibilità della transizione e cap. 11 per la
controllabilità nel continuo.
Linearizzazione e controllabilità

> *[Figura/schema originale presente a pagina 4 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/21 - 07-12-2023 - Linearizzazione e controllabilità.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  ESEMPIO DI UN VINCOLO FISICO

Due condensatori e un induttore in serie
Scegli x1 = VC1, x2 = VC2 e x3 = i. L’ingresso è Vu. La
corrente è comune ai due condensatori e la somma delle
cadute è la tensione applicata.
x3 = C1ẋ1 = C2ẋ2,
Vu= x1 + x2 + Lẋ3.
Quindi ẋ1 = x3
C1, ẋ2 = x3
C2, ẋ3 = Vu−x1−x2
L
. Si ricavano
A=
(
0
0
−1
L
0
0
−1
L
1
C1
1
C2
0 )
,
B=
(
0
0
1
L)
.
Il prodotto da controllare nella scansione
Moltiplicando la terza riga di A per la terza colonna compare un termine non nullo.
A2 =
(
−
1
LC1
−
1
LC2
0
−
1
LC1
−
1
LC2
0
0
0
−
1
C1+ 1
C2
L
)
.
MC= MR=
(
0
0
1
L
1
LC1
1
LC2
0
0
0
−
1
C1+ 1
C2
L2
)
.
L’ultimo elemento è indicato come zero sul foglio. Il calcolo completo dà A2B= −
1
C1+ 1
C2
L
B. Il
risultato sul rango rimane identico. Le prime due colonne sono indipendenti e la terza è
multipla della prima. Pertanto ρ(MC) = 2 < 3.
La ragione fisica della direzione mancante
d
dt(C1x1 −C2x2) = i−i= 0.
La differenza fra le cariche resta costante per qualunque ingresso. Partendo da zero si possono
raggiungere soltanto gli stati sul piano C1x1 = C2x2.
Prova immediata
Se C1 = C2 e parti con tensioni nulle, non puoi portare il primo condensatore a 1 V lasciando il
secondo a 0 V. Qualunque corrente modificherebbe allo stesso modo entrambe le tensioni.
Linearizzazione e controllabilità

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/21 - 07-12-2023 - Linearizzazione e controllabilità.pdf`]*

### Pagina 6 — ORIGINALE / PP. 5–6  /  VERSO LA FORMA DI KALMAN

Scegliere la base e dimostrare l’invarianza
Per capacità generiche una base del piano controllabile usa la direzione della corrente (0, 0, 1)T
e la direzione ( 1
C1, 1
C2, 0)
T. Una normale al piano è (C1, −C2, 0)T.
La base semplice riportata nella slide
La scelta (1, 1, 0)T per la seconda direzione vale con C1 = C2 nelle variabili di tensione
adottate. In questo caso
XC= span{(0, 0, 1)T, (1, 1, 0)T}.
Per il complemento ortogonale imponi che il vettore (a, b, c)T sia ortogonale a entrambe le
colonne. Devi avere c= 0 e a+ b= 0. Perciò XNC= span{(1, −1, 0)T}. Inserisci prima la base
controllabile e poi quella complementare.
T=
(
0
0
1
1
1
0
1
−1
0 )
,
x= Tz.
Si legge z1 = x3, z2 = x1+x2
2
, z3 = x1−x2
2
. Il terzo valore è costante e rende immediato il
significato della nuova coordinata.
Dimostrazione dell’invarianza per A
Un sottospazio è A-invariante se per ogni suo vettore x anche Ax gli appartiene. Se x∈XR,
allora
x= ∑
N−1
k=0
AkBvk
⟹
Ax= ∑
N−1
k=0
Ak+1Bvk.
Tutte le colonne che compaiono sono già in MR tranne quelle di ANB. Per Cayley–Hamilton,
scrivendo il polinomio caratteristico monico, ANB= −∑N−1
k=0 akAkB. Anche queste colonne
sono combinazioni delle precedenti. Si conclude che AXR⊆XR.
Continuazione della lezione
In fondo al foglio 6 compare il titolo «Forma canonica di Kalman». La trattazione riprende nella
dispensa 22. L’invarianza appena provata spiega il blocco nullo che comparirà nella nuova
matrice di stato.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 397–403, teoremi 11.6 e 11.14, e appendice G.
Linearizzazione e controllabilità

> *[Le rimanenti 6 pagine del PDF originale (7–12) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/21 - 07-12-2023 - Linearizzazione e controllabilità.pdf`.]*


---
