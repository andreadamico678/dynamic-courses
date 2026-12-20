# 15 — Diagrammi di Bode e Carta Semilogaritmica

> **Syllabus di riferimento:** Modulo 5 (Lezione 15) — Diagrammi di Bode (modulo e fase), carta semilogaritmica, esercizio guidato  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `09 - 27-10-2026 - Diagrammi di Bode.pdf`

- **Data:** 2026-10-27
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 14

### Pagina 1 — ORIGINALE / P. 1  /  RISPOSTA ARMONICA E FORMA DI BODE

Perché usiamo i decibel
Due blocchi in cascata hanno risposta armonica totale FT=
F1F2. I moduli si moltiplicano, mentre le fasi si sommano.
|FT| = |F1||F2|,
arg FT= arg F1 + arg F2.
Il modulo può variare di molti ordini di grandezza. I logaritmi trasformano i prodotti in somme.
Per un rapporto di ampiezze definiamo il valore in decibel come 20 log10|F|.
log10|FT| = log10|F1| + log10|F2|
MdB,T= 20 log10|F1| + 20 log10|F2| = MdB,1 + MdB,2.
Un rapporto 1 dà 0 dB. Un rapporto 10 dà 20 dB, un rapporto 0,1 dà −20 dB. Due blocchi in
cascata con questi ultimi due guadagni danno quindi 0 dB.
Due grafici con lo stesso asse orizzontale
I diagrammi di Bode mostrano modulo in dB e fase
della funzione di risposta armonica. La pulsazione è
in scala logaritmica. Tra 0,1 e 1, tra 1 e 10 e tra 10 e
100 c’è sempre una decade. Lo zero non compare
perché log10 0 non è definito. Le ordinate sono
lineari in dB e in gradi o radianti.
Primo passo. Normalizza ogni fattore
Per esempio, con un fattore reale e uno quadratico sopra e sotto, separiamo le potenze di s
nell’origine e scriviamo
G(s) = Ksm(s+z)(s2 + 2ζzωzs+ ω2
z)
sn(s+p)(s2 + 2ζpωps+ ω2p).
Definisci Qi(s) = 1 + 2ζi
s
ωi+ ( s
ωi)
2
. Raccogliendo i termini costanti ottieni
G(s) = KB
sm
sn
(1 + s
z)Qz(s)
(1 + s
p)Qp(s)
,
KB= Kzω2
z
pω2p
.
Ogni fattore normalizzato fra parentesi tende a 1 per s→0. Dopo le semplificazioni, per n−
m= 0, 1, 2 il guadagno è detto rispettivamente di posizione, velocità e accelerazione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 260–264 per la scala logaritmica e la composizione dei
diagrammi.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 1 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*

### Pagina 2 — ORIGINALE / P. 2  /  FATTORI 1–3

Guadagno, zeri e poli nell’origine
1. Guadagno costante
Per G(s) = K∈R, K≠0, il modulo in dB è la retta orizzontale
20 log10|K|. La fase è costante, zero per K> 0 e −π per K< 0. Il foglio
sceglie −π per convenzione. Anche +π descrive lo stesso punto.
2. Zero nell’origine
Con G(s) = s si ha G(jω) = jω. Per ω> 0 il vettore è diretto
verso l’alto sull’asse immaginario.
MdB = 20 log10 ω,
φ= π
2.
La retta passa per 0 dB a ω= 1 e sale di 20 dB per decade.
Con molteplicità ν, cioè sν, la pendenza diventa +20ν dB/decade e la fase +νπ
2. L’indicazione
con l’arcotangente nel foglio va letta come limite sull’asse immaginario.
3. Polo nell’origine
Con G(s) = 1
s si ha G(jω) =
1
jω. Sottrai il contributo del
denominatore.
MdB = 20 log10 1 −20 log10 ω= −20 log10 ω.
La fase è 0 −π
2 = −π
2 e la retta scende di 20 dB per decade.
Per 1
sν la pendenza è −20ν dB/decade e la fase è −νπ
2.
Fattore
0,1 rad/s
1 rad/s
10 rad/s
Fase
s
−20 dB
0 dB
20 dB
+90°
1
s
20 dB
0 dB
−20 dB
−90°
1
s2
40 dB
0 dB
−40 dB
−180°
Una decade è un rapporto
Spostarti da 2 a 20 rad/s oppure da 50 a 500 rad/s modifica il contributo di un integratore di
−20 dB in entrambi i casi.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 264–266. L’asse logaritmico richiede sempre ω> 0.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 2 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*

