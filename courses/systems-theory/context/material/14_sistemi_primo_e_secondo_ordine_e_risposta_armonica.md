# 14 — Sistemi del Primo e del Secondo Ordine e Risposta Armonica

> **Syllabus di riferimento:** Modulo 5 (Lezione 15) — Sistemi 1° e 2° ordine, funzione di risposta armonica  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `07 - 16-10-2026 - Sistemi del primo ordine.pdf`

- **Data:** 2026-10-16
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 5

### Pagina 1 — ORIGINALE / P. 1  /  SISTEMA DEL PRIMO ORDINE

Risposta al gradino di un circuito RC
Con ingresso la tensione applicata e uscita la tensione sul condensatore, il circuito RC ha
funzione di trasferimento G(s) =
1
1+τs, con τ= RC> 0. Il polo è reale e vale −1
τ.
Consideriamo condizioni iniziali nulle e come ingresso canonico il gradino unitario U(s) = 1
s.
Dalla funzione di trasferimento al grafico
Y(s) = G(s)U(s) =
1
s(1 + τs) = A
s+
B
1 + τs.
Confrontando i numeratori, 1 = A(1 + τs) + Bs. Il termine costante dà A= 1 e il coefficiente
di s dà B= −τ. Normalizza il secondo denominatore prima di antitrasformare.
Y(s) = 1
s−
τ
1 + τs= 1
s−
1
s+ 1
τ
⟹
y(t) = 1 −e−t
τ,
t≥0.
Il valore iniziale è 0 e quello finale è 1. La
derivata è ẏ(t) = e−tτ
τ. La pendenza iniziale
è quindi ẏ(0+) = 1
τ.
La tangente iniziale y= t
τ raggiunge il
livello 1 al tempo τ. La curva vera in
quell’istante è già al 63,2% del valore finale.
Quanto vale la risposta dopo una costante di tempo?
Istante
Valore esatto
Percentuale raggiunta
Errore residuo
τ
1 −e−1
63,21%
36,79%
3τ
1 −e−3
95,02%
4,98%
4τ
1 −e−4
98,17%
1,83%
5τ
1 −e−5
99,33%
0,67%
Precisazione sul valore a quattro costanti di tempo
La slide indica circa 0,99 a 4τ. Il valore calcolato è 0,9817, ossia circa 0,98. Per raggiungere
esattamente il 99% serve t= τln(100) ≈4, 605τ.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 216–217 per la curva normalizzata. La coppia usata è la riga
9a della dispensa 06.
Sistemi del primo ordine

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/07 - 16-10-2026 - Sistemi del primo ordine.pdf`]*

### Pagina 2 — ORIGINALE / P. 1  /  SPECIFICHE TEMPORALI E DUE POLI REALI

Tempo di assestamento e velocità
La costante di tempo τ è un indice di velocità. Più è piccola, maggiore è la pendenza iniziale e
prima si esaurisce il transitorio. Lo stesso fatto si legge nel piano complesso. Diminuendo τ, il
polo −1
τ si sposta verso sinistra.
Quanto tempo devo aspettare?
Il tempo di assestamento Ta è il primo istante a partire dal quale la risposta resta entro la
tolleranza assegnata intorno al valore finale. Per la risposta monotona normalizzata l’errore
residuo vale 1 −y(t) = e−t
τ. Se ε è la tolleranza espressa come frazione,
e−t
τ≤ε
⟹
t≥−τln ε.
Ta,5% = τln 20 ≈3τ,
Ta,2% = τln 50 ≈3, 91τ.
Esempio numerico
Per R= 10 kΩ e C= 10 µF risulta τ= 0, 1 s. La risposta entra nella fascia del 5% dopo
circa 0,30 s. Se raddoppi C, raddoppiano sia τ sia il tempo richiesto.
Secondo ordine con due poli reali distinti
Consideriamo τ1, τ2 > 0 con τ1 ≠τ2. I poli sono p1 = −1
τ1 e
p2 = −1
τ2. Al gradino unitario U(s) = 1
s si ottiene
G(s) =
1
(1 + τ1s)(1 + τ2s)
Y(s) =
1
τ1τ2
1
s(s+ 1
τ1)(s+ 1
τ2)
=
1
τ1τ2
(A
s+
B
s+ 1
τ1
+
C
s+ 1
τ2
).
I coefficienti A, B, C sono i residui della frazione fra parentesi prima dell’applicazione del
fattore esterno. Per t≥0 il foglio scrive
y(t) =
1
τ1τ2
[Au(t) + Be−t
τ1 + Ce−t
τ2 ].
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 205–207 per la relazione fra polo e costante di tempo, p.
220 per la definizione di assestamento.
Sistemi del primo ordine

> *[Figura/schema originale presente a pagina 2 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/07 - 16-10-2026 - Sistemi del primo ordine.pdf`]*

