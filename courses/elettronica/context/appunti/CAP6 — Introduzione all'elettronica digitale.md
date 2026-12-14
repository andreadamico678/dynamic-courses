# 6. Introduzione all'elettronica digitale

Nell'elettronica digitale i transistor MOSFET che abbiamo visto vengono utilizzati come switch che assumono valori alto ($1$) o basso ($0$).

---

## Concetti base

Nei sistemi digitali le informazioni sono rappresentate da variabili logiche che possono assumere due valori: **alto** (valore logico $1$) o **basso** (valore logico $0$).

In questi sistemi i segnali vengono trattati come sequenze logiche di $0$ e $1$, ovvero segnali digitali che possono assumere il valore alto o basso in funzione di una soglia fissata.

Il valore cui si fa riferimento è l'ampiezza di un segnale, che potrebbe essere una tensione o una corrente:
- Nel caso dei segnali analogici, l'ampiezza varia in continuazione in un range di valori.
- Nei segnali digitali, può assumere solo due valori: $1$ e $0$.

Solitamente si fa riferimento ad un segnale di tensione: si fissa una soglia di riferimento e al di sopra si hanno valori alti, al di sotto sono bassi.

In alternativa si fa riferimento all'ampiezza del segnale di corrente: esistono circuiti che lavorano in funzione dell'assenza (valore logico $0$) o della presenza (valore logico $1$) di un dato valore di corrente.

### Grafici: Segnale analogico vs Segnale digitale (Conversione)

1. **Segnale analogico (corrente o tensione):**
   - **Assi:** Asse verticale $v(t)$ or $i(t)$ (ampiezza continua); asse orizzontale $t$ (tempo).
   - **Curva:** Funzione continua nel tempo che varia liberamente in ampiezza senza livelli discreti.
2. **Freccia di Conversione:** $\text{Segnale analogico} \xrightarrow{\text{Conversione}} \text{Segnale digitale}$.
3. **Segnale digitale:**
   - **Assi:** Asse verticale `Amplitude` (ampiezza discreta con due livelli: `Low level` = $0$, `High level` = $1$); asse orizzontale $t$ (tempo).
   - **Curva:** Onda rettangolare a gradini netti che commuta istantaneamente tra `Low level` ($0$) e `High level` ($1$).

La conversione da analogico a digitale segue comunque delle convenzioni e precise, con una logica prestabilita.

Possiamo suddividere i circuiti digitali in due macro classi:

- **Circuiti combinatori:** l'output si ricava in funzione dei soli ingressi (tanti ingressi, tante uscite le quali sono funzioni degli ingressi, dei quali anche cambiando un bit, l'uscita associata cambia istantaneamente; difatti si dice che le uscite sono immediate). **L'uscita è funzione esclusivamente dell'ingresso.**
- **Circuiti sequenziali:** sono praticamente circuiti combinatori a cui vengono collegati in retroazione degli elementi di memoria, che salvano lo stato del sistema. Quindi **l'uscita dipende sia dall'ingresso che dallo stato**; questo significa che a parità di ingresso si potrebbero avere delle uscite differenti a seconda dello stato.

### Schemi a blocchi: Circuiti combinatori vs Circuiti sequenziali

1. **Circuito combinatorio:**
   ```text
   inputs X  ---> [ combinational circuit ] ---> outputs F(X)
   ```
   - Blocco centrale `combinational circuit` con $N$ ingressi `inputs X` a sinistra e $M$ uscite `outputs F(X)` a destra. Nessun percorso di retroazione.

2. **Circuito sequenziale:**
   ```text
   inputs X  ---> [ combinational circuit ] ---> outputs Z = F(X, Y)
                    ^                   |
                    | states Y          v
                    +--- [ memory elements ] <--- (retroazione dalle uscite/stato interno)
   ```
   - Blocco `combinational circuit` riceve `inputs X` e `states Y`, produce `outputs Z = F(X, Y)` e pilota in retroazione il blocco `memory elements`, la cui uscita fornisce `states Y` in ingresso al circuito combinatorio.

---

## Funzioni logiche

Le funzioni logiche fanno riferimento ai circuiti combinatori: dato un ingresso si ottiene l'uscita, non si ha alcuno stato.

Per le funzioni logiche spesso vengono create delle **tabelle di verità** in cui vengono riportati tutte le possibili combinazioni di ingressi e le corrispettive uscite.

Le funzioni logiche sono rappresentate nei circuiti dalle **porte logiche**, che ne implementano la logica.

Possiamo identificare tre funzioni logiche elementari:

### 1. NOT (Inverter)
Funzione logica che **inverte l'ingresso**, la porta logica viene detta anche **Inverter** (o semplicemente **porta not**); se viene posto in ingresso $0$ la porta restituirà $1$ altrimenti e viceversa.

- **Significato rappresentazione:** Triangolo = buffer; Pallino (bolla) = negazione.
- **Simbolo circuitale (Inverter symbol):**
  ```text
  A o---|>o---o A_bar
  ```
  Ingresso `A` collegato al lato piatto di un triangolo (buffer) con un pallino di negazione all'apice destro collegato all'uscita $\bar{A}$.

- **Tabella di verità (NOT truth table):**

| $A$ | $\bar{A}$ |
| :---: | :---: |
| $0$ | $1$ |
| $1$ | $0$ |

### 2. AND
Funzione che restituisce il valore "True" (alto) solo **se entrambi gli ingressi sono congiuntamente alti** (quindi tornerà $1$ solo se tutti i suoi ingressi saranno pari ad $1$).

Condivide molte somiglianze con il prodotto algebrico, per questo motivo **viene anche detto prodotto logico**, infatti moltiplicando per $0$ un qualsiasi valore "$a$" (sia esso $0$ o $1$), si ottiene sempre $0$, esattamente come in matematica.

In alternativa, un'altra analogia per questa operazione è quella della congiunzione "e": può essere vista come una congiunzione "e" che unisce due frasi, la frase totale risultante risulterà vera se e solo se le frasi che la compongono risulteranno congiuntamente vere.

Si indica con: $C = A \bullet B$, $C = AB$, $C = A \land B$.

- **Simbolo circuitale (Symbol of a two-input AND gate):**
  ```text
  A o---|   \
        |    )o--- C = AB
  B o---|   /
  ```
  Due ingressi `A` e `B` sul lato sinistro piatto di una porta a forma di D, uscita unica a destra `C = AB`.

- **Tabella di verità (AND truth table):**

| $A$ | $B$ | $C = AB$ |
| :---: | :---: | :---: |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $0$ |
| $1$ | $0$ | $0$ |
| $1$ | $1$ | $1$ |

### 3. OR
Funzione che restituisce il valore true se **almeno uno dei due ingressi è alto**. Viene associata alla **somma logica**: in output restituisce $1$ se si ha un valore in input alto ($1$) e l'altro basso ($0$) mentre restituisce $0$ se entrambi gli ingressi sono congiuntamente bassi ($0$). Essa può essere paragonata alla congiunzione "o": la frase risultante sarà vera se almeno una delle due che la formano è vera.

- **Simbolo circuitale (Symbol of a two-input OR gate):**
  ```text
  A o---\   \
         )   )o--- C = A + B
  B o---/   /
  ```
  Due ingressi `A` e `B` sul lato sinistro concavo, corpo curvo convergente a punta a destra verso l'uscita `C = A + B`.

- **Tabella di verità (OR truth table):**

