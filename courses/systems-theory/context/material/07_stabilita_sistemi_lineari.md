# 07 — Stabilità dei Sistemi Lineari

> **Syllabus di riferimento:** Modulo 3 (Lezioni 6–8, 10–11) — Stabilità secondo Lyapunov, autovalori, Jordan, BIBO-stabilità, piano delle fasi  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`

- **Data:** 2026-11-13
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 14

### Pagina 1 — ORIGINALE / P. 1  /  TRASLAZIONE DELL’EQUILIBRIO

Perché basta studiare la matrice A
Nel modello lineare tempo-invariante ẋ = Ax+ Bu, una coppia stato–ingresso (x, u) è di
equilibrio se Ax+ Bu= 0. Manteniamo fisso l’ingresso u e perturbiamo lo stato.
Nel disegno i nuovi assi hanno origine nel punto di
equilibrio. Le coordinate dello spostamento sono
z(t) = x(t) −x. Dato che x è costante, ż = ẋ.
Sostituendo x= z+ x nell’equazione iniziale,
ż = A(z+ x) + Bu= Az+ Ax+ Bu
⏟
0
= Az.
z(t) = eAtz(0),
x(t) = x+ eAt(x(0) −x).
Ne seguono le tre conclusioni della lezione.
1. La stabilità interna per perturbazioni dello stato dipende da A.
2. Si può sempre spostare l’origine sull’equilibrio che si sta studiando.
3. Per questi sistemi si parla di stabilità del sistema perché tutti gli equilibri, se esistono, hanno
lo stesso tipo di stabilità.
Se si cambia anche l’ingresso, u= u+ Δu, rimane BΔu. Nei modelli non lineari perfino la
dinamica locale può dipendere dal punto di lavoro scelto.
Quando il bacino è tutto lo spazio
Per il sistema autonomo ẋ = Ax gli equilibri soddisfano Ax= 0. Se A è invertibile, l’unico
equilibrio è l’origine. Se A è singolare, ogni vettore del nucleo è un equilibrio.
Ipotesi da aggiungere all’ultima frase della slide
Il bacino dell’origine coincide con tutto lo spazio quando il sistema lineare è asintoticamente
stabile. L’unicità dell’equilibrio da sola non basta. Per ẋ = x l’unico equilibrio è zero, ma ogni
altro stato si allontana come etx(0).
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 313–316, proposizione 9.33 e teoremi 9.36–9.37.
Stabilità dei sistemi lineari

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  STABILITÀ A TEMPO CONTINUO

Dal caso scalare al sistema triangolare
Per ẋ = ax si ha x(t) = eatx(0). Se a< 0 tutte le soluzioni tendono a zero. Se a= 0 restano
costanti. Se a> 0 anche una piccola perturbazione non nulla cresce in modulo.
Due equazioni da risolvere in cascata
(ẋ1
ẋ2
) = (a11
a21
0
a22
)(x1
x2
).
La prima equazione è autonoma. Si ricava x1(t) = ea11tx1(0). La seconda riceve come ingresso
a21x1(t). Applicando Lagrange,
x2(t) = ea22tx2(0) + a21x1(0) ∫
t
0
ea22(t−τ)ea11τdτ.
Raccogli ea22t e integra e(a11−a22)τ. Il solo integrale vale
{
ea11t−ea22t
a11−a22
a11 ≠a22
tea11t
a11 = a22
.
Per avere x(t) →0 da ogni stato iniziale servono entrambi gli elementi diagonali negativi. Gli
elementi diagonali di una matrice triangolare sono i suoi autovalori.
Il criterio completo
Autovalori di A
Stabilità interna
Tutti con Re(λ) < 0
Asintotica, anche in presenza di ripetizioni.
Almeno uno con Re(λ) > 0
Instabilità. Un solo modo crescente basta.
Tutti con Re(λ) ≤0 e qualcuno sull’asse
immaginario
Stabilità semplice se ogni autovalore sull’asse è
semisemplice. Altrimenti instabilità.
Due precisazioni per usare il criterio
Semisemplice significa che l’autovalore ha tanti autovettori indipendenti quante sono le sue
ripetizioni. Per passare da una matrice generale a una triangolare preservando gli autovalori
serve una similitudine, eventualmente complessa. Le sole operazioni di Gauss sulle righe
possono cambiarli.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 314–318. Gli esempi a due integratori più avanti spiegano il
caso sull’asse.
Stabilità dei sistemi lineari
### Pagina 3 — ORIGINALE / P. 3  /  DA A AI POLI DELLA FUNZIONE DI TRASFERIMENTO

Tempo discreto, forma minima e residui
Per il sistema autonomo discreto si usa x(N) = ANx(0). Nel caso scalare si studia la potenza
aN.
Nella figura −1 < a< 0. A ogni passo il segno cambia
e il modulo si riduce. Con a= −1
2 e x(0) = 1 si legge
1, −1
2, 1
4, −1
8, …
• Se |a| < 1 l’origine è asintoticamente stabile. Se |a| > 1 è instabile.
• Se a= 1 lo stato resta costante. Se a= −1 alterna due valori. In entrambi i casi si ha stabilità
semplice.
Per una matrice occorre |λi| < 1 per tutti gli autovalori per avere stabilità asintotica. Ne basta
uno esterno al cerchio unitario per avere instabilità. Se nessuno è esterno e alcuni sono sul
bordo, serve che tutti quelli sul bordo siano semisemplici per avere stabilità semplice.
Quando si possono guardare soltanto i poli
Torniamo al tempo continuo. Con A uguale alla trasposta della matrice dei cofattori di sI−A,
G(s) = C(sI−A)−1B=
CAB
det(sI−A).
I poli di G sono un sottoinsieme degli autovalori di A. Se la realizzazione SISO è minima, il
denominatore ridotto ha grado pari alla dimensione dello stato. In questo caso il sistema è
asintoticamente stabile se e solo se tutti i poli hanno parte reale negativa.
Il peso dei modi
Il foglio considera G(s) =
z
∏N
i=1
(s+ pi) con numeratore costante. Le radici dei fattori scritti così
sono −pi. Per poli semplici si passa ai fratti semplici. Ad esempio
G(s) =
1
(s+ 1)(s+ 2) =
1
s+ 1 −
1
s+ 2,
g(t) = e−t−e−2t.
I due residui K1 = 1 e K2 = −1 pesano i modi. Poiché entrambi gli esponenziali decadono, ogni
loro combinazione con coefficienti finiti tende a zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 198–201 e 321–322. La condizione sul bordo discreto si
legge anche dalle potenze dei blocchi di Jordan.
Stabilità dei sistemi lineari

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`]*