### Pagina 3 — ORIGINALE / P. 3  /  FATTORI 4 E 5

Zeri reali fuori dall’origine
4. Zero a parte reale negativa
Con z> 0 il fattore G(s) = 1 + s
z si annulla in s= −z. Sostituisci s= jω e poni r= ω
z. Dalle
coordinate del numero 1 + jr ricavi
MdB = 20 log10 √1 + r2,
φ= arctan r.
Per ω molto minore di z il modulo lineare è circa 1,
cioè 0 dB. Per ω molto maggiore di z il termine 1 è
trascurabile. Rimane 20 log10(ω
z), una retta che
sale di 20 dB per decade.
Al punto di rottura ω= z le due rette si incontrano a 0 dB. Il valore esatto è 20 log10
√
2 =
10 log10 2 ≈3, 01 dB. Qui l’errore della spezzata è massimo.
La fase parte da circa 0, vale π
4 alla rottura e tende
a π
2. La spezzata parte da 0, 1z e termina a 10z. In
due decadi sale di 90°, quindi di 45° per decade.
5. Zero a parte reale positiva
Per G(s) = 1 −s
z lo zero è +z. I numeri 1 + jr e 1 −jr hanno lo stesso modulo e angoli opposti.
Il modulo non cambia, mentre il diagramma della fase è ribaltato rispetto all’asse orizzontale.
MdB = 20 log10 √1 + r2.
φ= −arctan r.
A ω= z la fase vale −45° e ad alta frequenza tende
a −90°.
Esempio
Lo zero di 1 −s
20 è in +20. Segna 20 rad/s per il cambio di pendenza del modulo e 2 e 200 rad/
s come estremi della fase approssimata. La fase scende mentre il modulo sale.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 266–269 per il modulo esatto e le approssimazioni della
fase.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 3 (3 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*

### Pagina 4 — ORIGINALE / P. 4  /  FATTORI 6 E 7

Poli reali fuori dall’origine
6. Polo a parte reale negativa
Per p> 0, G(s) =
1
1+ s
p ha il polo −p. Dividere per un numero complesso significa sottrarne sia
il modulo in dB sia la fase. Con r= ω
p,
MdB = −20 log10 √1 + r2,
φ= −arctan r.
La spezzata resta a 0 dB fino a p, poi scende di 20
dB per decade. Alla rottura il modulo vero è −3, 01
dB. La fase passa da 0 a −90°, con −45° in p.
Tracciala tra 0, 1p e 10p.
7. Polo a parte reale positiva
Per G(s) =
1
1−s
p il polo è +p. Il modulo resta identico e la fase diventa + arctan r. Il grafico
algebrico di G(jω) esiste anche in questo caso. Con un polo instabile non cancellato, le ipotesi
per il regime sinusoidale della dispensa 08 non sono soddisfatte.
Fattore
Posizione
Modulo dopo la
rottura
Fase
1 + s
z
Zero a sinistra
+20 dB/dec
Anticipo
1 −s
z
Zero a destra
+20 dB/dec
Ritardo
1
1+ s
p
Polo a sinistra
−20 dB/dec
Ritardo
1
1−s
p
Polo a destra
−20 dB/dec
Anticipo
Promemoria originale. Il rinvio in rosso è a «2022_11_03_Esercizio_Bode».
Regola di controllo
Per il modulo conta se il fattore è sopra o sotto. Per la fase conta anche il segno della parte reale
della radice. Se hai un fattore s−p con p> 0, prima scrivilo come −p(1 −s
p) e conserva anche
la fase del segno meno.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 267–270 per i fattori del primo ordine.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 4 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*

### Pagina 5 — ORIGINALE / PP. 4–5  /  FATTORI 8 E 9

Fattori del secondo ordine
8. Coppia di poli complessi coniugati
G(s) =
ω2
n
s2 + 2ζωns+ ω2n
=
1
1 + 2ζs
ωn+ ( s
ωn)
2 .
La rottura è ωn. Ponendo r=
ω
ωn e s= jω, ottieni G(jω) =
1
1−r2+j2ζr. Per 0 < ζ< 1,
|G(jω)| =
1
√(1 −r2)2 + 4ζ2r2 ,
φ= −arg(1 −r2 + j2ζr).
Zona
Risposta
Modulo
Fase
Molto sotto ωn
G≈1
Circa 0 dB
0°
ω= ωn
G=
1
2jζ
−20 log10(2ζ) dB
−90°
Molto sopra ωn
G≈−1
r2
−40 dB/decade
−180°
Il foglio scrive il comportamento ad alta frequenza come quello di un polo doppio nell’origine.
Con pulsazione normalizzata il termine è −1
r2, equivalente a −ω2
n
ω2 . Il diagramma asintotico si
corregge in funzione dello smorzamento. Per ζ= 0 il modulo diverge a ωn.
9. Coppia di zeri complessi coniugati
Portando lo stesso fattore al numeratore, il modulo in dB e la fase cambiano entrambi segno.
Per la coppia di zeri a sinistra la pendenza finale è +40 dB/decade e la fase tende a +180°.
Quando compare un picco?
Il picco di risonanza MR è il massimo finito del modulo. Per il secondo ordine normalizzato si
trova una risonanza a pulsazione positiva se 0 < |ζ| <
1
√
2 ≈0, 707.
ωR= ωn√1 −2ζ2,
MR=
1
2|ζ|√1 −ζ2 .
Da dove viene la radice?
Massimizzare il modulo equivale a minimizzare il quadrato del denominatore D(r) =
(1 −r2)
2 + 4ζ2r2. La derivata è 4r(r2 + 2ζ2 −1). La soluzione positiva esiste solo sotto la
soglia indicata. Alla soglia il massimo si sposta in zero.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 270–276 e 283–285 per i fattori quadratici e la risonanza.
Diagrammi di Bode
### Pagina 6 — ORIGINALE / PP. 5–6  /  LETTURA DELLE CURVE

Risonanza, banda passante e fase
Il valore in decibel del massimo è
MR,dB = 20 log10 MR.
La verticale sul picco indica ωR. La verticale
più a destra indica la pulsazione di banda
ωB. Le due grandezze rispondono a
domande diverse.
Banda passante di un passa-basso
Il riferimento è il modulo a frequenza zero. La pulsazione di banda ωB corrisponde a
un’attenuazione di circa 3 dB rispetto a quel riferimento, ossia |G(jωB)| = |G(0)|
√
2 . La banda B=
ωB
2π si esprime in hertz. Lo sfasamento alla banda passante è arg G(j2πB).
Diagrammi originali in funzione di r=
ω
ωn. In alto il modulo, in basso la fase in gradi.
Per smorzamenti piccoli il picco diventa più alto e stretto e la fase scende più rapidamente. Con
ζ< 1
2 il valore alla rottura è sopra 0 dB. Con 1
2 < ζ<
1
√
2 esiste ancora un piccolo massimo
prima della rottura, ma alla rottura il modulo è già sotto 0 dB. Per ζ> 0 tutte le fasi passano per
−90° in r= 1.
Esempio
Con ωn= 10 rad/s e ζ= 0, 2 si ha ωR≈9, 59 rad/s e MR≈2, 55, cioè 8,14 dB. Alla rottura il
modulo vale invece 1
2ζ= 2, 5, pari a 7,96 dB.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 281–285 per banda, risonanza e significato fisico.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 6 (2 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*

### Pagina 7 — ORIGINALE / P. 7  /  DIAGRAMMI DEL SECONDO ORDINE

Come applicare le correzioni
Grafici di correzione originali. Ordinata superiore in dB, inferiore in gradi. L’ascissa è ω
ωn.
Procedura di lettura
1. Calcola r=
ω
ωn. Se ωn= 50 rad/s e stai studiando 25 rad/s, cerca 0, 5 sull’asse orizzontale.
2. Seleziona la curva con il tuo smorzamento. Leggi il valore con il suo segno. Il primo grafico
indica di quanti dB spostare la spezzata. Il secondo indica di quanti gradi modificare la fase
approssimata.
3. Somma la correzione all’ordinata asintotica del fattore interessato. Se il fattore quadratico è
uno zero, cambia il segno del contributo dei poli.
Controllo esatto alla rottura
Per ζ= 0, 1 e r= 1 la spezzata del modulo vale 0 dB. La correzione è 20 log10 5 ≈13, 98 dB. La
fase è già −90°, quindi la correzione di fase vale zero. La scala verticale del grafico inferiore
rappresenta uno scarto, non l’intera fase.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 270–277 per le correzioni e le regole di composizione.
Seguono le sette pagine del file originale.
Diagrammi di Bode

> *[Figura/schema originale presente a pagina 7 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`]*


> *[Le rimanenti 7 pagine del PDF originale (8–14) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/09 - 27-10-2026 - Diagrammi di Bode.pdf`.]*


---

## Fonte: `11 - 30-10-2026 - Esercizio 1 sui diagrammi di Bode.pdf`

- **Data:** 2026-10-30
- **Priorità:** Complementare (2026)
- **Pagine PDF totali:** 4

### Pagina 1 — ORIGINALE / LAVAGNA  /  ESERCIZIO 1

Riconoscere i quattro fattori
La funzione da rappresentare è G(s) = 10(s+10)
s(s+1) . L’annotazione iniziale mette in evidenza i
quattro contributi. Per avere termine noto 1 nella parentesi dello zero, estrai 10 da s+ 10. Il
guadagno fuori dalle parentesi diventa 10 ⋅10 = 100.
G(s) = 100(1 + s
10)
s(1 + s)
= 100
⏟
G1
⋅(1 + s
10)
⏟
G2
⋅1
s⏟
G3
⋅
1
1 + s
⏟
G4
.
Contributi nell’ordine della lavagna
1. Guadagno positivo. G1 = 100. Si ha 20 log10 100 = 20 log10 102 = 40 dB. La fase è zero a
ogni frequenza.
2. Zero a parte reale negativa. G2 = 1 + s
10 si annulla in −10. Dopo la rottura a 10 rad/s il
modulo sale di 20 dB/decade. La fase cresce da 0 a +90° fra 1 e 100 rad/s, con +45° in 10.
3. Polo nell’origine. G3 = 1
s dà −20 log10 ω dB, con pendenza −20 dB/decade e fase costante
−π
2.
4. Polo a parte reale negativa. G4 =
1
s+1 ha rottura a 1 rad/s. Da lì il modulo scende di 20 dB/
decade. La fase scende tra 0,1 e 10 rad/s con pendenza −45° per decade.
Disegno originale. Il blu identifica il guadagno, il nero lo zero, il verde l’integratore e il giallo il polo reale. Il rosso
mostra la somma. Le annotazioni complete sono in appendice.
Esercizio 1 sui diagrammi di Bode

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/11 - 30-10-2026 - Esercizio 1 sui diagrammi di Bode.pdf`]*

### Pagina 2 — ORIGINALE / LAVAGNA  /  COSTRUZIONE DELLE SPEZZATE

Sommare modulo e fase
Modulo. Parti da un punto noto
A ω= 1 il guadagno dà 40 dB, l’integratore attraversa 0 dB e gli altri due contributi asintotici
valgono zero. Segna il punto (1, 40).
Intervallo
Pendenza totale
Perché
0 < ω< 1
−20 dB/dec
È attivo solo l’integratore oltre alla costante.
1 < ω< 10
−40 dB/dec
Il polo in −1 aggiunge −20 dB/dec.
ω> 10
−20 dB/dec
Lo zero in −10 aggiunge +20 dB/dec.
Sulla carta del file 10 scegli le decadi da 0,01 a 100. Unisci i cinque punti seguenti.
ω
0,01
0,1
1
10
100
dB
80
60
40
0
−20
Fase
−90°
−90°
−135°
−135°
−90°
Fase. I cambi iniziano prima della rottura
• Fino a 0, 1 rad/s c’è solo il contributo di −90° del polo nell’origine.
• Tra 0, 1 e 1 il polo in −1 fa perdere 45°. Si arriva a −135°.
• Fra 1 e 10 il polo toglie 45° per decade e lo zero ne aggiunge altrettanti. Le due pendenze si
annullano.
• Da 10 a 100 il polo ha terminato la sua variazione. Lo zero continua ad aggiungere fase e si
torna a −90°. Da 100 in poi la spezzata è orizzontale.
Perché il plateau non vale −180°?
A 1 rad/s l’integratore dà −90° e il polo reale è a metà del proprio contributo, quindi dà −45°. A
10 rad/s il polo reale è arrivato a −90°, ma lo zero ha già aggiunto +45°. In entrambi i punti la
somma fa −135°.
Verifica delle pendenze estreme
A bassa frequenza G(jω) ≈100
jω. Ad alta frequenza prevalgono le potenze maggiori, quindi
G(jω) ≈10
jω. In entrambi i casi la pendenza è −20 dB/decade e la fase tende a −90°.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 263–270 e 276–278 per costruzione e composizione dei
diagrammi.
Esercizio 1 sui diagrammi di Bode
### Pagina 3 — ORIGINALE / INTEGRAZIONE  /  VERIFICA NUMERICA DEL DISEGNO

Quanto differiscono le curve esatte?
Sostituisci s= jω. Il modulo di 1 + jω
10 è √1 + ( ω
10)
2, quello di 1 + jω è
√
1 + ω2. Per ogni ω>
0 si ottiene
MdB = 40 −20 log10 ω+ 10 log10
(
1 + ( ω
10)
2
1 + ω2
)
φ= −90° + arctan( ω
10) −arctan ω.
Nella seconda riga calcola le arcotangenti in gradi.
0,01
0,1
1
10
100
80
60
40
20
0
-20
-40
Modulo (dB)
0,01
0,1
1
10
100
-90°
-105°
-120°
-135°
Fase (°)
Pulsazione ω (rad/s)
Curva esatta
Approssimazione asintotica
rad/s
Modulo esatto
Fase esatta
Fase asintotica
0,1
59,96 dB
−95, 14°
−90°
1
37,03 dB
−129, 29°
−135°
√
10 ≈3, 16
20 dB
−144, 90°
−135°
10
2,97 dB
−129, 29°
−135°
100
−19, 96 dB
−95, 14°
−90°
Il tratto piatto è un’approssimazione
A
√
10 rad/s la vera fase scende quasi a −145°. Al punto di rottura di 10 rad/s il modulo
asintotico vale 0 dB, quello esatto circa 3 dB. Questi scarti derivano dalla sostituzione delle
curve con rette.
Esercizio 1 sui diagrammi di Bode

> *[Le rimanenti 1 pagine del PDF originale (4–4) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/11 - 30-10-2026 - Esercizio 1 sui diagrammi di Bode.pdf`.]*


---

## Fonte: `10 - senza data - Carta semilogaritmica.pdf`

- **Data:** senza data
- **Priorità:** Riferimento grafico
- **Pagine PDF totali:** 2

### Pagina 1 — ORIGINALE / P. 1  /  QUATTRO DECADI

Usare la carta semilogaritmica
La seconda pagina del PDF è il foglio originale, in orizzontale, pronto da stampare. Contiene
quattro intervalli uguali in larghezza. Ciascuno va da 1 a 10 volte la propria pulsazione iniziale.
Il bordo superiore e quello inferiore riportano le stesse tacche.
Come assegnare i numeri alle righe
Se scegli di partire da 0, 1 rad/s, sulle cinque linee principali scrivi 0, 1, 1, 10, 100, 1000. Ogni
volta che attraversi una decade moltiplica per dieci il valore da attribuire alle tacche.
Decade
Tacca 2
Tacca 5
Tacca 10
0,1 – 1
0,2
0,5
1
1 – 10
2
5
10
10 – 100
20
50
100
100 – 1000
200
500
1000
La metà geometrica della decade da 1 a 10 corrisponde a
√
10 ≈3, 16. Il punto 5 è più avanti. Se
una decade è larga L, il punto ω si trova a distanza Llog10( ω
ω0) dall’inizio ω0 di quella decade.
Esempio pratico con un polo in −20
Per G(s) =
1
1+ s
20 scegli la scala precedente. Sull’asse verticale assegna, per esempio, 5 dB a ogni
intervallo. Il modulo asintotico rimane a 0 dB fino a 20 rad/s, poi scende di 20 dB per decade.
• A 20 rad/s usa la tacca 2 della terza decade.
• A 200 rad/s usa la tacca 2 della quarta decade e scendi di quattro intervalli. Unisci i due
punti. Il valore esatto alla rottura è −3, 01 dB.
• Per la fase usa una seconda griglia con le stesse ascisse. Segna 0°, −45° e −90°
rispettivamente in 2, 20 e 200 rad/s per costruire la spezzata.
Prima di stampare
Per avere solo la carta vuota seleziona la pagina 2. Il foglio originale contiene soltanto la griglia.
L’esempio e le istruzioni sono un’integrazione.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 261–263, figure 8.1 e 8.2 per la scala logaritmica, le decadi
e le ottave.
Carta semilogaritmica

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/10 - senza data - Carta semilogaritmica.pdf`]*


> *[Le rimanenti 1 pagine del PDF originale (2–2) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/10 - senza data - Carta semilogaritmica.pdf`.]*


---