| $A$ | $B$ | $C = A + B$ |
| :---: | :---: | :---: |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $1$ |

---

## Funzioni logiche derivate (combinate)

Esistono delle funzioni logiche che nascono dalla combinazione di queste funzioni elementari; ne elencheremo tre che utilizzeremo spesso:

### 1. NAND
Questa porta nasce dalla cascata di una porta AND e di una NOT.

- **Equivalenza circuitale:**
  ```text
  A o---|   \        | \
        |    )o--AB--|  >o---o AB_bar      <==>      A o---|   \
  B o---|   /        | /                                   |    )o---o C = AB_bar
                                                     B o---|   /
  ```
  (Porta AND con ingressi `A`, `B` seguita da inverter NOT con uscita $\overline{AB}$, equivalente al simbolo compatto NAND: porta AND con pallino di negazione in uscita).

- **Tabella di verità (NAND truth table):** La tabella della verità di NAND è quella di AND ma negata (basta prendere quella della AND ed invertirla).

| $A$ | $B$ | $C = \overline{AB}$ |
| :---: | :---: | :---: |
| $0$ | $0$ | $1$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $0$ |

> *Nota:* Da un punto di vista circuitale con i transistor le creeremo senza accorgercene.

Utilizzando transistor MOS a tecnologia CMOS viene molto facile realizzare una NAND, anche se dal punto di vista logico la cella elementare è una AND, dal punto di vista realizzativo è più immediato realizzare una NAND. Paradossalmente, per realizzare una porta AND con tecnologia CMOS si deve costruire prima una porta NAND e poi negarla, collegando in cascata ad essa una porta NOT.

### 2. NOR
Nasce dalla combinazione in cascata di una porta OR ed una porta NOT, in altre parole: è una OR negata.

- **Simbolo circuitale (Symbol of a two-input NOR gate):**
  ```text
  A o---\   \
         )   )o---o C = (A + B)_bar
  B o---/   /
  ```
  Porta OR con ingressi `A`, `B` e pallino di negazione sull'uscita $C = \overline{A+B}$.

- **Tabella di verità (NOR truth table):**

| $A$ | $B$ | $C = \overline{A+B}$ |
| :---: | :---: | :---: |
| $0$ | $0$ | $1$ |
| $0$ | $1$ | $0$ |
| $1$ | $0$ | $0$ |
| $1$ | $1$ | $0$ |

### 3. XOR (OR esclusivo)
Funzione con due ingressi che restituisce:
- $1$ se gli ingressi sono diversi;
- $0$ se gli ingressi sono uguali.

Consideriamo l'anomalia di esclusione della OR: l'uscita della porta OR è true ($1$) se:
- $A$ è alto e $B$ è basso ($A + B = 1 + 0 = 1$)
- $A$ è basso e $B$ è alto ($A + B = 0 + 1 = 1$)
- Sia $A$ che $B$ sono alti ($A + B = 1 + 1 = 1$)

senza mai fare distinzione tra il caso in cui solo un'uscita è alta e quello in cui entrambe sono alte congiuntamente.

Per evitare questa anomalia la porta XOR definisce che l'uscita sia true solo se uno dei due ingressi è alto, così facendo avremo un valore alto se vi è almeno un ingresso alto ed un'uscita bassa se entrambi gli ingressi sono alti.

- **Simbolo circuitale (Symbol of a two-input XOR gate):**
  ```text
  A o---\ \   \
         ) )   )o--- C = A (+) B
  B o---/ /   /
  ```
  Porta OR con doppio arco curvo sul lato degli ingressi `A`, `B` e uscita $C = A \oplus B$.

- **Tabella di verità (XOR truth table):**

| $A$ | $B$ | $C = A \oplus B$ |
| :---: | :---: | :---: |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $0$ |

Quello che fa la porta XOR è praticamente la distinzione Latina tra *aut* e *vel*. La "x" sta per *ex* di *exclusive*, infatti viene anche detto "OR esclusivo".

---

## L'algebra booleana

Per gestire in maniera efficace l'analisi e il disegno dei sistemi logici necessitiamo di una formulazione matematica per una rappresentazione matematica per le reti di porte logiche e a tale necessità viene in nostro soccorso **l'algebra booleana** che ci aiuta nella manipolazione dell'espressioni logiche binarie, ma anche nel trovare espressioni logiche semplificate.

Una funzione logica è rappresentata da una variabile $Z$ ed è funzione delle variabili logiche di ingresso: $Z = f(X, Y)$ (non dipende quindi dallo stato, infatti le funzioni logiche sono realizzate con circuiti combinatori elementari).

La tabella di verità riporta l'uscita $Z$ per tutte le possibili combinazioni delle variabili di ingresso $X$ e $Y$.

Esistono alcune leggi dell'algebra booleana, alcune simili a quelle matematiche, che chiarificano alcuni aspetti di questa logica.

### Legge associativa
La legge associativa dichiara che **le operazioni di OR e AND possono essere eseguite in ordini differenti**:

1. **OR associativa:**
   $$(x + y) + z = x + (y + z)$$
   - **Equivalenza circuitale:** Due porte OR in cascata:
     - Sinistra: `x` e `y` entrano nella prima OR, la cui uscita entra con `z` nella seconda OR.
     - Destra: `y` e `z` entrano nella prima OR, la cui uscita entra con `x` nella seconda OR.

2. **AND associativa:**
   $$(x \cdot y) \cdot z = x \cdot (y \cdot z)$$
   - **Equivalenza circuitale:** Due porte AND in cascata:
     - Sinistra: `x` e `y` entrano nella prima AND, la cui uscita entra con `z` nella seconda AND.
     - Destra: `y` e `z` entrano nella prima AND, la cui uscita entra con `x` nella seconda AND.

### Legge distributiva
Tale legge **accomuna il prodotto logico e la somma logica**, infatti vale sia per il prodotto logico rispetto alla somma logica che per il viceversa:

1. **Prodotto rispetto alla somma:**
   $$x \cdot (y + z) = (x \cdot y) + (x \cdot z)$$
   - **Equivalenza circuitale:**
     - Sinistra: `y` e `z` in ingresso a una porta OR; l'uscita entra con `x` in una porta AND.
     - Destra: `x` e `y` in ingresso a una AND; `x` e `z` in ingresso a una seconda AND; le uscite delle due AND entrano in una porta OR.

2. **Somma rispetto al prodotto:**
   $$x + (y \cdot z) = (x + y) \cdot (x + z)$$
   - **Equivalenza circuitale:**
     - Sinistra: `y` e `z` in ingresso a una porta AND; l'uscita entra con `x` in una porta OR.
     - Destra: `x` e `y` in ingresso a una OR; `x` e `z` in ingresso a una seconda OR; le uscite delle due OR entrano in una porta AND.
   - *Nota:* Quest'ultimo caso non è convenzionale.

### Operazione di identità ed elemento nullo
Come in matematica, anche per le operazioni logiche è possibile definire l'operazione di identità, secondo il quale, messo in input un determinato valore, si troverà in output il medesimo valore, a patto che esso venga elaborato con un secondo input detto elemento unitario.

**Per l'OR l'elemento unitario è lo $0$ mentre per la AND è l'$1$**, basti pensare l'OR come somma logica e la AND come prodotto logico:
- $x + 0 = x$ (Porta OR con ingresso $x$ e secondo ingresso collegato a massa/`0`; uscita $x$).
- $x \cdot 1 = x$ (Porta AND con ingresso $x$ e secondo ingresso collegato a `1`/$V_{DD}$; uscita $x$).

