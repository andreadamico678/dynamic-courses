# 03 — Tabella delle Trasformate di Laplace (Appendice A)

> **Syllabus di riferimento:** Modulo 1, Parte B (Lezioni 2–3) — Tabella ufficiale di riferimento consentita all'esame  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `06 - 16-10-2026 - Tabella delle trasformate di Laplace.pdf`

- **Data:** 2026-10-16
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 13

### Pagina 1 — ORIGINALE / P. 1  /  APPENDICE A  /  FORMULE A.1 E A.2

Come leggere la tabella di Laplace
Per trasformare, cerca il segnale f(t) a destra e leggi F(s) a sinistra. Per antitrasformare,
segui il percorso opposto. Manteniamo la numerazione dell’appendice, comprese le varianti
«a». Per i segnali ordinari è sottinteso il prolungamento nullo per t< 0. Gli impulsi all’origine
sono inclusi.
Calcolo dell’argomento di un numero complesso
Dato z= σ+ jω≠0, la fase φ= arg z dipende dal quadrante. La relazione A.1 utilizza
l’arcotangente. Per evitare divisioni per zero specifichiamo a parte il caso dell’asse
immaginario.
φ=
{
arctan(ω
σ)
σ> 0
π+ arctan(ω
σ)
σ< 0 e ω≥0
−π+ arctan(ω
σ)
σ< 0 e ω< 0
.
Per σ= 0 la fase è π
2 se ω> 0 e −π
2 se ω< 0. Nell’origine la fase non è definita. La relazione A.2
evita la divisione per σ. Posto ρ=
√
σ2 + ω2,
φ=
{
arcsin(ω
ρ)
σ≥0
π−arcsin(ω
ρ)
σ< 0 e ω≥0
−π−arcsin(ω
ρ)
σ< 0 e ω< 0
.
Uso della calcolatrice
Se disponibile, usa atan2(ω, σ) in radianti. Per −2 + j l’arcotangente semplice dà circa −0, 464,
ma il punto è nel secondo quadrante. Sommando π trovi 2, 678 rad.
Impulso, gradino e rampa
N.
F(s)
f(t) per t≥0
1
1
δ(t)
impulso unitario in t= 0
2
1
s
u(t)
gradino unitario in t= 0
3
1
s2
tu(t)
rampa unitaria
Il passaggio da una riga alla successiva corrisponde a integrare nel tempo e dividere per s. La
derivata del gradino, includendo il salto, è l’impulso unitario.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 149–158 per i segnali canonici e la derivata. La
numerazione delle righe proviene dalla tabella distribuita a lezione.
Tabella delle trasformate di Laplace
### Pagina 2 — ORIGINALE / P. 2  /  RIGHE 4–11a

Potenze, ritardi e poli reali
Nelle potenze n è un intero positivo. Nelle righe di ritardo a≥0. Le costanti di tempo sono
positive negli esempi fisici. Per frazioni con differenze al denominatore si assumono valori
distinti.
N.
F(s)
f(t) per t≥0
4
1
sn
tn−1
(n−1)!
5
e−as
s
u(t−a)
gradino in t= a
6
1 −e−as
s
u(t) −u(t−a)
impulso rettangolare
7
1
s+ a
e−at
7a
1
1 + τs
1
τe−t
τ
8
1
(s+ a)n
tn−1
(n−1)!e−at
8a
1
(1 + τs)n
tn−1
τn(n−1)!e−t
τ
9
1
s(s+ a)
1
a(1 −e−at)
9a
1
s(1 + τs)
1 −e−t
τ
10
1
(s+ a)(s+ b)
1
b−a(e−at−e−bt)
10a
1
(1 + τ1s)(1 + τ2s)
1
τ1 −τ2
(e−t
τ1 −e−t
τ2 )
11
s+ α
(s+ a)(s+ b)
(α−a)e−at−(α−b)e−bt
b−a
11a
1 + Ts
(1 + τ1s)(1 + τ2s)
1
τ1 −τ2
[(1 −T
τ1
)e−t
τ1 −(1 −T
τ2
)e−t
τ2 ]
Attenzione alla normalizzazione
La riga 7a discende da
1
1+τs=
1
τ
s+ 1
τ. Per esempio
1
1+2s dà 1
2e−t
2. Al contrario, la risposta al
gradino della stessa funzione si legge in 9a e vale 1 −e−t
2.
Se a= b la riga 10 si riduce al polo doppio della riga 8. Non si può dividere per b−a= 0.
Tabella delle trasformate di Laplace
### Pagina 3 — ORIGINALE / PP. 2–3  /  RIGHE 12–17a

Due e tre poli reali distinti
Per rendere leggibili i prodotti lunghi, in questa pagina Ea= e−at, Eb= e−bt, Ec= e−ct e Ui=
e−t
τi. Sono abbreviazioni di esponenziali, senza alcuna trasformazione aggiuntiva.
N.
F(s)
f(t) per t≥0
12
1
s(s+ a)(s+ b)
1
ab(1 −
b
b−aEa−
a
a−bEb)
12a
1
s(1 + τ1s)(1 + τ2s)
1 −
τ1
τ1 −τ2
U1 −
τ2
τ2 −τ1
U2
13
s+ α
s(s+ a)(s+ b)
1
ab(α−b(α−a)
b−a
Ea−a(α−b)
a−b
Eb)
13a
1 + Ts
s(1 + τ1s)(1 + τ2s)
1 −τ1 −T
τ1 −τ2
U1 −τ2 −T
τ2 −τ1
U2
Come espandere esattamente le successive otto righe
Definiamo i prodotti P= (s+ a)(s+ b)(s+ c) e Q= (1 + τ1s)(1 + τ2s)(1 + τ3s). Il simbolo
∑x somma i tre addendi ottenuti con x= a, b, c. Il simbolo ∑i somma quelli per i= 1, 2, 3.
Da= (b−a)(c−a),
Db= (c−b)(a−b),
Dc= (a−c)(b−c)
D1 = (τ1 −τ2)(τ1 −τ3), D2 = (τ2 −τ3)(τ2 −τ1), D3 = (τ3 −τ1)(τ3 −τ2).
N.
F(s)
f(t) per t≥0
14
1
P
∑
x
Ex
Dx
14a
1
Q
∑
i
τiUi
Di
15
s+ α
P
∑
x
(α−x)Ex
Dx
15a
1 + Ts
Q
∑
i
(τi−T)Ui
Di
16
1
sP
1
abc−∑
x
Ex
xDx
16a
1
sQ
1 −∑
i
τ2
iUi
Di
17
s+ α
sP
α
abc−∑
x
(α−x)Ex
xDx
17a
1 + Ts
sQ
1 −∑
i
τi(τi−T)Ui
Di
Per esempio, la riga 14 vale Ea
Da+ Eb
Db+ Ec
Dc. Per trovare i coefficienti uno per uno usa il metodo dei residui della dispensa
05. Le forme estese sono in appendice.
Tabella delle trasformate di Laplace
### Pagina 4 — ORIGINALE / PP. 3–4  /  RIGHE 18–26a

Seno e coseno con e senza fase
Si assumono pulsazioni positive. Nelle coppie di segni, scegli sempre i due segni superiori
oppure i due inferiori. Nella riga 21 il segno cambia passando dal coseno alla trasformata.
N.
F(s)
f(t) per t≥0
18
ω
s2 + ω2
sin(ωt)
19
s
s2 + ω2
cos(ωt)
20
ωcos φ± ssin φ
s2 + ω2
sin(ωt± φ)
21
scos φ∓ωsin φ
s2 + ω2
cos(ωt± φ)
22
s+ α
s2 + ω2
√
α2 + ω2
ω
sin(ωt+ φ)
φ= arg(α+ jω)
22a
ω2
n(1 + Ts)
s2 + ω2n
ωn√1 + ω2nT2 sin(ωnt+ φ)
φ= arg(1 + jωnT)
23
s
(s+ a)(s+ b)
ae−at−be−bt
a−b
24
ω2
s(s2 + ω2)
1 −cos(ωt)
25
s+ α
s(s2 + ω2)
α
ω2 −
√
α2 + ω2
ω2
cos(ωt+ φ)
φ= arg(α+ jω)
25a
ω2
n(1 + Ts)
s(s2 + ω2n)
1 −√1 + ω2nT2 cos(ωnt+ φ)
φ= arg(1 + jωnT)
26
1
(s+ a)(s2 + ω2)
e−at
a2 + ω2 + sin(ωt−φ)
ω
√
a2 + ω2
φ= arg(a+ jω)
26a
ω2
n
(1 + τs)(s2 + ω2n)
ω2
nτe−t
τ
1 + ω2nτ2 + ωnsin(ωnt−φ)
√1 + ω2nτ2
φ= arg(1 + jωnτ)
Controllo della riga 22
Dividi il numeratore in s e α. Dalle righe 18 e 19 ottieni cos(ωt) + (α
ω) sin(ωt). Questa forma
evita il calcolo della fase e ha lo stesso valore della riga 22.
Tabella delle trasformate di Laplace
### Pagina 5 — ORIGINALE / PP. 4–5  /  RIGHE 27–30a

Oscillazioni smorzate e risposta al gradino
Si suppongono b> 0, ωn> 0 e |δ| < 1 nelle formule con il seno. In queste pagine δ è il
coefficiente di smorzamento. Per facilitare il confronto con l’originale definiamo
D(s) = (s+ a)2 + b2,
Q(s) = s2 + 2δωns+ ω2
n
d=
√
1 −δ2,
ωd= ωnd,
E= e−δωnt
H(x) = 1 −2δωnx+ ω2
nx2,
θ(x) = arg(1 −δωnx+ jωdx)
ψ= arg(δ+ jd),
β= arg(a+ jb),
η= arg(α−a+ jb).
N.
F(s)
f(t) per t≥0
27
1
D(s)
1
be−atsin(bt)
27a
ω2
n
Q(s)
ωn
dEsin(ωdt)
28
s+ α
D(s)
√(α−a)2 + b2
b
e−atsin(bt+ η)
28a
ω2
n(1 + Ts)
Q(s)
ωn√H(T)
d
Esin(ωdt+ θ(T))
29
1
sD(s)
1
a2 + b2 −e−atsin(bt+ β)
b
√
a2 + b2
29a
ω2
n
sQ(s)
1 −1
dEsin(ωdt+ ψ)
30
s+ α
sD(s)
α
a2 + b2 −1
b
√(α−a)2 + b2
a2 + b2
e−atsin(bt+ φ)
φ= η+ β
30a
ω2
n(1 + Ts)
sQ(s)
1 −√H(T)
d
Esin(ωdt+ φ)
φ= θ(T) + ψ
Nota originale alla riga 29
Per ottenere questa e le relazioni successive si usano le identità di fase −arg(−σ+ jω) =
arg(σ+ jω) ± π modulo 2π e sin(θ± π) = −sin(θ).
Come passare dalla riga 27a alla 29a
La seconda contiene un fattore 1
s in più. Rappresenta la risposta al gradino dello stesso sistema.
Per 0 < δ< 1 l’esponenziale si spegne e la riga 29a tende a 1. Per δ= 1 si ha un polo doppio e
si passa alla riga 36a.
Tabella delle trasformate di Laplace
### Pagina 6 — ORIGINALE / PP. 5–6  /  RIGHE 31–33a

Un polo reale e una coppia complessa
Usiamo le stesse abbreviazioni della pagina precedente. In più poniamo
A= a2 + b2,
B= (c−a)2 + b2,
J= (α−a)2 + b2,
χ= arg(c−a+ jb).
Per riconoscere le forme normalizzate ricorda d=
√
1 −δ2, ωd= ωnd, E= e−δωnt, H(x) = 1 −
2δωnx+ ω2
nx2 e θ(x) = arg(1 −δωnx+ jωdx).
N.
F(s)
f(t) per t≥0
31
1
(s+ c)D(s)
e−ct
B
+ e−atsin(bt−χ)
b
√
B
31a
ω2
n
(1 + τs)Q(s)
ω2
nτe−t
τ
H(τ)
+ ωnEsin(ωdt−θ(τ))
d√H(τ)
32
1
s(s+ c)D(s)
1
cA−e−ct
cB−e−atsin(bt+ φ)
b
√
A
√
B
φ= β−χ
32a
ω2
n
s(1 + τs)Q(s)
1 −ω2
nτ2e−t
τ
H(τ)
−Esin(ωdt+ φ)
d√H(τ)
φ= ψ−θ(τ)
33
s+ α
s(s+ c)D(s)
α
cA+ (c−α)e−ct
cB
−
√
Je−atsin(bt+ φ)
b
√
A
√
B
φ= η+ β−χ
33a
ω2
n(1 + Ts)
s(1 + τs)Q(s)
1 + ω2
nτ(T−τ)e−t
τ
H(τ)
−1
d√H(T)
H(τ) Esin(ωdt+ φ)
φ= θ(T) + ψ−θ(τ)
Verifica del segno nelle righe 31 e 31a
Il foglio stampato riporta il segno più nella fase delle righe 31 e 31a. Con gli argomenti definiti
in tabella occorre usare il meno. Nella 31, lims→∞sF(s) = 0. Siccome sin χ=
b
√
B, all’istante
iniziale la forma corretta dà 1
B−1
B= 0. Con il più si otterrebbe 2
B.
Verifica con i residui
Al polo p= −a+ jb la riga 31 ha residuo
1
2jb(c−a+jb). La fase è −π
2 −χ, quindi il coseno si
riscrive come sin(bt−χ). La riga 31a segue sostituendo a= δωn, b= ωd, c= 1
τ e moltiplicando
per ω2
n
τ con τ> 0.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 164 e 168–170 per valore iniziale e coppie coniugate. La
scansione conserva i segni stampati.
Tabella delle trasformate di Laplace
### Pagina 7 — ORIGINALE / P. 6  /  RIGHE 34–37a

Rampe e poli ripetuti
Le righe 34 e 35 hanno un polo doppio nell’origine. Nelle righe 36 e 37 il polo doppio è in −a,
oppure in −1
τ nella forma normalizzata. Si assumono a≠0 e τ≠0 nelle espressioni che li
hanno al denominatore.
N.
F(s)
f(t) per t≥0
34
1
s2(s+ a)
1
a2 (at−1 + e−at)
34a
1
s2(1 + τs)
t−τ(1 −e−t
τ)
35
s+ α
s2(s+ a)
1
a2 (αat+ (a−α)(1 −e−at))
35a
1 + Ts
s2(1 + τs)
t+ (T−τ)(1 −e−t
τ)
36
1
s(s+ a)2
1
a2 (1 −(1 + at)e−at)
36a
1
s(1 + τs)2
1 −τ+ t
τ
e−t
τ
37
s+ α
s(s+ a)2
1
a2 (α+ (a(a−α)t−α)e−at)
37a
1 + Ts
s(1 + τs)2
1 + (T−τ
τ2
t−1)e−t
τ
Come ricostruire una riga senza impararla a memoria
Per la riga 36, lo sviluppo in frazioni semplici è
1
s(s+ a)2 = 1
a2
1
s−1
a2
1
s+ a−1
a
1
(s+ a)2 .
Le righe 2, 7 e 8 danno rispettivamente 1, e−at e te−at per i tre fattori. Raccogliendo 1
a2 ritrovi la
riga 36.
Controllo per cancellazione
Nella riga 37a poni T= τ. Si semplifica un fattore 1 + τs. Ottieni
1
s(1+τs) e nel tempo 1 −e−t
τ,
come alla riga 9a. Nella 35a la stessa cancellazione restituisce la rampa t.
Segue l’appendice A originale, con tutte le espressioni nella loro veste estesa.
Tabella delle trasformate di Laplace

> *[Le rimanenti 6 pagine del PDF originale (8–13) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/06 - 16-10-2026 - Tabella delle trasformate di Laplace.pdf`.]*


---