### Pagina 4 — ORIGINALE / P. 4  /  CANCELLAZIONI E MOLTEPLICITÀ

Che cosa cambia quando c’è uno zero
Ora il numeratore è s+ z e lo zero è −z. Per i due poli semplici,
G(s) =
s+ z
(s+ 1)(s+ 2) =
K1
s+ 1 + K2
s+ 2,
K1 = [(s+ 1)G(s)]s=−1 = z−1
1
= z−1,
K2 = [(s+ 2)G(s)]s=−2 = z−2
−1
= 2 −z.
Qui i moduli dei residui misurano la distanza dello zero dai due poli perché la distanza fra i poli
è 1 e il guadagno è unitario. In generale contano anche gli altri fattori. Per z= 1 scompare il
modo e−t e resta
1
s+2. Per z= 2 accade l’inverso.
Perché una quasi cancellazione è delicata
Se un modo instabile pesa 10−6et, all’inizio si vede poco. Già a t= ln(106) ≈13.8 vale 1. Una
cancellazione esatta può nascondere la dinamica interna in una realizzazione non minima. Una
piccola incertezza fisica può renderla di nuovo visibile.
Poli ripetuti
Per t≥0, L−1[
1
(s+1)2] = te−t→0. Qualunque potenza finita di t
moltiplicata per un esponenziale decrescente si annulla al limite.
Nell’origine, invece, L−1[
1
sN+1] = tN
N! cresce senza limite per N≥
1.
Poli complessi coniugati
G(s) =
ω
(s+ a)2 + ω2
⟹
g(t) = e−atsin(ωt).
I poli sono −a± jω. I disegni mostrano, dall’alto, oscillazioni
smorzate, crescenti e persistenti. La parte reale governa l’inviluppo.
Con poli multipli possono comparire anche fattori tN
N!. Se la parte
reale è zero e cresce il fattore polinomiale, l’oscillazione diventa
illimitata.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 314–317 e 321–322 per la relazione tra modi interni,
molteplicità e poli.
Stabilità dei sistemi lineari