È possibile anche definire l'elemento nullo, secondo il quale una volta messo in input quest'ultimo la porta restituirà in output esso stesso.
**Per l'OR l'elemento nullo è lo $1$ mentre per la AND è l'$0$**:
- Facendo l'OR tra un qualsiasi valore $X$ e $1$ il risultato in uscita sarà sempre $1$ a prescindere dal valore di $X$:
  $$x + 1 = 1$$
  (Porta OR con ingresso $x$ e secondo ingresso collegato a `1`; uscita `1`).
- Per la AND il valore nullo è lo $0$, infatti eseguendo l'AND tra un valore "$X$" e $0$, in uscita si avrà sempre $0$:
  $$x \cdot 0 = 0$$
  (Porta AND con ingresso $x$ e secondo ingresso collegato a massa/`0`; uscita `0`).

### Elemento complementare
L'elemento complementare in una funzione logica è praticamente l'elemento $X$ che viene negato: $\bar{X}$. Le operazioni eseguite tra un elemento ed il suo negato restituiscono sempre l'elemento d'identità per la data operazione logica:
$$\text{AND}: X * \bar{X} = 1 \qquad \text{OR}: X + \bar{X} = 0$$
*(Nota: nel testo originale delle dispense è riportato esattamente $X * \bar{X} = 1$ e $X + \bar{X} = 0$, sebbene nell'algebra booleana standard $X \cdot \bar{X} = 0$ e $X + \bar{X} = 1$).*

### Idempotenza
L'idempotenza afferma sostanzialmente che eseguire un'operazione logica AND o OR tra un valore e sé stesso torna in uscita il valore stesso:
$$\text{AND}: X * X = X \qquad \text{OR}: X + X = X$$

### Teoremi di De Morgan
Due teoremi che si contraddistinguono nella logica booleana e che non trovano un corrispondente matematico sono i teoremi di De Morgan che sostanzialmente affermano che:

1. **Somma negata (NOR) = prodotto (AND) degli ingressi negati:**
   Eseguire un'operazione NOR (una OR negata) equivale a eseguire un'operazione AND tra i due valori negati:
   $$\overline{x + y} = \bar{x} \cdot \bar{y}$$
   - **Equivalenza circuitale:** Porta NOR con ingressi `x`, `y` $\equiv$ Porta AND con pallini di negazione su entrambi gli ingressi `x`, `y`.

2. **Prodotto negato (NAND) = somma (OR) degli ingressi negati:**
   Eseguire un'operazione NAND (una AND negata) equivale a eseguire un'operazione OR tra i due valori negati:
   $$\overline{x \cdot y} = \bar{x} + \bar{y}$$
   - **Equivalenza circuitale:** Porta NAND con ingressi `x`, `y` $\equiv$ Porta OR con pallini di negazione su entrambi gli ingressi `x`, `y`.

Dal punto di vista circuitale questi teoremi tornano utili poiché rendono possibile la realizzazione di una determinata logica adoperando delle porte differenti.

### Porte universali (NAND e NOR)
È possibile realizzare qualsiasi porta logica a partire da sole porte NAND e NOR; questo è vantaggioso dato che la NAND è facilmente realizzabile con dei transistor MOS con logica CMOS.

#### Realizzazione con sole porte NOR:
- **NOT gate:** Porta NOR con i due ingressi cortocircuitati insieme ad $A$: $\overline{A+A} = \bar{A}$.
- **OR gate:** Porta NOR con ingressi $A, B$ (uscita $\overline{A+B}$) seguita da una seconda NOR usata come NOT (ingressi cortocircuitati) $\to$ uscita $A + B$.
- **AND gate:** Due NOR usate come NOT sugli ingressi $A$ e $B$ (uscite $\bar{A}$ e $\bar{B}$) che entrano in una terza NOR $\to$ uscita $\overline{\bar{A} + \bar{B}} = AB$.

#### Realizzazione con sole porte NAND:
- **NOT gate:** Porta NAND con i due ingressi cortocircuitati insieme ad $A$: $\overline{AA} = \bar{A}$.
- **AND gate:** Porta NAND con ingressi $A, B$ (uscita $\overline{AB}$) seguita da una seconda NAND usata come NOT (ingressi cortocircuitati) $\to$ uscita $AB$.
- **OR gate:** Due NAND usate come NOT sugli ingressi $A$ e $B$ (uscite $\bar{A}$ e $\bar{B}$) che entrano in una terza NAND $\to$ uscita $\overline{\bar{A}\bar{B}} = A + B$.

---

## L'inverter (porta NOT)

Le porte logiche lavorano tutte con una tensione ai capi ed una corrente che le attraversa; queste sono grandezze analogiche che vengono opportunamente interpretate per trarne delle informazioni digitali, utili per il circuito che realizza fisicamente le porte.

Quindi per descrivere ogni porta logica faremo riferimento alle grandezze analogiche che le descrivono, come la tensione.

L'inverter è alimentata da:
- una tensione positiva ($V_+$ - alimentazione) e
- da una tensione negativa ($V_-$ - massa, che sostiene la relativa differenza di potenziale).

Chiaramente la tensione di uscita e quella in ingresso si muovono solo all'interno del range $[V_-, V_+]$.

- **Schema circuitale di principio dell'Inverter:**
  ```text
         +---(+)---[ V+ ]---+
         |                  |
  [ Circuito ]              v (alimentazione)
         |                [NOT]---o v_o
         |         v_i o--|   |
         +---(-)---[ V- ]---+
  ```
  Un generatore/circuito esterno applica $V_+$ al terminale di alimentazione superiore dell'inverter e $V_-$ al terminale inferiore. Ingresso $v_i$, uscita $v_o$.

L'inverter, nonché porta logica NOT, è descritta dalla **caratteristica trasferimento di tensione (VTC - Transcaratteristica)**, ovvero dalla relazione che lega la tensione di uscita $v_o$ ($v_{\text{out}}$) con quella in ingresso $v_i$.

### Grafico: Caratteristica trasferimento di tensione di un Inverter ideale
- **Assi:**
  - Asse orizzontale: $v_I$ (tensione di ingresso) con tacche $V_-$, $V_{\text{REF}}$, $V_+$.
  - Asse verticale: $v_O$ (tensione di uscita) con tacche $V_-$, $V_L$ (Low Voltage), $V_H$ (High Voltage), $V_+$.
- **Curva:** Funzione a gradino ideale:
  - Per $V_- \le v_I < V_{\text{REF}}$: $v_O = V_H$ (livello alto, valore logico $1$).
  - A $v_I = V_{\text{REF}}$: transizione verticale istantanea da $V_H$ a $V_L$.
  - Per $V_{\text{REF}} < v_I \le V_+$: $v_O = V_L$ (livello basso, valore logico $0$).

Il comportamento ideale di un inverter prevede una **tensione in uscita alta ($V_H$) se la tensione in ingresso è bassa ($V_-$)** e viceversa una **tensione in uscita bassa ($V_L$) se la tensione di ingresso è alta ($V_+$)**.

I valori logici "basso" ($0$) o "alto" ($1$) vengono interpretati in funzione di una **tensione di soglia (tensione discriminante)** $V_{\text{REF}}$: le tensioni minori della soglia saranno valutate con il valore logico basso $0$, quelle maggiori saranno valutate con il valore logico alto $1$.

- Quando $v_{\text{out}}$ è alta la tensione assumerà un valore (analogico): $V_H > V_{\text{REF}}$.
- Quando è bassa assumerà un valore: $V_L < V_{\text{REF}}$.

> **NOTA:**
> - $V_H$ non per forza uguale a $V_+$, ma di sicuro maggiore di $V_{\text{REF}}$.
> - $V_L$ non per forza uguale a $V_-$, ma di sicuro non maggiore di $V_{\text{REF}}$ (affinché venga riconosciuto il valore basso, la tensione in uscita sia al di sotto della soglia $V_{\text{REF}}$).
> Se non vengono rispettate le condizioni è impossibile interpretare il valore logico.

---

## Realizzazione circuitale di un Inverter

L'inverter potrebbe essere realizzato collegando uno dei suoi capi a massa e l'altro ad una certa tensione positiva $V_+$ (supponendo quindi che $V_- = 0\text{ V}$).

Nello specifico inserendo un **resistore nella parte superiore** (tra la tensione $V_+$ e il nodo d'uscita $v_{\text{out}}$) ed un **interruttore controllato dall'ingresso $v_{\text{in}}$ nella parte inferiore** (tra il nodo d'uscita $v_{\text{out}}$ e massa), come rappresentato (**Logica RTL — Resistor Transistor Logic**):

- **Schema equivalente con interruttore:**
  ```text
       V+
       |
       R
       |
       +---o v_o
       |
       o  (interruttore controllato da v_i)
      /
       o
       |
      GND
  ```

### Analisi dei due stati con interruttore ideale:

1. **Ingresso basso ($v_{\text{in}} = V_L < V_{\text{REF}}$) — Interruttore aperto:**
   - Con l'interruttore aperto non circola corrente e quindi l'uscita sarà pari a $v_{\text{out}} = V_+$.
   - Quindi abbiamo ottenuto un'uscita alta ($v_{\text{out}} = V_+$) in funzione di un ingresso basso ($v_{\text{in}} = V_L < V_{\text{REF}}$), proprio come funziona la logica NOT.
   - *(Nota: nel riquadro della dispensa è scritto `v_in = 1, v_out = 0` per errore tipografico/inversione di etichetta rispetto al testo che correttamente afferma ingresso basso $\to$ uscita alta).*

2. **Ingresso alto ($v_{\text{in}} = V_H > V_{\text{REF}}$) — Interruttore chiuso:**
   - Quando la tensione aumenta ($v_{\text{in}} = V_H > V_{\text{REF}}$), l'interruttore viene chiuso, allora scorre corrente e la tensione si riporta a zero per il corto circuito che collega il resistore direttamente a massa.
   - La tensione d'uscita diminuirà (nel caso reale con resistenza finita $R_{\text{ON}}$ varrà un partitore, mentre con interruttore ideale è $0\text{ V}$; la dispensa indica $v_{\text{out}} = V_+/R$ intendendo la corrente o la caduta, ma concettualmente l'uscita diventa bassa).

### Realizzazione con MOSFET

Dato che in digitale possiamo usare il MOSFET come interruttore, utilizzeremo quest'ultimo per realizzare l'inverter:
- Quando la tensione in ingresso è **bassa**, il transistor si comporta come un **circuito aperto**.
- Quando la tensione in ingresso è **alta**, assume il valore di una piccola resistenza $R_{\text{ON}}$ e l'uscita sarà data dal partitore tra $R_{\text{ON}}$ ed $R$ (resistenza del circuito).

- **Con la tensione alta in ingresso** il MOSFET va in **regione di triodo** ($v_{GS} > V_{TN}$) e si comporta come una resistenza $R_{\text{ON}}$.
  Chiaramente $R_{\text{ON}}$ deve essere minore della resistenza $R$ nel circuito: $R_{\text{ON}} < R$ affinché venga mantenuto il funzionamento e non si finisca al di sopra della tensione $V_{\text{REF}}$ (mantenendo l'uscita al di sotto di $V_{\text{REF}}$).
  ```text
  TRIODO:
       V+                   V+
       |                    |
       R                    R
       |                    |
       +---o v_o            +---o v_o
       | i_D                |
  v_i--| MS            v_i--R_ON
       |                    |
      GND                  GND
  ```

- **Quando invece la tensione è bassa** il MOSFET è in **regione di cutoff**, non si crea canale e quindi si comporta come **circuito aperto**.
  ```text
  CUTOFF:
       V+                   V+
       |                    |
       R                    R
       |                    |
       +---o v_o            +---o v_o
       | i_D                |
  v_i--| MS            v_i--o  (aperto)
       |                    o
      GND                  GND
  ```

Vi è un problema legato alla porta: se la resistenza $R$ deve essere grande allora deve aumentare la sezione/dimensione di quest'ultima, così facendo essa occupa uno spazio maggiore e questo va contro la teoria di minimalizzazione delle dimensioni.

---

## I parametri di un inverter

Comprendendo le caratteristiche di un inverter possiamo capire le caratteristiche di tutte le altre porte logiche.
Di una porta logica si possono distinguere due tipologie di parametri:
- **Statici:** come la soglia logica, i livelli logici, il margine di rumore, il fan-in e fan-out (dove avviene la transcaratteristica).
- **Dinamici:** come il tempo di salita, il tempo di discesa, il ritardo di propagazione (dove avviene la commutazione, quando si passa da $0$ a $1$).

---

## Parametri statici di un inverter

### 1. Soglia logica di un inverter ($V_{LT}$)
Un inverter è un dispositivo avente una funzione logica simile a quella rappresentata dalla transcaratteristica continua (curva decrescente da $V_H$ per $v_i$ basso a $V_L$ per $v_i$ alto).

La soglia logica si trova ponendo uguali le tensioni in ingresso e in uscita:
$$v_{\text{in}} = v_{\text{out}}$$

Sotto queste ipotesi è possibile trovare la soglia logica in due modi:
1. **Bisettrice:** Si traccia la retta bisettrice $v_{\text{in}} = v_{\text{out}}$ (in rosso, pendenza $+1$ passante per l'origine) sul piano $(v_i, v_o)$ e si trova il punto di intersezione con la transcaratteristica. Le coordinate di tale punto individuano $V_{LT}$ su entrambi gli assi.
2. **Intersezione tra il grafico $(v_{\text{in}}, v_{\text{out}})$ ed il suo equivalente ribaltato:** Si sovrappone alla transcaratteristica la curva riflessa rispetto alla bisettrice; il punto di intersezione coincide con $(V_{LT}, V_{LT})$.

Non sempre accade che il circuito sia simmetrico come nell'esempio grafico. In questo caso non è detto che la soglia sia a metà dell'intervallo:
- Quando è **simmetrico**, la soglia logica si trova a metà dell'intervallo; considerando che $V_- = 0$, la metà dell'intervallo $[0, V_+]$ si trova esattamente in $\frac{V_+}{2}$.
- Quando è **asimmetrico**, non è detto che la soglia si trovi esattamente a metà.

Una volta fissata la soglia è possibile utilizzare il circuito digitale: **al di sotto della soglia il segnale analogico di tensione è riconosciuto come $0$ logico, al di sopra è riconosciuto come $1$ logico**.

Tipicamente quando ci sono più porte si tende a realizzare queste con la stessa tecnologia, facendo sì che le loro soglie logiche siano uguali, a meno che non si necessiti di una data soglia minore o maggiore delle altre.

---

### 2. Livelli logici
Nel grafico della porta NOT esistono dei valori limite che delimitano le regioni in cui la porta restituisce un'uscita alta o una bassa.

Tali regioni sono identificate via $V_L$, $V_{IL}$ (*Voltage Input Low*), $V_{IH}$ (*Voltage Input High*) e $V_H$, dove $V_{IL}$ e $V_{IH}$ vengono ottenute andando a prendere i punti della curva dove questa ha una **pendenza (slope) di $-1$**.

- $V_H$ è il valore nominale della tensione d'uscita affinché l'uscita sia riconosciuta come alta e si ricava quando in ingresso si ha $v_{\text{in}} = V_L$, ovvero quando l'ingresso assume il valore nominale basso.
- Dualmente $V_L$ è il valore nominale affinché l'uscita sia bassa e si ottiene quando $v_{\text{in}} = V_H$.

Lungo il grafico possiamo anche riscontrare i **valori di uscita peggiori affinché questa possa essere logicamente riconosciuta come alta o come bassa**, associati ai valori di ingresso peggiori:
- $V_{OL}$ (*Voltage Output Low*): è il valore in output più grande (peggiore) affinché l'uscita possa essere riconosciuta bassa e si trova in corrispondenza di $v_{\text{in}} = V_{IH}$ (il peggiore valore d'ingresso alto).
- $V_{OH}$ (*Voltage Output High*): è il valore in output più piccolo (peggiore) affinché l'uscita possa essere riconosciuta alta e si trova quando $v_{\text{in}} = V_{IL}$ (il peggiore valore d'ingresso basso).

$V_{IL}$ e $V_{IH}$ sono caratterizzati dal fatto che in questi punti la pendenza della curva della tensione d'uscita $v_{\text{out}}$ è pari a $-1$. Quindi per riconoscere i casi peggiori si cerca per quali valori della tensione di input $v_{\text{in}}$ si ha uno slope (pendenza) della tensione di uscita $v_{\text{out}}$ pari a $-1$.

**Ricorda:**
- $V_{IH}$: caso peggiore d'ingresso alto; in corrispondenza si trova il caso peggiore per ottenere l'uscita bassa: $V_{OL}$.
- $V_{IL}$: caso peggiore d'ingresso basso; in corrispondenza si trova il caso peggiore per ottenere l'uscita alta: $V_{OH}$.

#### Grafico: Transcaratteristica con livelli logici e regioni di funzionamento
- **Assi:**
  - Asse orizzontale: $v_I$ con tacche $0, V_L, V_{IL}, V_{IH}, V_H, V_+$.
  - Asse verticale: $v_O$ con tacche $0, V_L, V_{OL}, V_{OH}, V_H, V_+$.
- **Curva e punti notevoli:**
  - Per $0 \le v_I \le V_{IL}$: curva piatta/debolmente decrescente da $V_H$ fino al punto $(V_{IL}, V_{OH})$ dove $\text{Slope} = -1$.
  - Tra $V_{IL}$ e $V_{IH}$: curva ripida (pendenza $< -1$ in valore assoluto, regione arancione) che scende rapidamente da $(V_{IL}, V_{OH})$ a $(V_{IH}, V_{OL})$. Questa è la **Regione di alto "guadagno" (Regione peggiore / zona di incertezza)**.
  - Per $V_{IH} \le v_I \le V_+$: curva debolmente decrescente da $(V_{IH}, V_{OL})$ fino a $V_L$ (in corrispondenza di $v_I = V_H$) e oltre.

Possiamo distinguere **tre regioni di funzionamento**:

1. **$v_{\text{in}} < V_{IL}$:**
   Ad un ingresso basso, l'uscita sarà alta e verrà considerata come un $1$ logico (al di sotto di $V_{IL}$, in questo caso il valore peggiore si ha quando $v_{\text{in}} = V_{IL}$ in cui $v_{\text{out}} = V_{OH}$).
2. **$v_{\text{in}} > V_{IH}$:**
   Ad un ingresso alto, l'uscita sarà bassa e verrà considerata come uno $0$ logico (al di sopra del valore $V_{IH}$, in questo caso il valore peggiore si ha quando $v_{\text{in}} = V_{IH}$ in cui $v_{\text{out}} = V_{OL}$).
3. **$V_{IL} < v_{\text{in}} < V_{IH}$:**
   Quando la tensione in ingresso si trova nella regione compresa tra $V_{IL}$ e $V_{IH}$, essa è nella **regione peggiore per lavorare**, la **"High Gain Region" (Regione di Alto "guadagno")**.
   **Non si lavora mai in questa regione** perché si ha un'elevata sensibilità (*sensitivity*), per cui una minima variazione dell'ingresso $v_{\text{in}}$ si tradurrebbe in una ripida variazione dell'uscita $v_{\text{out}}$, ottenendo così un'uscita oscillante, passando da $0$ a $1$ rapidamente. In questa regione l'informazione è corrotta e si hanno possibili malfunzionamenti.

#### Asse dei livelli logici (mappatura su singola retta):
```text
---[ V- ]---[ V_L ]---[ V_OL ]---[ V_IL ]=======[ V_IH ]---[ V_OH ]---[ V_H ]---[ V+ ]--->
   |<------- 0 Logico ------->|          Regione           |<------- 1 Logico ------->|
                                      alto Guadagno
```

---

### 3. Noise Margin (Margine di rumore)
Nel mondo digitale il rumore rappresenta variazioni indesiderate di valori logici di un nodo a causa di accoppiamenti magnetici/elettrici con i segnali esterni (entrambi analogici e digitali).

Consideriamo due porte NOT in cascata:
```text
v_i o---|>o--- v_o ---> v_i ---|>o---o v_o
      (Porta 1)               (Porta 2 "X")
```
- La prima porta genera i valori peggiori d'uscita $V_{OL}$ e $V_{OH}$ (minimi/peggiori valori per cui è possibile riconoscere il segnale d'uscita alto o basso).
- La seconda porta ("X") riconosce un ingresso basso se esso si trova al di sotto di $V_{IL}$, mentre lo riconosce alto se esso si trova al di sopra di $V_{IH}$.

Il caso peggiore di uscita bassa $V_{OL}$ proviene dalla prima porta NOT ed entra nella seconda NOT ("X"); tale valore è minore di $V_{IL}$ ($V_{OL} < V_{IL}$): questo ci porta ad affermare che, anche nel caso peggiore, l'ingresso della seconda NOT in cascata sarà riconosciuto basso.

Dualmente, dato che $V_{OH} > V_{IH}$, nel caso peggiore per l'uscita alta della prima porta NOT ($V_{OH}$) si riuscirebbe comunque a riconoscere il valore alto posto in ingresso alla seconda porta ($V_{IH}$).

La distanza tra i valori peggiori in ingresso e in uscita per riconoscere il valore logico basso o alto è chiamata **Noise Margin** (margine di rumore):
- **Noise Margin High ($NM_H$):** differenza tra i valori peggiori alti:
  $$NM_H = V_{OH} - V_{IH}$$
- **Noise Margin Low ($NM_L$):** differenza tra i valori peggiori bassi:
  $$NM_L = V_{IL} - V_{OL}$$
  *(Nota: nelle slide/dispense è scritto $NM_L = V_{OL} - V_{IL}$, ma poiché $V_{IL} > V_{OL}$ sull'asse delle tensioni, la distanza positiva è $V_{IL} - V_{OL}$).*

```text
---[ V- ]---[ V_L ]---[ V_OL ]<--NML-->[ V_IL ]=======[ V_IH ]<--NMH-->[ V_OH ]---[ V_H ]---[ V+ ]--->
```

Questo funzionamento ci garantisce che, anche se vi è un rumore tra la prima e la seconda porta, **fintanto che esso non superi il noise margin la seconda porta continuerà ad interpretare correttamente l'informazione**, alta o bassa che sia.

**Ricapitolando:**
- $(V_{IL}, V_{OH})$ e $(V_{IH}, V_{OL})$ sono i due punti in cui la curva ha pendenza $-1$, delimitano la regione di alto "guadagno" in cui non si lavora perché l'uscita risulta essere oscillante alla minima variazione dell'ingresso a causa dell'alto valore di *sensitivity*. Questa zona prende anche il nome di **zona di incertezza**.
- Per definire il noise margin si riportano sullo stesso asse valori di input e di output e si calcola la differenza tra i valori di tensioni peggiori:
  - Noise Margin High: $NM_H = V_{OH} - V_{IH}$
  - Noise Margin Low: $NM_L = V_{IL} - V_{OL}$ (riportato come $V_{OL} - V_{IL}$ nella dispensa)

> **NB!** Abbiamo parlato di rumori, ma sarebbe meglio parlare di disturbi:
> - **rumore:** effetto indesiderato dovuto a fenomeni fisici, non è eliminabile, come il rumore bianco.
> - **disturbo:** segnale non voluto ma che si può eliminare perché si conosce la fonte.

La logica è molto robusta ai rumori; nello specifico, se la pendenza della caratteristica è maggiore di uno (in valore assoluto) nella regione di transizione, si può risalire allo stato logico della porta anche a fronte di rumori.

---

### 4. Fan-in e Fan-out
- **Fan-in:** è il **numero massimo di input che supporta una porta logica**.
- **Fan-out:** è il **numero massimo di output (porte a valle) supportati dalla porta logica**.

```text
  fan-in                 fan-out
  [ I_i1 ] \             / [ I_o1 ]
  [ I_i2 ] ---|>o (INV) --- [ I_o2 ]
    ...    /             \   ...
  [ I_im ]                 [ I_on ]
```

In passato vi erano problemi legati alla dissipazione, **oggi il principale problema è il fan-out** perché ogni dispositivo introduce degli effetti capacitivi, una latenza che ostacolano "l'immediatezza" del circuito.

---

## Parametri dinamici di un inverter

### 1. Tempo di salita ($t_r$) e tempo di discesa ($t_f$)
I segnali in input alle porte logiche switchano tra il valore basso $V_L$ e quello alto $V_H$; sarebbe quindi utile avere un'idea sulla velocità con il quale gli ingressi variano tra $0$ e $1$.

In questo ambito digitale non si possono usare i parametri definiti per segnali analogici come il tempo di assestamento, ecc. Ma si definiscono diversi parametri, come il **tempo di salita** e quello di **discesa** con cui i segnali salgono e scendono verso/da un dato valore, assumendo che questi abbiano una pendenza costante.

Si supponga di tracciare una linea in cui l'escursione della tensione (sia essa quella d'uscita o quella in ingresso) è al $90\%$ ed un'altra in cui quest'ultima si trova al $10\%$; avremo due linee che identificano l'uscita o l'ingresso quando si trova rispettivamente al $10\%$ e al $90\%$ del valore totale.

Nello specifico avremo una linea che si trova al $90\%$ al di sotto di $V_H$ e un'altra che si trova al $10\%$ al di sopra di $V_L$. L'intervallo di tempo tra $0.1 V_L$ e $0.9 V_H$ (ovvero tra $V_{10\%}$ e $V_{90\%}$) viene detto **Rise Time** o **tempo di salita** ($t_r$).

Contando $V_L = 0$ si parlerà semplicemente del $10\%$ e del $90\%$ di $V_+$. Questo vale sempre per la tecnologia CMOS in cui la tensione di input varia nell'intervallo analogico $[0\text{ V}, V_+]$, ma non sempre per le altre logiche in cui si lavora anche con una tensione negativa, quindi con una tensione che varia nell'intervallo $[V_-, V_+]$.

Quindi:
- Il **tempo di salita ($t_r$, Rise Time)** è il tempo che impiega il segnale d'uscita per arrivare dal $10\%$ al $90\%$ del valore finale.
- Dualmente il **tempo di discesa ($t_f$, Fall Time)** sarà il tempo impiegato dal segnale d'uscita per passare dal $90\%$ al $10\%$ del valore finale.

I valori della tensione al $10\%$ e al $90\%$ si calcolano come segue:
$$V_{10\%} = V_L + 0.1(V_H - V_L) \qquad V_{90\%} = V_L + 0.9(V_H - V_L)$$

#### Grafici: Forme d'onda di input e output per $t_r$ e $t_f$
- **Assi:** Asse orizzontale $t$ (tempo); asse verticale $v_I$ (input) e $v_O$ (output) tra $V_L$ e $V_H$, con linee tratteggiate al $10\%$ e al $90\%$.
- **Input ($v_I$):** Sale linearmente da $V_L$ a $V_H$ (intervallo $t_r$ tra $10\%$ e $90\%$), resta a $V_H$, poi scende linearmente da $V_H$ a $V_L$ (intervallo $t_f$ tra $90\%$ e $10\%$).
- **Output ($v_O$, invertito):** Parte da $V_H$, scende linearmente a $V_L$ (intervallo $t_f$ tra $90\%$ e $10\%$), resta a $V_L$, poi risale linearmente a $V_H$ (intervallo $t_r$ tra $10\%$ e $90\%$).

---

### 2. Tempo di propagazione ($\tau_P$)
Se si pone in ingresso ad una porta NOT un certo segnale in salita, da essa uscirà un segnale in discesa con un certo ritardo, una latenza introdotta dalla porta stessa (a causa di capacità parassite).

Si supponga di tracciare una linea in prossimità del $50\%$ dell'escursione del segnale in output, in cui la tensione d'uscita vale:
$$v_{\text{out}} = V_{50\%} = \frac{V_H + V_L}{2}$$

Il **tempo di propagazione** è il tempo che intercorre quando le due forme d'onda in ingresso e in uscita raggiungono il $50\%$, quindi è il tempo impiegato dai segnali di input e output per arrivare al $50\%$ del valore totale.

Questo tempo segna la **minima propagazione possibile per una porta**; nella porta NOT è un tempo minimo. (Ritardo di propagazione = relazione temporale tra la curva di ingresso e quella di uscita).

#### Grafici: Definizione di $\tau_{PHL}$ e $\tau_{PLH}$
- **Assi:** Tempo $t$ sull'asse orizzontale; $v_I$ e $v_O$ sull'asse verticale con livello di riferimento al $50\%$ pari a $\frac{V_H + V_L}{2}$.
- **Curve:**
  - Quando $v_I$ sale e attraversa il $50\%$, $v_O$ scende e attraversa il $50\%$ dopo un ritardo $\tau_{PHL}$.
  - Quando $v_I$ scende e attraversa il $50\%$, $v_O$ risale e attraversa il $50\%$ dopo un ritardo $\tau_{PLH}$.

Il segnale può essere asimmetrico quindi, prendendo come riferimento il segnale di output, possiamo avere due differenti ritardi di propagazione:
- $\tau_{PHL} =$ tempo di propagazione output da alto ($V_H$) a basso ($V_L$).
- $\tau_{PLH} =$ tempo di propagazione output da basso ($V_L$) a alto ($V_H$).

In questo caso il **tempo di propagazione totale** ($\tau_P$ o $T_P$) si trova come la media di questi due tempi:
$$T_P = \frac{\tau_{PHL} + \tau_{PLH}}{2}$$

Il **periodo minimo** impiegato da una porta per funzionare è dato da:
$$T_{\text{MIN}} = \tau_{PHL} + \tau_{PLH} = 2\tau_P$$

Questo periodo ci dà informazione circa la **massima frequenza di switching** (massima frequenza di clock):
$$f_{\max} = \frac{1}{T_{\text{MIN}}} = \frac{1}{2\tau_P}$$

Questo è un limite teorico perché è calcolato su una sola porta e, normalmente, sono impiegate più porte; pertanto tale frequenza rimane solo ideale dato che si lavora con frequenze che sono $10$ o $20$ volte più piccole.

---

### 3. Dissipazione di Potenza
La dissipazione di potenza può essere di due tipi: **statica** e **dinamica**.

#### A. Dissipazione di Potenza statica ($P_{ST}$)
È la dissipazione della porta dovuta al fatto che essa si trovi in un dato stato. Per ottenerla si definiscono le dissipazioni per tutti i possibili ingressi. Nell'inverter si ha una tensione di alimentazione nella porta logica e si valuta la corrente che sta usando moltiplicandola per la tensione di quest'ultima (che però può essere a sua volta in due stati, o zero o uno).

- Quando la NOT si trova nello **stato $1$ (triodo)** passa una determinata corrente data da:
  $$I = \frac{V_+}{R + R_{\text{ON}}}$$
- Quando la NOT si trova nello **stato $0$ (cutoff)** non è attraversata da corrente e non dissipa potenza.

Si deve constatare quanto in media la porta sta nello stato alto e quanto sta in quello basso e calcolare la distribuzione complessiva.

Ricordando che la potenza è data dal prodotto di tensione e corrente, definendo con $I_{OL}$ la corrente che circola nel circuito quando lo stato logico in input è alto (uscita bassa) e con $I_{OH}$ la corrente che circola nel circuito quando lo stato logico in input è basso (uscita alta), possiamo definire la **dissipazione di potenza statica** come:
$$P_{ST} = V_{DD} * \frac{I_{OL} + I_{OH}}{2}$$
Ovvero come prodotto della tensione di alimentazione $V_{DD}$ e la media delle correnti nei due stati.

**Nella tecnologia CMOS la dissipazione di potenza statica è nulla.**

#### Esercizio svolto (pagina 13, appunti manoscritti)
Dato il seguente circuito inverter NMOS con carico resistivo:
- Alimentazione $V_{DD} = 5\text{ V}$ collegata a un resistore di pull-up $R = 10\text{ k}\Omega$, collegato al drain del MOSFET (nodo di uscita). Source a massa.

1. **Caso $V_{\text{IN}} = 0$ (cutoff):**
   - $I_{OH} = 0$
   - Uscita $V_{\text{out}} = 5\text{ V} = V_H$.
2. **Caso $V_{\text{IN}} = V_H$ (triodo, MOSFET modellato con $R_{\text{MOS}}$):**
   - $I_{OL} \approx \frac{5\text{ V}}{10\text{ k}\Omega} = 500\ \mu\text{A}$ (trascurando $R_{\text{MOS}} \ll 10\text{ k}\Omega$).
   - $V_{OL} = \frac{R_{\text{MOS}}}{10\text{ k}\Omega + R_{\text{MOS}}} V_{DD} \approx 0$.
3. **Potenza statica:**
   $$P_{ST} = \frac{5(0 + 0.5\text{ mA})}{2} \simeq 1.25\text{ mW}$$

---

#### B. Dissipazione di Potenza dinamica ($P_D$)
Si tratta della dissipazione di potenza che si ha quando la porta passa da uno stato all'altro, quindi **è la dissipazione in fase di commutazione** (quando si passa da $0$ a $1$ o viceversa).

Ogni porta ha una capacità di carico e la dissipazione dinamica nel passaggio da uno stato ad un altro è dovuta alla scarica e alla carica della porta.

La capacità di carico può essere dovuta a sé stessa (*self load*, auto caricamento), quindi la capacità di uscita della porta, oppure può essere dovuta ad una porta connessa a valle che dà un certo contributo capacitivo minimo.

Rappresenteremo e generalizzeremo la capacità della porta e gli effetti capacitivi di quest'ultima in cascata con il condensatore $C_L$.

- **Schema circuitale con capacità di carico $C_L$:**
  ```text
       V_DD
        |
   ---o|>o---o v_o
             |
            === C_L
             |
            GND
  ```

##### 1. Transizione basso $\to$ alto (carica di $C_L$):
Supponiamo che l'ingresso della porta NOT switchi da alto a basso (cosicché l'uscita passi da basso ad alto): la capacità di uscita passa da zero al valore $V_H$ (valore alto della tensione); in questo modo la porta crea un percorso da $V_{DD}$ verso $C_L$ che consente il passaggio di corrente $i_C$ affinché si carichi il condensatore, che ne rappresenta gli effetti capacitivi.

