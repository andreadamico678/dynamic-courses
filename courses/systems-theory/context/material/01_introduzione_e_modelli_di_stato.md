# 01 — Introduzione, Classificazione dei Sistemi e Modelli di Stato

> **Syllabus di riferimento:** Modulo 1, Parte A (Lezione 1) — Concetto di sistema dinamico, MIMO/SISO/MISO/SIMO, variabili e modelli di stato  
> **Origine:** Trascrizione fedele dalle dispense ricostruite del Prof. Paolo Arena (nessun contenuto inventato).  
> **Regola di priorità:** 2026 > 2024 > 2023 > 2022; eventuali materiali di altri canali (M-Z) o libri sono archiviati in `../archive/`.

---

## Fonte: `01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`

- **Data:** 2026-10-06
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 15

### Pagina 1 — ORIGINALE / P. 1  /  DEFINIZIONI

Che cosa studia la teoria dei sistemi
Immagina di avviare una lavatrice. Imposti il programma, la macchina carica l’acqua, la riscalda,
fa ruotare il cestello e infine scarica l’acqua. Lo stesso esempio permette di distinguere quattro
concetti.
Automazione, sistema, processo e controllo
Automazione. È l’insieme delle tecniche con cui si affidano alle macchine la produzione e il suo
controllo, per ridurre o eliminare l’intervento umano. La lavatrice esegue automaticamente una
sequenza di operazioni di lavaggio.
Sistema. È un insieme di componenti diversi, collegati e organizzati in un’unica entità. I
componenti interagiscono scambiando materia, energia o informazioni. Nel loro insieme
svolgono una funzione determinata. In un PC, ad esempio, scheda madre, scheda video, tastiera
e monitor cooperano per elaborare e presentare informazioni.
Processo. È l’evoluzione di un sistema nel tempo, da uno stato iniziale a uno finale. Comprende
le trasformazioni con cui una o più grandezze seguono un andamento prestabilito. Per esempio,
l’acqua passa dalla temperatura iniziale a quella di lavaggio.
Sistema di controllo. In un processo di produzione industriale è il sistema artificiale che fa
avvenire le trasformazioni desiderate con il minimo intervento umano. Nella lavatrice un
sensore misura la temperatura e il controllo decide quando alimentare la resistenza.
Come si descrive il sistema
Scegli un intervallo di osservazione, detto finestra temporale. Le grandezze misurabili che
descrivono il sistema possono avere ruoli diversi.
Grandezza
Come riconoscerla
Parametro
Resta costante nella finestra scelta. Descrive una caratteristica del sistema,
per esempio il valore di una resistenza. Può influenzare anche la velocità di
risposta.
Variabile
Può cambiare durante l’osservazione. Descrive scambi o accumuli di
materia, energia e informazione e lega fra loro le parti del sistema e il
mondo esterno.
Perché si parla di astrazione matematica?
Un circuito che si carica e un serbatoio che si riempie sono fisicamente diversi. In entrambi si
può studiare come un flusso modifica una quantità accumulata. La teoria dei sistemi cerca
questi legami comuni, da cui dipende il comportamento dell’insieme.
La data nel nome indica la lezione del 06-10-2026. I primi cinque fogli delle diapositive riportano anche la data
28-09-2018. I numeri in alto rimandano alle pagine dell’originale in appendice.
Introduzione al corso e classificazione dei sistemi
### Pagina 2 — ORIGINALE / P. 2  /  VARIABILI E MODELLO

