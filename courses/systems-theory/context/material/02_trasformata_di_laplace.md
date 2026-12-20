# 02 — Trasformata di Laplace (Parti 1 e 2)

> **Syllabus di riferimento:** Modulo 1, Parte B (Lezioni 2–3) — Trasformata e antitrasformata di Laplace, teoremi, fratti semplici, poli complessi  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`

- **Data:** 2026-10-10
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 19

### Pagina 1 — ORIGINALE / P. 1  /  LAPLACE E NUMERI COMPLESSI

Perché cambiamo dominio
Un sistema può essere semplice da descrivere e difficile da risolvere nel tempo. La trasformata
di Laplace L porta il problema oggetto nel dominio complesso. Si risolve il problema
immagine, spesso algebrico, poi con L−1 si riporta la soluzione nel dominio del tempo.
Che cosa rappresenta la variabile s?
s= σ+ jω∈C, con j2 = −1.
La parte reale è σ= Re(s), la parte immaginaria è ω=
Im(s). Il modulo è ρ=
√
σ2 + ω2. L’angolo φ è misurato
dall’asse reale positivo.
Le proiezioni sono σ= ρcos φ e ω= ρsin φ. Dalla formula di Eulero
s= ρ[cos(φ) + jsin(φ)] = ρejφ.
Il foglio scrive φ= arctan(ω
σ). Occorre scegliere il quadrante corretto. Per esempio s= −1 + j
è nel secondo quadrante. L’angolo è 3π
4 anche se l’arcotangente del rapporto restituisce −π
4. La
funzione atan2(ω, σ) tiene conto di entrambi i segni.
Che cosa vuol dire assolutamente integrabile?
Su [a, b] deve essere finito ∫b
a|f(x)| dx. Valgono due strumenti.
1. Il modulo dell’integrale non supera l’integrale del modulo, cioè |∫b
af(x) dx| ≤∫b
a|f(x)| dx.
2. Se |f(x)| ≤g(x) per ogni x dell’intervallo e g è integrabile, anche f, nelle ipotesi di regolarità
della lezione, è assolutamente integrabile e quindi integrabile.
Il foglio riporta anche «2025 10 10». Il nome conserva la data della raccolta del corso. Per l’impostazione si veda Giua e
Seatzu, PDF pp. 146–148.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  DEFINIZIONE E PROPRIETÀ 1–4

Quando esiste la trasformata
Considera f: R≥0 →C continua a tratti e assolutamente integrabile su ogni intervallo finito
[0, T]. Fissato s= σ+ jω, moltiplichiamo per un esponenziale complesso
e−st= e−σte−jωt= e−σt[cos(ωt) −jsin(ωt)].
Il fattore oscillante ha modulo 1. Perciò |e−stf(t)| = e−σt|f(t)|. Su [0, T] l’esponenziale reale ha
un massimo finito M, quindi il prodotto è maggiorato da M|f(t)|. Il confronto della pagina
precedente garantisce l’esistenza dell’integrale per ogni T finito.
Passare da un intervallo finito a tutto il futuro
Se il limite seguente esiste finito si dice che f è trasformabile per quel valore di s.
F(s) = L[f(t)] =
lim
T→+∞∫
T
0
f(t)e−stdt.
Per gli impulsi all’origine l’estremo inferiore è 0−, così si include tutto l’impulso. Su un
intervallo infinito la convergenza va controllata. Per f(t) = 1 e s= 0 l’integrale fino a T vale T e
cresce senza limite.
1–2. Semipiano e ascissa di convergenza
Se F(s0) esiste per s0 = σ0 + jω0, allora esiste per Re(s) >
σ0. Spostandosi a destra aumenta lo smorzamento. Il confine
si chiama ascissa di convergenza αc. È l’estremo inferiore
delle ascisse di convergenza. I punti sulla retta di confine
vanno esaminati a parte.
3–4. Unicità e linearità
Se due funzioni hanno la stessa trasformata in un semipiano comune, coincidono nei punti di
continuità, a meno di differenze su insiemi di misura nulla. Cambiare il valore in un solo punto
non altera un integrale ordinario.
L[αf(t) + βg(t)] = αL[f(t)] + βL[g(t)] = αF(s) + βG(s).
Una regola utile
Se riconosci due segnali semplici nella stessa formula, puoi trasformarli separatamente e poi
sommarli con i rispettivi coefficienti.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 147–151 per convergenza, inversione, segnali elementari e
linearità.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 3 — ORIGINALE / P. 3  /  GRADINO, RAMPA E PARABOLA

Antitrasformata e segnali canonici
L’antitrasformata ricostruisce il segnale dai valori di F su una retta
verticale Re(s) = σ0 > αc.
f(t) =
1
2πj∫
σ0+j∞
σ0−j∞
F(s)estds.
Per gli esercizi useremo soprattutto coppie note. I segnali canonici servono a provare un
sistema in condizioni riproducibili. Assumiamo segnali causali, nulli per t< 0. Nei tre integrali
seguenti Re(s) > 0.
Gradino unitario
u(t) = 0 per t< 0 e u(t) = 1 per t≥0. Rappresenta l’accensione
improvvisa di un ingresso costante.
U(s) = ∫
∞
0
e−stdt= −1
s[e−st]∞
0 = 1
s.
Rampa unitaria
Per t≥0 la rampa è r(t) = ∫t
0 u(ξ) dξ= t. A ogni secondo il
segnale aumenta di una unità. Si integra per parti usando
∫b
afg′ dt= [fg]b
a−∫b
af′gdt.
R(s) = ∫
∞
0
te−stdt= [−t
se−st−1
s2 e−st]
∞
0
= 0 −(−1
s2 ) = 1
s2 .
Parabola unitaria
Integrando ancora ottieni p(t) = ∫t
0 r(ξ) dξ= t2
2 per t≥0. La
trasformata è P(s) = 1
s3.
Il fattore 2 che si perde facilmente
1
s3 corrisponde a t2
2 , perché hai integrato t. Per il segnale t2 la trasformata è 2
s3. Ogni
integrazione da zero divide per s.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 149–154, figura 5.2. Il libro indica il gradino anche con δ−1.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 3 (4 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 4 — ORIGINALE / PP. 3–4  /  PROPRIETÀ 5 E 6

Impulso, campionamento e traslazioni
L’impulso di Dirac δ(t) è nullo per t≠0 e ha area unitaria su ogni
intervallo che contiene l’origine al suo interno. La freccia indica
l’area. La scritta δ(0) →+∞ del foglio è un’intuizione del limite di
impulsi sempre più stretti, non un valore da inserire nei calcoli.
∫
∞
−∞
δ(t) dt= ∫
0+
0−
δ(t) dt= ∫
ξ
−ξ
δ(t) dt= 1
(ξ> 0).
Proprietà di campionamento
Se f è continua in a e −ξ< a< ξ, l’impulso seleziona il valore di f nel punto a.
∫
ξ
−ξ
f(t)δ(t−a) dt= f(a),
∫
ξ
−ξ
f(t)δ(t) dt= f(0).
Prendendo f(t) = e−st ottieni Δ(s) = L[δ(t)] = ∫∞
0−δ(t)e−stdt= e0 = 1.
5. Traslazione nella variabile complessa
Se L[f(t)] = F(s), sostituisci s con s−a, perché eate−st= e−(s−a)t.
L[eatf(t)] = F(s−a).
Ad esempio L[u(t)] = 1
s, quindi L[e−3tu(t)] =
1
s+3. Il parametro è a= −3. Il segno positivo del
denominatore viene da s−(−3).
6. Traslazione nel tempo
Con ritardo a≥0 il segnale g(t) è nullo per 0 ≤t< a
e vale f(t−a) per t≥a. Traslare il grafico verso
destra lascia invariata la sua forma.
g(t) = f(t−a)u(t−a)
⟹
G(s) = e−asF(s).
Come distinguerle
Un esponenziale nel tempo sposta l’argomento di F. Un ritardo nel tempo moltiplica F per
l’elemento di ritardo e−as. Ad esempio la rampa ritardata di 2 ha trasformata e−2s
s2 .
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 150, 158–161. Per l’impulso si usa la convenzione con limite
inferiore 0−.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 4 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 5 — ORIGINALE / PP. 4–5  /  SCOMPOSIZIONE E CONVOLUZIONE

Da un disegno alla trasformata
Il segnale S(t) vale zero prima di 0 e da 1 in poi. Nell’intervallo 0 ≤t< 1 vale K−Kt. Si parte
da K e si scende con pendenza −K. Costruiamolo un cambiamento alla volta.
• α(t) = Ku(t) introduce il salto iniziale di altezza K.
• β(t) = −Ktu(t) introduce la pendenza −K all’origine.
• γ(t) = K(t−1)u(t−1) annulla la pendenza da t= 1 in poi. In effetti per t≥1 la somma
diventa K−Kt+ K(t−1) = 0.
Per linearità e ritardo, proprietà 4 e 6, si ottiene
S(t) = α(t) + β(t) + γ(t) = Ku(t) −Ktu(t) + K(t−1)u(t−1)
S(s) = K
s−K
s2 + K
s2 e−s.
Perché compare proprio t−1?
Al tempo 1 la rampa aggiunta deve valere zero. Usare Ktu(t−1) introdurrebbe un salto di K
proprio quando il segnale deve rimanere a zero.
7. Convoluzione di due segnali causali
Se f e g sono nulle per tempi negativi, la convoluzione è
(f∗g)(t) = ∫
t
0
f(t−τ)g(τ) dτ= ∫
t
0
f(τ)g(t−τ) dτ.
Lo scambio delle funzioni corrisponde al cambio di variabile τ′ = t−τ. L’operazione è lineare
in ciascuna funzione quando l’altra è fissata. Se esistono le trasformate e gli integrali
convergono nella regione considerata, allora
L[(f∗g)(t)] = F(s)G(s).
Per il calcolo grafico ribalta g(τ) ottenendo g(−τ), traslala di t ottenendo g(t−τ), moltiplica
per f(τ) e integra in τ. Ripeti variando t.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 158–159, figura 5.7, e pp. 161–162, teorema 5.26.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 5 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 6 — ORIGINALE / P. 6  /  ESEMPIO GRAFICO COMPLETATO

Convoluzione di due rettangoli
Nel disegno f(τ) vale 1 tra 0 e 1, mentre g(τ) vale 1
2 sullo stesso intervallo. Fuori da esso
entrambe valgono zero. Dopo il ribaltamento il secondo rettangolo occupa [−1, 0]. Traslandolo
di t occupa [t−1, t].
L’integrale è l’area in comune, pesata per le altezze
Il prodotto ha altezza 1 ⋅1
2 = 1
2 soltanto nella parte comune a [0, 1] e [t−1, t]. Per trovare l’area
basta moltiplicare la lunghezza di questa parte per 1
2.
Tempo
Parte in comune
Convoluzione
t< 0
Nessuna
0
0 ≤t≤1
[0, t]
t
2 in crescita
1 < t≤2
[t−1, 1]
2−t
2 in discesa
t> 2
Nessuna
0
1
2
0
1
2
t
(f∗g)(t)
Precisazione rispetto alla riga «e 0 altrove»
Il foglio descrive il tratto crescente. Con i rettangoli disegnati c’è sovrapposizione anche dopo
t= 1. A t= 1, 5 la base comune misura 0, 5 e il risultato è 0, 25. L’area del triangolo intero è 2 ⋅
1
2
2 = 1
2, proprio il prodotto delle aree dei due rettangoli.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 161–162 per il teorema di convoluzione. Il triangolo e la
verifica sono integrazioni.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 6 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 7 — ORIGINALE / PP. 6–7  /  PROPRIETÀ 8 E 9

Valore finale e valore iniziale
8. Quando si può calcolare il valore finale?
Se F(s) = L[f(t)] ed esiste il limite finito di f(t) per t→+∞, nelle ipotesi del teorema
lim
t→+∞f(t) = lim
s→0+ sF(s).
Per trasformate razionali ordinarie controlla prima che tutti i poli residui di sF(s) siano a parte
reale strettamente negativa. Un polo semplice di F nell’origine si elimina con s. Poli instabili o
oscillazioni persistenti impediscono di usare la formula.
Esempio valido. Con F(s) = 2
s−
1
s+3 si ha f(t) = 2 −e−3t per t≥0. Il termine esponenziale si
spegne e rimane 2. Anche nel dominio di Laplace
lim
s→0+(2 −
s
s+ 3) = 2.
Controesempio. Se F(s) = 1
s+
1
s−1, la funzione è 1 + et e diverge. Il polo +1 resta in sF(s).
Sostituire formalmente s= 0 darebbe 1, un risultato privo di significato come limite finale.
9. Quanto vale il segnale subito dopo l’origine?
Per un segnale ordinario con limite destro finito all’origine, senza impulso all’origine e nelle
ipotesi del teorema, si usa il limite lungo l’asse reale positivo
f(0+) = lim
s→+∞sF(s).
La slide richiede che il limite sia finito. Per f(t) = cos(ωt), dalla formula di Eulero
cos(ωt) = 1
2(ejωt+ e−jωt)
F(s) = 1
2(
1
s−jω+
1
s+ jω) = s+ jω+ s−jω
2(s2 + ω2)
=
s
s2 + ω2 .
Segue lims→+∞
s2
s2+ω2 = 1 = cos(ω⋅0). Per differenza degli esponenziali si ottiene anche
L[sin(ωt)] =
ω
s2+ω2.
Evita di scambiare i due limiti
Per s grande il peso e−st attenua molto presto il segnale, lasciando in evidenza l’inizio. Per s
vicino a zero pesa anche il futuro lontano. Un coseno a frequenza non nulla ha valore iniziale 1,
ma continua a oscillare e non ha valore finale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 162–164, teoremi 5.27 e 5.31 ed esempi intermedi.
Trasformata di Laplace - parte 1
### Pagina 8 — ORIGINALE / PP. 7–8  /  PROPRIETÀ 10 E 11

Derivare e integrare dopo Laplace
10. Derivata nel tempo
Se L[f(t)] = F(s), per una funzione regolare la trasformata della derivata è
L[f′(t)] = sF(s) −f(0).
Infatti integrando per parti, il termine al bordo vale [f(t)e−st]∞
0 = −f(0) nella regione di
convergenza e la derivata dell’esponenziale fornisce il termine sF(s).
Se il segnale fa un salto
Con la convenzione da 0−, includendo eventuali impulsi, si usa sF(s) −f(0−). Nel punto a> 0
il salto Δf= f(a+) −f(a−) produce l’impulso Δfδ(t−a). Se vuoi solo la derivata ordinaria a
tratti, ne sottrai la trasformata. Il peso di un salto ritardato è e−as.
La nota a p. 7 riporta il termine −[f(a+) −f(a−)]. Per un salto in a> 0 la versione completa,
quando si esclude l’impulso e si parte da 0+, è
L[f′
reg](s) = sF(s) −f(0+) −[f(a+) −f(a−)]e−as.
Controllo sul gradino ritardato u(t−a). La derivata ordinaria è zero fuori dal salto. Dalla
formula s(e−as
s) −e−as= 0. Includendo l’impulso la trasformata è invece e−as.
11. Integrazione nel tempo
L[∫
t
0
f(τ) dτ] = F(s)
s
.
Partendo dal gradino con U(s) = 1
s, un’integrazione dà la rampa 1
s2 e la successiva dà la
parabola 1
s3. Ripeti N volte e applica la traslazione in frequenza.
L[tN
N!] =
1
sN+1 ,
L[eattN
N!] =
1
(s−a)N+1 ,
N= 0, 1, 2, …
Come leggere la potenza del denominatore
Per
1
(s+3)4 poni a= −3 e N+ 1 = 4. Si ottiene e−3tt3
3! = e−3tt3
6 . La potenza del tempo è
inferiore di una unità a quella del denominatore.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 152–158, in particolare teorema 5.14 ed esempio 5.15. Per il
ritardo, pp. 158–159.
Trasformata di Laplace - parte 1
### Pagina 9 — ORIGINALE / P. 8  /  RISPOSTA FORZATA E CONDIZIONI INIZIALI

La funzione di trasferimento del circuito RLC
Il resistore R, l’induttore L e il condensatore C sono
in serie. La tensione applicata è l’ingresso u(t) = v(t),
mentre la corrente comune è l’uscita y(t) = i(t).
Quindi Y(s) = I(s).
1. Scrivi la legge delle tensioni
Il condensatore può avere una tensione iniziale VC0 = VC(0). L’induttore può essere percorso
dalla corrente iniziale i0 = i(0). Per ingressi ordinari le due grandezze sono continue alla
commutazione.
u(t) = Ry(t) + Lẏ(t) + VC0 + 1
C∫
t
0
y(τ) dτ.
2. Trasforma termine per termine
U(s) = RI(s) + LsI(s) −Li0 + 1
CsI(s) + VC0
s
= (R+ Ls+ 1
Cs)I(s) + VC0
s
−Li0.
Dividi per il coefficiente che moltiplica I(s). Portando i termini iniziali dall’altra parte,
cambiano entrambi i segni.
G(s) =
1
R+ Ls+
1
Cs
Y(s) = G(s)U(s) + G(s)[Li0 −VC0
s].
Il primo contributo dipende dall’ingresso. Il secondo esiste anche a generatore spento se
induttore o condensatore hanno energia iniziale.
3. Azzera le condizioni iniziali
Per i0 = 0 e VC0 = 0 vale Y(s) = G(s)U(s). Moltiplicando
sopra e sotto per Cs si ottiene
G(s) = Y(s)
U(s) =
sC
LCs2 + RCs+ 1.
Controllo fisico
A tensione continua, a regime il condensatore blocca la corrente. Coerentemente G(0) = 0. Se
nel risultato manca il fattore s al numeratore, questo controllo fallisce.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 154–158 per i termini iniziali e pp. 184–187 per l’analisi nel
dominio di Laplace.
Trasformata di Laplace - parte 1

> *[Figura/schema originale presente a pagina 9 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`]*