L'energia erogata dal generatore $V_{DD}$ necessaria affinché si passi al valore d'uscita alto è data dall'integrale di potenza che, a sua volta, è dato dal prodotto tra la tensione $V_{DD}$ e la corrente $i_C$ che scorre per la carica:
$$E_{VDD} = \int_0^\infty P \, dt = \int_0^\infty (V_{DD} * i_C) \, dt$$

In un condensatore la corrente è data dal prodotto tra la capacità e la derivata della tensione ai suoi capi nel tempo ($i_C = C_L \frac{dv_o}{dt}$), quindi sostituendo troveremo:
$$E_{VDD} = \int_0^\infty (V_{DD} * i_C) \, dt = \int_0^\infty \left[ V_{DD} * \left( C_L * \frac{dv_o}{dt} \right) \right] dt$$

Cambiamo gli estremi di integrazione: passeremo da un integrale nel tempo ad un integrale di tensione, per cui dovremo sostituire gli estremi $t = \infty$ e $t = 0$ con i corrispondenti valori di tensione, ovvero la massima tensione e la minima: $v(\infty) = V_H$, $v(0) = V_L$:
$$E_{VDD} = \int_0^\infty \left[ V_{DD} * \left( C_L * \frac{dv_o}{dt} \right) \right] dt = \int_{V_L}^{V_H} V_{DD} * C_L \, dV$$