Ingressi, uscite e stato
Ruolo
Significato
Lavatrice in riscaldamento
Ingresso u
Materia, energia o informazione che
arriva dall’esterno.
Potenza fornita all’acqua.
Uscita y
Grandezza che il sistema fornisce
all’esterno o che si osserva.
Temperatura letta dal sensore.
Stato x
Informazione interna che riassume gli
effetti degli scambi precedenti.
Temperatura attuale
dell’acqua, in un modello ben
mescolato.
Una variabile elettrica che trasporta informazione è chiamata segnale. Più in generale si usano
segnali anche per descrivere come una grandezza varia nel tempo.
Quanto passato devo conoscere?
Se conosci lo stato adesso e gli ingressi da adesso in poi, puoi prevedere l’evoluzione di un
modello deterministico. Non serve ricostruire tutta la storia. Una stessa grandezza, come la
temperatura, può essere sia stato sia uscita.
Il modello della molla
Un modello esprime le relazioni fra le parti del sistema e l’esterno. Le relazioni si possono
presentare con funzioni matematiche, grafici o tabelle. Per una molla in trazione la slide indica
la costante elastica K come parametro, la forza F come ingresso e la variazione di lunghezza x
come variabile di stato.
La legge di Hooke riportata nella slide è F= −Kx. Qui il segno meno descrive la forza elastica
di richiamo. Se tiri verso destra, la molla tira verso sinistra. Per tenere ferma la molla
allungata, la forza esterna applicata è invece Fext = +Kx. La deformazione misura l’energia
accumulata Kx2
2 . Per la sola molla ideale in equilibrio la relazione forza-deformazione è
algebrica.
Perché simulare prima di sperimentare
Una prova reale può essere troppo costosa, pericolosa come in una centrale nucleare o
impossibile perché il sistema non è ancora costruito. Si individuano i fenomeni essenziali, i
componenti e le leggi pertinenti di fisica, biologia, economia o altre discipline. Si scrivono le
equazioni, le si analizza e le si risolve a mano o al computer.
La simulazione può costare pochissimo per singola prova. La sua utilità dipende da quanto
bene il modello riproduce il sistema fisico nelle condizioni che interessano.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 25–32, in particolare definizione 2.4 e accumulo di energia.
Per i versi delle forze, pp. 38–39.
Introduzione al corso e classificazione dei sistemi
### Pagina 3 — ORIGINALE / PP. 3–4  /  CRITERI DI CLASSIFICAZIONE

Come si classifica un sistema
Classificare serve a scegliere gli strumenti di studio. Ogni criterio risponde a una domanda
diversa, perciò lo stesso sistema può appartenere a più classi.
Qual è la sua origine?
• Naturale. Esiste in natura, come un fiume.
• Artificiale. È costruito dall’uomo, come una diga o un distributore di bevande.
• Misto. Combina processi naturali e interventi umani, come una serra con irrigazione
artificiale.
Ha memoria?
Un sistema dinamico conserva effetti della storia passata. Conoscere solo l’ingresso attuale può
lasciare indeterminata l’uscita, come accade con un condensatore carico. In un sistema
algebrico o statico bastano gli ingressi attuali e la legge che li lega all’uscita. Un partitore
resistivo ideale è un esempio.
Interagisce con l’ambiente?
Un sistema aperto scambia informazioni o altre grandezze con l’esterno. La Terra è l’esempio
della lezione. Un sistema chiuso, nella terminologia di questa slide, non interagisce con
l’esterno. L’esempio limite è l’universo.
Attenzione alla parola «chiuso»
Più avanti «anello chiuso» indicherà un controllo con retroazione. Qui stiamo solo decidendo se
il sistema scambia qualcosa con il suo ambiente.
Cambiano le caratteristiche del modello?
In un sistema tempo-variante le caratteristiche cambiano nel tempo. Un aereo consuma
carburante e la sua massa diminuisce. Se in un modello si assegna la massa come funzione del
tempo, i coefficienti possono diventare variabili.
Un sistema tempo-invariante o stazionario conserva le stesse leggi nella finestra di
osservazione. È il caso di una resistenza di valore costante. Se ripeti l’esperimento più tardi, a
parità di stato iniziale e di ingresso traslato nel tempo, ottieni la stessa risposta traslata.
Una tensione che cambia rende il circuito tempo-variante?
No. In v(t) = Ri(t) la corrente e la tensione possono cambiare anche se R è costante. Conta se
cambia la legge che lega le grandezze. In un circuito RC con componenti costanti la tensione
evolve e il modello resta tempo-invariante.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 28–32 e 46–49 per stato e traslazione nel tempo.
Introduzione al corso e classificazione dei sistemi
### Pagina 4 — ORIGINALE / P. 4  /  SOVRAPPOSIZIONE DEGLI EFFETTI

