# 06 — Matrice di Transizione, Formula di Lagrange, Sylvester e Lyapunov

> **Syllabus di riferimento:** Modulo 2 (Lezioni 4–5) — Formula di Lagrange, e^(At), risolvente (sI-A)^(-1), Cayley-Hamilton, Sylvester, equazione di Lyapunov  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `14 - 10-11-2026 - Matrice di transizione.pdf`

- **Data:** 2026-11-10
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 9

### Pagina 1 — ORIGINALE / P. 1  /  MODELLO INGRESSO–USCITA

Evoluzione libera ed evoluzione forzata
Il sistema SISO della slide ha un solo ingresso u e una sola uscita y. Con coefficienti costanti e
aN≠0 l’equazione di ordine N è
∑
N
i=0
aiy(i)(t) = ∑
M
i=0
biu(i)(t).
La derivata di ordine zero è la funzione stessa. Definiamo P(s) = ∑N
i=0 aisi e Q(s) = ∑M
i=0 bisi.
La condizione di realizzabilità indicata nel foglio, N≥M, rende proprio il rapporto Q
P. Se N=
M può esserci un collegamento diretto.
Che cosa aggiungono le condizioni iniziali
Nella convenzione unilatera indichiamo con 0 l’istante iniziale, qui 0− per includere eventuali
salti all’accensione. Assumiamo nulle prima dell’avvio le condizioni iniziali dell’ingresso. Per
ogni derivata di y si sottraggono termini iniziali che, portati a destra, cambiano segno.
P(s)Y(s) = Q(s)U(s) + Hy(s),
Hy(s) = ∑
N−1
i=0
∑
N−1−i
j=0
ai+j+1sjy(i)(0).
Per leggere la doppia somma fissa l’ordine i del dato iniziale. Il dato y(0) riceve potenze da s0 a
sN−1, mentre y(N−1)(0) riceve solo il fattore aN. L’esponente j è necessario anche se si
distingue poco nella scansione.
Y(s) = YF(s) + YL(s),
YF(s) = Q(s)
P(s)U(s),
YL(s) = Hy
s
P(s).
• L’evoluzione forzata è la risposta all’ingresso, a stato iniziale nullo.
• L’evoluzione libera dipende dallo stato iniziale, con ingresso nullo.
Una distinzione che torna negli esercizi
Un circuito RC già carico si scarica anche a generatore spento. Se accendi il generatore, alla
scarica libera si somma la carica che avresti partendo da zero. La parte forzata può quindi
contenere anche un transitorio.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 6, pp. 189–199. Il termine d’ingresso iniziale nel caso
generale è esplicitato nella pagina seguente.
Matrice di transizione
### Pagina 2 — ORIGINALE / PP. 1–2  /  ESEMPIO E NOTA 1

Come si trasforma una derivata di ordine n
L’esempio del secondo ordine
a2ÿ + a1ẏ + a0y= b1u̇ + b0u.
Applichiamo il teorema della derivata, tenendo per ora anche u(0).
a2[s2Y−sy(0) −ẏ(0)] + a1[sY−y(0)] + a0Y
= b1[sU−u(0)] + b0U.
Raccogliendo le incognite a sinistra si ottiene
(a2s2 + a1s+ a0)Y= (b1s+ b0)U+ a2sy(0) + a2ẏ(0) + a1y(0) −b1u(0).
Nel foglio si assume u(0−) = 0. Dividendo per il polinomio a sinistra,
YF=
b1s+ b0
a2s2 + a1s+ a0
U,
YL= (a2s+ a1)y(0) + a2ẏ(0)
a2s2 + a1s+ a0
.
Quando si può cancellare u(0)?
Solo se il dato iniziale scelto è nullo o il coefficiente che lo moltiplica è zero. Per un gradino che
parte in 0 si ha u(0−) = 0, u(0+) = 1. Usando 0− si conta anche l’impulso nella derivata del
gradino. Con un ingresso già attivo si sottrae da Hy la somma analoga Hu, costruita con
M, bi, u.
Perché compaiono quelle potenze di s
Poni F= L[f]. Una prima applicazione dà L[f′] = sF−f(0). Applicando la stessa regola a f′
ottieni
L[f″] = sL[f′] −f′(0) = s2F−sf(0) −f′(0).
A ogni iterazione moltiplichi tutto per s e sottrai l’ultimo dato iniziale. Dopo n passaggi vale
L[f(n)] = snF(s) −∑
n−1
i=0
sn−1−if(i)(0).
Controllo per n= 3. I termini da sottrarre sono s2f(0), sf′(0) e f″(0). Il dato con più derivate
ha la potenza di s più bassa.
Matrice di transizione
### Pagina 3 — ORIGINALE / PP. 1–3  /  FORMULA DI LAGRANGE E PROPRIETÀ 1–4