Nel caso limite in cui $V_H = V_{DD}$ e $V_L = 0$ otteniamo:
$$E_{VDD} = \int_0^{V_{DD}} V_{DD} * C_L \, dV = V_{DD} * C_L [v(t)]_0^{V_{DD}} = V_{DD} * C_L * V_{DD} = C_L * V_{DD}^2$$

Affinché avvenga la carica del condensatore il generatore di tensione dovrà erogare un'energia:
$$E_{VDD} = C_L * V_{DD}^2$$

Una volta avvenuta la transizione basso-alto l'energia che viene immagazzinata dal condensatore sarà data da:
$$E_C \triangleq \frac{1}{2} (C_L * V_{DD}^2) = \frac{1}{2} E_{VDD}$$

Quindi dal generatore viene erogata una energia $E_{VDD} = C_L * V_{DD}^2$ ma nel condensatore viene immagazzinata metà di tale energia: $E_C = \frac{1}{2} E_{VDD}$. Questo significa che **metà energia è stata dissipata come energia termica per effetto Joule**.

##### 2. Transizione alto $\to$ basso (scarica di $C_L$):
Nella transizione alto-basso si deve far scaricare il condensatore $C_L$ e quindi ciò che fa la porta è collegare quest'ultimo a massa (la corrente $i_C$ fluisce da $C_L$ verso massa attraverso la porta).