### Pagina 3 — ORIGINALE / PP. 1–2  /  MODI VELOCI E LENTI

Quale polo determina la coda della risposta?
Il limite del foglio è limt→∞y(t) =
A
τ1τ2. Calcoliamo i residui della pagina precedente per capire
quanto vale e quali esponenziali vi si sommano.
A= τ1τ2,
B= −τ2
1 τ2
τ1 −τ2
,
C=
τ1τ2
2
τ1 −τ2
.
Per esempio, per B si elimina s+ 1
τ1 e si calcola
1
[s(s+ 1
τ2)] in s= −1
τ1. Sostituendo si trova
y(t) = 1 −
τ1
τ1 −τ2
e−t
τ1 +
τ2
τ1 −τ2
e−t
τ2 .
All’inizio i tre termini si annullano. A regime resta 1.
Se −1
τ2 è molto più a sinistra di −1
τ1, allora
τ1 è molto maggiore di τ2. Il modo con τ2
sparisce rapidamente. Il modo con τ1
persiste e determina la parte finale del
transitorio.
Lo schizzo originale confronta la rapidità di decadimento. I segni effettivi dei contributi si leggono dai residui nella
formula.
Polo dominante e vicinanza a uno zero
Il polo dominante è quello che produce il modo più persistente con peso apprezzabile
nell’uscita. Il foglio usa anche il termine «autovalore». Nei modelli di stato minimi gli autovalori
coincidono con i poli della funzione di trasferimento.
Perché la vicinanza a uno zero conta
Con G(s) =
s+1,01
(s+1)(s+10) il polo lento è −1. Il suo residuo in G vale 0, 01
9 , molto piccolo. Il modo
lento esiste ma può risultare poco visibile. Se lo zero fosse esattamente in −1, il fattore si
semplificherebbe nella funzione ingresso-uscita.
Se le due costanti coincidono, usa il polo doppio. La risposta diventa 1 −(1 + t
τ)e−t
τ, riga 36a
della tabella. Il titolo finale del foglio introduce i poli complessi coniugati, sviluppati nella
dispensa 08.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 166–168 per i residui, pp. 216–219 per le risposte del primo
e secondo ordine.
Sistemi del primo ordine

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/07 - 16-10-2026 - Sistemi del primo ordine.pdf`]*


> *[Le rimanenti 2 pagine del PDF originale (4–5) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/07 - 16-10-2026 - Sistemi del primo ordine.pdf`.]*


---

## Fonte: `08 - 23-10-2026 - Sistemi del secondo ordine e risposta armonica.pdf`

- **Data:** 2026-10-23
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 9

### Pagina 1 — ORIGINALE / P. 1  /  DAL PRIMO AL SECONDO ORDINE

Posizione dei poli e smorzamento
Il richiamo al file 07 si conclude con limt→∞y(t) =
A
τ1τ2. Il modo Ce
−t
τ2
τ1τ2 scompare prima del modo Be
−t
τ1
τ1τ2
se τ2 < τ1. Il polo lento −1
τ1 può pesare poco se uno
zero gli è vicino.
Il modello con due poli complessi coniugati
Il sistema elementare del secondo ordine con guadagno statico unitario ha funzione di
trasferimento
G(s) =
ω2
n
s2 + 2ζωns+ ω2n
.
ωn> 0 è la pulsazione naturale in rad/s. ζ è il coefficiente di smorzamento, senza unità. Nella
tabella del file 06 lo stesso parametro è indicato con δ. Il discriminante è 4ω2
n(ζ2 −1). Per avere
radici non reali serve −1 < ζ< 1. Per le oscillazioni smorzate della lezione scegliamo 0 < ζ<
1.
p1,2 = −ζωn± jωn√1 −ζ2.
Nel piano complesso il punto A rappresenta il
polo superiore. La distanza dall’origine è
OA= √ζ2ω2n+ ω2n(1 −ζ2) = ωn.
L’angolo φ è misurato dal semiasse reale negativo,
perciò cos φ= ζωn
OA= ζ.
I due casi limite
• Con φ= 0 e ζ= 1, il denominatore è (s+ ωn)2. I poli sono reali coincidenti e la risposta al
gradino non oscilla.
• Con φ= π
2 e ζ= 0 i poli sono puramente immaginari, ±jωn. I modi sinusoidali, per esempio
cos(ωnt+ φ0), persistono nel tempo.
Leggi separatamente le due coordinate
Il modulo della parte reale ζωn indica quanto rapidamente si spegne l’oscillazione. La parte
immaginaria in modulo, ωd= ωn√1 −ζ2, dice quanto velocemente oscilla.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 206–207 e 217–219 per i poli e la risposta del secondo
ordine.
Sistemi del secondo ordine e risposta armonica

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/08 - 23-10-2026 - Sistemi del secondo ordine e risposta armonica.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  SPECIFICHE NEL TEMPO

