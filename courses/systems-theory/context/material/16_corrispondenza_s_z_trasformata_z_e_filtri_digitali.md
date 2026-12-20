# 16 — Corrispondenza s–z, Trasformata Z, Filtri Digitali e Deadbeat

> **Syllabus di riferimento:** Modulo 5 (Lezione 15) — Trasformata Z, antitrasformata Z, Tustin, FIR/IIR, controllo a risposta piatta (Deadbeat)  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `29 - 06-03-2023 - Corrispondenza tra s e z e striscia primaria.pdf`

- **Data:** 2023-03-06
- **Priorità:** Primaria (marzo 2023)
- **Pagine PDF totali:** 8

### Pagina 1 — ORIGINALE / PP. 1–2  /  CORRISPONDENZA TRA S E Z

Perché a un ritardo corrisponde z alla meno uno
Sia T> 0 il periodo di campionamento e sia x[k] = x(kT). Con preistoria nulla, un ritardo di n
campioni trasforma il campione attuale in quello di n istanti prima.
Z{x[k−n]} = z−nX(z),
n= 1
⟹
Z{x[k−1]} = z−1X(z).
La scrittura x(t−nT) del foglio coincide con x[k−n] agli istanti t= kT. Nel continuo il
teorema di traslazione per una funzione causale ritardata di t0 dà
L{x(t−t0)} = e−st0X(s),
t0 = T
⟹
e−sTX(s).
Confrontando i due operatori di ritardo si ottiene
z−1 = e−sT
⟺
z= esT.
Si ritrova la relazione campionando un modo continuo. Infatti eskT= (esT)
k= zk. È una
relazione tra modi e ritardi. Per ottenere una funzione di trasferimento discreta completa
bisogna precisare come si applica l’ingresso tra i campioni.
Il modulo descrive la crescita, la fase descrive la rotazione
Ponendo s= σ+ jω, con la formula di Eulero,
z= eσT(cos(ωT) + jsin(ωT)),
|z| = eσT,
arg z= ωT
(mod 2π).
Piano s
Piano z
σ< 0
|z| < 1, interno
σ= 0
|z| = 1, bordo
σ> 0
|z| > 1, esterno
Esempio integrativo
Con s= −2 + j5 e T= 0.1 s, il modulo è e−0.2 ≈0.819 e la fase 0,5 rad. A ogni campione il
modo ruota di mezzo radiante e la sua ampiezza scende a circa l’82% della precedente.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 157–159 per la traslazione nel tempo. La corrispondenza
discreta è sviluppata dai fogli del 6 marzo 2023.
Corrispondenza tra s e z e striscia primaria

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/29 - 06-03-2023 - Corrispondenza tra s e z e striscia primaria.pdf`]*

### Pagina 2 — ORIGINALE / PP. 2–5  /  LETTURA DEI DUE DISEGNI

Seguire i punti da 1 a 6 nella striscia primaria
La pulsazione di campionamento è ωc= 2 π
T. Nel piano s le due rette tratteggiate hanno
ordinata ±ωc
2 = ± π
T. La fascia tra le due è detta striscia primaria. Il disegno ne percorre la
metà sinistra.
Tratto
Nel piano s
Nel piano z
1 → 2
σ= 0, ω da 0 a π
T.
s= 0 dà z= 1. Si percorre la
semicirconferenza superiore fino a ejπ=
−1.
2 → 3
ω= π
T costante. σ scende da 0 verso
−∞.
La fase resta π. Il modulo scende da 1 a 0
e si va da −1 verso l’origine.
3 → 4
Si resta molto a sinistra mentre ω
scende da π
T a −π
T.
La fase passa da π a −π compiendo un
giro orario su un cerchio di raggio
piccolissimo.
4 → 5
ω= −π
T. Si torna da sinistra a σ= 0.
La semiretta negativa si ripercorre in
verso opposto, dal centro verso −1.
5 → 6
σ= 0, ω da −π
T a 0.
La semicirconferenza inferiore riporta da
−1 a 1.
Il passaggio al limite nel tratto 3 → 4
Sostituisci −∞ con −R, per R molto grande. Il raggio è e−RT e la variazione di fase è −2π.
Aumentando R il cerchio si riduce a un punto. Nessun valore finito di s produce esattamente
z= 0.
Corrispondenza tra s e z e striscia primaria

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/29 - 06-03-2023 - Corrispondenza tra s e z e striscia primaria.pdf`]*

### Pagina 3 — ORIGINALE / PP. 3–5  /  PERIODICITÀ E BORDI DELLA STRISCIA

Perché più frequenze danno gli stessi campioni
I punti 2 e 5 si trovano su bordi diversi in s, ma coincidono in z. Infatti ejπ= e−jπ= −1. Lo
stesso vale punto per punto sulle due rette se le ascisse sono uguali.
e(σ+j(ω+kωc))T= e(σ+jω)Tej2πk= e(σ+jω)T,
k∈Z.
Per questo si usa spesso la convenzione −π
T< ω≤π
T per rappresentare una sola volta ciascuna
fase. Nel disegno sono mostrati entrambi i bordi per seguire il percorso.
Integrazione · risalire da un punto z alle possibili frequenze
Se z= rejθ con r> 0, da r= eσT e θ= ωT a meno di giri interi segue
σ= ln r
T,
ω= θ+ 2πk
T
,
k∈Z.
Con T= 0.1 s si campiona a fc= 10 Hz. Un’esponenziale complessa a 2 Hz e una a 12 Hz
producono gli stessi campioni. Infatti il secondo segnale acquista in più un giro completo in
ogni intervallo. Il fenomeno si chiama aliasing.
Controllo rapido sulla stabilità
Se ti danno z= −0.5, il modulo è minore di 1. Il modo discreto cambia segno a ogni passo e si
dimezza. Nella striscia scelta corrisponde a σ= ln(0.5)
T
< 0 e ω= π
T. Il segno negativo della
radice discreta dipende dalla fase.
Passaggio alla lezione successiva
Il fattore z−1 sposta una sequenza di un campione. È proprio l’operatore che permetterà di
trasformare equazioni alle differenze in equazioni algebriche. Le immagini del percorso
completo sono nella pagina precedente e nei cinque fogli originali.
Corrispondenza tra s e z e striscia primaria

> *[Figura/schema originale presente a pagina 3 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/29 - 06-03-2023 - Corrispondenza tra s e z e striscia primaria.pdf`]*


> *[Le rimanenti 5 pagine del PDF originale (4–8) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/29 - 06-03-2023 - Corrispondenza tra s e z e striscia primaria.pdf`.]*


---

## Fonte: `30 - 12-01-2023 - Trasformata Z.pdf`

- **Data:** 2023-01-12
- **Priorità:** Primaria (gennaio 2023)
- **Pagine PDF totali:** 94

### Pagina 1 — ORIGINALE / PP. 1–2  /  EQUAZIONI ALLE DIFFERENZE FINITE

Che cosa calcola il controllore a ogni passo
Lucidi tratti da C. Bonivento, C. Melchiorri e R. Zanasi, Sistemi di Controllo Digitale, capitolo 2, “Strumenti
matematici”. La slide iniziale ringrazia gli autori.
Il sistema dinamico da analizzare qui è il controllore, evidenziato in rosso. All’istante k
confronta il riferimento rk con la misura yk. Riceve l’errore ek= rk−yk e produce il comando
uk da inviare all’impianto.
L’impianto del disegno ha equazioni xk+1 = Axk+ Buk e yk= Cxk. Un blocco Δ ritarda di un
campione. Quello sul ramo di stato restituisce xk a partire da xk+1. Anche la misura yk+1 torna
come yk al confronto. Nella slide 2 ricompare lo stesso schema.
Da una legge generale a una ricorrenza lineare
Il controllore può usare tutti gli errori disponibili, incluso quello attuale, e le azioni già emesse.
uk= f(e0, e1, …, ek, u0, u1, …, uk−1).
Con memoria finita e legge lineare a coefficienti costanti, nel caso n≥m delle slide,
uk= −a1uk−1 −… −anuk−n+ b0ek+ … + bmek−m.
Per n= 2, m= 0 basta ricordare i due comandi precedenti e leggere l’errore presente.
uk= −a1uk−1 −a2uk−2 + b0ek.
Come avviare il calcolo
Servono i valori iniziali. Con u−2 = u−1 = 0 si ha u0 = b0e0 e poi u1 = −a1u0 + b0e1. La
dipendenza dai campioni precedenti svolge il ruolo che nel continuo si descrive con equazioni
differenziali.
Trasformata Z

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 2 — ORIGINALE / PP. 3–4  /  SOLUZIONE PER TRASFORMAZIONE

Dalla ricorrenza a un’equazione algebrica
Le condizioni iniziali fissano i primi due campioni. Ogni altro valore è la somma dei due
precedenti. È la successione di Fibonacci con indice iniziale zero e primo valore uno.
uk= uk−1 + uk−2,
k≥2,
u0 = u1 = 1.
Lettura del grafico
u2 = 1 + 1 = 2,
u3 = 2 + 1 = 3.
Si continua con 5, 8, 13, 21 e 34. Le aste
individuano i singoli campioni. Per calcolare
u8 con la ricorrenza servono u6 e u7, che a
loro volta richiedono i valori precedenti.
La strategia della slide 4
Come con Laplace, si cerca una trasformazione che renda algebrico il problema. Si risolve per la
funzione immagine e poi si usa la trasformazione inversa.
Anticipazione svolta · perché cambia il tipo di equazione
Scrivi U(z) = 1 + z−1 + 2z−2 + 3z−3 + …. In U−z−1U−z−2U il primo coefficiente vale 1, il
secondo è 1 −1 = 0 e ogni altro è nullo per la ricorrenza. Quindi
U(z)(1 −z−1 −z−2) = 1
⟹
U(z) =
z2
z2 −z−1.
I valori iniziali sono entrati nel numeratore. Il denominatore descrive come si propagano i due
valori precedenti.
Trasformata Z

