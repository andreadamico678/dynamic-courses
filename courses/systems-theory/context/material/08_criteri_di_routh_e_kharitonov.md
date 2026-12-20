# 08 — Criteri di Routh e Kharitonov

> **Syllabus di riferimento:** Modulo 3 (Lezione 9) — Criterio algebrico di Routh e robustezza di Kharitonov  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `19 - 01-12-2026 - Criteri di Routh e Kharitonov.pdf`

- **Data:** 2026-12-01
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 10

### Pagina 1 — ORIGINALE / P. 1  /  RICHIAMO E NOTA 1

Costruire la tabella di Routh
La lezione riparte dall’ultimo foglio della dispensa 17. Per il sistema causale con risposta
impulsiva ordinaria ℎ la condizione necessaria e sufficiente di stabilità BIBO è ∫∞
0 |ℎ(τ)| dτ≤
M< ∞. Per la stabilità interna asintotica nel continuo si cerca il segno delle parti reali degli
autovalori. In una realizzazione minima si possono esaminare i poli.
Dal secondo grado al caso generale
Per un polinomio reale di grado due la regola di Cartesio usata a lezione richiede coefficienti
tutti non nulli e dello stesso segno per avere entrambe le radici a parte reale negativa. Per
P(s) = ∑N
k=0 aksk di grado superiore si usa Routh–Hurwitz. Se aN< 0 cambia segno a tutto il
polinomio.
Grado
I
II
III
IV
sN
aN
aN−2
aN−4
…
sN−1
aN−1
aN−3
aN−5
…
sN−2
b1
b2
…
…
Se manca un coefficiente scrivi zero al suo posto. Le prime due righe si riempiono a potenze
alterne, poi si prosegue fino al grado zero. Il grado è un’etichetta e va escluso dai calcoli.
La regola del determinante
Se le due righe precedenti sono u= (u1, u2, …) e v= (v1, v2, …), il termine j della nuova riga è
wj= −1
v1
det(u1
v1
uj+1
vj+1
) = v1uj+1 −u1vj+1
v1
.
Quindi b1 = aN−1aN−2−aNaN−3
aN−1
 e b2 = aN−1aN−4−aNaN−5
aN−1
. Per ciascuna nuova riga scendi di un
posto e ripeti.
Leggi la colonna I
Nel caso regolare ogni variazione di segno corrisponde a una radice a destra, ogni permanenza
a una radice a sinistra. Il riferimento «Nota 1» nella scansione rimanda al file 20 del primo
dicembre, dove sono illustrati i metodi per gli zeri iniziali.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 323–327, definizione 9.54 e teorema 9.55.
Criteri di Routh e Kharitonov
### Pagina 2 — ORIGINALE / P. 2  /  ESEMPIO E CASI A, B, C

Quattro radici senza risolvere la quartica
Il polinomio assegnato è P(s) = 2s4 + s3 + 3s2 + 5s+ 10. Tutti i coefficienti sono positivi. La
tabella mostra perché ciò non è sufficiente al quarto grado.
Grado
I
II
III
Confronto
s4
2
3
10
—
s3
1
5
0
Permanenza
s2
α= −7
β= 10
0
Variazione
s1
γ= 45
7
0
0
Variazione
s0
δ= 10
0
0
Permanenza
α= 1 ⋅3 −2 ⋅5
1
= −7,
β= 1 ⋅10 −2 ⋅0
1
= 10,
γ= (−7) ⋅5 −1 ⋅10
−7
= 45
7 ,
δ= γβ−α⋅0
γ
= 10.
La sequenza +, +, −, +, + ha due variazioni e due permanenze. Esistono due radici a parte
reale positiva e due a parte reale negativa. Il sistema è instabile.
Che cosa fare se la procedura si ferma
• A · Frazioni. Moltiplica un’intera riga per uno stesso numero positivo, per esempio 7 per
eliminare il denominatore di 45
7 . I segni restano invariati.
• B · Primo elemento nullo, riga non nulla. Il foglio ammette ±ε con ε→0. Usa per esempio
ε> 0, svolgi i conti in forma simbolica e leggi i segni per ε→0+. Non sostituire subito zero
nel denominatore.
• C · Riga interamente nulla. Si separa un fattore ausiliario Q(s) costruito dalla riga
precedente. Le altre radici appartengono al quoziente R(s) = P(s)
Q(s).
Prima di procedere
Controlla il termine noto. Se è nullo raccogli prima la potenza comune di s e conta le radici
nell’origine. Tolti questi fattori, la riga nulla del caso C ha indice di grado dispari e quella
precedente ha grado pari.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 327–331 per i casi singolari.
Criteri di Routh e Kharitonov
### Pagina 3 — ORIGINALE / PP. 2–3  /  POLINOMIO AUSILIARIO E METODO H