Come leggere la risposta al gradino
Per il gradino unitario e condizioni iniziali nulle, Y(s) = G(s)
s. Con 0 < ζ< 1 la riga 29a della
tabella fornisce
y(t) = 1 −e−ζωnt
√1 −ζ2 sin(ωdt+ φ),
φ= arctan(√1 −ζ2
ζ
).
Per ζ= 0 risulta y(t) = 1 −sin(ωnt+ π
2) =
1 −cos(ωnt). Le oscillazioni sono
permanenti. Per ζ= 1 usa la formula per il
polo doppio y(t) = 1 −(1 + ωnt)e−ωnt.
Quali misure si prendono sul grafico?
Giua e Seatzu, fig. 6.4, PDF p. 220. Il livello finale K vale 1 nel modello della slide.
1. Il tempo di salita ts è la differenza tra i primi istanti in cui la risposta raggiunge
rispettivamente il 90% e il 10% del valore di regime. Nel libro tr indica invece il tempo
necessario a raggiungere il 50%.
2. La sovraelongazione relativa misura quanto il massimo supera il valore finale positivo. La
slide usa S= ymax−y∞
y∞
 e S% = 100S. La freccia verticale nella figura del libro misura la
differenza prima della divisione per K.
3. Il tempo di assestamento ta è il primo istante dopo il quale la curva resta sempre nella
fascia prescritta, per esempio tra 0, 95K e 1, 05K.
Come evitare una lettura sbagliata
Se la risposta entra nella fascia al primo passaggio e poi la oltrepassa per effetto del picco, devi
continuare a seguire la curva. Conta l’ultimo ingresso nella fascia.
Sistemi del secondo ordine e risposta armonica

> *[Figura/schema originale presente a pagina 2 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/08 - 23-10-2026 - Sistemi del secondo ordine e risposta armonica.pdf`]*

### Pagina 3 — ORIGINALE / P. 2  /  CALCOLO DELLE SPECIFICHE

Assestamento e sovraelongazione
A sinistra lo schizzo della lezione. A destra Giua e Seatzu, fig. 6.5, PDF p. 222, con la fascia e la stima.
Stima al 5% usata a lezione
Per y∞= 1 la curva dei massimi è 1 + e−ζωnt. Intersecala con 1 +
5
100. Si ricava e−ζωnt= 0, 05 e
dunque
ta,5% ≈−ln(0, 05)
ζωn
≈
3
ζωn
.
È una stima legata ai picchi. Il tempo effettivo si legge all’ultimo ingresso nella fascia. Il fattore
ζωn è il modulo della parte reale dei poli. A parità di smorzamento, raddoppiare ωn dimezza la
stima.
Calcolo del primo massimo
Derivando la risposta della pagina precedente e usando cos φ= ζ, sin φ= √1 −ζ2 si ottiene
ẏ(t) =
ωn
√1 −ζ2 e−ζωntsin(ωdt).
Il primo massimo si ha per ωdtm= π. Sostituisci tm=
π
ωd nella risposta e usa sin(π+ φ) =
−sin φ.
ymax = 1 + e
−
πζ
√1−ζ2 .
S% = 100e
−
πζ
√1−ζ2 .
La percentuale dipende dal solo smorzamento. Per ζ= 1 lo
smorzamento è critico, per ζ> 1 il sistema è sovrasmorzato.
Esempio
Con ζ= 0, 5 e ωn= 4 rad/s si hanno poli −2 ± j3, 464, primo picco dopo circa 0,907 s,
sovraelongazione del 16,3% e tempo di assestamento al 5% stimato di 1,50 s.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 220–222, equazioni 6.36–6.39. Per un limite garantito si
può imporre e−ζωnt
√1−ζ2 ≤0, 05 sull’intero inviluppo.
Sistemi del secondo ordine e risposta armonica

> *[Figura/schema originale presente a pagina 3 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/08 - 23-10-2026 - Sistemi del secondo ordine e risposta armonica.pdf`]*

### Pagina 4 — ORIGINALE / P. 3  /  INGRESSO SINUSOIDALE