> *[Figura/schema originale presente a pagina 4 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  CONFRONTO E PIANO COMPLESSO

Stabilità BIBO e stabilità interna
BIBO significa «bounded input, bounded output». Partendo dalla quiete, ogni ingresso limitato
deve produrre un’uscita limitata. In formule, per ogni limite finito Mu deve esistere un limite
finito My tale che
|u(t)| ≤Mu
∀t≥0
⟹
|y(t)| ≤My
∀t≥0.
Servono i valori assoluti. Il solo vincolo y(t) ≤My lascerebbe passare uscite che divergono
verso −∞.
Quando i due criteri sono equivalenti
Considera un sistema lineare stazionario continuo SISO di ordine N con funzione di
trasferimento propria. Se la realizzazione è minima, i poli sono N contando le molteplicità e
coincidono con gli autovalori. La stabilità BIBO richiede che tutti i poli abbiano parte reale
negativa. La stabilità asintotica interna richiede la stessa cosa per tutti gli autovalori. Le due
condizioni coincidono.
Nel piano s la frontiera è l’asse immaginario. Per la
stabilità interna sul bordo si controllano i blocchi di
Jordan. Per la BIBO un polo effettivo sull’asse basta a
escludere la stabilità.
Se la realizzazione non è minima, la stabilità asintotica garantisce ancora la BIBO. Il viceversa
può fallire perché un modo interno può essere nascosto.
Caso particolare della slide
A= (0
0
0
0)
⟹
x1(t) = x1(0),
x2(t) = x2(0).
L’autovalore zero è doppio e ci sono due direzioni indipendenti. L’esponenziale vale I e la
stabilità è semplice. Introducendo B, C si avrebbe G(s) = CB
s. Rispetto a det(sI−A) = s2 si
cancella almeno un fattore s.
Un ingresso limitato che mette in evidenza la differenza
Se CB≠0, al gradino corrisponde Y(s) = CB
s2 . L’uscita è una rampa. Lo stato libero rimane
limitato ma il sistema non è BIBO stabile.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 291–296 e 321–322, proposizione 9.48.
Stabilità dei sistemi lineari

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`]*

### Pagina 6 — ORIGINALE / P. 6  /  I DUE SCHEMI A CONFRONTO

Due integratori indipendenti o collegati
Per A= diag(λ1, λ2) il sistema autonomo ha due dinamiche indipendenti, ẋi= λixi. Ogni
integratore riceve la propria uscita moltiplicata per λi.
Ora aggiungi B= (1, 1)T e C= (1, 1). Un ramo
con retroazione positiva ha trasferimento
1
s
1 −λi
s
=
1
s−λi
.
I due rami sono in parallelo e le uscite si
sommano.
G(s) =
1
s−λ1
+
1
s−λ2
.
Per λ1 = λ2 = 0 risulta G= 2
s e la risposta all’impulso è costante, g(t) = 2 per t> 0. Il moto
libero è semplicemente stabile. Un gradino dà 2t, quindi la BIBO fallisce.
Che cosa fa il collegamento a
Con A= (λ1
a
0
λ2) il primo ramo influisce sul secondo.
Il percorso aggiuntivo porta al termine
a
(s−λ1)(s−λ2) in
G. Con gli autovalori entrambi nulli si ottiene G(s) =
2
s+ a
s2.
In evoluzione libera, ẋ1 = 0 e ẋ2 = ax1. Perciò x1(t) = x10 e
x2(t) = x20 + ∫
t
0
ax10 dτ= x20 + ax10t.
Se a≠0 basta una perturbazione arbitrariamente piccola con x10 ≠0 per avere crescita
illimitata. Il punto decisivo è il blocco di Jordan di ordine due. Una matrice non diagonale può
comunque essere diagonalizzabile in altri casi.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 310 e 316–318 per i controesempi con autovalori nulli.
Stabilità dei sistemi lineari

> *[Figura/schema originale presente a pagina 6 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`]*

### Pagina 7 — ORIGINALE / P. 7  /  CRITERI DI STABILITÀ

Dalla risposta impulsiva alla tabella di Routh
Condizione necessaria e sufficiente per la BIBO
Per il sistema causale lineare tempo-invariante con risposta impulsiva ordinaria ℎ la condizione
è
∫
∞
0
|ℎ(τ)| dτ≤M< ∞.
Infatti |y(t)| ≤∫t
0|ℎ(τ)||u(t−τ)| dτ≤MMu. Per capire la necessità scegli su [0, T] l’ingresso
u(T−τ) = sgn(ℎ(τ)). L’uscita in T accumula tutti i moduli. Se l’integrale cresce senza limite,
nessun limite uniforme può valere per gli ingressi di ampiezza al più 1. Un eventuale termine
diretto finito si tratta a parte.
1 · Regola per il secondo grado
Per a2s2 + a1s+ a0 con coefficienti reali, entrambe le radici hanno parte reale negativa se e
solo se i tre coefficienti sono non nulli e concordi. È la regola di Cartesio nella forma usata a
lezione. Per gradi superiori la concordanza dei segni da sola non basta.
2 · Criterio di Routh–Hurwitz
Sia P(s) = ∑N
k=0 aksk con aN> 0. Se occorre moltiplica tutto per −1. Etichetta le righe con
gradi decrescenti da N a zero. Inserisci i coefficienti alternandoli nelle prime due righe e
completa con zeri i posti mancanti.
(
N
N−1
N−2
⋮
0
aN
aN−1
b1
⋮
…
aN−2
aN−3
b2
⋮
0
aN−4
aN−5
…
⋮
0
…
…
…
⋮
…)
Il negativo del determinante formato dalla prima colonna di coefficienti e dalla colonna
successiva scelta va diviso per il primo elemento della seconda riga.
b1 = aN−1aN−2 −aNaN−3
aN−1
,
b2 = aN−1aN−4 −aNaN−5
aN−1
.
Ripeti sulle due righe più recenti. Nella prima colonna dei coefficienti, nel caso regolare, le
variazioni di segno contano le radici a parte reale positiva e le permanenze quelle a parte
reale negativa.
Prima di contare
Un primo elemento nullo o una riga tutta nulla richiedono un passaggio aggiuntivo. I casi
speciali sono trattati nelle dispense 19 e 20.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 292–294 per la BIBO, pp. 323–328 per il criterio algebrico.
Stabilità dei sistemi lineari

> *[Le rimanenti 7 pagine del PDF originale (8–14) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/17 - 13-11-2026 - Stabilità dei sistemi lineari.pdf`.]*


---