Riga nulla o più zeri all’inizio della riga?
C · La riga è interamente nulla
Con la riga precedente, di grado 2m, forma Q(s) = q2ms2m+ q2m−2s2m−2 + … + q0. È un
polinomio pari. Se s0 è una radice, lo è anche −s0. Ponendo z= s2 si dimezza il grado. Qui z è
solo una variabile ausiliaria.
I. Se z< 0 è reale si hanno le radici immaginarie s= ±j√−z. Per
esempio z= −4 dà ±2j.
II. Se z> 0 è reale si hanno s= ±√z. Una radice è positiva, l’altra
negativa.
III. A una coppia complessa coniugata z, z corrispondono quattro
radici ±√z, ±√z, simmetriche rispetto ai due assi.
Puoi risolvere Q(s) = 0 direttamente oppure sostituire la riga nulla con i coefficienti della
derivata Q′(s) e proseguire. Nel tratto ausiliario conta le variazioni per ottenere il numero di
radici a destra. Per simmetria ce ne sono altrettante a sinistra. Le restanti stanno sull’asse
immaginario.
D · Ci sono h zeri iniziali, poi un numero diverso da zero
La slide propone il metodo ℎ per più zeri iniziali. Sia r la riga interessata. Costruisci r′ traslando
la riga di ℎ posti a sinistra e rimettendo in coda gli zeri. Usa come nuova riga
rnuova = r+ (−1)ℎr′.
Per esempio r= [0, 0, 3, 5] dà ℎ= 2, r′ = [3, 5, 0, 0] e rnuova = [3, 5, 3, 5]. Con un solo zero
iniziale il segno invece è negativo.
Come scegliere il metodo
Se la riga contiene solo zeri non esiste un primo termine non nullo da portare a sinistra. In quel
caso torna a Q(s). Il riquadro centrale coperto nel foglio è conservato nell’originale. Le due
procedure si ricostruiscono dal § 9.4.3 del libro.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 327–331, esempio 9.58 e figura 9.15.
Criteri di Routh e Kharitonov