Valori, casualità e linearità
Quali valori sono ammessi?
Le grandezze continue possono assumere tutti i valori di un intervallo, come la posizione
ideale della lancetta di uno strumento analogico. Le grandezze discrete assumono solo alcuni
valori, come le letture di uno strumento digitale numerico.
La slide classifica i valori. Il tempo è un’altra questione. Se leggi un sensore una volta al
secondo campioni il tempo. Se arrotondi ogni lettura al grado intero quantizzi il valore. Le due
operazioni si possono distinguere.
La risposta è prevedibile?
Un modello deterministico, a parità di stato iniziale e sollecitazioni, dà la stessa risposta.
L’esempio è un interruttore ideale che accende una lampada. In un modello stocastico o
probabilistico intervengono fenomeni casuali, come nel lancio di un dado.
Se combino le cause, come cambiano gli effetti?
Un sistema è lineare se valgono insieme additività e omogeneità. Alla somma delle cause deve
corrispondere la somma degli effetti. Se moltiplichi la causa per un numero, anche l’effetto deve
essere moltiplicato per quel numero. Se la regola fallisce, il sistema è non lineare.
Siano x1(0), u1(t) e x2(0), u2(t) due coppie di condizioni iniziali e ingressi che producono y1(t)
e y2(t). Per ogni α1, α2 ∈R vale la sovrapposizione
{x(0) = α1x1(0) + α2x2(0)
u(t) = α1u1(t) + α2u2(t)
⟹
y(t) = α1y1(t) + α2y2(t).
Mappa originale dei sette criteri. Il termine
«probabilistico» equivale qui a «stocastico».
Un controesempio rapido
Se y= u2, da u= 1 ottieni y= 1.
Raddoppiando l’ingresso ottieni 4, mentre
per omogeneità dovresti ottenere 2. Basta
questa singola prova per escludere la
linearità.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 41–46, definizione 2.21. Per verificare la sola mappa
ingresso-uscita si usa lo stato iniziale nullo.
Introduzione al corso e classificazione dei sistemi

> *[Figura/schema originale presente a pagina 4 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  INGRESSI, USCITE ED ESEMPI

Dalla scatola nera al circuito
Un sistema è un insieme di parti che evolvono sotto l’azione di sollecitazioni esterne. Nella
rappresentazione a scatola nera si osservano gli ingressi u e le uscite y senza aprire il blocco.
Gli ingressi sono le variabili indipendenti, le uscite quelle dipendenti.
Sigla
Nome della configurazione
Ingressi e uscite
SISO
Single Input Single Output
Uno e una
SIMO
Single Input Multiple Output
Uno e più uscite
MISO
Multiple Input Single Output
Più ingressi e una uscita
MIMO
Multiple Input Multiple Output
Più ingressi e più uscite
Il modello approssima i fenomeni con il dettaglio necessario per intervenire sul sistema. Nel
vettore degli ingressi misurabili u1(t), …, ur(t) si distinguono comandi manipolabili e
disturbi non manipolabili. Le uscite sono y1(t), …, yp(t). Nei sistemi dinamici le variabili
interne che conservano la memoria formano lo stato. Il numero di componenti indipendenti
dello stato è l’ordine del modello.
1. Partitore puramente resistivo
La corrente i è la stessa nelle due resistenze. Per la legge
della maglia si ha
Vu= VR1 + VR2 = (R1 + R2)i.
Quindi i=
Vu
R1+R2. L’uscita è
VR2 = R2i=
R2
R1 + R2
Vu.
Il sistema è statico. Per esempio, con R1 = R2 l’uscita è sempre metà della tensione di ingresso,
qualunque sia stata la tensione un istante prima.
2. Circuito RC
Sostituisci R2 con un condensatore C. L’uscita VC dipende
dalla carica già accumulata. Due condensatori con la stessa
tensione di ingresso Vu possono avere tensioni iniziali
diverse. Il sistema è dinamico.
Introduzione al corso e classificazione dei sistemi

> *[Figura/schema originale presente a pagina 5 (4 immagine/i) — consultare `../archive/raw_sources/dispense_arena/01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`]*

### Pagina 6 — ORIGINALE / PP. 5–6  /  DALLA CARICA ALLA SOLUZIONE

Il circuito RC, passaggio per passaggio
1. Lega la corrente alla tensione
Per un condensatore ideale di capacità costante C, la tensione è VC(t) = q(t)
C. Quindi q(t) =
CVC(t). La corrente che entra nell’armatura positiva è la velocità con cui cambia la carica. Il
puntino indica la derivata rispetto al tempo.
i(t) = dq
dt= q̇ = CdVC
dt= CV̇C
⟹
V̇C= 1
Ci(t).
Integra da 0 a t. Il termine iniziale è essenziale perché il condensatore può essere già carico. La
lettera ξ indica l’istante che scorre nell’integrale.
VC(t) = VC0 + 1
C∫
t
0
i(ξ) dξ,
VC0 = VC(0).
2. Scrivi la legge di Kirchhoff sulla maglia
Vu(t) = VR(t) + VC(t) = Ri(t) + VC(0) + 1
C∫
t
0
i(ξ) dξ.
All’istante iniziale l’integrale vale zero, dunque i(0+) = Vu(0+)−VC(0)
R
. Il simbolo 0+ indica
l’istante subito dopo la commutazione.
3. Usa l’ipotesi di ingresso costante
Per t> 0 supponi Vu costante. Deriva entrambi i membri. Le costanti Vu e VC(0) hanno derivata
nulla. La derivata dell’integrale restituisce i(t).
Rdi(t)
dt
+ 1
Ci(t) = 0
⟹
di(t)
dt
= −1
RCi(t).
È un’equazione differenziale lineare del primo ordine a coefficienti costanti se R e C sono
tempo-invarianti. La derivata è proporzionale alla funzione stessa. Perciò cerchiamo un
esponenziale, la cui derivata riproduce la funzione moltiplicata per −1
RC.
4. Imponi la condizione iniziale e ricava le tensioni
i(t) = Ae−
t
RC,
A= i(0+) = Vu−VC(0)
R
.
VR(t) = Ri(t) = RVu−VC(0)
R
e−
t
RC= (Vu−VC(0))e−
t
RC.
VC(t) = Vu−VR(t) = Vu(1 −e−
t
RC) + VC(0)e−
t
RC.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 35–36, es. 2.12. Il libro sceglie come uscita la corrente. Qui
l’uscita è la tensione sul condensatore. Con ingresso variabile, prima di derivare, ricorda che il primo membro diventa
V̇u(t).
Introduzione al corso e classificazione dei sistemi
### Pagina 7 — ORIGINALE / P. 7  /  CONDIZIONI INIZIALI

Che cosa cambia se il condensatore è carico?
Disegno di Arena. Le due curve hanno lo stesso ingresso costante e partono da due tensioni diverse.
Raccogliendo i due termini esponenziali della formula precedente si ottiene
VC(t) = Vu+ (VC(0) −Vu)e−t
τ,
τ= RC.
Questa forma si legge direttamente. La tensione finale è Vu. La differenza iniziale da quel
valore, VC(0) −Vu, si riduce nel tempo con un fattore esponenziale.
• A t= 0 il fattore è 1, quindi ritrovi esattamente VC(0).
• A t= τ il fattore è e−1 ≈0, 368. È stato percorso circa il 63,2% della distanza iniziale dal
valore finale.
• Per t→∞ il fattore tende a zero. Con R> 0 e C> 0 le curve convergono allo stesso valore e
la corrente tende a zero.
Esempio numerico svolto
Scegli Vu= 10 V, R= 1 kΩ e C= 100 µF. La costante di tempo è τ= 1000 ⋅100 ⋅10−6 s =
0, 1 s. Confronta tre condizioni iniziali.
VC(0)
i(0+)
VC(0, 1 s)
Andamento
0 V
10 mA
6,32 V
Sale da 0 V
6 V
4 mA
8,53 V
Sale da 6 V
12 V
−2 mA
10,74 V
Scende da 12 V
Come controllare il segno senza rifare i conti
Se VC(0) > Vu, la corrente iniziale deve avere verso opposto a quello di carica. In effetti
V̇C(0+) = i(0+)
C
< 0. Se VC(0) = Vu, il condensatore è già all’equilibrio e la corrente è sempre
nulla.
Il grafico in alto è originale. I tre valori numerici e il caso di scarica sono un’integrazione per lo studio.
Introduzione al corso e classificazione dei sistemi

> *[Figura/schema originale presente a pagina 7 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`]*

### Pagina 8 — ORIGINALE / P. 7  /  ARGOMENTO RINVIATO ALLA LEZIONE 02

Due masse collegate da una molla
La croce rossa segna il punto in cui si è interrotta la spiegazione. L’esercizio continua nel file 02.
Le molle hanno costanti K1 e K2. Lo smorzatore viscoso ha coefficiente B. Misuriamo gli
spostamenti x1, x2 rispetto all’equilibrio, positivi verso destra come le forze F1, F2. La molla
centrale dipende dalla distanza relativa. Se x2 > x1 tira la massa 1 a destra e la massa 2 a
sinistra.
Dalle forze alle accelerazioni
M1ẍ1 = F1 −K1x1 −Bẋ1 −K2(x1 −x2)
M2ẍ2 = F2 −K2(x2 −x1).
Dividi per la rispettiva massa. Ottieni
ẍ1 = F1
M1
−K1
M1
x1 −B
M1
ẋ1 −K2
M1
(x1 −x2)
ẍ2 = F2
M2
−K2
M2
(x2 −x1).
Dalle due equazioni del secondo ordine a quattro del primo
Poni z1 = x1, z2 = ż1 = ẋ1, z3 = x2, z4 = ż3 = ẋ2. Risulta
ż1 = z2
ż3 = z4
ż2 = −K1 + K2
M1
z1 −B
M1
z2 + K2
M1
z3 + F1
M1
,
ż4 = K2
M2
z1 −K2
M2
z3 + F2
M2
.
(
ż1
ż2
ż3
ż4)
=
(
0
−K1+K2
M1
0
K2
M2
1
−B
M1
0
0
0
K2
M1
0
−K2
M2
0
0
1
0)(
z1
z2
z3
z4)
+
(
0
1
M1
0
0
0
0
0
1
M2)
(F1
F2
).
Come leggere l’ultima matrice
Nel manoscritto alcuni segni sono coperti. Le forze sono già nel vettore a destra, perciò in
matrice compaiono solo 1
M1 e 1
M2. Controllo rapido sulla seconda riga della matrice di stato.
Entrambe le molle contrastano uno spostamento della sola massa 1, dunque il coefficiente di z1
è −K1+K2
M1
.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 38–39, es. 2.14 per la singola massa. Il sistema a due masse
è ricavato dai bilanci del foglio 7.
Introduzione al corso e classificazione dei sistemi

> *[Figura/schema originale presente a pagina 8 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`]*


> *[Le rimanenti 7 pagine del PDF originale (9–15) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/01 - 06-10-2026 - Introduzione al corso e classificazione dei sistemi.pdf`.]*


---

## Fonte: `02 - 06-10-2026 - Modelli e variabili di stato.pdf`

- **Data:** 2026-10-06
- **Priorità:** Primaria (2026)
- **Pagine PDF totali:** 13

### Pagina 1 — ORIGINALE / P. 1  /  RIPRESA DEL SISTEMA MECCANICO

Dalle forze allo stato
Il grafico barrato in alto riprende il risultato del file 01. Con ingresso costante Vu la tensione
VC(t) tende a Vu partendo da zero oppure dal valore iniziale VC(0) ≠0. La spiegazione
prosegue con il sistema a due masse.
Fissiamo l’origine all’equilibrio e il verso positivo a destra. La molla K1 collega la parete alla
massa M1, in parallelo allo smorzatore B. La molla K2 collega le masse. La sua deformazione è
x2 −x1. Le forze esterne sono F1 e F2.
Bilanci dinamici e sostituzioni
M1ẍ1 = F1 −K1x1 −Bẋ1 −K2(x1 −x2)
M2ẍ2 = F2 −K2(x2 −x1).
ẍ1 = F1
M1
−K1
M1
x1 −B
M1
ẋ1 −K2
M1
(x1 −x2)
ẍ2 = F2
M2
−K2
M2
(x2 −x1).
Scegli per ogni massa posizione e velocità. Con z1 = x1, z2 = ż1 = ẋ1, z3 = x2 e z4 = ż3 = ẋ2 il
modello diventa
ż1 = z2
ż2 = −K1 + K2
M1
z1 −B
M1
z2 + K2
M1
z3 + F1
M1
ż3 = z4
ż4 = K2
M2
z1 −K2
M2
z3 + F2
M2
.
Due controlli sui segni
Se x1 = x2, i termini della molla centrale si annullano. Se la prima massa si muove verso
destra, lo smorzatore spinge verso sinistra. Perciò il coefficiente di z2 nella seconda equazione
deve essere negativo.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 38–39 per la scelta posizione-velocità e le forze elastiche e
viscose.
Modelli e variabili di stato

> *[Figura/schema originale presente a pagina 1 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/02 - 06-10-2026 - Modelli e variabili di stato.pdf`]*

### Pagina 2 — ORIGINALE / PP. 1–2  /  STATO, INGRESSI E USCITE

Come si costruiscono le matrici
Scrivi le variabili sempre nello stesso ordine. Ogni riga raccoglie i coefficienti di una delle
equazioni appena trovate. Gli ingressi sono le due forze.
(
ż1
ż2
ż3
ż4)
=
(
0
−K1+K2
M1
0
K2
M2
1
−B
M1
0
0
0
K2
M1
0
−K2
M2
0
0
1
0)
⏟
A
(
z1
z2
z3
z4)
+
(
0
1
M1
0
0
0
0
0
1
M2)
⏟
Bu
(F1
F2
).
Le correzioni in rosso fissano K2
M1 nella seconda riga e i coefficienti 1
M1, 1
M2 davanti alle forze.
Qui Bu indica la matrice degli ingressi, per distinguerla dal coefficiente di smorzamento B.
Che cosa vediamo da fuori?
Se misuriamo le posizioni, le uscite sono y1 = z1 e y2 = z3. Serve una matrice che prenda la
prima e la terza componente del vettore di stato.
(y1
y2
) = (1
0
0
0
0
1
0
0)
⏟
C
(
z1
z2
z3
z4)
.
Una riga con un solo 1 seleziona la componente nella posizione corrispondente. Se invece vuoi
misurare l’allungamento x2 −x1, basta la riga (−1 0 1 0).
La forma generale usata nella slide
Un modello lineare tempo-invariante senza legame diretto ingresso-uscita è descritto dalla
terna Σ = {A, B, C}. Ora x indica il vettore di stato e B la matrice degli ingressi.
ẋ = Ax+ Bu
equazione di stato
y= Cx
uscita
Matrice
Dimensioni
Significato
A
N× N
Stato. Qui 4 × 4.
B
N× R
Ingressi. Qui 4 × 2.
C
P× N
Uscite. Qui 2 × 4.
N è l’ordine, R il numero di ingressi e P il numero di uscite. Le matrici sono reali. Con un
legame diretto si aggiunge Du all’uscita, come nel circuito RC della pagina 4.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 32, 45 e 49–50. Il simbolo R qui conta gli ingressi. Nei
circuiti indica una resistenza.
Modelli e variabili di stato
### Pagina 3 — ORIGINALE / PP. 2–3  /  MODELLI IU E VS

Due modi di descrivere lo stesso sistema
Modello ingresso-uscita, o IU
Si elimina lo stato e si lega l’uscita con le sue derivate agli ingressi e alle loro derivate.
Nell’ipotesi a parametri concentrati si usa un numero finito di variabili di stato e il tempo è
l’unica variabile indipendente. Per un SISO basta un’equazione differenziale
ℎ(y(t), ẏ(t), …, y(N)(t), u(t), u̇(t), …, u(M)(t)) = 0.
N è l’ordine massimo di derivazione dell’uscita nel modello IU. M è l’ordine massimo di
derivazione dell’ingresso. La notazione y(N) indica una derivata, non una potenza.
Come leggere l’esempio della lezione
In 2ẏ(t)y(t) + 2
√
tu(t)ü(t) = 0 la derivata più alta di y è la prima e quella di u è la seconda.
Quindi N= 1 e M= 2. Il prodotto yẏ rende l’equazione non lineare. La radice di t introduce
una dipendenza esplicita dal tempo.
Per il MIMO della slide si scrive una relazione per ogni uscita i= 1, …, P. Omettendo gli
argomenti temporali, la prima e l’ultima sono
ℎ1(y1, …, y(N1)
1
, u1, …, u
(M1,1)
1
, …, uR, …, u
(M1,R)
R
) = 0
ℎP(yP, …, y(NP)
P
, u1, …, u
(MP,1)
1
, …, uR, …, u
(MP,R)
R
) = 0.
Mi,j dice fino a quale derivata dell’ingresso j si arriva nell’equazione relativa all’uscita i.
Modello in variabili di stato, o VS
Si conservano le variabili interne. Per il SISO si hanno N equazioni del primo ordine e una
trasformazione di uscita.
ẋi(t) = fi(x1(t), …, xN(t), u(t), t),
i= 1, …, N
y(t) = g(x1(t), …, xN(t), u(t), t).
In forma vettoriale ẋ = f(x, u, t) e y= g(x, u, t). Nel MIMO anche gli ingressi e le uscite
diventano vettori
ẋ = f(x, u, t),
y= g(x, u, t).
Se il tempo compare esplicitamente nella legge e ne modifica i coefficienti, il modello è tempo-
variante. Scrivere semplicemente x(t) o u(t) esprime l’evoluzione delle variabili.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 30–32, incluso l’esempio 2.9 per il termine uü. Per i
parametri concentrati, p. 51.
Modelli e variabili di stato
### Pagina 4 — ORIGINALE / P. 4  /  DAL MODELLO VS AL MODELLO IU

Circuito RC con la corrente in uscita
L’ingresso è u(t) = v(t), l’uscita è y(t) = i(t) e lo
stato è x(t) = VC(t). Il condensatore è l’unico
elemento che accumula energia. Per questo circuito
basta una variabile di stato.
1. Scrivi le tre leggi
v(t) = VR(t) + VC(t),
VR(t) = Ri(t),
V̇C(t) = 1
Ci(t).
Dalla maglia ricavi VR= v−VC. Sostituisci la legge del resistore, Ri= v−VC, poi dividi per R.
Rimane i= v
R−VC
R. Usando x= VC ottieni ẋ = i
C.
2. Riordina in funzione dello stato e dell’ingresso
ẋ = −1
RCx+
1
RCu= Ax+ Bu
y= −1
Rx+ 1
Ru
= Cuscx+ Du.
La matrice di uscita qui è lo scalare Cusc = −1
R, distinto dalla capacità C. Il termine D= 1
R è
diverso da zero. Una variazione brusca della tensione del generatore può cambiare subito la
corrente, anche se la tensione del condensatore resta continua.
3. Elimina lo stato
Dalla seconda riga Ry= −x+ u, quindi x= u−Ry. Deriva entrambi i membri con R costante.
Dalla legge del condensatore sai già che ẋ = y
C. Pertanto
ẋ = u̇ −Rẏ = y
C
⟹
y= Cu̇ −RCẏ.
y(t) −Cu̇(t) + RCẏ(t) = 0.
Perché ora compare la derivata dell’ingresso?
Nel file 01 l’uscita era VC e il modello era RCV̇C+ VC= u. Adesso osservi la corrente i= CV̇C.
Per eliminare la tensione del condensatore hai derivato anche u. Con ingresso costante per t>
0 ritrovi i̇ = −
i
RC.
Giua e Seatzu · Analisi dei sistemi dinamici, 2ª ed. · PDF pp. 35–36, es. 2.12, equazioni 2.7–2.13. Il disegno indica anche
la tensione ai morsetti, mentre il riquadro rosso sceglie la corrente come uscita.
Modelli e variabili di stato

> *[Figura/schema originale presente a pagina 4 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/02 - 06-10-2026 - Modelli e variabili di stato.pdf`]*

### Pagina 5 — ORIGINALE / P. 5  /  EQUAZIONI DI KIRCHHOFF

Esercizio con due induttori
L’ingresso u alimenta la serie R1, L1. Al nodo la corrente i1 si divide fra il ramo R2, L2 e il
resistore R3. L’uscita y è la tensione ai capi di R3. Ricorda le due leggi degli elementi con
memoria, iC= Cv̇C e vL= Li̇L. Qui scegli x1 = i1 e x2 = i2.
1. Un nodo e due maglie
i1 = i2 + i3
R1i1 + L1i̇1 + R2i2 + L2i̇2 −u= 0
R3i3 = R2i2 + L2i̇2.
Sostituisci i3 = x1 −x2. Le ultime due righe diventano
R1x1 + L1ẋ1 + R2x2 + L2ẋ2 −u= 0
R3x1 −R3x2 = R2x2 + L2ẋ2.
2. Isola le derivate e sostituisci
ẋ1 = −R1
L1
x1 −R2
L1
x2 −L2
L1
ẋ2 + 1
L1
u
ẋ2 = R3
L2
x1 −R2 + R3
L2
x2.
Elimina ẋ2 dalla prima riga. Il segno meno davanti a L2
L1 cambia entrambi i segni della parentesi.
ẋ1 = −R1
L1
x1 −R2
L1
x2 −R3
L1
x1 + R2 + R3
L1
x2 + u
L1
= −R1 + R3
L1
x1 + R3
L1
x2 + u
L1
.
Controllo indipendente
Percorri la maglia esterna. Ottieni u= R1x1 + L1ẋ1 + R3(x1 −x2). Isolando la derivata ritrovi
lo stesso risultato. Questo spiega perché R2 sparisce dalla prima riga.
Modelli e variabili di stato

> *[Figura/schema originale presente a pagina 5 (1 immagine/i) — consultare `../archive/raw_sources/dispense_arena/02 - 06-10-2026 - Modelli e variabili di stato.pdf`]*

### Pagina 6 — ORIGINALE / PP. 5–6  /  FORMA MATRICIALE E TEMPO DISCRETO

Dalla rete elettrica alla previsione
3. Completa il modello della rete
(ẋ1
ẋ2
) =
(
−R1+R3
L1
R3
L2
R3
L1
−R2+R3
L2
)
(x1
x2
) + (
1
L1
0 )u.
Poiché y= R3i3 e i3 = i1 −i2 = x1 −x2, la trasformazione di uscita è
y= R3(x1 −x2) = (R3 −R3)(x1
x2
).
A ingresso nullo e per resistenze positive, l’energia E= L1x2
1+L2x2
2
2
 può solo diminuire.
Sostituendo le due derivate ottieni Ė = −R1x2
1 −R2x2
2 −R3(x1 −x2)2. È un altro controllo dei
segni.
Esempio 5. Quanti studenti si diplomeranno?
Il foglio passa a un sistema a tempo discreto. Adesso t conta gli anni. Per prevedere diplomati
o laureati si possono usare modelli lineari. Nel caso della scuola media x1(t), x2(t), x3(t) sono i
frequentanti delle tre classi nell’anno t.
Si assume che nessuno abbandoni gli studi e che non arrivino allievi da altre scuole
direttamente in seconda o in terza. La frazione γi di ripetenti resta costante negli anni, ma può
essere diversa per ogni classe. Gli iscritti u(t) alla fine dell’anno t entreranno in prima nell’anno
t+ 1.
x1(t+ 1) = γ1x1(t) + u(t)
x2(t+ 1) = (1 −γ1)x1(t) + γ2x2(t)
x3(t+ 1) = (1 −γ2)x2(t) + γ3x3(t)
y(t) = (1 −γ3)x3(t).
Nella seconda riga, per esempio, la nuova seconda è composta da chi ha superato la prima e da
chi ripete la seconda. Il numero dei diplomati è quello di chi supera la terza.
Un anno di prova
Parti da x= (100, 90, 80)T, con il 10% di ripetenti in ogni classe e 95 nuovi iscritti. Si
diplomano 72 studenti. L’anno successivo le tre classi contano 105, 99 e 89 studenti. Il totale
torna perché 270 + 95 −72 = 293.
Modelli e variabili di stato
### Pagina 7 — ORIGINALE / P. 6  /  MODELLO DELLA SCUOLA MEDIA

Prevedere il futuro e ricostruire il passato
La terna (A, b, cT) descrive un sistema lineare, proprio, del terzo ordine, con un ingresso e
un’uscita. Il nuovo iscritto modifica lo stato dell’anno successivo. Non entra direttamente nel
numero dei diplomati dell’anno in corso.
A=
(
γ1
1 −γ1
0
0
γ2
1 −γ2
0
0
γ3)
,
b=
(
1
0
0)
,
cT= (0 0 1 −γ3).
Previsione ricorsiva
Conosci la popolazione iniziale x(0) = (x1(0), x2(0), x3(0))T. Supponi di aver stimato
û(0), û(1), û(2), …, eventualmente con un altro modello applicato alle scuole elementari. Il
cappello distingue le previsioni dai dati noti.
x̂(0) = x(0),
x̂(t+ 1) = Ax̂(t) + bû(t),
ŷ(t) = cTx̂(t).
Per t= 0, 1, 2, … calcola i diplomati e poi lo stato dell’anno successivo. Riutilizzando ogni volta
lo stato appena calcolato ricavi ŷ(0), ŷ(1), ŷ(2), ….
Problema 1. Conosci lo stato di oggi e gli iscritti passati
Puoi ricavare y(−1), y(−2), … se puoi risalire univocamente allo stato precedente. Questa
proprietà si chiama reversibilità. Per un ingresso noto
x(t) = A−1(x(t+ 1) −bu(t)).
La pagina originale considera il modello reversibile. La precisazione matematica è che det A=
γ1γ2γ3 deve essere diverso da zero. Se una frazione è esattamente nulla, la matrice triangolare
è singolare e la formula inversa non si può usare.
Problema 2. Conosci solo gli iscritti e i diplomati
Vuoi ricostruire quanti studenti frequentavano ciascuna classe negli stessi anni. Occorre la
completa osservabilità. Come primo passo, se γ3 ≠1, ricavi la terza classe da x3(t) =
y(t)
1−γ3.
Due anni consecutivi di dati sulla terza permettono poi di isolare x2(t), purché γ2 ≠1. Allo
stesso modo risali alla prima se γ1 ≠1.
La differenza da ricordare
Nella reversibilità parti dallo stato e vai indietro. Nell’osservabilità lo stato è nascosto e lo
ricostruisci da ingressi e uscite. Con promozione di tutti gli studenti, ad esempio, il passato non
è invertibile, ma tre uscite successive rivelano le tre classi iniziali.
Il testo dell’esempio è quello visibile nella scansione a p. 6. Le aree coperte sono conservate in appendice. Per il
concetto di osservabilità si veda Giua e Seatzu, PDF pp. 417–418.
Modelli e variabili di stato

> *[Le rimanenti 6 pagine del PDF originale (8–13) sono scansioni originali manoscritte/slide conservate in `../archive/raw_sources/dispense_arena/02 - 06-10-2026 - Modelli e variabili di stato.pdf`.]*


---