### Pagina 10 — ORIGINALE / PP. 8–9  /  REALIZZABILITÀ E MOLTIPLICAZIONE PER t

Gradi, zeri e poli
Scrivi la funzione razionale G(s) = N(s)
D(s) dopo aver eliminato eventuali fattori comuni per
l’analisi ingresso-uscita. Il foglio chiama M il grado del numeratore e N il grado del
denominatore. Fai attenzione alla distinzione fra il numero N e il polinomio N(s).
Gradi
Classificazione
Comportamento per s→+∞
N> M
Strettamente propria
Tende a zero.
N= M
Propria con gradi uguali
Tende al rapporto fra i coefficienti
principali.
N< M
Impropria
Cresce in modulo.
Nella classe di modelli lineari causali a dimensione finita con equazioni di stato ordinarie si
richiede N≥M per la realizzabilità. «Propria» in senso ampio comprende anche il caso
strettamente proprio.
La forma zeri-poli
Uno zero zk annulla il numeratore, quindi G(zk) = 0 se il denominatore è diverso da zero. Un
polo pk annulla il denominatore della frazione ridotta. I poli possono essere reali distinti,
multipli o complessi. Con coefficienti reali, i poli non reali compaiono in coppie coniugate.
G(s) = K′ ∏M
k=1(s−zk)
∏N
k=1(s−pk)
.
Nel circuito RLC, M= 1, N= 2 e lo zero è s= 0. I poli risolvono LCs2 + RCs+ 1 = 0. Il segno
di (RC)2 −4LC distingue due radici reali, una doppia o una coppia complessa.
Moltiplicazione per il tempo
Il foglio usa di nuovo il numero 11. Qui si deriva rispetto a s. Derivando e−st compare il fattore
−t, dunque per L[f(t)] = F(s)
L[tf(t)] = −dF(s)
ds
,
L[tNf(t)] = (−1)NdNF(s)
dsN
.
Due operazioni che sembrano simili
Derivare f nel tempo dà sF(s) −f(0−). Moltiplicare f per t dà −F′(s). Ad esempio con f(t) =
e−3t si ricava L[te−3t] = −d
ds(
1
s+3) =
1
(s+3)2.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 49–50, 152–153 e 165–171. L’appendice seguente contiene i
nove fogli originali.
Trasformata di Laplace - parte 1