> *[Figura/schema originale presente a pagina 3 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/19 - 01-12-2026 - Criteri di Routh e Kharitonov.pdf`]*

### Pagina 4 — ORIGINALE / P. 4  /  CASO C ED ESERCIZIO CON K

Due esempi con il polinomio ausiliario
1 · La riga di grado uno si annulla
P(s) = s4 + s3 −3s2 −s+ 2.
Le prime righe sono (1, −3, 2), (1, −1, 0) e (−2, 2, 0). La riga di grado uno inizia con
(−2)(−1)−1⋅2
−2
= 0 e anche gli altri termini sono nulli. La riga precedente produce
Q(s) = −2s2 + 2,
Q′(s) = −4s.
Sostituisci (−4, 0) alla riga nulla. La prima colonna diventa 1, 1, −2, −4, 2. Ci sono due
variazioni e due permanenze. Risolvendo Q= 0 trovi s= ±1. La fattorizzazione P= (s2 −
1)(s2 + s−2) = (s−1)2(s+ 1)(s+ 2) conferma le due radici positive e le due negative.
2 · Stabilità al variare di K reale
P(s) = s3 + 5s2 + 6s+ K.
Grado
I
II
3
1
6
2
5
K
1
30 −K
0
0
K
0
Il primo elemento di grado uno nasce come 30−K
5
.
L’intera riga è stata moltiplicata per 5 come nel
foglio.
Per avere tre permanenze occorre 30 −K> 0 e
K> 0. Si ottiene 0 < K< 30.
I due valori di frontiera
• Con K= 0 l’ultima riga si annulla. Il polinomio è s(s+ 2)(s+ 3). Ci sono due radici negative
e una nell’origine.
• Con K= 30 è nulla la riga di grado uno. L’ausiliario è 5s2 + 30. Si ricavano ±j
√
6 e il fattore
restante fornisce −5, perché P= (s+ 5)(s2 + 6).
Stabilità semplice agli estremi
Nei due casi le radici sull’asse sono semplici. Se P è il polinomio caratteristico, si ha stabilità
interna semplice. Un polo effettivo sull’asse esclude invece la BIBO.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 333–335, esempio 9.61 e tabella 9.1 per il cubico.
Criteri di Routh e Kharitonov
### Pagina 5 — ORIGINALE / PP. 4–5  /  CLASSIFICAZIONE E CRITERIO DI KHARITONOV

Dall’intervallo stabile alla stabilità robusta
Parametro
Segni
n−
n0
n+
Esito
K< 0
+, +, +, −
2
0
1
Instabile
K= 0
Origine
2
1
0
Semplice
0 < K< 30
+, +, +, +
3
0
0
Asintotica
K= 30
Coppia ±j
√
6
1
2
0
Semplice
K> 30
+, +, −, +
1
0
2
Instabile
n−, n0, n+ contano le radici a sinistra, sull’asse e a
destra. La combinazione 30 −K< 0 e K< 0 è
impossibile. I casi appuntati a margine sono qui
svolti per intero.
Quando i coefficienti variano in intervalli
Una resistenza può cambiare con la temperatura. Il modello nominale usa un solo valore,
mentre la stabilità robusta richiede stabilità asintotica per tutte le variazioni ammesse. Per una
famiglia reale di grado fisso P(s) = ∑N
k=0 aksk con ak∈[a−
k, a+
k] indipendenti e coefficiente
direttivo positivo, il criterio di Kharitonov riduce il controllo a quattro polinomi.
Parti dal termine noto. Il simbolo + indica l’estremo superiore, − l’inferiore. Ripeti il gruppo
di quattro scelte fino al grado richiesto.
Polinomio
a0
a1
a2
a3
a4
1
+
+
−
−
+
2
−
−
+
+
−
3
−
+
+
−
−
4
+
−
−
+
+
Applica Routh a ciascuno dei quattro
Tutta la famiglia è stabile se e solo se lo sono tutti e quattro. Se uno stesso parametro lega più
coefficienti, prendere intervalli indipendenti può includere modelli estranei. In quel caso il
superamento del test è sufficiente, mentre un fallimento richiede di verificare le dipendenze
reali.
La lezione usa quattro sequenze nell’ordine riportato. Per Routh si riscrivono i coefficienti dal grado più alto al termine
noto.
Criteri di Routh e Kharitonov

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/19 - 01-12-2026 - Criteri di Routh e Kharitonov.pdf`]*