Questo significa che man mano il condensatore perderà l'energia che aveva accumulato:
$$E_C = \frac{1}{2} (C_L * V_{DD}^2)$$

Quindi in un ciclo intero $[(\text{basso/alto}) - (\text{alto/basso})]$ il generatore $V_{DD}$ eroga un'energia:
$$E_{VDD} = C_L * V_{DD}^2$$
Durante il ciclo completo l'energia che viene dissipata è proprio quest'ultima:
$$2 E_C = 2 * \left[ \frac{1}{2} (C_L * V_{DD}^2) \right] = C_L * V_{DD}^2$$

Se si ha una commutazione per ogni ciclo di clock (di periodo $T = 1/f$), la **potenza media dissipata dinamicamente** è:
$$P_D = \frac{E_{VDD}}{T} = \frac{1}{T} C_L V_{DD}^2 = f * C_L * V_{DD}^2$$

Questa è una **legge fondamentale** perché mette in relazione la potenza dissipata dinamicamente $P_D$ con la frequenza $f$ con il quale avviene lo switching, gli effetti capacitivi $C_L$ e la tensione erogata per alimentare la porta $V_{DD}^2$.

Ad oggi, grazie alle elevate frequenze con cui si lavora nei circuiti, gli effetti dissipativi sono per lo più dinamici; quelli statici sono molto ridotti.