Che cosa misura la risposta armonica
Consideriamo un sistema lineare e tempo-invariante (LTI), asintoticamente stabile, con
condizioni iniziali nulle. La stabilità asintotica fa sì che i modi propri nella risposta impulsiva
si spengano per t→∞. Applica una sinusoide di ampiezza Xm e pulsazione ω= 2πf espressa
in rad/s.
x(t) = Xmsin(ωt)
⟹
yR(t) = Ym(ω) sin(ωt+ φ(ω)).
A regime l’uscita ha la stessa pulsazione dell’ingresso. Possono cambiare l’ampiezza e la fase.
Entrambe dipendono dalla pulsazione di prova.
Rapporto di ampiezze e sfasamento
La funzione di risposta armonica associa a ogni pulsazione reale un numero complesso. Si
studia di solito la parte ω≥0.
F(ω) = Ym(ω)
Xm
ejφ(ω)
= Ym(ω)
Xm
[cos(φ(ω)) + jsin(φ(ω))].
Il suo modulo è il rapporto fra ampiezze e il suo argomento è lo sfasamento introdotto dal
sistema. Se G(s) è la funzione di trasferimento, il risultato da dimostrare è
F(ω) = G(s) |s=jω= G(jω).
Inizio della dimostrazione
Per ω> 0 trasforma l’ingresso e moltiplica per la funzione di trasferimento.
X(s) =
Xmω
s2 + ω2 ,
Y(s) = G(s)X(s) = G(s)
Xmω
(s−jω)(s+ jω).
Nella risposta temporale separa y(t) = yT(t) + yR(t). I poli del sistema danno termini
transitori che decadono. I poli dell’ingresso s= ±jω generano la parte sinusoidale che rimane,
salvo che sia annullata da uno zero.
Che cosa significa «a regime» se il segnale oscilla?
Si intende che y(t) −yR(t) →0. La sinusoide continua a cambiare nel tempo. Non serve che
y(t) converga a un numero costante.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 255–257 per le ipotesi e l’avvio della dimostrazione.
Sistemi del secondo ordine e risposta armonica
### Pagina 5 — ORIGINALE / P. 4  /  DIMOSTRAZIONE ED ESEMPIO

Dai residui alla sinusoide di uscita
La parte permanente è yR(t) = K1ejωt+ K2e−jωt. Calcola i residui in ±jω eliminando una
volta il fattore corrispondente.
K1 = lim
s→jω(s−jω)Y(s) = G(jω)Xmω
2jω= G(jω)Xm
2j
K2 =
lim
s→−jω(s+ jω)Y(s) = −G(−jω)Xm
2j.
Per un sistema a coefficienti reali G(jω) e G(−jω) sono coniugati, con modulo uguale e fasi
opposte. Posto A(ω) = |G(jω)| e φ(ω) = arg G(jω), si ha G(±jω) = A(ω)e±jφ(ω).
yR(t) = Xm
2j[G(jω)ejωt−G(−jω)e−jωt]
= A(ω)Xm
2j
[ej(ωt+φ) −e−j(ωt+φ)]
= A(ω)Xmsin(ωt+ φ).
Dunque Ym(ω) = |G(jω)|Xm e lo sfasamento è arg G(jω). Questo prova l’identità F(ω) =
G(jω).
Se l’ingresso ha già una fase
Per x(t) = Xmsin(ωt+ α) ottieni yR(t) = A(ω)Xmsin(ωt+ α+ φ(ω)). Vale la stessa regola
per il coseno, mantenendo il coseno in uscita.
Esempio della lavagna
Il sistema G(s) =
6
s+4 soddisfa le ipotesi. L’ingresso è x(t) = 3 cos(7t+ 20°). Calcola la funzione
alla pulsazione ω= 7.
G(j7) =
6
4 + j7,
|G(j7)| =
6
√
16 + 49 ≈0, 7442
arg G(j7) = arg 6 −arg(4 + j7) = −arctan(7
4) ≈−60, 26°.
yR(t) ≈2, 233 cos(7t−40, 26°).
Confronto con il risultato scritto
Arrotondando il modulo a 0,74 e la fase a −60° prima di moltiplicare, si ottiene 2, 22 cos(7t−
40°), come nel foglio. Per inserire tutto in radianti usa 2, 233 cos(7t−0, 703).
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 256–258 per il calcolo dei residui e la risposta con fase
iniziale.
Sistemi del secondo ordine e risposta armonica

> *[Le rimanenti 4 pagine del PDF originale (6–9) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/08 - 23-10-2026 - Sistemi del secondo ordine e risposta armonica.pdf`.]*


---