> *[Figura/schema originale presente a pagina 2 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 3 — ORIGINALE / PP. 5–6  /  TRASFORMATA Z UNILATERA

Ogni campione diventa un coefficiente
Sia xk∈R una sequenza definita per k= 0, 1, 2, … e prolungata con zero per k< 0. La sua
trasformata Z unilatera è una funzione della variabile complessa z.
X(z) = Z{xk} = ∑
∞
k=0
xkz−k= x0 + x1z−1 + … + xkz−k+ …
A ogni indice corrisponde una precisa potenza. Se la sequenza inizia con 2, 0, 5, la serie
comincia con 2 + 0z−1 + 5z−2. Lo zero mantiene la posizione del campione successivo.
Campionamento uniforme
Se x(t) è un segnale continuo per t≥0 e si campiona ogni T secondi, si pone xk= x(kT).
Allora
X(z) = ∑
∞
k=0
x(kT)z−k
= x(0) + x(T)z−1 + x(2T)z−2 + … + x(kT)z−k+ …
Il periodo T è parte dei dati. Ad esempio, per x(t) = t, con T= 1 s i primi valori sono 0, 1, 2.
Con T= 0.1 s diventano 0, 0.1 e 0.2. Cambiano i coefficienti, anche se la funzione continua è la
stessa.
Quando la somma ha senso
Nella trasformata di Laplace compare F(s) = ∫∞
0
f(t)e−stdt. Qui c’è una somma pesata da z−k.
L’esistenza richiede convergenza. Per la serie delle slide la regione tipica è esterna a un cerchio
di raggio R.
z∈C,
|z| > R.
Sul bordo |z| = R serve una verifica a parte. Aumentando |z| si attenuano di più i campioni
lontani. Se xk= 2k, ad esempio, il rapporto tra termini consecutivi è 2
z e serve |z| > 2.
Precisazione sulla causalità
Nel corso si considerano sequenze causali, cioè x(kT) = 0 per ogni k< 0. La somma unilatera
parte comunque da zero. Se esistono campioni negativi, essa da sola non li descrive e bisogna
tenerne conto quando si applicano i teoremi di traslazione.
Trasformata Z
### Pagina 4 — ORIGINALE / P. 7  /  FORME EQUIVALENTI DELLA TRASFORMATA

Poli, zeri e potenze del ritardo
Nelle applicazioni la funzione X(z) è spesso razionale. Con denominatore monico e m≤n si
può scrivere in forma polinomiale o fattorizzata.
X(z) = b0zm+ b1zm−1 + … + bm
zn+ a1zn−1 + … + an
= b0(z−z1)(z−z2)…(z−zm)
(z−p1)(z−p2)…(z−pn) .
Dopo eventuali semplificazioni, gli zi annullano il numeratore e i pi annullano il denominatore.
Per passare ai ritardi raccogli zn sopra e sotto e cancellalo.
X(z) = b0z−(n−m) + b1z−(n−m+1) + … + bmz−n
1 + a1z−1 + … + anz−n
.
Moltiplicare per z−1 sposta ogni coefficiente di una posizione verso destra. Ecco perché si
chiama operatore di ritardo. Il primo campione non nullo è all’indice n−m se b0 ≠0.
Esempio della slide, svolto
X(z) =
z(z+ 0.5)
(z+ 1)(z+ 2) =
z2 + 0.5z
z2 + 3z+ 2
=
1 + 0.5z−1
(1 + z−1)(1 + 2z−1) =
1 + 0.5z−1
1 + 3z−1 + 2z−2 .
Gli zeri sono 0 e −0.5, i poli sono −1 e −2. Per la sequenza causale la serie converge per |z| > 2.
Integrazione · verifica con i primi tre campioni
Moltiplica la serie di X per il denominatore. Uguaglia i coefficienti della stessa potenza nei due
membri.
x0 = 1,
x1 + 3x0 = 0.5,
x2 + 3x1 + 2x0 = 0.
Ne segue x1 = −2.5 e x2 = 5.5. Da k= 2 in poi basta ripetere xk= −3xk−1 −2xk−2. È già un
metodo di antitrasformazione.
Trasformata Z
### Pagina 5 — ORIGINALE / PP. 8–9  /  TRASFORMATE ELEMENTARI

Impulso, gradino e rampa
Tutte le sequenze di queste pagine valgono zero per k< 0. Per alleggerire i calcoli poni q= z−1.
Le potenze di q contano il numero di ritardi.
Impulso unitario discreto
L’impulso di Kronecker δ0 vale uno solo nell’origine e zero in tutti gli altri istanti. La slide lo
definisce in t= 0 e poi lo campiona.
δ0[k] = {1
k= 0
0
k≠0,
Z{δ0[k]} = 1 + 0q+ 0q2 + … = 1.
L’impulso discreto è un campione di valore finito. Per costruirlo basta assegnare i valori
(1, 0, 0, …).
Gradino unitario
Il gradino ℎ(t) vale uno per t≥0 e zero prima. Con la convenzione ℎ(0) = 1, per k≥0 tutti i
campioni valgono uno e la serie è geometrica.
H(z) = ∑
∞
k=0
qk= 1 + q+ q2 + … =
1
1 −q=
z
z−1,
|z| > 1.
Perché vale questa somma? Moltiplicando per 1 −q i termini si cancellano due a due. Su una
somma finita rimane 1 −qN+1, che tende a 1 se |q| < 1.
Rampa unitaria
La rampa x(t) = tℎ(t) ha campioni xk= kT, quindi 0, T, 2T, 3T, …. Per ottenere il fattore k
basta derivare la serie geometrica rispetto a q.
X(z) = T∑
∞
k=0
kqk= T(q+ 2q2 + 3q3 + …)
= Tq(1 + 2q+ 3q2 + …) = Tqd
dq(
1
1 −q).
X(z) =
Tq
(1 −q)2 =
Tz
(z−1)2 ,
|z| > 1.
Come evitare di perdere il periodo
La sequenza k aumenta di uno a ogni passo. La rampa continua campionata aumenta di T. Se
scegli T= 0.2 s, il coefficiente di z−2 dev’essere 2T= 0.4.
Trasformata Z
### Pagina 6 — ORIGINALE / PP. 10–11  /  DALLA SERIE GEOMETRICA AI POLI

Potenze ed esponenziali campionate
Una potenza per ogni campione
Per k≥0 sia xk= ak, con a reale o complesso. Si assume x0 = 1. Sviluppando la definizione si
trova
X(z) = ∑
∞
k=0
akz−k= 1 + az−1 + a2z−2 + a3z−3 + …
=
1
1 −az−1 =
z
z−a,
|z| > |a|.
La ragione della serie è a
z. Se a= 1 riappare il gradino. Se a= −1
2 i campioni 1, −1
2, 1
4, −1
8, …
cambiano segno e diminuiscono in modulo.
Una funzione continua osservata ogni T secondi
La slide 11 riusa la lettera a, stavolta nell’esponente di x(t) = e−atℎ(t). La base della potenza
discreta si ottiene valutando l’esponenziale dopo un periodo.
x(kT) = e−akT= (e−aT)
k,
r= e−aT.
Perciò
X(z) = ∑
∞
k=0
e−akTz−k
= 1 + e−aTz−1 + e−2aTz−2 + e−3aTz−3 + …
X(z) =
1
1 −rz−1 =
z
z−e−aT,
|z| > e−Re(a)T.
Per a= 0 il segnale è di nuovo il gradino. Se la parte reale di a è positiva, il polo ha modulo
minore di uno e i campioni tendono a zero.
Integrazione · dove finisce il polo continuo
Per x(t) = e−2tℎ(t) il polo di Laplace è s= −2. Con T= 0.5 s si ha z= e−1 ≈0.368. Infatti i
primi tre campioni sono 1, 0.368 e 0.135. Sono le potenze del polo discreto, come previsto dalla
corrispondenza z= esT della dispensa 29.
Trasformata Z
### Pagina 7 — ORIGINALE / PP. 12–13  /  FORMULE DI EULERO

Seno e coseno con lo stesso denominatore
Le due funzioni sono nulle per t< 0. A partire da zero valgono rispettivamente sin(ωt) e
cos(ωt). Scriviamo θ= ωT, angolo percorso tra due campioni, e q= z−1. Le esponenziali di
Eulero campionate hanno basi ejθ ed e−jθ.
sin(ωt) = ejωt−e−jωt
2j
,
cos(ωt) = ejωt+ e−jωt
2
.
Le due serie geometriche convergono per |z| > 1. Portandole allo stesso denominatore si trova
D(q) = (1 −ejθq)(1 −e−jθq)
= 1 −(ejθ+ e−jθ)q+ q2 = 1 −2qcos θ+ q2.
Seno · differenza delle due serie
S(z) = 1
2j(
1
1 −ejθq−
1
1 −e−jθq)
= (ejθ−e−jθ)q
2jD(q)
= qsin θ
D(q) .
S(z) =
zsin θ
z2 −2zcos θ+ 1.
Coseno · somma delle due serie
C(z) = 1
2(
1
1 −ejθq+
1
1 −e−jθq)
= 2 −(ejθ+ e−jθ)q
2D(q)
= 1 −qcos θ
D(q)
.
C(z) =
z(z−cos θ)
z2 −2zcos θ+ 1.
Controllo immediato
A k= 0 il seno vale zero e il coseno uno. Ponendo q= 0 nelle due espressioni ottieni proprio 0
e 1. Se θ= π, il seno campionato è sempre nullo, anche se il segnale continuo oscilla tra un
campione e l’altro.
Trasformata Z
### Pagina 8 — ORIGINALE / PP. 14–15  /  ESPONENZIALE PER UNA SINUSOIDE

Come cambia una sinusoide smorzata
Sia a reale. Con r= e−aT, θ= ωT e q= z−1, le due basi complesse diventano rejθ ed re−jθ. Il
fattore r moltiplica l’ampiezza a ogni campione. Per uno smorzamento effettivo si ha a> 0,
quindi 0 < r< 1.
Coseno smorzato, il passaggio cerchiato a pagina 14
Per t≥0, x(t) = e−atcos(ωt). Il prodotto evidenziato nella slide è e−atejωt= e−(a−jω)t. Il
secondo termine usa a+ jω. Si applica due volte la formula dell’esponenziale di pagina 11.
X(z) = 1
2(
1
1 −e−(a−jω)Tq+
1
1 −e−(a+jω)Tq)
= 1
2
2 −(e−jθ+ ejθ)rq
1 −(ejθ+ e−jθ)rq+ r2q2
=
1 −rqcos θ
1 −2rqcos θ+ r2q2 .
X(z) =
z(z−rcos θ)
z2 −2rzcos θ+ r2 ,
|z| > r.
Seno smorzato
Per t≥0, x(t) = e−atsin(ωt). Sottraendo i due termini e dividendo per 2j si trova
X(z) =
rqsin θ
1 −2rqcos θ+ r2q2 =
rzsin θ
z2 −2rzcos θ+ r2 ,
|z| > r.
Entrambe le funzioni valgono zero prima di t= 0. Per a= 0 risulta r= 1 e si ritrovano le
formule delle due slide precedenti.
Integrazione · leggere il denominatore al contrario
Da z2 −0.8z+ 0.64 ricavi r=
√
0.64 = 0.8 e cos θ= 0.8
2r= 0.5. Nella fascia 0 ≤θ≤π risulta
θ= π
3. L’inviluppo si riduce all’80% a ogni passo e la fase avanza di un sesto di giro. Il
numeratore distingue seno, coseno o una loro combinazione.
Trasformata Z
### Pagina 9 — ORIGINALE / PP. 16–17  /  LE TREDICI COPPIE DI TRASFORMATE

Tabella di confronto fra Laplace e Z
Per le funzioni causali confrontiamo F(s) = ∫∞
0
f(t)e−stdt e X(z) = ∑∞
k=0 f(kT)z−k. Usiamo
r= e−aT, v= e−bT, Da= z2 −2zcos(aT) + 1. La n nelle potenze è l’ordine intero, distinto
dall’indice di campionamento k.
Segnale per t≥0
Laplace
Trasformata Z
ℎ(t)
1
s
z
z−1
t
1
s2
Tz
(z−1)2
t2
2
1
s3
T2z(z+ 1)
2(z−1)3
tn−1, n≥1
(n−1)!
sn
lim
a→0 (−1)n−1 ∂n−1
∂an−1 [
z
z−r]
e−at
1
s+ a
z
z−r
te−at
1
(s+ a)2
Tzr
(z−r)2
tne−at, n≥0
n!
(s+ a)n+1
(−1)n∂n
∂an[
z
z−r]
1 −e−at
a
s(s+ a)
z(1 −r)
(z−1)(z−r)
t−1 −e−at
a
a
s2(s+ a)
z[(aT−1 + r)z+ 1 −r−aTr]
a(z−1)2(z−r)
1 −(1 + at)e−at
a2
s(s+ a)2
z
z−1 −
z
z−r−
aTrz
(z−r)2
e−at−e−bt
b−a
(s+ a)(s+ b)
(r−v)z
(z−r)(z−v)
sin(at)
a
s2 + a2
zsin(aT)
Da
cos(at)
s
s2 + a2
z(z−cos(aT))
Da
Come ricavare le righe meno leggibili · Deriva rispetto ad a tenendo conto che dr
da= −Tr. Ogni derivata di e−at
produce un fattore −t. Per t2
2 deriva due volte, poni a= 0 e dividi per 2. Il denominatore corretto è 2(z−1)3. Nella riga
con 1
a si suppone a≠0.
Trasformata Z
### Pagina 10 — ORIGINALE / PP. 18–19  /  DUE TECNICHE E UN LIMITE DEL CAMPIONAMENTO

Dalla trasformata di Laplace ai campioni
Il dato è X(s) =
1
s(s+1). Si vuole la Z della sequenza x(kT). Per distinguere le due trasformate
usiamo le stesse lettere delle slide e guardiamo l’argomento.
Prima tecnica · tornare nel tempo
Per t≥0 si ha x(t) = L−1{X(s)} = 1 −e−t. Campiona agli istanti kT, poi trasforma i due
addendi separatamente.
X(z) =
1
1 −z−1 −
1
1 −e−Tz−1
=
(1 −e−T)z−1
(1 −z−1)(1 −e−Tz−1) =
(1 −e−T)z
(z−1)(z−e−T).
Seconda tecnica · scomporre prima
Dalla scomposizione X(s) = 1
s−
1
1+s si riconoscono direttamente le due righe della tabella,
gradino ed esponenziale. La differenza
z
z−1 −
z
z−e−T dà lo stesso risultato. Come controllo, x0 =
0 e x1 = 1 −e−T.
Quale segnale possiamo ricostruire?
La trasformata determina in modo univoco la sequenza causale. Segnali continui diversi
possono dare i medesimi campioni. Il grafico mette a confronto una costante unitaria e una
sinusoide con valore medio 1.
Per t≥0 le curve sono 1 e 1 + sin(πt
2). Con
T= 4 s si ha sin(2πk) = 0. Entrambe
producono 1, 1, 1, … e quindi X(z) =
z
z−1.
Anche i punti intermedi evidenziati a
multipli di 2 s sono incroci delle due curve.
Il richiamo al teorema di Shannon
Per segnali a banda limitata, con frequenza massima B in Hz, il campionamento ideale
uniforme a 1
T> 2B consente la ricostruzione dalla sequenza completa. Nell’esempio la
componente a 0,25 Hz viene campionata a soli 0,25 Hz. La condizione non è soddisfatta.
Trasformata Z

> *[Figura/schema originale presente a pagina 10 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 11 — ORIGINALE / PP. 20–21  /  LINEARITÀ, MOLTIPLICAZIONE E TRASLAZIONE

Come spostare e pesare una sequenza
Linearità
Se xk= afk+ bgk, allora X(z) = aF(z) + bG(z) dove entrambe le serie convergono. È il
passaggio che permette di trattare separatamente il gradino e l’esponenziale dell’esempio
precedente.
Moltiplicazione per una potenza
Per una costante a≠0 si incorpora ak nella potenza della variabile.
Z{akxk} = ∑
∞
k=0
akxkz−k= ∑
∞
k=0
xk(a−1z)
−k= X(z
a).
Se prima serviva |z| > R, ora serve |z| > |a|R. Scegliendo a= e−αT si ritrova l’effetto
dell’esponenziale sulle sinusoidi.
Traslazione nel tempo
Per n= 1, 2, …, xk= x(kT) e xk= 0 per k< 0, valgono le due formule
Z{xk−n} = z−nX(z),
Z{xk+n} = zn[X(z) −∑
n−1
i=0
xiz−i].
Un ritardo introduce zeri all’inizio. Un anticipo elimina i primi campioni. Nel secondo caso
bisogna togliere dalla serie i campioni che escono dalla finestra k≥0.
Operazione
Sequenza da k= 0
Trasformata unilatera
Originale
x0, x1, x2, …
X(z)
Ritardo di 1
0, x0, x1, …
z−1X(z)
Ritardo di 2
0, 0, x0, …
z−2X(z)
Anticipo di 1
x1, x2, x3, …
z[X(z) −x0]
Precisazione sulla freccia operativa a pagina 21
La scorciatoia zX(z) per xk+1 vale nella trasformata unilatera quando x0 = 0. Per un gradino
x0 = 1, l’anticipo lascia un gradino e si verifica z[H(z) −1] = H(z).
Trasformata Z
### Pagina 12 — ORIGINALE / P. 22  /  DERIVAZIONE MANOSCRITTA

Dalla forma di stato alla funzione di trasferimento
Il sistema discreto della slide è
xk+1 = Axk+ Buk,
yk= Cxk.
La lettera X indica ora il vettore delle trasformate delle variabili di stato. Per l’anticipo unitario
occorre conservare il valore iniziale fino alla scelta della risposta che si vuole studiare.
z[X(z) −x0] = AX(z) + BU(z).
1. Isolare la trasformata dello stato
Lo scalare z moltiplica ogni componente di X. Per raccogliere il vettore si scrive zX= zIX, con
I identità dello stesso ordine di A.
(zI−A)X(z) = zx0 + BU(z).
Dove la matrice è invertibile, moltiplica a sinistra per (zI−A)−1 e poi per C.
X(z) = (zI−A)−1zx0 + (zI−A)−1BU(z),
Y(z) = C(zI−A)−1zx0 + C(zI−A)−1BU(z).
2. Considerare la risposta con stato iniziale nullo
Per ricavare la funzione di trasferimento si pone x0 = 0. In questo passaggio si annulla il
singolo termine segnato in rosso. Restano zX= AX+ BU e quindi Y= C(zI−A)−1BU.
G(z) = C(zI−A)−1B,
Y(z) = G(z)U(z).
Per un ingresso e un’uscita si può scrivere G(z) = Y(z)
U(z). Nel caso multivariabile la relazione è un
prodotto matrice-vettore. Se l’uscita contenesse anche Duk, a G si sommerebbe D.
Integrazione · prova con uno stato solo
Considera xk+1 = 0.5xk+ 2uk e yk= 3xk. Ottieni G(z) =
6
z−0.5. Con x0 = 0 e un impulso
all’ingresso, i campioni dell’uscita sono 0, 6, 3, 1.5, …. Anche lo sviluppo 6
z−1
1−0.5z−1 parte con un
ritardo. Il comando al passo 0 entra nello stato al passo 1.
Trasformata Z
### Pagina 13 — ORIGINALE / PP. 23–24  /  CAMBIO DELL’INDICE DI SOMMA

Dimostrare il ritardo e l’anticipo
Le diagonali rosse sulle due slide indicano una spiegazione rinviata. Qui trovi entrambi i procedimenti per esteso. Le
formule sono introdotte nelle slide 21 e 22 e riprese nelle slide 54 e 55.
Ritardo di n periodi
Nella somma per x(kT−nT) sostituiamo m= k−n. Quando k= 0, il nuovo indice parte da
−n, e da k= m+ n segue z−k= z−nz−m.
Z{xk−n} = ∑
∞
k=0
x((k−n)T)z−k
= z−n∑
∞
m=−n
x(mT)z−m
= z−n∑
∞
m=0
x(mT)z−m= z−nX(z).
L’ultimo passaggio usa proprio la causalità. Altrimenti i campioni di indice negativo darebbero
un contributo ulteriore.
Anticipo di n periodi
Adesso m= k+ n, da cui k= m−n e z−k= znz−m. L’indice di partenza è n.
Z{xk+n} = ∑
∞
k=0
x((k+ n)T)z−k
= zn∑
∞
m=n
x(mT)z−m
= zn[∑
∞
m=0
x(mT)z−m−∑
n−1
m=0
x(mT)z−m]
= zn[X(z) −∑
n−1
m=0
xmz−m].
È la stessa aggiunta e sottrazione dei primi n termini indicata nella slide 24.
Prova con una sequenza finita
Con x= (4, 7, 9, 0, …) si ha X(z) = 4 + 7z−1 + 9z−2. Anticipando di due passi rimane
z2[X(z) −4 −7z−1] = 9, cioè l’impulso di ampiezza 9. Ritardando di due passi ottieni 4z−2 +
7z−3 + 9z−4.
Trasformata Z
### Pagina 14 — ORIGINALE / PP. 25–27  /  DUE LIMITI DIVERSI

Valore iniziale e valore finale
Il campione di indice zero
Dalla serie X(z) = x0 + x1z−1 + x2z−2 + … si vede che, quando z tende all’infinito, tutte le
potenze negative tendono a zero. Se il limite esiste, resta
x0 = lim
z→∞X(z).
Per una frazione razionale propria basta confrontare i coefficienti di grado massimo. Se il
numeratore ha grado minore, il primo campione è zero.
Il valore a regime
Per una trasformata razionale causale, verifica che i poli di X(z) siano tutti interni al cerchio
unitario, con la sola eccezione ammessa di un polo semplice in z= 1. Allora
lim
k→∞xk= lim
z→1(1 −z−1)X(z) = lim
z→1
z−1
z
X(z).
Il fattore 1 −z−1 corrisponde alla differenza tra un campione e il precedente. Sommando le
differenze da 0 a N, con x−1 = 0, rimane solo xN.
Esempio della slide 27
X(z) =
Tz(z+ 1)
2(z−0.5)(z−1).
All’infinito il rapporto dei termini di grado due dà x0 = T
2 . Come indicato nel lucido, due
applicazioni di de l’Hôpital danno lo stesso esito, perché le derivate seconde sono 2T e 4. I poli
sono 0.5 e 1 semplice. Si può calcolare anche il valore finale.
lim
z→1
z−1
z
Tz(z+ 1)
2(z−0.5)(z−1) = lim
z→1
T(z+ 1)
2(z−0.5) = 2T.
La verifica nel tempo è xk= 2T−3T
2 (0.5)k. Al primo passo k= 0 vale T
2 e la potenza va a zero.
Quando la formula trae in inganno
Con xk= (−1)k si ha X(z) =
z
z+1. Il calcolo formale in z= 1 darebbe 0, ma i campioni
oscillano per sempre. Il polo −1 sul bordo impedisce di applicare il teorema.
Trasformata Z
### Pagina 15 — ORIGINALE / PP. 28–29  /  DIFFERENZIAZIONE E INTEGRAZIONE

Moltiplicare o dividere un campione per k
Entrambi i lucidi sono barrati. Manteniamo i due argomenti e ricaviamo le formule a partire dalla serie.
Differenziare nel dominio complesso
Derivando z−k si ottiene −kz−k−1. Per tornare alla potenza z−k e conservare il moltiplicatore k,
si moltiplica per −z.
Z{kxk} = −zdX(z)
dz
,
Z{kmxk} = (−zd
dz)
m
X(z).
La parentesi è un operatore da applicare m volte. Alla seconda applicazione si deriva anche il
fattore z della prima. Ad esempio Z{k2xk} = zX′(z) + z2X″(z).
Dal gradino alla rampa
La trasformata del gradino è H(z) =
1
1−z−1 =
z
z−1. Per xk= kTℎk risulta
X(z) = −Tzd
dz(
1
1 −z−1 ) = T
z−1
(1 −z−1)2 = T
z
(z−1)2 .
È il risultato della pagina 9, ora ottenuto con una proprietà generale.
Integrare nel dominio complesso
Si vuole gk= xk
k per k≥1. Il valore g0 va precisato a parte. Se esiste un prolungamento
regolare, il lucido usa g0 = limk→0
x(k)
k finito. Ciò comporta x0 = 0 nel caso continuo così
prolungato. In questa ipotesi, nella regione di convergenza,
G(z) = Z{gk} = ∫
∞
z
X(ζ)
ζ
dζ+ g0.
Infatti per k≥1, ∫∞
z
ζ−k−1 dζ= z−k
k. Ogni termine prende il divisore giusto.
Perché si aggiunge il campione iniziale
Se xk= kT, per k≥1 vale gk= T. Scegliendo anche g0 = T, l’integrale dà T
z−1 e, aggiungendo
T, si ritrova T
z
z−1. Per una sequenza puramente discreta il valore in zero va assegnato. La
divisione 0
0 da sola non lo determina.
Trasformata Z
### Pagina 16 — ORIGINALE / P. 30  /  DALL’AGGIORNAMENTO DELLO STATO A G(Z)

Convoluzione e risposta all’impulso
Se x1(t) e x2(t) sono nulle per t< 0, il prodotto delle trasformate corrisponde alla
convoluzione nel tempo discreto. Nella serie prodotto contano gli indici che sommano a k.
X1(z)X2(z) = Z{∑
k
ℎ=0
x1(ℎT)x2((k−ℎ)T)}.
Nel continuo · formula di Lagrange
y(t) = CeAtx0 + ∫
t
0
CeA(t−τ)Bu(τ) dτ.
A stato iniziale nullo, Y(s) = G(s)U(s) con G(s) = L{CeAtB}. La risposta impulsiva si legge
nel nucleo dell’integrale.
Nel discreto · iterare la mappa di stato
Per xm+1 = Axm+ Bum e ym= Cxm l’iterazione dà
ym= CAmx0 + ∑
m−1
ℎ=0
CAm−1−ℎBuℎ.
Con x0 = 0 la somma è una convoluzione e Y(z) = CX(z) = G(z)U(z). Il ritardo va letto con
cura. Il comando u0 appare in y1, e la successione dei coefficienti è 0, CB, CAB, CA2B, ….
g0 = 0,
gk= CAk−1B
(k≥1),
G(z) = C(zI−A)−1B.
Precisazione sull’indice nella nota a mano
Se si parte da CAkB con k= 0, si è già al campione successivo. Occorre un ritardo. Infatti
z−1 Z{CAkB} = z−1C(I−z−1A)
−1B= C(zI−A)−1B. Il risultato coincide con quello della
slide 22.
Trasformata Z

> *[Figura/schema originale presente a pagina 16 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 17 — ORIGINALE / PP. 31–32  /  EQUAZIONE ALLE DIFFERENZE SVOLTA

Separare risposta libera e risposta forzata
È data la ricorrenza
yk+1 = 3yk+ yk−1 + uk.
Nello svolgimento della slide si usa y−1 = 0, mentre y0 è lasciato come dato. L’anticipo richiede
la sottrazione di y0. Il ritardo introduce z−1.
z[Y(z) −y0] = 3Y(z) + z−1Y(z) + U(z).
Moltiplica tutto per z e raccogli Y(z) a sinistra.
z2Y(z) −z2y0 = 3zY(z) + Y(z) + zU(z),
(z2 −3z−1)Y(z) = z2y0 + zU(z).
Dividendo per il polinomio caratteristico compaiono i due addendi evidenziati nelle slide.
Y(z) =
z2y0
z2 −3z−1
⏟
risposta libera
+
z
z2 −3z−1U(z)
⏟
risposta forzata
.
La prima parte sopravvive ponendo uk= 0. La seconda è la risposta all’ingresso con condizioni
iniziali nulle, da cui G(z) =
z
z2−3z−1.
Controllo integrativo nel tempo
Con un impulso unitario e y0 = 0, si ha y1 = 1, y2 = 3 e y3 = 10. Lo sviluppo di G(z) inizia
infatti con z−1 + 3z−2 + 10z−3. Il polo 3+
√
13
2
 supera 1 e spiega la crescita.
Se la preistoria è assegnata
Per y−1 ≠0 la trasformata di yk−1 è y−1 + z−1Y(z). Nel numeratore della risposta libera
compare anche zy−1. Questo spiega perché un’equazione del secondo ordine può richiedere
due valori iniziali.
Trasformata Z

> *[Figura/schema originale presente a pagina 17 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 18 — ORIGINALE / PP. 33–34  /  SEQUENZE PERIODICHE E ANTITRASFORMATA

Ripetere un periodo e invertire la trasformata
Sia xp[k] una successione che si ripete ogni p campioni, cioè ogni pT secondi. Costruisci una
sequenza x[k] che contenga un solo periodo a partire da zero e che valga zero altrove.
x[k] = {xp[k]
0 ≤k≤p−1
0
k≥p
,
X(z) = ∑
p−1
k=0
xp[k]z−k.
Le copie sono ritardate di p, 2p, 3p, … campioni. Per |z| > 1 si somma una serie geometrica di
ragione z−p.
Xp(z) = X(z)(1 + z−p+ z−2p+ …) =
X(z)
1 −z−p=
zp
zp−1X(z).
Precisazione sugli estremi della slide 33
Nella definizione stampata compaiono k= 0, …, p e poi k> p. Con periodo pT il campione k=
p è già la prima ripetizione di k= 0. Si usano quindi gli indici da 0 a p−1. Ad esempio, per
(2, 0, 1, 2, 0, 1, …) basta X(z) = 2 + z−2 e Xp(z) = 2+z−2
1−z−3.
Il problema inverso
L’antitrasformata restituisce la sequenza. La ricostruzione di una funzione continua richiede
ipotesi aggiuntive, come quelle del teorema di Shannon richiamate nella slide 19.
Metodo
Quando è utile
Lunga divisione
Vuoi leggere direttamente i primi campioni dai coefficienti della
serie.
Computazionale
Vuoi produrre molti campioni in successione con una
ricorrenza.
Fratti semplici
Cerchi un’espressione esplicita di xk e vuoi riconoscere il
contributo di ciascun polo.
Trasformata Z

> *[Figura/schema originale presente a pagina 18 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 19 — ORIGINALE / PP. 35–37  /  PRIMO METODO

Antitrasformare con la lunga divisione
Le slide considerano X(z) = N(z)
D(z) razionale, con m≤n. Qui l’indice del coefficiente indica la
potenza di z. È la convenzione opposta a quella della slide 7.
X(z) = bmzm+ bm−1zm−1 + … + b0
anzn+ an−1zn−1 + … + a0
= K
∏r
i=1 (z−zi)mi
∏q
j=1 (z−pj)
nj.
K= bm
an. Gli zeri zi∈C hanno molteplicità mi con somma m. I poli pj∈C hanno molteplicità
nj con somma n, supponendo di aver già eliminato i fattori comuni.
Dividere nell’ordine dei ritardi
La regola della divisione di serie, indicata come regola di Eulero, sfrutta l’identità
X(z) = ∑
∞
k=0
x(kT)z−k= q0 + q1z−1 + q2z−2 + …
Il quoziente fornisce direttamente x(0) = q0, x(T) = q1, x(2T) = q2, ecc. Questa lettura diretta
dei campioni è specifica della serie in z−1.
Esempio della slide 37
Dividi per z2 e poni w= z−1.
X(z) =
10z+ 5
z2 −1.2z+ 0.2 =
10w+ 5w2
1 −1.2w+ 0.2w2 .
Il primo termine è 10w. Sottraendo 10w(1 −1.2w+ 0.2w2) dal numeratore resta 17w2 −2w3.
Sottrai quindi 17w2 volte il divisore. Rimane 18.4w3 −3.4w4.
Leggere anche lo zero iniziale
Il quoziente è 0 + 10w+ 17w2 + 18.4w3 + …. I campioni sono 0, 10, 17, 18.4. Un controllo
indipendente è x0 = limz→∞X(z) = 0.
Trasformata Z

> *[Figura/schema originale presente a pagina 19 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 20 — ORIGINALE / P. 38  /  SECONDO METODO, COMPUTAZIONALE

Ricavare i campioni per ricorrenza
Per ottenere numericamente l’antitrasformata, si interpreta la funzione data come risposta a un
impulso discreto. Con u0 = 1, uk= 0 per k> 0, vale U(z) = 1. Si può quindi scrivere
X(z) =
3
1 −2.5z−1 + 2z−2 −0.5z−3 U(z).
Si elimina il denominatore. Ogni potenza negativa indica un campione precedente.
X(z)(1 −2.5z−1 + 2z−2 −0.5z−3) = 3U(z).
xk= 2.5xk−1 −2xk−2 + 0.5xk−3 + 3uk.
Il segno di ciascun termine cambia quando lo si porta a destra. Parti a riposo, ponendo x−1 =
x−2 = x−3 = 0.
k
uk
Sostituzione nella ricorrenza
xk
0
1
0 −0 + 0 + 3
3
1
0
2.5 ⋅3
7.5
2
0
2.5 ⋅7.5 −2 ⋅3
12.75
3
0
2.5 ⋅12.75 −2 ⋅7.5 + 0.5 ⋅3
18.375
4
0
2.5 ⋅18.375 −2 ⋅12.75 + 0.5 ⋅7.5
24.1875
La riga k= 4 è aggiunta per esercizio. I primi quattro valori sono quelli del lucido.
Come scrivere il ciclo di calcolo
Conserva i tre valori precedenti e calcola il nuovo campione prima di aggiornare la memoria.
L’impulso contribuisce solo al passo zero. Dal passo 1 in poi i valori dipendono dalla memoria.
Verifica integrativa
Il denominatore è (1 −z−1)
2(1 −0.5z−1). Si vede già che c’è un polo doppio in 1. In effetti la
sequenza è xk= 6k+ 3(0.5)k per k≥0. Il primo termine cresce, il secondo decade. Il metodo
successivo permette di ricavare proprio queste espressioni.
Trasformata Z
### Pagina 21 — ORIGINALE / PP. 39–40  /  TERZO METODO

Fratti semplici con poli distinti
Per una funzione strettamente propria, con m< n e poli semplici pi, si usa
X(z) = b0zm+ b1zm−1 + … + bm
(z−p1)…(z−pn)
= ∑
n
i=1
ci
z−pi
,
ci= lim
z→pi(z−pi)X(z).
Se m= n, si può prima fare la divisione tra polinomi. La parte costante è un impulso in k= 0.
Per i termini rimanenti ricorda che
1
z−p= z−1
z
z−p, quindi si ha un ritardo.
Perché conviene scomporre X(z) divisa per z
Quando il numeratore contiene un fattore z, dividere per z lo elimina e permette di tornare
direttamente alle coppie tabulate. Indicando ora con ci i residui di X(z)
z,
X(z)
z
= ∑
n
i=1
ci
z−pi
,
ci= lim
z→pi(z−pi)X(z)
z
.
X(z) = ∑
n
i=1
ci
z
z−pi
⟹
xk= ∑
n
i=1
cipk
i,
k≥0.
Con coefficienti reali, i poli complessi e i residui associati si presentano in coppie coniugate. Se
p= rejθ e c= |c|ejφ, i due termini danno 2|c|rkcos(kθ+ φ) per Eulero.
Esempio risolto
X(z) =
2z2 −1.6z
z2 −1.6z+ 0.6 =
z(2z−1.6)
(z−1)(z−0.6).
In X(z)
z, al polo 1 il residuo è 2−1.6
1−0.6 = 1. Al polo 0.6 vale 1.2−1.6
0.6−1 = 1.
X(z)
z
=
1
z−1 +
1
z−0.6
⟹
X(z) =
z
z−1 +
z
z−0.6.
Controllo dei primi campioni
Si ottiene xk= 1 + (0.6)k, da cui x0 = 2, x1 = 1.6 e x2 = 1.36. Con i residui di X(z) al posto di
quelli di X(z)
z la stessa formula senza ritardo darebbe un risultato errato.
Trasformata Z
### Pagina 22 — ORIGINALE / PP. 41–42  /  RESIDUI GENERALIZZATI

Fratti semplici con poli multipli
Indichiamo con F la frazione strettamente propria da scomporre, X(z) oppure X(z)
z. Ci sono ℎ
poli distinti, con molteplicità ri≥1, almeno una maggiore di 1 e ∑ℎ
i=1 ri= n. Per ogni polo
servono tutte le potenze del fattore, dalla più alta alla prima.
F(z) =
B(z)
∏ℎ
i=1 (z−pi)ri= ∑
ℎ
i=1
∑
ri
j=1
cij
(z−pi)ri−j+1 .
Il lucido usa k come secondo indice. Qui lo chiamiamo j per tenere libero k per i campioni. Per
i= 1, …, ℎ e j= 1, …, ri si calcola
cij=
1
(j−1)![ dj−1
dzj−1 ((z−pi)riF(z))]
z=pi
.
Al denominatore più elevato corrisponde la sostituzione diretta. Si deriva una volta per
scendere di una potenza, due volte per scendere di due, e così via.
Esempio con un polo semplice e uno doppio
X(z) =
z−2
1 −2.1z−1 + 1.2z−2 −0.1z−3 =
z
(z−0.1)(z−1)2 .
Il denominatore in potenze positive è z3 −2.1z2 + 1.2z−0.1. Dividi X per z.
F(z) =
c1
z−0.1 +
c21
(z−1)2 + c22
z−1.
Il primo coefficiente vale c1 =
1
(0.1−1)2 = 100
81 ≈1.234568. Per il polo doppio, (z−1)2F(z) =
1
z−0.1. Valutando in 1 si ha c21 = 10
9 . Derivando e valutando in 1 si ha c22 = −100
81 .
X(z) = 100
81
z
z−0.1 + 10
9
z
(z−1)2 −100
81
z
z−1.
xk= 100
81 ((0.1)k−1) + 10
9 k,
k≥0.
Verifica · I valori x0 = 0, x1 = 0 e x2 = 1 confermano il ritardo z−2 iniziale. Il termine lineare viene dalla coppia della
rampa con T= 1.
Trasformata Z
### Pagina 23 — ORIGINALE / P. 43  /  FILTRI DIGITALI, STRUTTURE AR, MA E ARMA

Dalla funzione di trasferimento al filtro
La slide apre l’applicazione del metodo computazionale ai filtri digitali e rimanda in appendice
per la continuazione. L’esempio manoscritto arriva al prodotto incrociato
G(z) = Y(z)
U(z) =
z+ 1
z2 + 3z+ 2,
Y(z)(z2 + 3z+ 2) = U(z)(z+ 1).
Completamento · scegliere i ritardi
Dividi per z2 per usare solo il campione presente e quelli già disponibili. Con memoria iniziale
nulla,
(1 + 3z−1 + 2z−2)Y(z) = (z−1 + z−2)U(z).
yk= −3yk−1 −2yk−2 + uk−1 + uk−2.
Il campione di ingresso più recente è uk−1, quindi si ha almeno un passo di ritardo. Il calcolo
richiede una memoria per le uscite e una per gli ingressi.
Che cosa indicano le sigle della slide
Struttura
Come si costruisce l’uscita
AR
Parte autoregressiva. Si riutilizzano le uscite passate, con un termine di
ingresso che alimenta la ricorrenza.
MA
Media mobile. Si somma un numero finito di campioni di ingresso pesati. I
pesi possono anche avere segni diversi.
ARMA
Si combinano i due meccanismi. La ricorrenza ricavata sopra contiene
entrambi i gruppi di termini.
Un filtro FIR ha risposta impulsiva di durata finita. Un filtro IIR ha risposta impulsiva che
prosegue indefinitamente. Per classificarlo conviene verificare se ci sono cancellazioni.
Verifica sull’esempio
Poiché z2 + 3z+ 2 = (z+ 1)(z+ 2), a riposo la stessa relazione ingresso-uscita si ottiene con
G(z) =
1
z+2 e yk= −2yk−1 + uk−1. Un impulso dà 0, 1, −2, 4, −8, …. Il filtro è IIR e instabile. La
cancellazione vale per la funzione di trasferimento e non garantisce di eliminare un modo
interno con stato iniziale assegnato.
Trasformata Z
### Pagina 24 — ORIGINALE / PP. 44–47  /  ANALISI QUALITATIVA

Che cosa si può prevedere dai poli
Data una trasformata X(z), vogliamo capire se xk= Z−1{X(z)} rimarrà costante, tenderà a
zero oppure crescerà senza limite. Per una sequenza causale razionale osserviamo i poli
effettivi dopo le semplificazioni e partiamo dai contributi elementari.
Due forme da riconoscere
Per k≥0, indicando come nelle slide il gradino discreto con 1(k),
z
z−a
↔︎
ak1(k),
a∈R,
azsin ω
z2 −2azcos ω+ a2
↔︎
aksin(ωk)1(k),
a, ω∈R.
Nelle slide 45–53 ω è l’angolo per campione. Se la sinusoide continua ha pulsazione Ω in rad/s,
questo angolo è ΩT. E la a della potenza è ora il fattore discreto tra campioni.
Un polo reale p uguale ad a
Il disegno della slide 47 mostra sei
posizioni, numerate da destra verso
sinistra. Il cerchio ha raggio 1.
Se a> 0, i campioni hanno lo stesso segno.
Per a< 0, ogni moltiplicazione per a
inverte il segno. In entrambi i casi il
rapporto tra i moduli di due campioni non
nulli consecutivi è |a|.
Il caso centrale, aggiunto ai sei del disegno
Per a= 0 la frazione
z
z−a si riduce a 1. La successione è 1, 0, 0, …, cioè l’impulso unitario. In
questa forma il punto z= 0 è una singolarità eliminabile.
Per leggere i grafici seguenti guarda le aste blu agli indici interi. Le linee rosse servono ad accompagnare l’occhio tra i
campioni.
Trasformata Z

> *[Figura/schema originale presente a pagina 24 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 25 — ORIGINALE / PP. 48–49  /  POSIZIONE DEL POLO E SEQUENZA

Sei comportamenti per un polo reale
Le croci numerate nel piano z
corrispondono ai sei pannelli. I valori nella
tabella sono esempi che riproducono le
sequenze illustrate.
N.
Posizione
Campioni
Andamento
1
a> 1
1, 2, 4, 8, …
Crescita positiva.
2
a= 1
1, 1, 1, 1, …
Costante.
3
0 < a< 1
1, 1
2, 1
4, …
Decade verso zero.
4
−1 < a< 0
1, −1
2, 1
4, …
Segno alterno, ampiezza in calo.
5
a= −1
1, −1, 1, −1, …
Oscillazione persistente.
6
a< −1
1, −2, 4, −8, …
Segno alterno, ampiezza crescente.
Per il singolo modo ak, se |a| < 1 il valore tende a zero. Se |a| = 1 il modulo resta unitario. Se
|a| > 1 è il modulo a tendere all’infinito. Per a< −1 il valore cambia continuamente segno.
La molteplicità conta sul bordo
Un polo ripetuto introduce fattori polinomiali in k. Per |a| < 1 la potenza vince sul polinomio e
il modo si spegne. Per |a| > 1 resta la crescita. In a= 1 o a= −1 un polo effettivo multiplo
produce ampiezza illimitata, come mostra la rampa.
Trasformata Z

> *[Figura/schema originale presente a pagina 25 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 26 — ORIGINALE / PP. 50–53  /  AMPIEZZA E OSCILLAZIONI

Le sei coppie di poli complessi coniugati
Per X(z) =
azsin ω
z2−2azcos ω+a2 si ha xk= aksin(ωk) per k≥0. Il denominatore si fattorizza in (z−
aejω)(z−ae−jω). I due poli distinti p1,2 = ae±jω hanno lo stesso modulo r= |a| e sono
simmetrici rispetto all’asse reale.
Coppie
Raggio
Lettura dei grafici
1 e 6
r> 1
L’inviluppo cresce. Il segnale può anche tornare a zero in
alcuni istanti.
2 e 5
r= 1
L’oscillazione persiste con inviluppo costante.
3 e 4
r< 1
Le oscillazioni si smorzano fino a zero.
Il modulo determina l’inviluppo. L’angolo determina come cambia la fase tra due campioni. A
sinistra dell’asse immaginario la coppia ha un argomento principale più vicino a ±π, quindi le
alternanze possono essere più rapide.
Precisazione sulla slide 53
Per |p| = 1 è |pk| = 1 per ogni k. Per la sinusoide reale si ha invece |xk| = |sin(ωk)| ≤1. Basta
k= 0 per vedere la differenza. Per poli multipli interni resta il decadimento, mentre sul bordo
un polo multiplo effettivo produce oscillazioni di ampiezza illimitata.
Trasformata Z

> *[Figura/schema originale presente a pagina 26 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 27 — ORIGINALE / PP. 54–56  /  INTERPRETAZIONE OPERATIVA DI Z

Ritardi e anticipi letti nella serie
Le slide riprendono la traslazione delle pagine 23 e 24 guardando direttamente i coefficienti.
Qui t indica un indice intero. Lo scriviamo k e assumiamo vk= 0 per k< 0. Sia V(z) = v0 +
v1z−1 + v2z−2 + ….
Ritardo di uno e due passi
Per wk= vk−1 si ha w0 = 0, w1 = v0, w2 = v1, e così via.
W(z) = 0 + v0z−1 + v1z−2 + … + vk−1z−k+ …
= z−1[v0 + v1z−1 + … + vk−1z−k+1 + …]
= z−1V(z).
Con wk= vk−2 compaiono due zeri iniziali e W(z) = z−2V(z). La riga w(1) = v(0) = 0 nella
slide 54 presuppone che v0 sia nullo. La sola causalità garantisce v−1 = 0, lasciando libero v0.
Anticipo di un passo
Per wk= vk+1 si ottiene w0 = v1, w1 = v2, e così via. Per raccogliere z si deve ricostruire la
serie di V senza il termine iniziale.
W(z) = v1 + v2z−1 + … + vk+1z−k+ …
= z[v1z−1 + v2z−2 + …]
= z[v0 + v1z−1 + v2z−2 + …] −zv0 = z[V(z) −v0].
z−n
ritardo di n passi,
zn
anticipo di n passi.
Nell’anticipo unilatero si sottraggono prima i n campioni che escono dalla sequenza.
Verifica integrativa
Da v= (3, 5, 0, …) si ha V(z) = 3 + 5z−1. Due ritardi danno 3z−2 + 5z−3. Un anticipo dà z(V−
3) = 5. L’esempio mostra sia il verso dello spostamento sia l’importanza di v0.
Trasformata Z
### Pagina 28 — ORIGINALE / P. 57  /  COMPOSIZIONE DI SEGNALI TRASLATI

Costruire un impulso rettangolare con due gradini
Il primo gradino accende il segnale con ampiezza 3 al passo zero. Un secondo gradino, sottratto
cinque passi dopo, lo spegne. Usiamo ℎk= 1(k) e ℎ0 = 1.
vk= 3ℎk−3ℎk−5 = {3
0 ≤k< 5
0
k≥5
.
Grafico del lucido
Grafico della formula
vk
k
3
0
0
1
2
3
4
5
6
7
8
Quale valore assegnare al passo 5?
La definizione a tratti del lucido lascia scoperto k= 5 e il disegno mostra sei aste, da 0 a 5.
Nella differenza di gradini, invece, v5 = 3 −3 = 0. Per seguire il calcolo della slide usiamo
cinque campioni non nulli, da 0 a 4.
Calcolo e verifica
V(z) =
3z
z−1 −3z−5z
z−1 = 3(z5 −1)
z4(z−1)
= 3(1 + z−1 + z−2 + z−3 + z−4).
La somma finita conferma i cinque valori. Il fattore z−1 si semplifica e la somma dei campioni
è V(1) = 15.
Se si vuole riprodurre il disegno a sinistra
Per includere anche il passo 5 occorre 3ℎk−3ℎk−6 e il risultato diventa 3 ∑5
i=0 z−i. In
generale, con ampiezza A e durata N passi si usa A(ℎk−ℎk−N). Lo stesso principio permette
di comporre segnali discreti mediante traslazioni e somme.
Trasformata Z

> *[Figura/schema originale presente a pagina 28 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`]*

### Pagina 29 — ORIGINALE / PP. 58–61  /  STABILITÀ E TRASFORMAZIONE BILINEARE

Dal disco unitario al semipiano sinistro
Il criterio di Routh conta radici nel semipiano destro. Nel discreto la regione di stabilità
asintotica è invece il disco aperto |z| < 1. Per impiegare Routh si cambia variabile e si studia la
funzione G(1+w
1−w), che le slide denotano con G(w).
z= 1 + w
1 −w,
w= z−1
z+ 1.
Dimostrazione della corrispondenza
Scrivi w= σ+ jω. I moduli di numeratore e denominatore sono distanze nel piano complesso.
Elevando al quadrato spariscono le radici.
|z| = |1 + σ+ jω
1 −σ−jω|,
|z|2 = (1 + σ)2 + ω2
(1 −σ)2 + ω2 .
Per stare all’interno del cerchio deve valere
(1 + σ)2 + ω2 < (1 −σ)2 + ω2.
Espandi i due quadrati. Si cancellano 1, σ2 e ω2 da entrambi i lati. Rimane 2σ< −2σ, ossia 4σ<
0. Con l’uguaglianza si ottiene σ= 0, con il verso opposto σ> 0.
Piano discreto
Piano ausiliario
Esempio
|z| < 1
Re(w) < 0
z= 0 →w= −1
|z| = 1, z≠−1
Re(w) = 0
z= j→w= j
|z| > 1
Re(w) > 0
z= 2 →w= 1
3
Perché la slide 61 distingue w da s
Il piano w serve a riconoscere la stabilità. Ha la stessa frontiera del piano di Laplace, ma questa
trasformazione non restituisce i poli fisici in s. Ad esempio z= 0.5 dà w= −1
3, mentre la
relazione di campionamento z= esT fornisce per la soluzione reale s= ln(0.5)
T
.
Punto eccezionale · In z= −1 la trasformazione inversa ha denominatore nullo. Quel punto della circonferenza
corrisponde all’infinito del piano w e va controllato a parte.
Trasformata Z
### Pagina 30 — ORIGINALE / P. 62  /  PROCEDIMENTO GENERALE

Applicare Routh al polinomio trasformato
1. Scrivi l’equazione caratteristica
P(z) = zn+ a1zn−1 + … + an−1z+ an= 0.
Se studi la stabilità interna di una realizzazione, considera il polinomio caratteristico di A. Se
studi la stabilità ingresso-uscita, esamina i poli della funzione di trasferimento dopo le
cancellazioni. Il polinomio usato deve rappresentare i modi che vuoi verificare.
2. Sostituisci z ed elimina i denominatori
(1 + w
1 −w)
n
+ a1(1 + w
1 −w)
n−1
+ … + an−1
1 + w
1 −w+ an= 0.
Il passaggio implicito nel lucido consiste nel moltiplicare per (1 −w)n e ordinare per potenze
decrescenti di w.
Q(w) = (1 −w)nP(1 + w
1 −w)
= (1 + w)n+ a1(1 + w)n−1(1 −w) + … + an(1 −w)n
= q0wn+ q1wn−1 + … + qn−1w+ qn.
3. Esamina la prima colonna
Applica la tabella di Routh a Q(w) come nelle dispense 19 e 20. Ogni variazione di segno
corrisponde a una radice a parte reale positiva e quindi a una radice di P con modulo superiore
a 1. Gestisci gli eventuali zeri in prima colonna o le righe nulle prima del conteggio.
Controllare anche la frontiera
Per la stabilità asintotica occorre che tutte le radici siano strettamente interne. Una radice
sull’asse immaginario di w corrisponde alla circonferenza. Se P(−1) = 0, il grado di Q si
abbassa e Routh da solo non registra quella radice di frontiera.
Due controlli sui coefficienti
Il termine noto è Q(0) = P(1). Il coefficiente di wn è (−1)nP(−1), come si vede prendendo il
termine di grado massimo di ciascun prodotto. Conviene verificarli prima di costruire la tabella.
Trasformata Z
### Pagina 31 — ORIGINALE / P. 63  /  TRASFORMAZIONE BILINEARE E TABELLA DI ROUTH

Esempio completo con un polo instabile
La funzione assegnata è
G(z) =
z+ 1
z3 + 2z2 + z+ 1.
Il denominatore P vale 1 in −1. Nessuna radice si perde per il cambio di variabile e lo zero del
numeratore non cancella poli. Sostituisci z= 1+w
1−w nell’equazione caratteristica.
(1 + w
1 −w)
3
+ 2(1 + w
1 −w)
2
+ 1 + w
1 −w+ 1 = 0.
Espansione del passaggio intermedio
Moltiplica per (1 −w)3. I quattro termini diventano
(1 + w)3 = 1 + 3w+ 3w2 + w3,
2(1 + w)2(1 −w) = 2 + 2w−2w2 −2w3,
(1 + w)(1 −w)2 = 1 −w−w2 + w3,
(1 −w)3 = 1 −3w+ 3w2 −w3.
Q(w) = −w3 + 3w2 + w+ 5.
Riga
I
II
w3
−1
1
w2
3
5
w1
8
3
0
w0
5
0
Il primo elemento della terza riga è
3 ⋅1 −(−1) ⋅5
3
= 8
3.
La prima colonna ha segni −, +, +, +. Si conta una
variazione. Una radice di Q è nel semipiano destro e
c’è un polo instabile nel piano z.
Controllo numerico integrativo
Il polo reale è circa −1.75488 e ha modulo maggiore di 1. Gli altri poli sono −0.12256 ±
j0.74486, di modulo circa 0.75488. La radice reale si trasforma in w≈3.64944, proprio quella
nel semipiano destro. Il segno negativo del polo discreto non garantisce stabilità.
La sezione successiva del PDF raccoglie in ordine tutte e 63 le slide originali. Nel pannello dei segnalibri puoi passare
direttamente al numero indicato in testa a ciascuna pagina di studio.
Trasformata Z

> *[Le rimanenti 63 pagine del PDF originale (32–94) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/30 - 12-01-2023 - Trasformata Z.pdf`.]*


---

## Fonte: `31 - 12-01-2023 - Note su Z e filtri digitali.pdf`

- **Data:** 2023-01-12
- **Priorità:** Complementare (gennaio 2023)
- **Pagine PDF totali:** 8

### Pagina 1 — ORIGINALE / FOGLIO UNICO  /  METODO COMPUTAZIONALE

Dal rapporto Y su U all’algoritmo del filtro
Il foglio riprende l’esempio avviato nella slide 43 della dispensa 30. Si studiano le strutture AR,
MA e ARMA. Il primo obiettivo è calcolare y(k) avendo a disposizione i campioni già
memorizzati. Scriveremo anche yk per y(k).
G(z) = Y(z)
U(z) =
z+ 1
z2 + 3z+ 2.
(1)
Con condizioni iniziali nulle, come sottolineato nel foglio, moltiplica per il denominatore.
Y(z)(z2 + 3z+ 2) = U(z)(z+ 1).
Dalle potenze positive agli anticipi
La relazione temporale corrispondente si scrive
yk+2 + 3yk+1 + 2yk= uk+1 + uk,
yk+2 = −3yk+1 −2yk+ uk+1 + uk.
Il termine più avanzato è al passo k+ 2. Per calcolare l’uscita al passo corrente cambia il
riferimento temporale in ogni termine dell’equazione.
Nel disegno la freccia blu riporta k+ 2 a k. Sostituisci k con k−2
anche nel secondo membro. Gli indici k+ 1 e k diventano k−1 e
k−2.
yk= −3yk−1 −2yk−2 + uk−1 + uk−2.
Si ottiene lo stesso risultato dividendo subito il prodotto incrociato per z2 e usando i ritardi z−1
e z−2. Con preistoria nulla si può così partire da k= 0.
Precisazione · condizioni iniziali e anticipo
A riposo y0 = 0 e y1 = u0. Il primo comando può essere diverso da zero. Con la Z unilatera,
Z{yk+2} = z2Y−z2y0 −zy1 e Z{uk+1} = zU−zu0. I due termini −zy1 e −zu0 si
compensano. Per questo la formula del foglio funziona anche con un impulso in zero.
Note su Z e filtri digitali

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`]*

### Pagina 2 — ORIGINALE / FOGLIO UNICO  /  RAPPRESENTAZIONE GRAFICA

Come leggere i quattro rami dello schema ARMA
Ogni triangolo Δ ritarda di un campione. Nel disegno l’ingresso arancione è già uk−1. Se parti
da uk, devi memorizzarlo per un passo prima di arrivare al punto indicato.
Ramo
Campione
Peso
Come arriva al sommatore
MA
uk−2
+1
Ulteriore ritardo dell’ingresso già
memorizzato.
MA
uk−1
+1
Ingresso arancione del disegno.
AR
yk−2
−2
Secondo ritardo sull’uscita.
AR
yk−1
−3
Primo ritardo sull’uscita.
Le due parti evidenziate nel manoscritto
• AR, autoregressiva. Riutilizza le uscite precedenti, moltiplicate per −3 e −2. È il ramo di
retroazione e può mantenere attiva la risposta dopo la fine dell’ingresso.
• MA, media mobile (moving average). Usa i campioni precedenti dell’ingresso. In questo
esercizio li somma con pesi unitari. Il nome non impone di dividere per 2.
Integrazione · ordine delle operazioni
Leggi prima le quattro memorie, calcola la somma e soltanto dopo aggiorna i ritardi. Per
esempio, con (yk−1, yk−2) = (1, 0) e (uk−1, uk−2) = (0, 1), la nuova uscita è −3 + 0 + 0 + 1 =
−2. Sostituire subito il vecchio yk−1 farebbe perdere il valore necessario al passo seguente.
Note su Z e filtri digitali

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`]*

### Pagina 3 — ORIGINALE / FOGLIO UNICO  /  ESEMPIO 1, FILTRO IIR

Lunga divisione e risposta impulsiva infinita
La risposta all’impulso è l’uscita con memoria iniziale nulla e con ingresso u0 = 1, uk= 0 per
k> 0. Poiché U(z) = 1, allora Y(z) = G(z). Il coefficiente di z−k della serie fornisce il
campione gk.
Rifacciamo la divisione di (1)
Siano D= z2 + 3z+ 2 e N= z+ 1. Il primo termine del quoziente è z
z2 = z−1. Si sottrae il
termine appena trovato moltiplicato per D e si ripete.
R1 = N−z−1D= −2 −2z−1,
R2 = R1 −(−2z−2)D= 4z−1 + 4z−2,
R3 = R2 −4z−3D= −8z−2 −8z−3.
G(z) = z−1 −2z−2 + 4z−3 −8z−4 + …
Lo sviluppo non si arresta. L’uscita vale zero al passo iniziale, poi si hanno 1, −2, 4, −8, 16, …. È
un filtro IIR, Infinite Impulse Response.
Verifica integrativa in forma chiusa
Scomponendo il denominatore si ottiene
G(z) =
z+ 1
(z+ 1)(z+ 2) =
1
z+ 2 =
z−1
1 + 2z−1 .
Per |z| > 2 è una serie geometrica. Dunque g0 = 0 e gk= (−2)k−1 per k≥1.
Durata e stabilità sono due proprietà diverse
Qui il polo effettivo è −2 e la risposta cresce in modulo. Anche
1
z−0.5 ha una risposta infinita, ma
i campioni si dimezzano. Quell’esempio è IIR e stabile.
Note su Z e filtri digitali

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`]*

### Pagina 4 — ORIGINALE / FOGLIO UNICO  /  STRUTTURA MA E FILTRO FIR

Eliminare il ramo autoregressivo
Il foglio chiede che cosa accade se manca la parte AR. Vengono segnati solo i due termini di
uscita per costruire un secondo filtro. Manteniamo il confronto completo con il primo.
Restano yk= uk−1 + uk−2 e quindi
Y(z) = z−1U(z) + z−2U(z),
z2Y(z) = zU(z) + U(z).
GMA(z) = Y(z)
U(z) = z+ 1
z2 .
Rispetto alla (1), nel denominatore scompaiono 3z e 2. I
due poli sono entrambi nell’origine, interna al cerchio
unitario. Lo zero del numeratore è −1.
La divisione ora finisce
Il primo termine è z−1. Sottratto z−1z2 = z, resta 1. Il
secondo termine è z−2 e il resto è nullo.
GMA(z) = z−1 + z−2.
Quindi g= (0, 1, 1, 0, 0, …). Dal passo 3 la risposta è
esattamente nulla.
Si parla di filtro FIR, Finite Impulse Response. Una media mobile di ordine finito si realizza con
una catena di ritardi. Una volta che l’impulso è uscito dall’ultima memoria, smette di
contribuire.
Forma generale del riquadro nel foglio
Per coefficienti finiti, G(z) = ∑n
i=0 biz−i= N(z)
zn con deg N≤n. Gli eventuali poli della frazione
ridotta sono nell’origine. La catena di ritardi è asintoticamente stabile e la risposta impulsiva è
assolutamente sommabile.
Note su Z e filtri digitali

> *[Figura/schema originale presente a pagina 4 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`]*

### Pagina 5 — ORIGINALE / FOGLIO UNICO  /  SECONDO ESEMPIO, PRIMA DEL CONTROLLO

Raggiungibilità e stabilità del sistema di stato
Il foglio passa a un sistema dinamico discreto Σ con due variabili di stato.
xk+1 = Axk+ Buk,
yk= Cxk,
A= ( 0
−2
1
−3),
B= (0
1),
C= (1 0).
Perché il rango è massimo
AB= ( 1
−3),
MR= [B
AB] = (0
1
1
−3),
det MR= −1.
Le due colonne sono indipendenti e il rango ρ(MR) è 2. Il sistema è raggiungibile. Da x0 = 0 si
ha x2 = ABu0 + Bu1, quindi scegliendo i due ingressi puoi raggiungere ogni stato del piano. Si
legge così l’annotazione R→C del foglio, “raggiungibile implica controllabile”.
Anche per uno stato iniziale assegnato puoi imporre x2 = 0. Basta scegliere [u1, u0]T come
soluzione di MR[u1, u0]T= −A2x0. Il rango pieno garantisce che la soluzione esista.
Quali sono i poli iniziali?
P(z) = det(zI−A) = z2 + 3z+ 2 = (z+ 1)(z+ 2).
Schizzo del foglio
Posizione delle due radici
Im z
Re z
0
1
−1
−2
Le radici sono −1 e −2. La prima è sul bordo e la seconda è esterna. Il sistema è instabile.
Lettura del disegno · Nello schizzo i riferimenti 1 e 2 compaiono a destra. Per il segno delle radici fa fede la
fattorizzazione. I punti corretti sono sull’asse reale negativo, a distanza 1 e 2 dall’origine.
Attenzione al numeratore
Dalle matrici del foglio si ottiene (zI−A)−1B=
1
z2+3z+2(1
z). Con C= (1 0) si seleziona il
primo elemento. Il numeratore è 1. Per riprodurre esattamente il filtro (1) occorrerebbe invece
C= (1 1).
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 397–398 per il test di rango nel continuo. Qui il passaggio
discreto è dimostrato calcolando x2.
Note su Z e filtri digitali

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`]*

### Pagina 6 — ORIGINALE / FOGLIO UNICO  /  CONTROLLO A RISPOSTA PIATTA

Assegnare entrambi i poli nell’origine
Il sistema è raggiungibile. Possiamo quindi scegliere una retroazione di stato uk= −Kxk che
assegni il polinomio caratteristico desiderato di A−BK. Per il caso di ordine due lo
dimostriamo direttamente confrontando i coefficienti.
1. Scrivi la matrice a ciclo chiuso
Con K= (k1 k2) il prodotto BK modifica solo la seconda riga.
A−BK= (
0
−2 −k1
1
−3 −k2
).
Il polinomio caratteristico si ottiene sottraendo questa matrice a zI e calcolando il
determinante.
PK(z) = det(
z
2 + k1
−1
z+ 3 + k2
)
= z2 + (3 + k2)z+ (2 + k1).
Per un generico obiettivo z2 + d1z+ d0 basterebbero k1 = d0 −2 e k2 = d1 −3.
2. Imponi i due poli desiderati
Il manoscritto sceglie Pdes(z) = z2, quindi z1 = z2 = 0. Vanno annullati sia il coefficiente di z sia
il termine noto.
{2 + k1 = 0
3 + k2 = 0
⟹
K= (−2 −3).
uk= −Kxk= 2x1,k+ 3x2,k,
A−BK= (0
0
1
0).
Il segno della legge di controllo è già fissato da −K. I due guadagni negativi danno quindi due
contributi positivi che annullano i termini −2x1,k−3x2,k della seconda equazione.
3. Verifica nel tempo
Per x0 = (a
b) si ha x1 = (b
0) e x2 = (0
0). Infatti (A−BK)2 = 0. Il transitorio libero finisce in al
più due passi per qualunque stato iniziale.
Il nome usato dal professore
Il controllo che porta tutti i poli del sistema discreto nell’origine si chiama controllo a
risposta piatta, in inglese deadbeat control (DBC). Il risultato fondamentale è l’annullamento
esatto in un numero finito di passi.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 404–408 per l’assegnazione dei poli tramite retroazione. La
scelta dei poli in zero e il calcolo discreto seguono il foglio del 12 gennaio.
Note su Z e filtri digitali
### Pagina 7 — ORIGINALE / INTEGRAZIONE  /  VERIFICA FINALE DEI DUE ESEMPI

Perché il controllo deadbeat produce un FIR
Assegnare tutti i poli a zero rende la matrice a ciclo chiuso nilpotente, cioè una sua potenza
intera positiva è la matrice nulla. Per capire quale filtro si ottiene, bisogna anche precisare
ingresso e uscita. Per verificare il filtro aggiungiamo un ingresso esterno vk al comando del
foglio.
uk= −Kxk+ vk,
xk+1 = Acxk+ Bvk,
Ac= A−BK.
Con la matrice C= (1 0) data dal professore si ha
x1,k+1 = x2,k,
x2,k+1 = vk,
yk= x1,k.
A riposo, x2,k= vk−1 e x1,k= vk−2. L’uscita è una copia dell’ingresso ritardata di due campioni.
Gc(z) = C(zI−Ac)−1B= (1 0)(
1
z2
1
z
) = 1
z2 .
Confronto con un impulso in ingresso
Sistema a riposo
Funzione
0
1
2
3
4
Filtro iniziale (1)
1
z+ 2
0
1
−2
4
−8
Sola parte MA
z+ 1
z2
0
1
1
0
0
Stato con DBC e C= (1 0)
1
z2
0
0
1
0
0
Le ultime cinque colonne sono gli indici dei campioni. Per riprodurre la seconda riga con il sistema controllato
basterebbe sommare i due stati, scegliendo C= (1 1).
Che cosa hanno in comune i due FIR?
Entrambi si esauriscono dopo un numero finito di campioni. Hanno lo stesso denominatore z2,
ma la scelta di C decide quali campioni vedere. L’assegnazione dei poli fissa la dinamica
interna. Per trovare l’uscita serve anche la matrice di uscita.
Domanda di verifica
Per v= (2, −1, 0, 0, …), quali sono le due uscite? Con la sola parte MA sommi i due ingressi
passati e ottieni (0, 2, 1, −1, 0, …). Con il DBC e il C del foglio leggi solo il secondo ritardo e
ottieni (0, 0, 2, −1, 0, …).
Note su Z e filtri digitali

> *[Le rimanenti 1 pagine del PDF originale (8–8) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/31 - 12-01-2023 - Note su Z e filtri digitali.pdf`.]*


---