> *[Le rimanenti 5 pagine del PDF originale (6–10) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/19 - 01-12-2026 - Criteri di Routh e Kharitonov.pdf`.]*


---

## Fonte: `20 - 01-12-2026 - Note su Routh.pdf`

- **Data:** 2026-12-01
- **Priorità:** Complementare (2026)
- **Pagine PDF totali:** 5

### Pagina 1 — ORIGINALE / FOGLIO UNICO  /  COSTRUZIONE E PRIMO ESERCIZIO

Routh con un denominatore di terzo grado
Le note riprendono il criterio della dispensa 19. Per P(s) = aNsN+ aN−1sN−1 + … + a1s+ a0
prepara le righe con i coefficienti alternati. Le frecce colorate indicano quali colonne vanno
accoppiate alla prima.
b1 = aN−1aN−2 −aNaN−3
aN−1
= −
1
aN−1
det( aN
aN−1
aN−2
aN−3
),
b2 = aN−1aN−4 −aNaN−5
aN−1
= −
1
aN−1
det( aN
aN−1
aN−4
aN−5
).
Per b3 si usano la prima e la quarta colonna. Gli elementi mancanti valgono zero.
Determinare la stabilità del sistema
G(s) =
4s+ 5
s3 −4s2 + s+ 6.
Il numeratore si annulla a −5
4. Costruisci la tabella sul denominatore.
Grado
I
II
III
3
1
1
0
2
−4
6
0
1
5
2
0
0
0
6
0
0
b1 = −4 ⋅1 −1 ⋅6
−4
= 5
2,
b2 = 0,
c1 = (5
2) ⋅6 −(−4) ⋅0
5
2
= 6.
La colonna +, −, +, + presenta due variazioni e
una permanenza.
Controllo indipendente
Il denominatore vale (s+ 1)(s−2)(s−3). Nessuna radice si cancella con lo zero del
numeratore. Due poli a destra, 2 e 3, rendono instabile il sistema. Le due variazioni contano
due poli instabili, come annotato nel foglio.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 325–328 per la regola e i casi singolari.
Note su Routh

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/20 - 01-12-2026 - Note su Routh.pdf`]*

### Pagina 2 — ORIGINALE / FOGLIO UNICO  /  METODI EPSILON E H

Lo stesso zero trattato in due modi
Studia P(s) = s3 + 3s−2. Manca il termine in s2. Le prime righe sono (1, 3) e (0, −2). Il primo
coefficiente della seconda riga è zero, ma il secondo è diverso da zero.
1 · Sostituzione con epsilon
Metti ε> 0 al posto dello zero. Diventa possibile calcolare il termine successivo.
b1 = 3ε−1 ⋅(−2)
ε
= 3ε+ 2
ε
.
Grado
I
II
Segno di I
3
1
3
+
2
ε
−2
+
1
3ε+2
ε
0
+
0
−2
0
−
Per ε→0+ il termine di grado uno cresce, ma il suo segno rimane positivo. Due permanenze e
una variazione danno due radici a sinistra e una a destra.
2 · Traslazione di h posizioni
Il numero di zeri consecutivi iniziali è ℎ= 1. Alla riga r= (0, −2) somma (−1)ℎ volte la copia
traslata a sinistra di un posto.
(0, −2) + (−1)1(−2, 0) = (2, −2).
Grado
I
II
3
1
3
2
2
−2
1
4
0
0
−2
0
Con la riga sostitutiva si ottiene
b1 = 2 ⋅3 −1 ⋅(−2)
2
= 4.
I segni sono ancora +, +, +, −. Il conteggio
delle radici coincide.
Che cosa si conserva
Le due tabelle possono avere valori numerici diversi. Servono per contare i segni delle parti
reali. Qui basta anche osservare che P(0) = −2 e P(1) = 2 per sapere che esiste una radice
positiva.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 327–329 per lo slittamento della riga.
Note su Routh
### Pagina 3 — ORIGINALE / FOGLIO UNICO  /  ESEMPIO CENTRALE