> *[Le rimanenti 9 pagine del PDF originale (11–19) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/03 - 10-10-2026 - Trasformata di Laplace - parte 1.pdf`.]*


---

## Fonte: `05 - 16-10-2026 - Trasformata di Laplace - parte 2.pdf`

- **Data:** 2026-10-16
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 12

### Pagina 1 — ORIGINALE / PP. 1–2  /  RICHIAMO E POLI SEMPLICI

Dai poli alla risposta nel tempo
Per G(s) = N(s)
D(s) in forma ridotta, M indica il grado del numeratore e N quello del
denominatore. Per la realizzabilità con un modello di stato ordinario serve N≥M. Se N> M
la funzione è strettamente propria, se N= M è propria con termine diretto, se N< M è
impropria.
Gli zeri zk annullano il numeratore, i poli pk annullano il denominatore. Una funzione razionale
si può scrivere nella forma
G(s) = K′ ∏M
k=1(s−zk)
∏N
k=1(s−pk)
.
I poli possono essere reali distinti, multipli o complessi. Per esempio (s+ 1)(s+ 2) = s2 +
3s+ 2 dà i poli −1, −2. Il foglio richiama anche il teorema di moltiplicazione per t. Se L[f] = F,
allora
L[tf(t)] = −F′(s),
L[tNf(t)] = (−1)NdNF(s)
dsN
.
1. Poli di molteplicità unitaria
Per una frazione strettamente propria con tutti i poli semplici, lo sviluppo in fratti semplici e la
sua antitrasformata per t≥0 sono
F(s) = ∑
N
i=1
Ri
s−pi
⟹
f(t) = ∑
N
i=1
Riepit.
Ri è il residuo del polo pi. La forma temporale epit è un modo del sistema e Ri ne pesa il
contributo. Infatti L−1[ Ri
s−pi] = Riepit.
Due metodi per calcolare i residui
1. Identità dei polinomi. Moltiplica per il denominatore comune. Due polinomi uguali per
ogni s hanno gli stessi coefficienti. Puoi anche valutarli in punti strategici.
2. Limite. Isola un polo alla volta moltiplicando per il fattore che si annulla.
Ri= lim
s→pi(s−pi)F(s).
Perché resta un solo termine?
Nel termine con indice i il fattore si semplifica. Negli altri rimane al numeratore e tende a zero,
perché i loro denominatori non si annullano in pi. Con un polo multiplo questa scorciatoia da
sola non basta.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 152, 165–168. Con gradi uguali esegui prima la divisione. Il
termine costante dà un impulso.
Trasformata di Laplace - parte 2
### Pagina 2 — ORIGINALE / PP. 2–3  /  COME SCEGLIERE IL METODO

Tre poli distinti e un polo multiplo
Esempio con tre poli reali
G(s) =
s2 + 3s+ 5
(s+ 1)(s+ 2)(s+ 3) =
K1
s+ 1 + K2
s+ 2 + K3
s+ 3.
Per identità dei polinomi
s2 + 3s+ 5 = K1(s+ 2)(s+ 3) + K2(s+ 1)(s+ 3) + K3(s+ 1)(s+ 2).
Inserisci s= −2. Si annullano il primo e il terzo prodotto. Rimane 4 −6 + 5 = K2(−1)(1),
dunque 3 = −K2. La tabella mostra tutti i conti, equivalenti al calcolo di Ki= lims→pi(s−
pi)G(s).
Polo
Valore dopo la semplificazione
Residuo
−1
1−3+5
1⋅2
K1 = 3
2
−2
4−6+5
(−1)⋅1
K2 = −3
−3
9−9+5
(−2)(−1)
K3 = 5
2
g(t) = 3
2e−t−3e−2t+ 5
2e−3t.
Verifica iniziale. La somma 3
2 −3 + 5
2 = 1 coincide con lims→∞sG(s).
2. Poli di molteplicità maggiore di uno
Per un polo pi ripetuto νi volte servono νi coefficienti, dal denominatore di grado uno fino alla
potenza νi. Indicando con r il numero di poli distinti,
Fi(s) = ∑
νi−1
k=0
Ri,k
(s−pi)k+1 ,
F(s) = ∑
r
i=1
Fi(s).
Il contributo temporale di ogni frazione si legge dalla coppia
L−1[
Ri,k
(s−pi)k+1 ] = Ri,k
tk
k!epit.
Poni Hi(s) = (s−pi)νiF(s). Per J= 1, …, νi la formula del foglio è
Ri,νi−J=
1
(J−1)! lim
s→pi
dJ−1Hi(s)
dsJ−1
.
Il coefficiente della potenza più alta si ottiene senza derivare. A ogni potenza in meno fai una
derivata in più e dividi per il fattoriale dell’ordine di derivazione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 170–172, proposizioni 5.40 e 5.41.
Trasformata di Laplace - parte 2
### Pagina 3 — ORIGINALE / PP. 3–4  /  ESEMPI SVOLTI

Polo doppio e polo triplo nell’origine
Polo doppio in zero e polo semplice in −3
F(s) =
s−6
s2(s+ 3) = R1,0
s
+ R1,1
s2
+
R2
s+ 3.
Per p1 = 0 hai ν1 = 2. Elimina tutto il fattore doppio una volta per tutte ponendo H(s) =
s2F(s) = s−6
s+3.
• Per J= 1 trovi R1,1 = H(0) = −6
3 = −2.
• Per J= 2 trovi R1,0 = H′(0). Usa la derivata del quoziente (N
D)
′ = N′D−ND′
D2
.
H′(s) = s+ 3 −(s−6)
(s+ 3)2
=
9
(s+ 3)2
⟹
H′(0) = 1.
Per p2 = −3 hai ν2 = 1, dunque R2 = lims→−3(s+ 3)F(s) = −3−6
9
= −1.
F(s) = 1
s−2
s2 −
1
s+ 3
⟹
f(t) = 1 −2t−e−3t.
Un solo polo triplo
F(s) = (s−1)2 + 1
3s3
= R0
s+ R1
s2 + R2
s3 .
Qui p= 0, ν= 3 e H(s) = s3F(s) = s2−2s+2
3
. Calcola i coefficienti nell’ordine inverso rispetto a
quello in cui sono scritti.
R2 = H(0) = 2
3
R1 = H′(0) = lim
s→0
2s−2
3
= −2
3
R0 = H″ 0
2! = 1
2 ⋅2
3 = 1
3.
Poiché L−1[ 1
s3] = t2
2 , la risposta è
f(t) = 1
3 −2
3t+ 2
3
t2
2 = 1
3 −2
3t+ 1
3t2.
Due fattoriali con ruoli diversi
Il divisore 2! nel calcolo di R0 viene dalla seconda derivata. Il divisore 2! che moltiplica R2 nel
tempo viene dalla trasformata della parabola. Per controllare i coefficienti basta dividere i tre
monomi di s2 −2s+ 2 per 3s3.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 170–172 per la procedura e pp. 152–153 per le potenze del
tempo.
Trasformata di Laplace - parte 2
### Pagina 4 — ORIGINALE / PP. 4–5  /  AMPIEZZA, FREQUENZA E FASE

Una coppia di poli complessi coniugati
3. Poli semplici coniugati
Per coefficienti reali, ai poli p= α+ jω e p= α−jω corrispondono residui R e R. La somma
dei contributi è reale. Basta calcolare il residuo del polo a parte immaginaria positiva.
L−1[
R
s−p+
R
s−p] = 2|R|eαtcos(ωt+ φ),
φ= arg R.
Infatti R= |R|ejφ e i due esponenziali sono coniugati. La loro somma è due volte la parte reale
del primo. L’ampiezza iniziale dell’inviluppo è M= 2|R|.
Esempio con un polo nell’origine
F(s) =
20
s(s2 + 2s+ 5) =
20
s(s+ 1 −2j)(s+ 1 + 2j).
I poli sono 0 e −1 ± 2j. Scriviamo
F(s) = A
s+
B
s+ 1 −2j+
B
s+ 1 + 2j.
A= lim
s→0 sF(s) = 20
5 = 4
B=
lim
s→−1+2j(s+ 1 −2j)F(s) =
20
(−1 + 2j)4j=
20
−8 −4j= −2 + j.
M= 2|B| =
40
√
64+16 =
40
4
√
5 = 2
√
5.
Per la fase si sottrae l’argomento del denominatore da quello del
numeratore. Il denominatore è nel terzo quadrante. Si ottiene −π−
arctan(1
2) ≈−3, 605 rad, equivalente a π−arctan(1
2) ≈2, 678 rad
sommando 2π.
f(t) = 4 + 2
√
5e−tcos(2t+ φ) = 4 −4e−tcos(2t) −2e−tsin(2t).
Da sinistra, il termine costante, l’inviluppo esponenziale, il coseno e la loro combinazione. Il foglio usa 2,67 rad. Il
valore arrotondato a due cifre decimali è 2,68. La risposta parte da 0 e tende a 4.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 168–170, esempi 5.37 e 5.39. Le due forme del risultato
sono equivalenti.
Trasformata di Laplace - parte 2

> *[Figura/schema originale presente a pagina 4 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/05 - 16-10-2026 - Trasformata di Laplace - parte 2.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  ESEMPIO CON DUE TIPI DI POLO

Polo doppio e coppia oscillante
Considera
F(s) =
180
s2(s2 + 6s+ 18).
Il fattore s2 dà un polo doppio in zero. Le radici del trinomio sono −6±6j
2
= −3 ± 3j. Occorrono
due coefficienti per il polo doppio e una coppia di coefficienti coniugati per gli altri due poli.
F(s) = A
s+ B
s2 +
C
s+ 3 −3j+
C
s+ 3 + 3j.
1. Contributo del polo doppio
Definisci H(s) = s2F(s) =
180
s2+6s+18. Valuta prima la funzione, poi la sua derivata.
B= lim
s→0 H(s) = 180
18 = 10
A= lim
s→0 H′(s) = lim
s→0
−180(2s+ 6)
(s2 + 6s+ 18)2 = −10
3 .
Il termine A
s restituisce una costante, il termine B
s2 una rampa.
2. Contributo della coppia complessa
Per il polo p= −3 + 3j rimangono i fattori s2 e s+ 3 + 3j.
C=
lim
s→−3+3j(s+ 3 −3j)F(s) =
180
(−3 + 3j)2(6j)
=
180
(9 −18j−9)(6j) = 180
108 = 5
3.
Il residuo è reale positivo. Perciò M= 2|C| = 10
3 e φ= arg C= 0. La parte reale del polo è −3 e
la pulsazione è 3.
3. Riunisci i contributi
f(t) = −10
3 + 10t+ 10
3 e−3tcos(3t+ 0).
Controllo iniziale e andamento a lungo termine
A t= 0 la costante e il coseno si cancellano. Anche la derivata iniziale si annulla, perché la
pendenza 10 della rampa è compensata dalla derivata iniziale dell’esponenziale. Quando il
termine oscillante si spegne, rimane una retta di pendenza 10. Il polo doppio nell’origine
impedisce un valore finale finito.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 168–173 per la combinazione di residui reali multipli e
complessi.
Trasformata di Laplace - parte 2
### Pagina 6 — ORIGINALE / P. 6  /  DUE POLI DOPPI CONIUGATI

Poli complessi con molteplicità maggiore di uno
4. Combina le due regole
F(s) =
1
(s2 + 1)2 =
1
(s−j)2(s+ j)2 .
I poli j e −j sono entrambi doppi. Per ciascuno servono una frazione con il denominatore alla
prima potenza e una con il denominatore al quadrato.
F(s) =
A
s−j+
B
(s−j)2 +
A
s+ j+
B
(s+ j)2 .
Concentrati sul polo j. Elimina il fattore doppio e poni H(s) = (s−j)2F(s) =
1
(s+j)2. Si ha
B= lim
s→jH(s) =
1
(2j)2 = −1
4
A= lim
s→j
d
ds
1
(s+ j)2 = lim
s→j
−2(s+ j)
(s+ j)4
=
−2
(2j)3 = −j
4.
Le ampiezze coincidono, mentre le fasi sono diverse.
Residuo
Ampiezza
Fase
Termine nel tempo
B= −1
4
2|B| = 1
2
π
1
2tcos(t+ π)
A= −j
4
2|A| = 1
2
−π
2
1
2 cos(t−π
2)
f(t) = 1
2tcos(t+ π) + 1
2 cos(t−π
2) = 1
2(sin t−tcos t).
Formula generale da riutilizzare
Con p= α+ jω, M= 2|R| e φ= arg R, a ogni coppia di termini di uguale potenza corrisponde
Fk(s) =
R
(s−p)k+1 +
R
(s−p)k+1
fk(t) = Mtk
k!eαtcos(ωt+ φ).
Quale coefficiente porta il fattore t?
Guarda la potenza del denominatore. Per B è 2, quindi k= 1 e compare t. Per A è 1, dunque
k= 0 e il fattore vale 1. La parte reale dei poli è nulla. Le oscillazioni associate alla potenza 2
crescono in ampiezza.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 173–174, proposizione 5.43 e relativo esempio. In tutte le
risposte temporali è sottinteso il gradino unitario per il prolungamento causale.
Trasformata di Laplace - parte 2

> *[Le rimanenti 6 pagine del PDF originale (7–12) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/05 - 16-10-2026 - Trasformata di Laplace - parte 2.pdf`.]*


---