Come si propaga lo stato nel tempo
Per ẋ = Ax+ Bu, y= Cx e x(0) = x0, la stessa separazione si legge direttamente dalla
formula di Lagrange.
x(t) = eAtx0
⏟
xL(t)
+ ∫
t
0
eA(t−τ)Bu(τ) dτ
⏟
xF(t)
.
Il primo termine trasporta fino a t lo stato già presente. Nell’integrale l’ingresso agisce
all’istante τ. Da lì restano t−τ unità di tempo per evolvere. Si sommano tutti questi contributi.
Moltiplicando per C si ottiene l’uscita. Con x0 = 0 risulta G(s) = C(sI−A)−1B= Y(s)
U(s).
La matrice di transizione
Con A quadrata costante, l’esponenziale di matrice è definito dalla serie convergente
Φ(t) = eAt= ∑
∞
k=0
Aktk
k!
= I+ At+ A2t2
2!
+ A3t3
3!
+ ….
Le potenze sono prodotti di matrici, con A0 = I. Quindi Φ(0) = I.
Proprietà
Risultato e interpretazione
1 · Diagonale
Se A= diag(λ1, …, λN) allora Φ(t) = diag(eλ1t, …, eλNt). Gli zeri fuori
diagonale restano zeri.
2 · Derivata
Φ̇(t) = AΦ(t) = Φ(t)A. Basta derivare la serie e raccogliere un fattore
A.
3 · Composizione
eAteAτ= eA(t+τ). Due intervalli consecutivi con la stessa dinamica
equivalgono a un intervallo di durata totale t+ τ.
4 · Inversa
eAte−At= e−AteAt= I. Vale anche se A è singolare.
Come verificare Lagrange
Derivando l’integrale compare il termine al bordo e0Bu(t) = Bu(t). La derivata dei due
esponenziali genera Ax(t). A t= 0 l’integrale si annulla e resta x0. Sono soddisfatte sia
l’equazione sia la condizione iniziale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 100–102, definizione 4.1 e proposizioni 4.2, 4.4–4.6, e § 4.3.
Matrice di transizione
### Pagina 4 — ORIGINALE / P. 3  /  PROPRIETÀ 5–6 E CAYLEY–HAMILTON

Dal cambio di base allo sviluppo di Sylvester
5 · Similitudine. Se Ã = T−1AT, nei prodotti compaiono coppie TT−1 = I. Per esempio
(T−1AT)
2 = T−1A2T. In generale Ãk= T−1AkT. Usando la serie,
eÃt= ∑
∞
k=0
T−1AkTtk
k!
= T−1eAtT.
6 · Diagonalizzazione. Se T−1AT= Δ è diagonale, allora eΔt= T−1eAtT. Per tornare alle
coordinate di partenza si usa eAt= TeΔtT−1.
Perché bastano N potenze
Sia P(λ) = ∑N
k=0 akλk il polinomio caratteristico di A∈RN×N. Per il teorema di Cayley–
Hamilton la matrice annulla il proprio polinomio. Il termine costante diventa a0I e lo zero è una
matrice.
P(A) = ∑
N
k=0
akAk= 0
⟹
AN= −1
aN
∑
N−1
k=0
akAk.
Ad esempio P(s) = s2 + as+ b dà A2 = −aA−bI. Moltiplicando per A e sostituendo di nuovo
si ottiene A3 = (a2 −b)A+ abI. Si possono così ridurre anche tutte le potenze superiori.
Raccogliendo i coefficienti nella serie esponenziale si arriva allo sviluppo di Sylvester.
eAt= ∑
N−1
k=0
βk(t)Ak.
Le incognite βk(t) sono funzioni scalari del tempo.
Applicazione del riquadro a destra · matrice inversa
Se a0 ≠0 allora A è invertibile. Raccogli A dai termini di grado positivo in P(A) = 0, poi
moltiplica per A−1. Si ricava
A−1 = −1
a0
(a1I+ a2A+ … + aNAN−1).
Nel caso cubico del riquadro, a0I= A(−a3A2 −a2A−a1I), quindi A−1 = −a1I+a2A+a3A2
a0
.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 102–105 per Sylvester e appendice G, proposizione G.5.
Matrice di transizione
### Pagina 5 — ORIGINALE / P. 4  /  VANDERMONDE ED ESEMPIO