Ottavo grado con tre passaggi particolari
Il polinomio del foglio è P(s) = s8 + s7 + s6 + s5 + s2 + 1. Scrivi anche gli zeri dei gradi
mancanti. La tabella mostra le righe dopo le sostituzioni.
Grado
I
II
III
IV
V
Passaggio
8
1
1
0
1
1
Iniziale
7
1
1
0
0
0
Iniziale
6
1
1
1
1
0
ℎ= 2
5
1
0
−1
0
0
ℎ= 1
4
1
2
1
0
0
Ordinario
3
−2
−2
0
0
0
Ordinario
2
1
1
0
0
0
Ausiliario
1
2
0
0
0
0
Derivata
0
1
0
0
0
0
Chiusura
I tre interventi indicati in rosso
1. Grado 6. Esce (0, 0, 1, 1, 0). Trasla di due posti, moltiplica per (−1)2 = 1 e somma. Si ottiene
(0, 0, 1, 1, 0) + (1, 1, 0, 0, 0) = (1, 1, 1, 1, 0).
2. Grado 5. Esce (0, −1, −1, 0, 0). Con ℎ= 1 sottrai la traslata (−1, −1, 0, 0, 0) e ottieni
(1, 0, −1, 0, 0).
3. Grado 1. La riga è interamente nulla. Il grado 2 fornisce Q(s) = s2 + 1 con zeri ±j. Scrivi i
coefficienti di Q′(s) = 2s e concludi la tabella.
Come contare senza perdere le due radici sull’asse
Fino al grado 2 i segni sono +, +, +, +, +, −, +. Ci sono quattro permanenze e due variazioni.
Aggiungi le due radici immaginarie dell’ausiliario. Il totale è 4 + 2 + 2 = 8. Le due permanenze
introdotte dalla derivata non vanno contate come altre radici negative.
Controllo numerico integrativo · Le altre tre coppie sono circa −1.105 ± j0.420, −0.140 ± j0.942 e 0.746 ± j0.482.
Note su Routh
### Pagina 4 — ORIGINALE / FOGLIO UNICO  /  ESEMPIO FINALE E KHARITONOV

Radici simmetriche e componenti con tolleranza
La quartica ripresa dalla dispensa 19
Per s4 + s3 −3s2 −s+ 2 le righe successive sono (1, −3, 2), (1, −1, 0), (−2, 2, 0) e (0, 0, 0).
L’ausiliario −2s2 + 2 ha due radici reali ±1. La derivata −4s dà la nuova riga (−4, 0, 0) e il
termine finale è 2. La sequenza +, +, −, −, + conta due radici per semipiano. Questa riga nulla
nasce da radici reali opposte. Nell’esercizio precedente erano immaginarie.
Quattro polinomi da costruire a partire da q₀
Scrivi P(s) = q0 + q1s+ q2s2 + q3s3 + …, qi∈[q−
i, q+
i]. Le righe di segni, da ripetere a gruppi
di quattro, sono (+, +, −, −), (−, −, +, +), (−, +, +, −) e (+, −, −, +). Per esempio il primo
polinomio comincia con
q+
0 + q+
1 s+ q−
2 s2 + q−
3 s3 + q+
4 s4 + q+
5 s5 + …
Il disegno riporta R2 = 10 Ω con una tolleranza che si legge come ±10 %. In tal caso R2 ∈
[9, 11] Ω. I valori di R1, L, C1, C2 non sono specificati. Il denominatore abbozzato è di terzo
grado.
Integrazione · dal circuito ai coefficienti
Assumendo un generatore ideale a sinistra, il primo condensatore C1 dopo R2 e l’uscita su C2
senza carico, la corrente nel ramo R1, L è sC2Vo. La tensione sul primo condensatore vale V1 =
(1 + R1C2s+ LC2s2)Vo. Poiché Vi= V1 + R2s(C1V1 + C2Vo), risulta
Vi
Vo
= 1 + [R1C2 + R2(C1 + C2)]s+ [LC2 + R1R2C1C2]s2 + R2LC1C2s3.
Perché un solo componente può cambiare più coefficienti
Qui R2 compare in tre coefficienti. Trattarli come intervalli indipendenti allarga la famiglia da
provare. La formula esplicita dipende dalle ipotesi di ingresso e di misura appena indicate.
Note su Routh

> *[Figura/schema originale presente a pagina 4 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/20 - 01-12-2026 - Note su Routh.pdf`]*


> *[Le rimanenti 1 pagine del PDF originale (5–5) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/20 - 01-12-2026 - Note su Routh.pdf`.]*


---