Possiamo lavorare sui parametri per analizzare meglio gli effetti dissipativi dinamici:
- **$C_L$: Capacità di carico (proporzionale all'area):**
  Riducendo lo spazio occupato dalla porta (area) e delle porte in cascata ad essa si riduce la dissipazione. Le capacità di carico sono diminuite di circa $6$ ordini di grandezza nel tempo.
- **$V_{DD}^2$: Tensione del generatore:**
  Un contributo notevole lo dà il generatore, dato che la tensione è al quadrato; ultimamente si è passati da tensioni a $5\text{ V}$ a valori sotto $1\text{ V}$ per circuiti logici, per ridurre la dissipazione di potenza.

L'area occupata dalle porte è notevolmente diminuita in ordini di grandezza; la tensione di alimentazione non viene ridotta così drasticamente (su più ordini di grandezza) come le geometrie perché se così si facesse non vi sarebbe un elevato Noise Margin e non sarebbe semplice distinguere il livello alto da quello basso.

---

### 4. Prodotto Ritardo-Potenza (PDP)
*(Parametro di bontà della porta logica per confrontarla con altre)*

Desideriamo dei circuiti che abbiano un basso ritardo e una bassa dissipazione di potenza. Per diminuire il tempo impiegato dalla porta si dovrebbe aumentare la frequenza così da ridurre il ritardo ma, così facendo, aumenta la dissipazione dato che i due parametri sono direttamente proporzionali:
$$P_D = f * C_L * V_{DD}^2$$

Quindi queste due specifiche sono molto in conflitto tra loro; per questo motivo per confrontare le prestazioni tra le porte si usa spesso il **PDP: Power Delay Product**, il **Prodotto Ritardo-Potenza**.

La metrica tradizionale utilizzata per confrontare le prestazioni di famiglie logiche differenti è il prodotto ritardo-potenza dissipata, che rappresenta **la quantità di energia necessaria per effettuare un'operazione logica**:
$$\text{PDP} = P \cdot \tau_p = (P_{ST} + P_D) \cdot \tau_p$$
dove $P$ è la potenza totale di dissipazione di un inverter. **Più piccola è la PDP, più efficace è l'inverter.**

Ogni tecnologia ha una certa dissipazione, legata a certi valori capacitivi $C_L$ e a determinate tensioni di alimentazione $V_{DD}$, poiché ogni circuito ha una certa geometria che richiede una certa alimentazione e comporta determinati effetti capacitivi.

*Esempio:* una tecnologia a $0.35\ \mu\text{m}$ prevede una tensione di alimentazione $V_{DD} = 3.3\text{ V}$ e comporta degli effetti capacitivi che dipendono da queste dimensioni. Differentemente, una tecnologia a $28\text{ nm}$ comporta sicuramente degli effetti capacitivi minori poiché l'area è più piccola e di conseguenza anche le tensioni di alimentazione saranno più piccole.

#### Analisi del grafico Delay vs Power (scala log-log):
- **Assi:**
  - Asse verticale: `Delay (ns)` in scala logaritmica da $0.1$ a $100$ ($0.1, 1, 10, 100$).
  - Asse orizzontale: Potenza dissipata in scala logaritmica da $0.1$ a $100$ ($0.1, 1, 10, 100$).
- **Regioni della curva:**
  1. **Regione di bassa potenza (retta verde con pendenza $-1$ su scala log-log, $\text{Delay} \propto 1/P$):**
     - **Prodotto Ritardo-Potenza Costante (PDP costante).**
     - A bassi livelli di potenza il ritardo della porta è dominato dall'effetto delle capacità delle interconnessioni, e il ritardo decresce proporzionalmente all'aumentare della dissipazione di potenza.
     - In regione di bassa potenza giocano un ruolo importante le capacità delle interconnessioni, ovvero dei fili che connettono le porte ($C_{\text{WIRE}}$). Ciò accade perché a bassi livelli di potenza le porte sono piccole, quindi hanno piccole capacità e le capacità notevoli sono solo quelle delle interconnessioni:
       $$C_L \ll C_{\text{WIRE}}$$
       *(Effetti capacitivi interconnessioni limitati $C_L \ll C_{\text{WIRE}}$).*
  2. **Regione intermedia (linea blu orizzontale, Delay costante $\approx 1\text{ ns}$):**
     - **Limitazione Dispositivi.**
     - All'aumentare delle dimensioni dei dispositivi aumenta la dissipazione di potenza ($P_D = f * C_L * V_{DD}^2$).
     - In questo scenario i ritardi nel circuito vengono limitati dalla velocità intrinseca di commutazione dei dispositivi elettronici e diventano indipendenti dalla potenza dissipata.
     - L'effetto delle capacità di interconnessione diminuisce aumentando la dimensione delle porte fino a raggiungere una condizione in cui le capacità di interconnessione risultano trascurabili e pesano solo le capacità delle porte:
       $$C_L \gg C_{\text{WIRE}}$$
  3. **Regione di alta potenza (retta rossa crescente):**
     - **Degradazione Dispositivi.**
     - Aumentando ulteriormente la potenza si ha una **degradazione dei dispositivi**: in questa regione il dispositivo continua a funzionare ma **funziona male**; non si va incontro a danni permanenti quale la rottura della porta ma essa non funziona come desiderato.