Calcolare i coefficienti con autovalori distinti
Applica l’esponenziale a un autovettore vi. Poiché Akvi= λk
ivi, dallo sviluppo di Sylvester si
ottiene un’equazione per ogni autovalore semplice.
∑
N−1
k=0
λk
iβk(t) = eλit,
i= 1, …, N.
Il sistema è Vβ= η. Ogni riga della matrice di Vandermonde contiene le potenze successive di
uno stesso autovalore.
V=
(
1
⋮
1
λ1
⋮
λN
…
⋱
…
λN−1
1
⋮
λN−1
N
)
,
β=
(
β0(t)
⋮
βN−1(t))
,
η=
(
eλ1t
⋮
eλNt)
.
Con autovalori distinti le righe sono indipendenti. Se si ripete un autovalore bisognerà
modificare le condizioni, come nella dispensa 16.
Esempio triangolare della lezione
A= (−1
0
1
−2),
PA(λ) = (λ+ 1)(λ+ 2).
Gli autovalori sono −1 e −2. Si cercano due coefficienti perché eAt= β0I+ β1A.
(1
1
−1
−2)(β0
β1
) = ( e−t
e−2t)
⟺
{β0 −β1 = e−t
β0 −2β1 = e−2t.
Sottrai la seconda riga dalla prima e poi sostituisci nella prima.
β1 = e−t−e−2t= e−t(1 −e−t),
β0 = β1 + e−t= e−t(2 −e−t).
eAt= (β0 −β1
0
β1
β0 −2β1
) = (e−t
0
e−t(1 −e−t)
e−2t
).
Correzione del passaggio intermedio
Nella penultima riga del foglio compare 1 −e−t anche davanti a I. Il fattore corretto per I è 2 −
e−t, coerente con la riga precedente e la matrice finale. Con il coefficiente corretto Φ(0) = I e
Φ̇(0) = A. La derivata dell’elemento in alto a destra vale −1 + 2 = 1 all’origine.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 103–105. La dispensa 15 permette un secondo controllo
con Laplace.
Matrice di transizione

> *[Le rimanenti 4 pagine del PDF originale (6–9) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/14 - 10-11-2026 - Matrice di transizione.pdf`.]*


---

## Fonte: `15 - 10-11-2026 - Matrice di transizione con Laplace.pdf`

- **Data:** 2026-11-10
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 3

### Pagina 1 — ORIGINALE / FOGLIO UNICO  /  METÀ SUPERIORE

Dalla convoluzione alla matrice risolvente
Per ẋ = Ax+ Bu, y= Cx e x(0) = x0, riprendiamo la soluzione della lezione precedente.
Indichiamo con L il contributo libero e con F quello forzato.
x(t) = eAtx0
⏟
xL(t)
+ ∫
t
0
eA(t−τ)Bu(τ) dτ
⏟
xF(t)
,
y(t) = CeAtx0
⏟
yL(t)
+ C∫
t
0
eA(t−τ)Bu(τ) dτ
⏟
yF(t)
.
La matrice C moltiplica entrambi gli addendi. Con condizioni iniziali nulle resta solo yF. La
relazione in azzurro nel foglio è la proprietà di convoluzione.
(f∗g)(t) = ∫
t
0
f(τ)g(t−τ) dτ
→
L
F(s)G(s).
Nel nostro caso il nucleo della convoluzione è CeAtB. Dalla funzione di trasferimento sappiamo
che YF(s) = G(s)U(s) = C(sI−A)−1BU(s). Le frecce della slide suggeriscono di mettere in
corrispondenza eAt e (sI−A)−1.
Una dimostrazione che vale per qualunque B e C
Poni Φ(t) = eAt e R(s) = L[Φ(t)]. Da Φ̇ = AΦ e Φ(0) = I segue sR−I= AR, quindi (sI−
A)R= I. Si chiama risolvente la matrice R(s) = (sI−A)−1.
eAt= L−1[(sI−A)−1],
t≥0.
Si inverte prima la matrice in s, poi si antitrasforma ciascuna voce.
Verifica sull’esempio della dispensa 14
sI−A= (s+ 1
0
−1
s+ 2),
R(s) =
(
1
s+1
0
1
(s+1)(s+2)
1
s+2
)
.
L’elemento in alto a destra vale
1
s+1 −
1
s+2. Antitrasformando si ottiene
Φ(t) = (e−t
0
e−t−e−2t
e−2t
).
È lo stesso risultato ottenuto con Sylvester.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 189–192, in particolare proposizione 6.5.
Matrice di transizione con Laplace
### Pagina 2 — ORIGINALE / FOGLIO UNICO  /  METÀ INFERIORE

Che cosa va sommato nella sovrapposizione
Considera due prove sullo stesso sistema lineare. La prima usa u′ e x′
0 e dà y′. La seconda usa
u″ e x″
0 e dà y″. Gli apici distinguono le prove. Qui non indicano derivate.
Per qualsiasi coppia di scalari α, β applica insieme le due combinazioni segnate nel disegno,
compresa quella in rosso.
u= αu′ + βu″,
x0 = αx′
0 + βx″
0.
La formula di Lagrange mostra che
y(t) = CeAt(αx′
0 + βx″
0)
+C∫
t
0
eA(t−τ)B[αu′(τ) + βu″(τ)] dτ
= αy′(t) + βy″(t).
Perché nel foglio compare la domanda sullo stato iniziale?
Immagina due prove con u= 0 e lo stesso x0 non nullo. Sommando le due uscite ottieni
2CeAtx0. Se riparti da x0 con ingresso ancora nullo ottieni solo CeAtx0. Per riprodurre la
somma devi partire da 2x0. Con stato iniziale nullo basta combinare gli ingressi.
La stessa separazione nel dominio di Laplace
Dall’ultima riga del foglio, trasformando lo stato completo si ha
X(s) = (sI−A)−1x0
⏟
XL(s)
+ (sI−A)−1BU(s)
⏟
XF(s)
.
La prima parte dipende dalla preparazione del sistema. La seconda dipende dall’ingresso
applicato. Per ottenere Y(s) nel modello della slide moltiplica tutto a sinistra per C.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 4 per la formula di Lagrange e cap. 6 per le due
componenti della trasformata.
Matrice di transizione con Laplace

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/15 - 10-11-2026 - Matrice di transizione con Laplace.pdf`]*


> *[Le rimanenti 1 pagine del PDF originale (3–3) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/15 - 10-11-2026 - Matrice di transizione con Laplace.pdf`.]*


---

## Fonte: `16 - 10-11-2026 - Sylvester e Lyapunov.pdf`

- **Data:** 2026-11-10
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 13

### Pagina 1 — ORIGINALE / P. 1  /  VANDERMONDE CONFLUENTE

Sylvester quando un autovalore si ripete
Scriviamo q(λ) = ∑N−1
k=0 βk(t)λk. Se λi ha molteplicità ν> 1, ripetere la riga q(λi) = eλit
produrrebbe più copie della stessa equazione. Per costruire ν condizioni indipendenti si
eguagliano anche le derivate fino all’ordine ν−1.
q(r)(λi) = treλit,
r= 0, 1, …, ν−1.
Si deriva rispetto a λ tenendo fisso t. Le βk(t) sono quindi costanti durante la derivazione. Per
una radice doppia si scrivono la riga dei valori e la riga delle derivate prime. Se è tripla si
aggiunge la derivata seconda.
Come costruire il blocco di righe
La matrice di Vandermonde confluente contiene, per ciascuna radice, il blocco che inizia con
(
1
0
0
⋮
λi
1
0
⋮
λ2
i
2λi
2
⋮
…
…
…
⋱
λN−1
i
(N−1)λN−2
i
(N−1)(N−2)λN−3
i
⋮
)
.
Per la riga di ordine r il coefficiente di βk è zero se k< r. Altrimenti vale
k!
(k−r)!λk−r
i
. Nell’ultima
riga del blocco, r= ν−1, la prima voce non nulla è (ν−1)! e l’ultima è (N−1)!
(N−ν)!λN−ν
i
.
Il calcolo assegnato a casa
A=
(
3
2
0
0
−1
0
1
3
2
3)
,
PA(λ) = (λ+ 1)(λ−3)2.
Nella scansione l’elemento della seconda riga, terza colonna è 1.5 = 3
2. L’autovalore −1 è
semplice, 3 è doppio. Con q= λ2β2 + λβ1 + β0 si ottiene
{
β0 −β1 + β2 = e−t
β0 + 3β1 + 9β2 = e3t
β1 + 6β2 = te3t
.
La terza riga è q′(3). Il fattore t deriva dall’esponenziale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 103–106, in particolare il caso degli autovalori multipli.
Sylvester e Lyapunov
### Pagina 2 — ORIGINALE / P. 1  /  DAI TRE COEFFICIENTI ALLA MATRICE

Svolgimento del calcolo assegnato
Per alleggerire i calcoli poni E= e3t e F= e−t. Sottrai la prima equazione dalla seconda e
dividi per quattro. Mantieni anche la terza equazione.
β1 + 2β2 = E−F
4
,
β1 + 6β2 = tE.
La differenza dà 4β2 = tE−E−F
4 . Risali poi a β1 = tE−6β2 e infine a β0 = F+ β1 −β2.
β0 = 7E−12tE+ 9F
16
,
β1 = 3E−4tE−3F
8
,
β2 = −E+ 4tE+ F
16
.
Dal polinomio alla matrice
Esegui ora il prodotto riga per colonna. Per esempio (A2)2,3 = 2 −3
2 + 9
2 = 5.
A2 =
(
9
4
0
0
1
0
6
5
9)
.
In Φ = β0I+ β1A+ β2A2 gli elementi diagonali sono E, F, E per le prime due equazioni.
Fuori dalla diagonale le tre voci da calcolare sono
Φ1,3 = β1 + 6β2 = tE,
Φ2,1 = 2β1 + 4β2 = E−F
2
,
Φ2,3 = 3
2β1 + 5β2 = E−F
4
+ tE
2 .
eAt=
(
E
E−F
2
0
0
F
0
tE
E−F
4
+ tE
2
E
)
.
Due verifiche rapide
Ponendo t= 0 ottieni I. Derivando la voce più delicata, quella di posto (2, 3), all’origine trovi
3+1
4 + 1
2 = 3
2. Coincide con l’elemento di A che nella scansione si legge con più difficoltà.
Un autovalore ripetuto può dare termini come te3t. La loro presenza effettiva nella matrice
finale dipende dalla struttura dei blocchi di Jordan.
Sylvester e Lyapunov
### Pagina 3 — ORIGINALE / P. 2  /  ROTAZIONE E DIMOSTRAZIONE

Autovalori complessi e formula di Lagrange
Anche con autovalori complessi si può usare Sylvester. Qui il foglio sceglie Laplace.
A= (0
1
−1
0 ),
As= sI−A= ( s
−1
1
s),
det As= s2 + 1.
Le radici sono ±j. La matrice dei cofattori è ( s
−1
1
s). Trasponila e dividi per il determinante.
A−1
s
=
1
s2 + 1(s
1
−1
s).
Usa L−1[
s
s2+1] = cos t e L−1[
1
s2+1] = sin t, rispettando i segni.
eAt= (cos t
sin t
−sin t
cos t).
Con x0 = (1, 0)T il moto libero è (cos t, sin t)T. La traiettoria è una circonferenza. È un esempio
di distanza dall’origine che rimane costante nel tempo.
Dimostrare Lagrange per un istante iniziale qualsiasi
Parti da ẋ = Ax+ Bu. Moltiplica a sinistra per e−At e trasferisci il termine con Ax a sinistra.
Riconosci la derivata del prodotto perché A commuta con il proprio esponenziale.
e−Atẋ −e−AtAx= d
dt(e−Atx) = e−AtBu.
Integra da t0 a t usando τ come variabile muta.
e−Atx(t) −e−At0x(t0) = ∫
t
t0
e−AτBu(τ) dτ.
Moltiplica ora a sinistra per eAt. Per l’uscita usa y= Cx.
x(t) = eA(t−t0)x(t0) + ∫
t
t0
eA(t−τ)Bu(τ) dτ= xL+ xF,
y(t) = CeA(t−t0)x(t0) + C∫
t
t0
eA(t−τ)Bu(τ) dτ= yL+ yF.
Ordine dei fattori
Nell’integrale compare e−Aτx(τ) al bordo. Una matrice moltiplica un vettore colonna da
sinistra. Il segno positivo del secondo addendo si vede già integrando l’equazione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 106–109 per autovalori complessi e Lagrange, pp. 189–192
per la risolvente.
Sylvester e Lyapunov
### Pagina 4 — ORIGINALE / P. 3  /  ITERAZIONI E INVERSA CON CAYLEY–HAMILTON

Aggiornare lo stato a tempo discreto
Il modello è x(k+ 1) = Ax(k) + Bu(k), y(k) = Cx(k). Sono noti x(0) e la sequenza di ingresso
a partire da u(0). Procedi per sostituzioni successive.
x(1) = Ax(0) + Bu(0),
y(1) = Cx(1),
x(2) = Ax(1) + Bu(1) = A[Ax(0) + Bu(0)] + Bu(1)
= A2x(0) + ABu(0) + Bu(1),
y(2) = Cx(2).
Dopo N passi la mappa di aggiornamento di stato è
x(N) = ANx(0) + ∑
N−1
k=0
AN−k−1Bu(k),
y(N) = Cx(N).
Il campione u(k) entra in x(k+ 1). Fino a x(N) restano N−k−1 moltiplicazioni per A. Per
k= N−1 si ha A0 = I. Al posto dell’integrale del caso continuo compare una somma.
Il secondo esercizio da confrontare con il metodo tradizionale
Qui la convenzione è P(λ) = det(A−λI) = ∑n
k=0 akλk, quindi a0 = det A. Da P(A) = 0 segue
a0I= −∑n
k=1 akAk. Moltiplicando per A−1 e dividendo per a0 ≠0 si trova A−1 =
−a1I+…+anAn−1
a0
.
A=
(
−1
3
−1
1
−1
3
2
1
4)
,
A2 =
(
2
−7
6
4
7
8
7
9
17)
.
Il polinomio del foglio è −λ3 + 2λ2 + 11λ+ 10. Pertanto
A−1 = −1
10(11I+ 2A−A2) = −1
10
(
7
13
−8
−2
2
−2
−3
−7
2 )
.
Controllo con i cofattori
La prima riga dell’aggiunta si ottiene dai cofattori della prima colonna di A, cioè (−7, 2, 3). Allo
stesso modo le altre due righe sono (−13, −2, 7) e (8, 2, −2). Dividendo per det A= 10 ritrovi
l’inversa. Moltiplicandola per A ottieni I.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF appendice G, proposizione G.5. Per la convenzione det(λI−
A) tutti i coefficienti cambiano segno in dimensione dispari e il rapporto finale resta invariato.
Sylvester e Lyapunov
### Pagina 5 — ORIGINALE / PP. 4–5  /  SISTEMI AUTONOMI

Dal movimento ai punti di equilibrio
In variabili di stato un sistema dinamico anche non lineare si può scrivere come ẋ(t) =
f(x(t), u(t), t). La funzione vettoriale f ha N componenti. È chiamata nella slide funzione
generatrice del flusso di stato. A ogni stato assegna la velocità istantanea con cui esso cambia.
Se l’ingresso è nullo e f non dipende esplicitamente dal tempo, il sistema è autonomo.
Scriviamo ẋ = f(x). Anche un ingresso costante fissato si può incorporare nella funzione.
Movimento è la funzione t↦x(t). Conoscendola
sai dove si trova il sistema a ogni istante.
Traiettoria è la curva percorsa nello spazio di
stato. Nel disegno si ottiene proiettando il
movimento sul piano x1, x2.
Quando la traiettoria si riduce a un punto
Se x(t) = x è costante allora ẋ = 0. Un punto di equilibrio si individua risolvendo tutte le
equazioni fi(x) = 0 contemporaneamente. Con unicità della soluzione, partendo da quel punto
si rimane lì.
A sinistra si legge x(t) in funzione del tempo. A destra l’asse orizzontale rappresenta lo stato x
e la curva descrive f(x). I quattro zeri P1, …, P4 sono equilibri diversi. Condizioni iniziali
diverse possono dare movimenti diversi.
Leggere la direzione del moto
Nel caso scalare se f(x) > 0 lo stato cresce. Se f(x) < 0 decresce. Intorno a P1 il segno passa da
positivo a negativo e il moto punta verso il punto da entrambi i lati. Intorno a P2 accade il
contrario.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 297–301 per spazio di stato ed equilibri, cap. 12 per i
sistemi non lineari.
Sylvester e Lyapunov

> *[Figura/schema originale presente a pagina 5 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/16 - 10-11-2026 - Sylvester e Lyapunov.pdf`]*

### Pagina 6 — ORIGINALE / P. 5  /  METODO DELLE TANGENTI E ATTRAZIONE

Trovare uno zero con Newton–Raphson
Per trovare numericamente uno zero di f(x) si parte da una stima xr e si calcola la pendenza
f′(xr). La retta tangente in quel punto è il modello locale
f(x) ≈f(xr) + f′(xr)(x−xr).
L’intersezione della tangente con l’asse orizzontale dà la
stima successiva. Si annulla quindi il membro di destra.
0 = f(xr) + f′(xr)(xr+1 −xr).
Si ripete l’operazione dal nuovo punto.
xr+1 = xr−f(xr)
f′(xr),
f′(xr) ≠0.
Nella notazione del foglio compare un’uguaglianza. Per una funzione generica la retta
approssima la curva. È il valore della retta in xr+1 a essere esattamente nullo.
Esempio integrativo
Cerca lo zero positivo di f(x) = x2 −2 partendo da x1 = 2. La derivata è 2x. Si ottengono x2 =
2 −2
4 = 1.5 e x3 = 1.5 −0.25
3
≈1.4167. La radice è
√
2 ≈1.4142. In pratica controlla sia la
dimensione del passo sia il residuo |f(xr)|. Una derivata quasi nulla può produrre un passo
enorme e la convergenza non è garantita da ogni punto.
Il bacino di attrazione di un equilibrio
Per la dinamica ẋ = f(x), il bacino di x raccoglie gli stati iniziali le cui soluzioni esistono per
tutti i tempi futuri e tendono a x.
ℬ(x) = {x0 : lim
t→∞x(t; x0) = x}.
Due domande diverse
Newton cerca una radice mediante una sequenza numerica. Il bacino della slide riguarda il
movimento fisico a partire da x0. Il fatto che Newton trovi un equilibrio non garantisce che il
sistema vi ritorni dopo una perturbazione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 9, § 9.2 per la nozione di attrattività. Metodo delle
tangenti sviluppato dalla costruzione della slide.
Sylvester e Lyapunov

> *[Figura/schema originale presente a pagina 6 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/16 - 10-11-2026 - Sylvester e Lyapunov.pdf`]*

### Pagina 7 — ORIGINALE / PP. 5–6  /  IL CILINDRO DELLE PERTURBAZIONI

Stabilità secondo Lyapunov
La stabilità descrive come reagisce un equilibrio a un piccolo spostamento iniziale. Per un
sistema con due variabili parti da x= (x1, x2) e porta lo stato in x0 = (x1 + α, x2 + β). In
generale il nuovo movimento non sarà costante.
La definizione, nell’ordine in cui si legge
Per ogni ε> 0 esiste un δ(ε) > 0 tale che, per ogni stato iniziale x0,
‖x0 −x‖ < δ(ε)
⟹
‖x(t) −x‖ < ε
∀t≥0.
1. Scegli ε, la massima distanza dall’equilibrio che vuoi tollerare.
2. Devi trovare un raggio iniziale δ che garantisca quella tolleranza.
3. Qualunque partenza nel disco piccolo deve restare nel cilindro di raggio ε per tutto il tempo
futuro. Il suo asse è il movimento di equilibrio.
Quando si può aggiungere «asintoticamente»
Un equilibrio è asintoticamente stabile se è stabile e, per tutti gli stati iniziali abbastanza
vicini, è anche attrattivo, ossia limt→∞‖x(t) −x‖ = 0.
Rimanere vicino oppure tornare al centro
Per la rotazione della pagina 3 il raggio è costante. Scegliendo δ= ε si prova la stabilità, ma da
un raggio positivo non si arriva al centro. Per ẋ = −x vale invece x(t) = e−tx0. La distanza
decresce fino a zero e l’origine è anche attrattiva.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF cap. 9, § 9.2. La dispensa successiva traduce la definizione in
un criterio sugli autovalori.
Sylvester e Lyapunov

> *[Figura/schema originale presente a pagina 7 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/16 - 10-11-2026 - Sylvester e Lyapunov.pdf`]*


> *[Le rimanenti 6 pagine del PDF originale (8–13) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/16 - 10-11-2026 - Sylvester e Lyapunov.pdf`.]*


---
