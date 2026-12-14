# 8. I circuiti sequenziali

I circuiti digitali si possono suddividere in due categorie:

* **Circuiti combinatori**: sono i circuiti che abbiamo visto finora, sono caratterizzati dal fatto che la loro uscita dipende unicamente dall'ingresso ad ogni istante di tempo.
* **Circuiti sequenziali**: sono circuiti che introducono il concetto di stato, da cui dipenderà l'uscita. In questi circuiti, infatti, l'uscita dipende sia dall'ingresso che dallo stato, che è una condizione interna al circuito.
  Pertanto ad ingressi coincidenti, ma stati differenti, le uscite saranno diverse.

I circuiti sequenziali sono formati da circuiti combinatori connessi in feedback ad elementi di memoria:

* **Diagramma a blocchi**:
  * **Circuito Combinatorio**: un blocco singolo con un ingresso a sinistra e un'uscita a destra.
  * **Circuito Sequenziale**: un blocco `Circuito Combinatorio` con ingresso esterno da sinistra e uscita esterna verso destra; l'uscita del circuito combinatorio entra anche in un blocco `Elem. di memoria` posto sotto di esso, la cui uscita ritorna in feedback all'ingresso del `Circuito Combinatorio`.

---

## Feedback positivo e negativo

### Feedback negativo

Quando si connettono tre porte NOT (inverter) in cascata e vengono chiuse in feedback si ottiene un circuito altamente instabile.
L'uscita di questo circuito oscilla continuamente con un periodo che dipende dal tempo di propagazione e dal numero di porta inserito.

* **Diagramma del circuito**: tre porte NOT in cascata con l'uscita della terza porta riportata in retroazione all'ingresso della prima porta.

In un primo momento si pone in ingresso alle porte in cascata un segnale basso (`0`), che passando dal primo inverter diventerà alto (`1`), per poi tornare basso (`0`) una volta uscito dal secondo inverter e ritornare alto (`1`) in uscita dalla terza porta.
In uscita dalla terza porta viene messo il feedback e posto nuovamente in ingresso alla prima porta NOT.
In un secondo momento l'ingresso sarà dato dall'uscita del feedback, in questo caso `1`, passando nuovamente dalla prima porta questo segnale assumerà il valore basso (`0`), dopo la seconda porta sarà nuovamente alto (`1`) per poi riproporsi nuovamente basso (`0`) in uscita dalla terza NOT, fino al feedback.

* **Schema dei valori nei due istanti**:
  * Ciclo 1 (blu/verde): ingresso `0` $\to$ uscita NOT 1: `1` $\to$ uscita NOT 2: `0` $\to$ uscita NOT 3: `1` (riportato in ingresso).
  * Ciclo 2 (arancione): ingresso `1` $\to$ uscita NOT 1: `0` $\to$ uscita NOT 2: `1` $\to$ uscita NOT 3: `0` (riportato in ingresso).

Continuando con questo ragionamento possiamo vedere come l'uscita continuerà ad alternarsi tra 0 e 1, oscillando. **Questo feedback è negativo e presenta in uscita dei valori oscillanti tra 0 e 1 per ogni ciclo di clock**, e questa oscillazione gli è valso il nome di "ring oscillator" o oscillatore ad anello.

### Feedback positivo

Se invece mettessimo due inverter otteniamo un feedback positivo:

* **Diagramma del circuito**: due porte NOT in cascata con l'uscita della seconda porta riportata in retroazione all'ingresso della prima porta.
  * Caso ingresso `0` (blu): ingresso `0` $\to$ uscita NOT 1: `1` $\to$ uscita NOT 2: `0` (riportato in ingresso).
  * Caso secondo istante (arancione): ingresso `0` $\to$ uscita NOT 1: `1` $\to$ uscita NOT 2: `0`.

In un primo momento forniamo in ingresso 0; questo assumerà il valore 1 quando uscirà dalla prima porta, per poi tornare basso in uscita dalla seconda porta.
In un secondo momento l'ingresso sarà l'uscita del feedback e i valori assunti sono gli stessi del caso precedente.
Si ottiene lo stesso risultato se si pone un ingresso alto anziché basso, traendo le medesime conclusioni.

**Questo feedback è positivo e mantiene sempre uno stato stabile**, mantendo in uscita lo stesso valore, quindi, proprio come un elemento di memoria, mantiene una certa informazione. *(Si parla anche di bistabile, circuiti la cui uscita si trova tra due stati, 0 e 1 e possono rimanere in uno dei due indefinitivamente).*

In generale, un numero pari di inverter in cascata, chiusi in un feedback, danno un circuito stabile mentre un numero dispari danno un circuito instabile.

Prima di procedere con le rappresentazioni è necessario fare la seguente premessa:
Nei circuiti sequenziali le uscite dipendono dalla sequenza degli ingressi precedenti e pertanto sono necessari degli elementi di memoria in grado di memorizzare le informazioni.

Ci sono due approcci per implementare elementi a memoria:
1. O si utilizzando dispositivi bistabili che sono capaci di rimanere in maniera stabile in uno dei due differenti stati (latch e flip flop).
2. O si utilizzano le cariche elettriche sui condensatori come un elemento immagazzinante dove:
   * il condensatore carico è considerato come un 1 logico
   * il condensatore scarico è considerato come uno 0 logico

Tipicamente la configurazione di feedback positivo si rappresenta collegando i due inverter in modo che condividano ingresso e uscita (in pratica sono messi in maniera incrociata).

* **Diagramma bistabile a inverter incrociati**: due inverter $G_1$ (in alto) e $G_2$ (in basso). L'uscita di $G_1$ è collegata a $Q$ e all'ingresso di $G_2$; l'uscita di $G_2$ è collegata a $\overline{Q}$ e all'ingresso di $G_1$.

In questo modo la rappresentazione riguarda il concetto di Latch che affronteremo a breve.
Questo piccolo circuito costituisce un elemento di memoria che salva lo stato: l'uscita di questo inverter torna i valori dello stato $Q$ e dello stato negato $\overline{Q}$, che sono l'uno il reciproco dell'altro.
Quindi questo elemento può essere usato come elemento di memoria.

* **Diagramma con ingressi di forzatura**: all'ingresso di $G_1$ arriva $x + \overline{Q}$ (dove $x$ è un ingresso esterno), con uscita $Q$; all'ingresso di $G_2$ arriva $y + Q$ (dove $y$ è un ingresso esterno), con uscita $\overline{Q}$.

Fintanto che non si presentano degli ingressi i due inverter mantengono un certo stato; sarà possibile modificarlo solo a seguito di segnali posti in ingresso al circuito e sovrapposti ai segnale di stato $Q$ e $Q'$.
Questo circuito è realizzabile anche con altre porte logiche, come le NOR e le NAND e viene spesso chiamato **bistabile** poiché ha due stati stabili.

Supponiamo di tagliare uno dei due collegamenti, collegando un generatore di tensione sarà possibile studiare la transcaratteristica della cascata di inverter.

* **Diagramma del circuito aperto**: il collegamento tra l'uscita $V_Z$ di $G_2$ e l'ingresso $V_W$ di $G_1$ viene aperto; un generatore di tensione $V_W$ pilota l'ingresso di $G_1$ (con uscita $V_X$), che pilota l'ingresso $V_Y$ di $G_2$ (con uscita $V_Z$). Quando si richiude l'anello, $V_W = V_Z$.

Mettendo in cascata due inverter in uscita si ottiene praticamente lo stesso segnale posto in ingresso:
* $\rightarrow$ Fornendo un ingresso alto questo diventerà basso in uscita dalla prima NOT per poi tornare alto in uscita dalla seconda
* $\rightarrow$ Dualmente, se l'ingresso è basso questo diventerà prima alto e successivamente tornerà basso seguendo il percorso delle NOT

Quindi l'uscita sarà bassa quando l'ingresso sarà basso e sarà alta quando l'ingresso sarà alto.

Volendo rappresentare in un grafico ingresso-uscita $[V_W - V_Z]$ si può osservare che il grafico ha una certa pendenza che è il guadagno espresso come il prodotto $G_1 G_2$.

* **Grafico Transcaratteristica ($V_Z$ vs $V_W$)**:
  * Asse orizzontale: $V_W$ (da $0$ verso valori alti).
  * Asse verticale: $V_Z$ (con livelli $V_{OL}$ basso e $V_{OH}$ alto).
  * Curva blu a "S" crescente: per $V_W$ basso ("Ingresso basso, Uscita bassa"), $V_Z \approx V_{OL}$; nella zona centrale sale rapidamente con pendenza $G_1 G_2$; per $V_W$ alto ("Ingresso alto, Uscita alta"), $V_Z \approx V_{OH}$.

Quando si riconnette l'uscita $V_Z$ con l'ingresso $V_W$, chiudendo così il feedback del bistabile, ciò che accade graficamente è che si cercano i punti del grafico che intersecano la bisettrice (dato che questa è la retta cui equazione si trova uguagliando ingresso e uscita: $V_Z = V_W$).

* **Grafico intersezione con la bisettrice**:
  * La curva blu (transcaratteristica di $V_Z$ rispetto a $V_W$) interseca la retta rossa $V_W = V_Z$ (bisettrice) in tre punti:
    * **A**: in basso a sinistra, vicino a $(V_{OL}, V_{OL})$.
    * **B**: al centro, nella regione di transizione ad alto guadagno.
    * **C**: in alto a destra, vicino a $(V_{OH}, V_{OH})$.

L'intersezione della curva caratteristica del bistabile e della bisettrice dal luogo ai punti A, B, C (Punti di lavoro).
Il bistabile può "piazzarsi" solo in questi tre punti di intersezione tra il grafico e la bisettrice.
Nello specifico, **A e C sono due punti di equilibrio stabili** mentre **B è un punto di equilibrio instabile**: a seguito di perturbazioni il bistabile non riuscirà a mantenersi nel punto B, mentre i punti A e C sono più robusti a tale perturbazione e pertanto il sistema può continuare a rimanere in questi punti anche a seguito di perturbazioni. *(Cioè possono rimanere in quei punti indefinitivamente).*

> Quando si studia un punto di equilibrio a fronte di perturbazioni si verifica cosa accade alla transcaratteristica perturbando il sistema in questo specifico punto; otterremo che un punto di equilibrio si dice:
> * **Instabile**: Se applicando una perturbazione positiva la derivata della funzione nel punto è positiva (in altre parole: se la pendenza del grafico è positiva a seguito di perturbazioni).
> * **Stabile**: Se applicando una perturbazione positiva la derivata della funzione nel punto è negativa (o nulla).
>
> Questo vale anche se si applica una perturbazione negativa. I punti di equilibrio instabili sono repulsivi mentre quelli stabili sono attrattivi e compensano quelli instabili, "attraendo" la risposta che essi "respingono".

---

## Il NOR SR Latch

Il Latch SR è il primo dispositivo di memoria che affronteremo e si costruisce partendo da due porte NOR.
In ingresso al Latch vi sono i segnali $S$ ed $R$; è formato dalle due porte NOR in cascata e chiuse in feedback con la stessa configurazione vista precedentemente: i due feedback riportano l'uscita della prima porta in ingresso alla seconda e l'uscita della seconda porta in ingresso alla prima.

* **Diagramma del circuito e simbolo**:
  * Porta NOR superiore: ingressi $S$ e il feedback da $Q$; uscita $\overline{Q}$.
  * Porta NOR inferiore: ingressi $R$ e il feedback da $\overline{Q}$; uscita $Q$.
  * Simbolo a blocco: rettangolo con ingressi a sinistra $S$ (in alto) e $R$ (in basso), e uscite a destra $Q$ (in alto) e $\overline{Q}$ (in basso).

Le uscite sono lo stato $Q$ e lo stato negato $Q'$, che sono l'uno l'inverso dell'altro.
* $\rightarrow$ "S" sta per "Set" e quando $S = 1$ viene settato il segnale d'uscita $Q$ alto.
* $\rightarrow$ "R" sta per "Reset" e quando $R = 1$ viene settato il segnale d'uscita $Q$ basso.

La porta NOR funziona in modo che se uno dei due ingressi vale zero allora l'uscita sarà data dalla negazione dell'altro ingresso. Questo significa che una volta settato a zero uno dei due ingressi il circuito si comporta come una NOT, negando l'altro ingresso e ponendo questo risultato in uscita.
*(Esempio grafico: se $S=1$, $\overline{1+1}=0$ in uscita alla NOR superiore, che funge da $\overline{Q}=0$; se un ingresso della NOR è `1`, l'uscita è forzata a `0` indipendentemente dall'altro ingresso).*

Questo significa che si settano sia $S$ che $R$ a $0$ si ottiene un circuito con due NOT in cascata con feedback, che come abbiamo visto consente di memorizzare lo stato.

Ricaviamo la tabella della verità del Latch SR NOR analizzando l'uscita in funzione delle combinazioni in ingresso di $S$ ed $R$.

### Combinazione $(S = 0, R = 0)$

Per quanto detto avremo che **per la combinazione $(S = 0, R = 0)$ viene mantenuto lo stato**, questo significa che lo stato prossimo $Q_{n+1}$ è identico allo stato attuale $Q_n$: $Q_{n+1} = Q_n$; $\overline{Q_{n+1}} = \overline{Q_n}$.

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 0 | 0 | $Q_n$ | $\overline{Q_n}$ |

A rigor di logica possiamo dedurre quanto detto ragionando come segue: se Set è a 0 in ingresso alla prima porta logica vi sarà $S = 0$ e $Q$, proveniente in uscita dalla seconda porta; dato che una NOR esegue la somma otterremo:
$$\overline{S + Q} = \overline{0 + Q} = \overline{Q}$$
La stessa osservazione la si può dedurre ponendo $R = 0$ e mettendo in ingresso $\overline{Q}$, ottenendo così:
$$\overline{R + \overline{Q}} = \overline{0 + \overline{Q}} = Q$$
Il comportamento del Latch SR con porte NOR lo si può quindi facilmente dedurre analizzando le singole porte, ovvero ragionando con la logica OR e negandone il risultato: tenendo presente la logica delle singole porte NOR all'interno del latch si possono dedurre tutte le uscite in funzione degli ingressi.

### Combinazione $(S = 0, R = 1)$

Quando il reset è settato alto: $R=1$, viene settata l'uscita a 0; infatti possiamo dire che **viene resettata l'uscita con il valore basso**. La spiegazione la possiamo ottenere analizzando le porte:
Ponendo $(S = 0, R = 1)$, ogni valore posto in input alla porta NOR insieme a $R$ tornerà zero in uscita:
$$Q_{n+1} = \overline{R + \overline{Q}} = \overline{1 + \overline{Q}} = \overline{(1)} = 0$$
Dualmente se $Q_{n+1} = 0$ allora $\overline{Q_{n+1}} = 1$, dato che, come abbiamo detto, in uscita dal dispositivo vi sarà lo stato $Q_{n+1}$ e il suo valore negato $\overline{Q_{n+1}}$; potremmo comunque dedurre il valore di $\overline{Q_{n+1}}$ ragionando come fatto per $Q_{n+1}$.
Quindi, ricapitolando, **per la coppia di ingressi $(S = 0, R = 1)$ si ha il reset dell'uscita: lo stato prossimo $Q_{n+1}$ viene settato a 0**.

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 0 | 0 | $Q_n$ | $\overline{Q_n}$ |
| 0 | 1 | 0 | 1 |

*(Nota: nell'immagine della tabella è riportato un refuso grafico con 1 e 0 invertiti, corretto nel testo e nelle formule: $Q_{n+1}=0$, $\overline{Q_{n+1}}=1$).*

### Combinazione $(S = 1, R = 0)$

**Quando il set è settato alto: $S = 1$ l'uscita viene settata alta: $Q = 1$.** Infatti, il segnale set viene chiamato così perché quando è alto esso setta alta anche l'uscita; possiamo dedurre questo funzionamento dal circuito:
Ponendo $(S = 1, R = 0)$, ogni valore posto in input nella NOR insieme a $S$ tornerà zero in uscita. Questa uscita verrà posta in input alla seconda NOR e, dato che $R = 0$, si avrà che $Q_{n+1} = \overline{(0 + 0)} = 1$:
$$\overline{Q_{n+1}} = \overline{S + Q_{n+1}} = \overline{1 + Q_{n+1}} = \overline{(1)} = 0$$
$$Q_{n+1} = \overline{R + \overline{Q_{n+1}}} = \overline{0 + 0} = \overline{(0)} = 1$$
Dualmente se $Q_{n+1} = 1$ allora $\overline{Q_{n+1}} = 0$, come anche dimostrato dalle formule.
Quindi, ricapitolando, **per la coppia di ingressi $(S = 1, R = 0)$ si ha il set dell'uscita: lo stato prossimo $Q_{n+1}$ viene settato a 1**.

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 0 | 0 | $Q_n$ | $\overline{Q_n}$ |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 |

### Combinazione $(S = 1, R = 1)$

Fino ad ora abbiamo considerato l'azione di reset ponendo basso il segnale di set e l'azione di set ponendo basso il segnale di reset. **Un caso particolare si ha quando entrambi gli ingressi sono alti: $(S = 1, R = 1)$.**
Analizzando il comportamento del circuito in funzione di questi ingressi possiamo notare che entrambe le uscite $Q_{n+1}$ e $\overline{Q_{n+1}}$ valgono 0, diremo che questa è una **situazione proibita: le uscite sono entrambe valide ma non è vero che l'una è la complementare dell'altra: $\overline{Q_{n+1}} \neq \overline{(Q_{n+1})}$.**
$$\overline{Q_{n+1}} = \overline{S + Q_{n+1}} = \overline{1 + Q_{n+1}} = 0$$
$$Q_{n+1} = \overline{R + \overline{Q_{n+1}}} = \overline{1 + \overline{Q_{n+1}}} = 0$$
L'uscita in funzione di questa combinazione viene settata come "-" perché a livello elettronico la combinazione funziona ma logicamente non ha senso perché le uscite non sono complementari, pertanto quest'ultimo stato non viene considerato in quanto logicamente incoerente.
Quindi, ricapitolando, **la coppia di ingressi $(S = 1, R = 1)$ è una combinazione proibita perché in questo caso $Q_{n+1}$ non è complementare a $\overline{Q_{n+1}}$.**

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 0 | 0 | $Q_n$ | $\overline{Q_n}$ |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | -- (0) | -- (0) |

* **Nota implementativa CMOS**: Se $S$ e $R$ sono bassi è come se non funzionassero, non ci fossero, ma comunque gli inverter in serie terranno conto dello stato di memoria, tuttavia basta solo che uno degli stati sia alto e si forza in una delle serie un valore.
  * *Schema a transistori*: coppia di inverter CMOS incrociati tra $V_{DD}$ e massa con nodi $\overline{Q}$ e $Q$; in parallelo ai pull-down nMOS di ciascun ramo sono collegati rispettivamente un nMOS pilotato da $S$ (sul nodo $\overline{Q}$) e un nMOS pilotato da $R$ (sul nodo $Q$) verso massa.

Si noti che abbiamo sempre focalizzato l'attenzione principalmente sullo stato $Q_{n+1}$ e meno sulla sua negazione $\overline{Q_{n+1}}$, effettivamente $Q_{n+1}$ è il valore che si prende in riferimento quando si parla di uscita del Latch.
Fintanto che il Latch SR NOR è alimentato, esso è in grado di memorizzare lo stato di un bit, memorizzandolo come alto o basso, per cui può fungere come Cella di memoria.
A volte possono presentarsi dei glitch in cui si ha una transizione dove l'ingresso varia rapidamente da 0 a 1 e/o viceversa, queste situazioni possono portare a dei comportamenti anomali del dispositivo.

---

## L'AND SR Latch (NAND SR Latch)

Il Latch SR si può realizzare anche adoperando due porte NAND in cascata e retroazionate.
Possiamo ottenere la tabella delle verità di quest'ultimo dispositivo analizzandone il comportamento delle singole NAND che lo formano, in funzione delle differenti combinazioni di ingressi; per farlo basterà tenere in considerazione che per le NAND:
* $\rightarrow$ Qualsiasi numero moltiplicato logicamente per 0 torna sempre 0, che negato diventa 1: $\overline{(A \cdot 0)} = \overline{(0)} = 1$.
* $\rightarrow$ Qualsiasi numero moltiplicato logicamente per uno torna il numero stesso che verrà negato poiché si tratta di una NAND: $\overline{(A \cdot 1)} = \overline{(A)} = \overline{A}$.

Da questo possiamo già dedurre che il circuito con latch SR NAND si comporterà come il circuito con latch SR NOR, nello specifico possiamo osservare che **il latch SR NAND si comporta come il latch SR NOR avente gli ingressi S ed R negati.**

In questo latch, a differenza di quello realizzato con porte NOR, cambia lo stato di memoria, correlato alla combinazione $S = 1, R = 1$ (invece che alla combinazione del latch SR NOR: $S = 0, R = 0$) e lo stato proibito, correlato agli ingressi $S = 0, R = 0$ (e non alla combinazione del latch SR NOR: $S = 1, R = 1$); **ecco perché diremo che questo latch SR NAND è equivalente al latch SR NOR con ingressi negati: possiamo ricavare lo stato di memoria e l'uscita proibita del latch con porta NAND partendo dal Latch SR NOR ma negando S ed R.**

Quindi possiamo vedere questo latch come quello precedente ponendo due porte NOT agli ingressi set e reset:

* **Diagramma del circuito e simbolo**:
  * Porta NAND superiore: ingressi $S$ e il feedback da $\overline{Q}$; uscita $Q$.
  * Porta NAND inferiore: ingressi $R$ e il feedback da $Q$; uscita $\overline{Q}$.
  * Simbolo a blocco: rettangolo con ingressi negati (pallini) a sinistra $S$ e $R$, e uscite a destra $Q$ e $\overline{Q}$.

### Combinazione $(S = 1, R = 1)$

Quando $S=1, R=1$ entrambe le porte NAND si comportano come porte NOT per l'altro ingresso, infatti per la prima porta possiamo osservare che:
$$\overline{Q_{n+1}} = \overline{S \cdot Q_n} = \overline{1 \cdot Q_n} = \overline{Q_n}$$
$$Q_{n+1} = \overline{R \cdot \overline{Q_n}} = \overline{1 \cdot \overline{Q_n}} = Q_n$$
Questo significa che **con la combinazione $(R = 1, S = 1)$ si memorizza lo stato.**
(Nel Latch SR NOR si ricava lo stesso stato per la combinazione $R = 0, S = 0$, quindi negando gli ingressi).

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 1 | 1 | $Q_n$ | $\overline{Q_n}$ |

### Combinazione $(S = 1, R = 0)$

Quando si ha il segnale di set vale uno ed il reset è pari a zero accade esattamente il contrario di ciò che accade nel Latch SR NOR: stavolta **viene resettata l'uscita a 0.**
Per ricordarlo più facilmente basti tener presente il concetto di latch SR NAND come **latch SR NOR ad ingressi negati**: settando $(S = 1, R = 0)$ in un latch SR NOR si otterrebbe $Q = 1$. Ma, dato che il latch SR NAND equivale al Latch SR NOR con ingressi negati, negando $S$ ed $R$ ricaveremo: $(\overline{S}, \overline{R}) = (0, 1) \to Q = 0$.
$$\overline{Q_{n+1}} = \overline{R \cdot Q_n} = \overline{0 \cdot Q_n} = \overline{0} = 1$$
$$Q_{n+1} = \overline{S \cdot \overline{Q_n}} = \overline{1 \cdot \overline{Q_n}} = \overline{1} = 0$$
Questo significa che **con la combinazione $(S = 1, R = 0)$ si ha un reset: $Q_{n+1} = 0$.**

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 1 | 1 | $Q_n$ | $\overline{Q_n}$ |
| 1 | 0 | 0 | 1 |

### Combinazione $(S = 0, R = 1)$

Lo stesso ragionamento legato all'analogia tra i due latch SR si può applicare nel caso in cui $(S = 0, R = 1)$.
In questo caso, invece di avere il reset in uscita, si ha praticamente il set in cui l'uscita $Q$ viene settata alta.
$$Q_{n+1} = \overline{S \cdot \overline{Q_n}} = \overline{0 \cdot \overline{Q_n}} = \overline{0} = 1$$
$$\overline{Q_{n+1}} = \overline{R \cdot Q_n} = \overline{1 \cdot Q_n} = \overline{Q_n} = 0$$
Questo significa che **con la combinazione $(S = 0, R = 1)$ si ha un set: $Q_{n+1} = 1$.**

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 1 | 1 | $Q_n$ | $\overline{Q_n}$ |
| 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |

### Combinazione $(S = 0, R = 0)$

L'ultima combinazione è quella dello stato proibito: $(S = 0, R = 0)$. Questo stato è **proibito** perché entrambe le uscite risultano alte e ciò viola la relazione logica tra le due: $Q_{n+1}$ non sarà complementare a $\overline{Q_{n+1}}$.
$$Q_{n+1} = \overline{S \cdot \overline{Q_n}} = \overline{0 \cdot \overline{Q_n}} = \overline{0} = 1$$
$$\overline{Q_{n+1}} = \overline{R \cdot Q_n} = \overline{0 \cdot Q_n} = \overline{0} = 1$$
Questo significa che **la combinazione $(S = 0, R = 0)$ è proibita: $Q_{n+1}$ non è complementare a $\overline{Q_{n+1}}$.**

| $S$ | $R$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: |
| 1 | 1 | $Q_n$ | $\overline{Q_n}$ |
| 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 0 | 0 | -- (1) | -- (1) |

*(Comportamento complementare: Quando set = 0, Q = 1; Quando reset = 0, Q = 0).*

---

## I Flip-Flop

Il Latch è sensibile alle variazioni dell'input: non appena cambia l'ingresso cambia anche l'uscita, questo lo rende non adatto ai circuiti digitali. Di conseguenza, sarebbe utile pilotare questo dispositivo con un segnale di alimentazione, **un segnale di clock che piloterà il latch in modo che esso funzioni solo su un fronte del segnale e si spenga nell'altro fronte** (Segnali di enable perché a seconda del valore permettono o meno delle azioni).
In questo modo le operazioni di scrittura nelle celle di memoria, costituite dai latch, vengono effettuate solo quando il clock le abilita alla scrittura e non altrimenti.

Supponiamo di avere una cella di memoria a 4 bit, formata quindi da 4 Latch che memorizzano un bit ciascuno. Supponiamo quindi di avere una memoria formata da 8 di queste celle:
* **Diagramma**: 8 blocchi affiancati (ciascuno è una "Cella di memoria a 4Bit" contenente 4 Latch) collegati a un bus comune.

Se vogliamo scrivere sui quattro latch che costituiscono la seconda cella di memoria, supponendo di utilizzare una sola linea di trasmissione per motivi di ottimizazione dei costi, è necessario che la scrittura sia abilitata solo per i latch formanti la seconda cella e non per tutti i latch delle altre celle.
Per ovviare a questo problema si aggiunge ad ogni latch un **pin di enable**, che è direttamente connesso al segnale di clock, quest'ultimo setterà ad enable il latch mediante apposito PIN e permetterà la scrittura.
**Un latch che ha un pin di enable per la sincronizzazione prende il nome di flip-flop.**

Esistono tanti tipi di flip-flop:
* **Flip-flop SR**: si ottengono praticamente dai latch SR cui viene aggiunto il PIN di enable
* **Flip-flop JK**: sono flip flop che si basano sui latch SR ma ne eliminano lo stato proibito, in modo che in corrispondenza di esso si abbia una commutazione delle uscite.
* **Flip-flop T**: si ottiene a partire da un flip-flop JK, collegandone gli ingressi
* **Flip-flop D**: anch'esso si ottiene a partire da un flip-flop JK collegandone gli ingressi.

### Flip flop SR

Il flip flop SR è un latch SR pilotato da un segnale di clock, quindi dovremmo aggiungere a quest'ultimo un pin di enable che permette al clock di pilotarlo con un opportuno segnale "CLK".
Per inserire il PIN di enable **basta inserire due porte AND in cascata al latch SR**: in questo modo se il segnale di clock (CLK) vale 0 la scrittura è disabilitata e il dispositivo resta in condizione di memoria, mantendo lo stato attuale $Q_n$, qualsiasi siano i valori in input di $S$ ed $R$.
Se invece il clock è attivo, ovvero se si trova sul fronte di salita e quindi il segnale CLK vale 1, il comportamento del flip flop è praticamente equivalente a quello del latch SR.

* **Diagramma del circuito**:
  * Porta AND superiore con ingressi $S$ e $CLK$, uscita collegata all'ingresso $S$ del Latch SR NOR.
  * Porta AND inferiore con ingressi $R$ e $CLK$, uscita collegata all'ingresso $R$ del Latch SR NOR.

Questo funzionamento è proprio garantito dalla presenza delle AND in cascata:
* $>$ quando `CLK=0` la porta AND disattiva tutto e la sua uscita sarà 0; dato che il segnale di clock è in ingresso alle due AND che pilotano gli ingressi $S$ ed $R$, quando questo vale zero porterà a 0 sia $S$ che $R$, si ottiene la combinazione $(S = 0, R = 0)$ per cui in uscita si manterrà lo stato attuale.
* $>$ Quando invece `CLK=1` le porte AND presenteranno in uscita i valori di $S$ ed $R$ ($1 \cdot S = S$, $1 \cdot R = R$).

Si noti che per la realizzazione del flip flop SR si è utilizzato il latch SR NOR, la cui tabella della verità può essere ricopiata quando il CLOCK = 1.
Lo stato di memoria viene mantenuto a patto che o il CLK e S o CLK e R siano alti.

| CK | $S$ | $R$ | $Q_{n+1}$ |
| :---: | :---: | :---: | :---: |
| 0 | any | any | $Q_n$ |
| 1 | 0 | 0 | $Q_n$ |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | --- *(Stato proibito)* |

* **Realizzazione CMOS**:
  * È possibile realizzare il blocco combinatorio AND+NOR in un'unica porta complessa CMOS (AOI: And-Or-Invert) per minimizzare il numero di transistori.
  * Nel circuito completo del flip-flop SR a transistori: due rami invertenti incrociati ($Q$ e $\overline{Q}$) con pull-down aggiuntivi costituiti da due nMOS in serie per ramo: a sinistra serie $S$ e $CK$ verso massa sul nodo $Q$ (o $\overline{Q}$ a seconda della polarità); a destra serie $R$ e $CK$ verso massa.

Questo è il metodo realizzativo che prevede la minimizzazione del numero di porte.
Nell'analisi di questi circuiti conviene valutare i nodi intermedi perché così, supponendo che il nodo $A$ sia praticamente $S$ ed il nodo $B$ sia $R$, possiamo direttamente copiare la tabella della verità del latch SR in funzione di $A$ e $B$.
Quindi, avendo chiamato i nodi intermedi $A$ e $B$ (in una realizzazione con porte NAND in ingresso e Latch SR NAND a valle), possiamo ricavare la seguente tabella della verità:

| CLK | $S$ | $R$ | $A$ | $B$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | Any | Any | Any | Any | $Q_n$ | $\overline{Q_n}$ |
| 1 | 0 | 0 | 0 | 0 | $Q_n$ | $\overline{Q_n}$ |
| 1 | 1 | 0 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 | -- | -- |

*(Nota: nell'ultima riga della tabella originale è riportato `1 | 0 | 0 | 0 | 0 | -- | --` riferito al caso proibito).*

---

### Flip flop JK

Il flip flop JK è identico al flip flop SR con l'unica eccezione che l'ingresso che si aggiunge è praticamente l'uscita $\overline{Q}$ per la prima porta e l'uscita $Q$ per la seconda porta; vengono praticamente messi in retroazione gli stati d'uscita, riproponendoli alle porte di ingresso.
Il latch adoperato è il latch SR ad ingressi negati (praticamente il latch SR NAND).

* **Diagramma del circuito**:
  * Porta NAND (o AND nell'equivalente) superiore a 3 ingressi: $J$, $CK$, e feedback da $\overline{Q}$; uscita $A$ collegata a $S$ del latch.
  * Porta NAND (o AND nell'equivalente) inferiore a 3 ingressi: $K$, $CK$, e feedback da $Q$; uscita $B$ collegata a $R$ del latch.

Dalla sua struttura si capisce che il flip flop JK è simile al flip flop SR, tuttavia **la combinazione che prevede la retroazione che porta le uscite $Q$ e $\overline{Q}$ in ingresso permette di evitare lo stato proibito che si presentava quando veniva adoperato il flip flop SR.**

Quando si presenta la combinazione $(J = 1, K = 1)$ non vi è lo stato proibito ma vi sarà uno **stato di toggle**, ovvero uno stato di commutazione, che tornerà in uscita:
* $\rightarrow$ Uno stato alto $Q_{n+1} = 1$ se l'uscita all'istante precedente è bassa: $Q_n = 0$
* $\rightarrow$ Uno stato basso $Q_{n+1} = 0$ se quello precedente è alto: $Q_n = 1$.

In altre parole, tornerà lo stato precedente negato, diremo quindi che **per la combinazione $(J = 1, K = 1)$ il flip flop JK tornerà l'uscita negata $\overline{Q_n}$.**
[Si noti che ancora una volta si tiene in considerazione la colonna dello stato $Q_n$ per le uscite e non la colonna dello stato negato $\overline{Q_n}$].

**NB!** Si tenga presente che $J = S$ e $K = R$ e, dato che si usa il latch SR ad ingressi negati:
* $>$ se $J=S=1$ e $K=R=0$ si ha un reset, per cui l'uscita sarà resettata a 0
* $>$ se $J=S=0$ e $K=R=1$ si ha un set e l'uscita sarà settata a 1.
Esattamente al contrario di come accadrebbe per un normale latch (ad ingressi non negati).

Verifichiamo perché vi è lo stato di toggle; per farlo, dato che c'è una doppia negazione (una per la porta NAND e l'altra per l'ingresso del latch SR), conviene rimuovere quest'ultime per semplificare la trattazione, si noti che risultato non cambierà. Sostituiremo quindi:
* Le porte NAND con delle porte AND
* Il Latch SR ad ingressi negati (Latch SR NAND) con un Latch SR ad ingressi non negati (Latch SR NOR).

Analisi dei casi:

* **Quando il segnale clock è basso (`CLK=0`)** la porta AND tornerà 0 per qualsiasi ingresso, quindi $A=B=0$ e si manterrà lo stato.

| CLK | $J(S)$ | $K(R)$ | $A$ | $B$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | Any | Any | Any | Any | $Q_n$ | $\overline{Q_n}$ |

* **Quando il segnale di clock è alto (`CLK=1`)** le porte AND torneranno un risultato che dipende dai valori di $J$ e $K$ e dai valori retroazionati.
  * $>$ **Se $J$ e $K$ sono bassi $(J = 0, K = 0)$** si ottiene ancora un'uscita bassa dall'AND e si mantiene lo stato: $A=B=0$.
  * $>$ **Se $(J = 0 \text{ e } K = 1)$** avremo sicuramente $A=0$ perché è l'uscita di una AND avente ingresso $J=0$; $B$ invece vale $Q$ perché $K=1$ e $CLK=1$ e quindi l'AND a tre ingressi sarà:
    $$B = CLK \cdot K \cdot Q = 1 \cdot 1 \cdot Q = Q$$
    Supponendo $Q = 1$ avremo $B = CLK \cdot K \cdot Q = 1 \cdot 1 \cdot 1 = 1$.
    Pertanto $B = R$ e si tratta di un latch SR NOR, si ha la **situazione di reset** che porta a 0 l'uscita $Q_{n+1}$ quindi a 1 l'uscita negata $\overline{Q_{n+1}}$.
  * $>$ **Se $(J = 1 \text{ e } K = 0)$** avremo in uscita dalla II porta AND $B=0$ perché $K=0$:
    $$B = CLK \cdot K \cdot Q = 1 \cdot 0 \cdot Q = 0$$
    E dalla I porta:
    $$A = CLK \cdot J \cdot \overline{Q} = 1 \cdot 1 \cdot \overline{Q} = \overline{Q}$$
    Supponiamo stavolta che $Q = 0$, così che $\overline{Q} = 1$, ottenendo:
    $$A = CLK \cdot J \cdot \overline{Q} = 1 \cdot 1 \cdot 1 = 1$$
    Pertanto $A=S$ e si tratta di un latch SR NOR, si ha la **situazione di set** che porta l'uscita $Q_{n+1}$ a 1 e, di conseguenza, a 0 l'uscita negata $\overline{Q_{n+1}}$.
    *[Si noti che abbiamo supposto $B=Q=1$ nel caso di reset, se avessimo ottenuto $R=Q=0$ ci saremmo trovati nella situazione di mantenimento di memoria: $(R,S)=(0,0)$; la stessa cosa sarebbe accaduto se nel caso di set avessimo supposto $A=\overline{Q}=1$ qualora $Q=0$].*
  * $>$ **Se $(J = 1 \text{ e } K = 1)$** ci ritroviamo davanti alla nuova situazione che caratterizza il flip flop JK rispetto al flip flop SR.
    Dalla prima porta si ha:
    $$A = CLK \cdot J \cdot \overline{Q} = 1 \cdot 1 \cdot \overline{Q} = \overline{Q}$$
    Dalla seconda porta si ha:
    $$B = CLK \cdot K \cdot Q = 1 \cdot 1 \cdot Q = Q$$
    Chiaramente, essendo $\overline{Q}$ l'inverso di $Q$, ne consegue che il caso $(A, B) = (\overline{Q}, Q)$ implica necessariamente che $(A, B) = (0, 1)$ quando $Q = 1$ o che $(A, B) = (1, 0)$ quando $Q = 0$.
    Ne consegue allora che il latch SR continua a vedere le configurazioni in scrittura di set e reset:
    * $(A, B) = (0, 1) \rightarrow \text{Reset}$
    * $(A, B) = (1, 0) \rightarrow \text{Set}$

Tabella della verità completa:

| CLK | $J(S)$ | $K(R)$ | $A$ | $B$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ | Stato |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 0 | Any | Any | Any | Any | $Q_n$ | $\overline{Q_n}$ | Memoria |
| 1 | 0 | 0 | 0 | 0 | $Q_n$ | $\overline{Q_n}$ | Memoria |
| 1 | 0 | 1 | 0 | $Q$ | 0 | 1 | Reset |
| 1 | 1 | 0 | $\overline{Q}$ | 0 | 1 | 0 | Set |
| 1 | 1 | 1 | $\overline{Q_n}$ | $Q_n$ | $\overline{Q_n}$ | $Q_n$ | Toggle |

Questo flip flop JK non può essere utilizzato così come abbiamo visto poiché nel caso in cui $J=1, K=1, CLK=1$ si ha un'uscita molto oscillante: da un istante all'altro le uscite si alternano da 0 a 1 e viceversa.
Un apparente soluzione sarebbe quella di avere **un tempo di clock che sia minore del tempo di propagazione dell'intero circuito affinché non si abbia una commutazione immediata.**
Questa condizione prende il nome di **race around condition** e si crea perché viene messa in feedback l'uscita, portandola immediatamente in ingresso.
Per evitare ciò si dovrebbe interrompere il feedback, impedendo così all'uscita di ripresentarsi in ingresso; per applicare questa soluzione esistono due modi:
1. soluzione master-slave
2. flip flop che commutano sui fronti del segnale di clock

---

### Flip flop T

Il flip flop T (da "Time", dato che vengono utilizzati per realizzare i timer) si ottiene a partire dal flip flop JK, unendo i due input $J$ e $K$ e pilotandoli con il solo input "T".
Dato che $J$ e $K$ sono cortocircuitati, questo flip flop prevede solo due stati: quello in cui viene mantenuta la memoria e lo stato di toggle in cui viene una commutazione. Quindi questo flip flop ha solo due terminali: uno in ingresso ed uno in uscita (avremo in input "T" e il clock "CLK" ed in uscita lo stato "$Q$" e il negato "$\overline{Q}$").

* **Diagramma**: Flip-flop JK con gli ingressi $J$ e $K$ collegati insieme al singolo ingresso $T$, più il segnale $CK$.

* Quando `CLK=0` il flip-flop si "stacca", mantenendo il valore di memoria qualsiasi sia il valore di $T$.
* Quando `CLK=1` il flip flop è attivo e avremo che:
  * $>$ Se `T=1` avviene la **commutazione (stato di toggle)** e si ottiene in uscita la negazione dello stato precedente.
  * $>$ Se `T=0` viene mantenuto lo stato e in uscita viene ripresentato lo stato precedente.

Il flip flop di tipo T è l'elemento fondamentale dei contatori, nonché dei timer.

| CK | $T$ | $Q_{n+1}$ |
| :---: | :---: | :---: |
| 0 | any | $Q_n$ |
| 1 | 0 | $Q_n$ |
| 1 | 1 | $\overline{Q_n}$ |

Andando più nel dettaglio, lo stato di toggle si ottiene con:
* `CK = 1`
* `CK = 0`
* `CK` in salita (commutazione nel fronte di salita)
* `CK` in discesa (commutazione nel fronte di discesa)

---

### Flip flop D

Il flip flop D è anch'esso un flip-flop JK con gli ingressi cortocircuitati (infatti conta solo un terminale d'ingresso: "D"), con uno dei due ingressi negato rispetto all'altro.
Si ottiene quindi connettendo gli ingressi $J$ e $K$ e ponendo tra essi un inverter in modo da ottenere un unico ingresso $D$: $D = J = \overline{K}$ o, analogamente, $D = \overline{J} = K$.

* **Diagramma**: Flip-flop JK con $D$ collegato direttamente a $J$ e tramite un inverter a $K$, più l'ingresso $CK$.

Questo flip-flop può avere solo due ingressi: $D=0$ o $D=1$.
Lo stato di memoria è affidato al clock:
* Quando `CLK = 0` viene mantenuto lo stato di memoria a prescindere dal valore di $D$.
* Quando `CLK=1` lo stato in uscita dal flip flop di dipende direttamente dall'ingresso: $Q=D$.

| CK | $D$ | $Q_{n+1}$ |
| :---: | :---: | :---: |
| 0 | any | $Q_n$ |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Il flip flop D è l'elemento fondamentale nei registri\* a scorrimento.
*\*Registro: Cella di memoria coincidente con un flip-flop che memorizza un bit, è l'elemento di memoria più piccolo e risiede nel microprocessore. Ogni microprocessore, infatti, ha un certo numero di registri.*

Il clock:
* abilita la porta quando è 1
* disabilita la porta quando è 0
Ma nulla ci toglie di impostare il flip flop in maniera diversa.

---

## La race around condition

Quando abbiamo trattato il flip flop JK abbiamo accennato il problema della **race around condition** dovuto alla retroazione che riporta lo stato in ingresso.
Analizziamo questa condizione trattandola per un flip-flop tipo D ma, in generale, vale per tutti il flip flop JK (quindi anche per il flip flop JK e il flip flop T), in cui si ripone in ingresso lo stato di uscita $\overline{Q}$.

* **Diagramma**: Flip-flop D con l'uscita $\overline{Q}$ riportata all'ingresso $D$ attraverso un buffer/inverter con ritardo di propagazione $\tau_{loop}$ (o direttamente $\overline{Q}$ in retroazione su $D$), pilotato dal segnale $V_{CK}$.

Quando il clock è alto (`CLK=1`) il flip flop inizia a funzionare e, pressoché istantaneamente, prende l'uscita e la presenta in ingresso.
Chiaramente, viene impiegato un certo tempo di propagazione dovuto dal feedback, ma questo è praticamente irrisorio in quanto molto piccolo.
In questo caso se, fintanto che il clock è basso, si ha $Q = 0$, non appena il clock assumerà un valore alto, in un tempo di propagazione molto breve, l'ingresso "D" assumerà il valore $D = \overline{Q} = 1$.
Fintanto che il clock rimane alto (`CLK = 1`) il circuito, che impiega un tempo $\tau_{loop}$ più piccolo del periodo di clock, continua commutare tra 0 e 1 perché ogni volta varia l'uscita $Q$ e, di conseguenza, anche l'ingresso $D$.

* **Grafico temporale ($V_{CK}$ e $Q$ nel tempo $t$)**:
  * Durante l'impulso alto di $V_{CK}$, l'uscita $Q$ oscilla ripetutamente tra livello basso e livello alto con semiperiodo/periodo legato a $\tau_{loop}$.

Come si può notare dal grafico, entro il periodo di clock alto l'uscita oscilla tra 0 e 1. Questa condizione prende il nome di **race around condition**.
Per evitare questa condizione esistono due soluzioni:
1. struttura master-slave per i flip flop
2. flip flop Edge triggered, che lavorano solo sui fronti del segnale CLK

---

### 1. Struttura master-slave per i flip flop

Il primo metodo per rimediare alla race around condition prevede l'utilizzo di una **struttura master-slave** per i flip flop.
La struttura master-slave pone due oggetti uguali in cascata (in questo caso due flip flop identici in cascata); i due dispositivi, essendo collegati in cascata, condivideranno l'uscita del primo dispositivo con l'ingresso del secondo dispositivo e condivideranno anche il segnale di timing (il clock: CLK), con la particolarità che tra essi vi è un inverter, pertanto il segnale di clock del secondo è ottenuto dalla negazione del segnale di clock del primo (sono pilotati dal clock in maniera complementare).

* **Diagramma**: due flip-flop SR (Master a sinistra, Slave a destra). Le uscite $Q$ e $\overline{Q}$ del Master vanno agli ingressi $S$ e $R$ dello Slave. Il segnale $CK$ entra direttamente nel $CK$ del Master e, attraverso un inverter, nel $CK$ dello Slave.
  * Quando `CLK = 1`, funziona Master.
  * Quando `CLK = 0`, funziona Slave.

Supponiamo di applicare questa struttura ad un flip-flop SR per semplicità, dato che non vi è retroazione dello stato d'uscita ma, in generale, è applicabile a tutti i flip flop.
Quando si ha il segnale di clock alto gli ingressi $S$ ed $R$ fanno commutare le uscite;
Siccome le uscite $Q$ e $Q'$ sono collegate ad un secondo flip flop SR e quest'ultimo è staccato perché il suo segnale di clock è disattivato fintanto che il clock del flip flop che lo precede è alto (a causa dell'inverter), le uscite $Q$ e $\overline{Q}$ rimangono memorizzate in $S$ ed $R$, in ingresso allo slave.
Non appena il clock del primo flip flop (il master) va a 0 si attiva il clock del secondo flip flop (lo slave) e in ingresso si avranno le uscite del flip flop master.

Con questo funzionamento **master e slave non lavorano mai insieme** ma in maniera alternata perché i loro segnali di clock sono l'uno l'inverso dell'altro, per cui ne consegue che i due non potranno mai essere attivi contemporaneamente.
In questo modo non si ha la race around condition perché lo slave riceverà gli stati del master e quest'ultimi non potranno cambiare fintanto che il master sarà disattivato (ovvero fintanto che il clock dello slave si mantiene alto):
Se $CLK_{master} = 0$ allora $CLK_{slave} = 1$ in quanto $CLK_{master} = \overline{CLK_{slave}}$.

* **Diagramma temporale**:
  * `CLK_master`: onda quadra che alterna fasi alte (MASTER ACTIVE) e fasi basse (SLAVE ACTIVE).
  * `S`, `R`: segnali di ingresso che variano nel tempo.
  * `Q_M = S_S`: l'uscita del Master commuta durante la fase MASTER ACTIVE seguendo `S` e `R`, e rimane congelata durante la fase SLAVE ACTIVE.
  * `Q`: l'uscita finale dello Slave commuta solo all'inizio della fase SLAVE ACTIVE (sul fronte di discesa di `CLK_master`), copiando lo stato di `Q_M`.

| CK | $S$ | $R$ | $Q_{n+1}$ |
| :---: | :---: | :---: | :---: |
| 0 | any | any | $Q_n$ |
| $\sqcap$ (impulso) | 0 | 0 | $Q_n$ |
| $\sqcap$ (impulso) | 0 | 1 | 0 |
| $\sqcap$ (impulso) | 1 | 0 | 1 |
| $\sqcap$ (impulso) | 1 | 1 | --- |

In questo modo si ha una commutazione pilotata con il clock: quando il clock commuta allora commuta anche il flip flop, evitando che quest'ultimo commuti un numero indefinito di volte all'interno del periodo di clock.
La soluzione al problema è data dal fatto che il percorso input-output non è continuo grazie al collegamento mediante inverter dei segnali di clock dei flip flop, che permette di attivaarne uno disattivando l'altro.
Si noti che l'approccio master-slave è dispendioso in termini di area occupata poiché si devono usare due flip flop identici anziché uno, per questo motivo è utilizzato solo quando necessario.

A questo punto **non si parla più di clock che passa da 0 a 1 e/o viceversa, ma di clock che completa un intero ciclo** perché sarà solo quando il ciclo verrà concluso (e quindi quando CLK tornerà a zero) che il flip flop slave sarà attivo e potrà dare in uscita il corrispettivo output.
Fintanto che il master è attivo lo slave rimane disattivato ma mantiene il suo stato. Noi forniremo gli ingressi al master e sarà poi quest'ultimo a pilotare lo slave.
Si noti che nel grafico si è supposto che il clock vari sul fronte, in realtà non è così ma viene in maniera simile, pertanto assumere momentaneamente che ciò sia veritiero. Il cambiamento di segnale si deve avere a cavallo del fronte di discesa, quindi non avviene esattamente sul fronte.

La stessa struttura master-slave si può applicare al flip flop JK:
* **Diagramma**: due flip-flop JK in cascata (Master e Slave) con $CK$ diretto al Master e negato tramite inverter allo Slave.

| CK | $J$ | $K$ | $Q_{n+1}$ |
| :---: | :---: | :---: | :---: |
| 0 | any | any | $Q_n$ |
| $\sqcap$ | 0 | 0 | $Q_n$ |
| $\sqcap$ | 0 | 1 | 0 |
| $\sqcap$ | 1 | 0 | 1 |
| $\sqcap$ | 1 | 1 | $\overline{Q_n}$ |

In space i circuiti contenenti porte e flip flop risultano complessi, è difficile la corretta realizzazione a causa della race around condition. Per farlo funzionare servirebbe un clock molto piccolo così che il segnale arrivi a presentarsi in uscita ma non a retroazionarsi in ingresso.
Nella realtà la tecnica utilizzata per la realizzazione Master slave prevede un apposito Latch SR master slave.

---

### 2. Flip flop edge triggered

Un secondo metodo per ovviare alla race around condition è attraverso dei **circuiti che lavorano solamente sul fronte di salita o di discesa del Clock.**
Questo è possibile attraverso una particolare retroazione che sfrutta un ritardo di propagazione $\Delta T$, per fare in modo che il dispositivo commuti effettivamente nei fronti di clock.

Analizziamo un flip-flop SR/JK che commuta sul fronte di discesa del clock, che prende il nome di flip flop Edge Triggered (con "triggered" si intende la commutazione e con "edge" il fronte, sia esso di salita o di discesa).
Questo circuito sfrutta il ritardo introdotto dalle due porte NAND/AND, in questo modo gli stati $Q$ e $\overline{Q}$ che vengono ripresentati in ingresso subiscono un certo ritardo $\Delta T$.

* **Diagramma del circuito**:
  * Due porte NAND a 3 ingressi con ritardo $\Delta \tau$: la superiore riceve $J$, $CK$, $\overline{Q}$ e produce il nodo intermedio $A$; la inferiore riceve $K$, $CK$, $Q$ e produce il nodo intermedio $B$.
  * Per capire il funzionamento conviene "spostare" la negazione (i pallini), ottenendo un circuito equivalente con due porte NOR anziché il flip flop SR con ingressi negati:
    * NOR superiore: ingressi $A$ e $CK$, uscita $S$.
    * NOR inferiore: ingressi $B$ e $CK$, uscita $R$.
    * Le uscite $S$ e $R$ pilotano il Latch SR finale con uscite $Q$ e $\overline{Q}$.

Studiamo quindi il comportamento del circuito:

* **Quando il clock è basso (`CLK=0`)** l'uscita della porta NAND sarà fissa ad uno, quindi avremo:
  $$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(0 \cdot J \cdot \overline{Q})} = \overline{(0)} = 1$$
  $$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(0 \cdot K \cdot Q)} = \overline{(0)} = 1$$
  Di conseguenza, se in ingresso alla porta NOR abbiamo un valore alto (1) le sue uscite saranno basse:
  $$S = \overline{(A + CLK)} = \overline{(1 + 0)} = \overline{(1)} = 0$$
  $$R = \overline{(B + CLK)} = \overline{(1 + 0)} = \overline{(1)} = 0$$
  Poiché $S$ ed $R$ sono gli ingressi del latch SR, avremo che per questa combinazione verrà mantenuta lo stato di memoria, per cui $Q_{n+1} = Q_n$.

* **Quando il clock è alto (`CLK=1`)** l'uscita "A" dipenderà da $\overline{(J \cdot \overline{Q})}$ e "B" dipenderà da $\overline{(K \cdot Q)}$:
  $$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(1 \cdot J \cdot \overline{Q})} = \overline{(J \cdot \overline{Q})}$$
  $$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(1 \cdot K \cdot Q)} = \overline{(K \cdot Q)}$$
  Anche $S$ ed $R$ dipendono dal clock perché questo è il secondo ingresso della NOR; se il clock è fisso ad 1 l'uscita delle NOR è forzata 0:
  $$S = \overline{(A + CLK)} = \overline{(A + 1)} = \overline{(1)} = 0$$
  $$R = \overline{(B + CLK)} = \overline{(B + 1)} = \overline{(1)} = 0$$
  Quindi $A$ e $B$ diventano irrilevanti dal punto di vista dell'uscita perché $S$ ed $R$ rimangono a 0 fintanto che il clock è alto. Dato che $(S,R)=(0,0)$ il latch rimane nella configurazione di memoria: $Q_{n+1} = Q_n$.

| CLK | $J(S)$ | $K(R)$ | $A$ | $B$ | $Q_{n+1}$ | $\overline{Q_{n+1}}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | Any | Any | 1 | 1 | $Q_n$ | $\overline{Q_n}$ |
| 1 | Any | Any | $\overline{(J \cdot \overline{Q})}$ | $\overline{(K \cdot Q)}$ | $Q_n$ | $\overline{Q_n}$ |

Vediamo dunque cosa accade al circuito quando si ha una **commutazione**, studiamo come si comportano i segnali $A$ e $B$ quando il clock passa da 0 a 1 e da 1 a 0.

#### Analisi fronte di salita

Fintanto che il clock si trova a 0 si ha che $A=1$ e $B=1$, mentre in uscita dalle NOR si ha che $S=0$ ed $R=0$.
Successivamente, il clock sale verso il valore logico alto: `CLK=1`. A questo punto si ha:
$$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(1 \cdot J \cdot \overline{Q})} = \overline{(J \cdot \overline{Q})}$$
$$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(1 \cdot K \cdot Q)} = \overline{(K \cdot Q)}$$
Tuttavia la commutazione avviene dopo un certo tempo $\Delta T$, il tempo di propagazione delle NAND. Per cui $A$ e $B$ rimarranno alti almeno fino al tempo $\Delta T$ e dopodiché commuteranno. Non sappiamo a priori il valore di $A$ e $B$ dopo $\Delta T$ perché la commutazione dipende dallo stato: $A$ dipende da $\overline{Q}$ e $B$ dipende da $Q$.
Per quanto riguarda $S$ ed $R$, essi non commuteranno prima del delay introdotto dalla porta NAND ($\Delta T$), ma in generale non commuteranno poiché si ha sempre che:
$$S = \overline{(A + CLK)} = \overline{(A + 1)} = \overline{(1)} = 0$$
$$R = \overline{(B + CLK)} = \overline{(B + 1)} = \overline{(1)} = 0$$
Quindi anche sul fronte di salita si sa che $S$ ed $R$ si mantengono a 0 e, pertanto, qualsiasi siano i valori di $J$ e $K$, e quindi di $A$ e $B$, viene mantenuto lo stato di memoria: $Q_{n+1} = Q_n$. *(Fronte di salita: no commutazione).*

#### Analisi fronte di discesa

Vediamo adesso cosa accade quando il clock si trova sul fronte di discesa, quindi quando il clock parte da 1 e arriva a 0.
Quando il clock è alto non possiamo sapere a priori il valore di $A$ e $B$, che pertanto supporremo generici:
$$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(1 \cdot J \cdot \overline{Q})} = \overline{(J \cdot \overline{Q})}$$
$$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(1 \cdot K \cdot Q)} = \overline{(K \cdot Q)}$$
Dal momento in cui il valore del clock si abbassa, tendendo a 0, viene impiegato il ritardo di propagazione $\Delta T$ della porta NAND, che porterà $A$ e $B$ alti, forzandoli a 1:
$$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(0 \cdot J \cdot \overline{Q})} = \overline{(0)} = 1$$
$$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(0 \cdot K \cdot Q)} = \overline{(0)} = 1$$
Fintanto che dura il tempo $\Delta T$, $A$ e $B$ permangono nel loro stato e, successivamente, commutano, raggiungendo il valore 1.

Vediamo adesso come si comportano $S$ ed $R$:
$S$ si ottiene dall'uscita di una NOR; inizialmente il clock è alto, per cui sicuramente il segnale sarà basso, e la stessa cosa vale per $R$:
$$S = \overline{(A + CLK)} = \overline{(A + 1)} = \overline{(1)} = 0$$
$$R = \overline{(B + CLK)} = \overline{(B + 1)} = \overline{(1)} = 0$$
Per semplicità supporremo che la NOR non introduca alcun ritardo notevole, pertanto appena il clock si abbassa avremo che $S$ ed $R$ dipenderanno da $\overline{A}$ e $\overline{B}$ e, siccome viene impiegato un certo ritardo $\Delta T$, le uscite $A$ e $B$ non avranno ancora commutato (vedranno ancora il segnale di clock alto: `CLK = 1`), pertanto essi varranno $A = \overline{(J \cdot \overline{Q})}$ e $B = \overline{(K \cdot Q)}$, conoscendo questi valori possiamo scrivere:
$$S = \overline{(A + CLK)} = \overline{(A + 0)} = \overline{\overline{(J \cdot \overline{Q})}} = (J \cdot \overline{Q})$$
$$R = \overline{(B + CLK)} = \overline{(B + 0)} = \overline{\overline{(K \cdot Q)}} = (K \cdot Q)$$
Chiaramente la NOR introdurrà un ritardo, ma la progettazione avviene in modo tale che il ritardo della NAND ($\Delta T$) sia molto più grande del ritardo della NOR, che pertanto risulterà trascurabile.
Questo accade per tutta la durata di $\Delta T$, in cui il clock vale 0 ed il segnale vale "A" (o analogamente "B").
Non appena trascorre $\Delta T$ avremo il clock basso e i segnali $A$ e $B$ alti, ne consegue allora che $S$ ed $R$ sono bassi:
$$A = \overline{(CLK \cdot J \cdot \overline{Q})} = \overline{(0 \cdot J \cdot \overline{Q})} = \overline{(0)} = 1$$
$$B = \overline{(CLK \cdot K \cdot Q)} = \overline{(0 \cdot K \cdot Q)} = \overline{(0)} = 1$$
$$S = \overline{(A + CLK)} = \overline{(A + 1)} = \overline{(1)} = 0$$
$$R = \overline{(B + CLK)} = \overline{(B + 1)} = \overline{(1)} = 0$$

Solo sul fronte di discesa avviene questo, permettendoci di aprire una finestra di durata $\Delta \tau$ dove quei due input riescono a passare. In questa finestra:
* il set $S = \overline{Q} \cdot J$
* il reset $R = Q \cdot K$
Che sono le stesse equazioni del flip flop JK, quindi la tabella della verità è uguale a quella del JK, MA con una commutazione che avviene solo nel fronte di discesa.

| CK | $J$ | $K$ | $Q_{n+1}$ |
| :---: | :---: | :---: | :---: |
| any | any | any | $Q_n$ |
| $\uparrow$ | any | any | $Q_n$ |
| $\downarrow$ | 0 | 0 | $Q_n$ |
| $\downarrow$ | 0 | 1 | 0 |
| $\downarrow$ | 1 | 0 | 1 |
| $\downarrow$ | 1 | 1 | $\overline{Q_n}$ |

Il simbolo circuitale di un flip-flop JK Edge triggered è identico a quello del JK, con la caratteristica di avere un simbolo (triangolo) in corrispondenza dell'ingresso del segnale di clock quando il flip flop lavora sul fronte di salita (**Positive Edge Triggered**); se lavora sul fronte di discesa avviserà anche il pallino di negazione che lo precede (**Negative Edge Triggered**).

Con il flip flop Edge triggered si sfrutta il ritardo di propagazione della porta (che è noto) per temporizzare l'uscita. Il segreto sta nell'avere quattro porte in cascata a due a due aventi come ingresso lo stesso segnale di clock. La funzione delle porte in cascata è quella che a regime daranno sempre gli stessi valori; essendo in cascata vi sarà un istante temporale in cui le porte lavoreranno quasi in maniera opposta, quindi passa il segnale in uscita.

---

### Confronto tra struttura master-slave e flip flop edge triggered

* $\rightarrow$ La struttura **master-slave** ha bisogno di **un intero periodo di clock** per lavorare: esso memorizza quando il clock è alto (quando è acceso il master) e trasferisce quando il clock è basso (poiché il funzionamento prevede che lo slave si attiverà quando viene alimentato dal segnale di clock negato), quindi esegue due azioni differenti in un ciclo di clock.
* $\rightarrow$ L'**edge triggered** memorizza e trasferisce **nello stesso piccolo intervallo di tempo**: sul fronte riesce contemporaneamente a memorizzare e a trasferire.

* **Diagramma temporale di confronto**:
  * Segnali mostrati su 7 cicli di clock (`1`..`7`): `CK`, `J`, `K`, `Q [Master-Slave]`, `Q [Positive E.T]`, `Q [Negative E.T]`.
  * Nel ciclo `1`, mentre `CK` è alto, è presente uno **"Spike"** (disturbo impulsivo) sul segnale `J`.
  * Nel **Master-Slave**, questo disturbo porta a ripercussioni: viene sentito il rumore e viene erroneamente interpretato, portando al trasferimento dell'informazione allo slave al termine del ciclo (`1`), quindi lo slave setta alta l'uscita, avendo percepito $J=1$ e $K=0$.
  * Questo non accade nel **Negative Edge Triggered** e nel **Positive Edge Triggered**, perché lavorano sul fronte del clock per cui ciò che sta prima di esso non viene percepito; infatti l'edge trigger è più robusto ai disturbi rispetto al master slave.
  * L'unico problema che potrebbe accadere è che il disturbo in $J$ o $K$ si abbia esattamente sul fronte, ma ciò accade raramente.
  * Il master slave memorizza durante tutto il tempo in cui il clock rimane settato alto, ciò che registra lo trasferisce (grazie allo slave) quando il segnale è basso. Gli edge triggered commutano esattamente sul fronte, ignorando ciò che ci sta prima.

---

## Registri a scorrimento (shift register)

I registri sono dispositivi in grado di memorizzare byte, nascono quindi dall'unione di più dispositivi in grado di memorizzare singoli bit.
Normalmente i registri sono a 8/16/32 bit, per ogni bit da memorizzare viene impiegato un flip-flop.

Esistono diversi modi per accedere ai registri sia in scrittura che in lettura:
* **Modo parallelo**:
  * $\checkmark$ ciò permette una velocità vantaggiosa
  * $\times$ di controparte, si ha un numero elevato di linee per il collegamento in parallelo.
  Basti pensare che per un registro a 32 bit serviranno 32 linee per collegare i flip flop, questo potrebbe non essere un problema se la comunicazione è interna alla CPU, poiché le interconnessioni sono molto veloci, ma diventa un problema per i collegamenti esterni alla CPU.
* **Collegamento seriale** (eseguendo prima un'operazione e poi l'altra):
  * $\times$ questo comporta una velocità diminuita
  * $\checkmark$ ma diminuisce anche il numero di linee.
  In questo modo la lettura/scrittura: una volta che avviene la scrittura nel primo flip-flop, per scrivere un secondo bit si ha uno scorrimento: il primo bit viene spostato nel secondo flip flop ed il primo flip flop sarà pronto per memorizzare il nuovo bit in ingresso.
  In maniera simile avviene la lettura, l'unico inconveniente è quello che la lettura può avvenire una sola volta perché, una volta letta, l'informazione viene distrutta.

Gli shift register sono registri seriali che impiegheranno **flip flop tipo D** come celle elementari.
Tali flip flop sono sincronizzati da un **unico segnale di clock che abilita o disabilita la scrittura o la lettura**; tipicamente, per essere più precisi, il clock lavora sui fronti di salita o discesa (flip flop D edge triggered).

Tali registri si possono classificare in funzione degli input e di output:

* **PIPO (Parallel Input Parallel Output)**:
  Lo shift register conta tanti PIN in input quanti sono i flip flop: si hanno $n$ ingressi $D$ ed $n$ uscite $Q$. I flip flop non comunicano tra loro e sono sincronizzati dal clock.
  * *Diagramma*: 4 flip-flop D ($D_3..D_0$, $Q_3..Q_0$) con ingressi $D$ indipendenti, uscite $Q$ indipendenti e linea $CK$ comune.

* **SISO (Serial Input Serial Output)**:
  Lo shift register SISO prevede un solo ingresso $D$ ed un'unica uscita $Q$. Quando è abilitata la scrittura, l'uscita del primo flip flop va in ingresso al secondo flip-flop, che andrà in ingresso al terzo, etc... Fin quando non viene raggiunto l'ultimo flip-flop, e quindi l'uscita, poiché i flip-flop sono connessi e comunicano tra loro e sono sincronizzati dallo stesso clock.
  * *Diagramma*: 4 flip-flop D in cascata ($Q$ di ciascuno collegata al $D$ del successivo), ingresso $D$ sul primo, uscita $Q$ dall'ultimo, $CK$ comune.
  * *Esempio*: Per inserire `1 0 1 1` servono 4 colpi di clock (`1 x x x` $\to$ `1 1 x x` $\to$ `0 1 1 x` $\to$ `1 0 1 1`).

* **SIPO (Serial Input Parallel Output)**:
  In questo caso si hanno ingressi in serie, per cui vi è un solo ingresso nel registro e i flip flop saranno connessi in cascata, ma il nodo di uscita di ogni flip-flop viene presentata come uscita del registro, che conterrà quindi $n$ uscite con "n" numero di flip flop.
  * *Diagramma*: 4 flip-flop D in cascata con ingresso seriale $D$ sul primo, uscite parallele prelevate da tutti e quattro ($Q_3, Q_2, Q_1, Q_0$), $CK$ comune.

* **PISO (Parallel Input Serial Output)**:
  Più complesso è invece il registro che prevede più ingressi in parallelo ed un'unica uscita seriale.
  Questa realizzazione avviene con un **mux (multiplexer)** pilotato da un bit di selezione. Il multiplexer seleziona l'uscita con la seguente funzione:
  $$Y = (A \cdot sel) + (B \cdot \overline{sel})$$
  Se `sel=1` esce $A$ altrimenti $B$. Il mux permette di scegliere se connettere i pin in input al bus dati da cui arrivano in parallelo i dati in ingresso oppure se connetterlo all'uscita del flip flop precedente, dato che l'uscita si sposta lungo i flip flop, essendo questi connessi in serie.
  Si ha il segnale di ingresso $load/\overline{shift}$ che funziona così:
  * quando vale 1 (*load*) si attivano gli ingressi $D$, che vengono caricati in parallelo al bus dati.
  * quando vale zero (*shift*) si collegano gli ingressi $D$ alle uscite precedenti così che l'uscita seriale $Q$ venga passata all'ultimo flip flop.
  * *Diagramma*: 4 flip-flop D con ingressi $D$ preceduti da un multiplexer 2:1 ciascuno, controllato da $Load/\overline{Shift}$. Un ingresso del mux riceve il dato parallelo ($D_3..D_0$), l'altro l'uscita $Q$ del flip-flop precedente. L'uscita seriale $Q$ è prelevata dall'ultimo flip-flop.

Si noti che questi esempi trattati permettono lo scorrimento solo a destra, nella realtà gli scorrimenti sono previsti sia a destra che a sinistra. Ricordiamo che per uno shift a sinistra si deve moltiplicare per due mentre per uno shift a destra si dividerà per due nel sistema binario.
Si dovrebbero ricreare i collegamenti che permettono lo shift a sinistra; la realizzazione non è eccessivamente complessa, è realizzabile anche in ambito di simulazione al computer.
È possibile lavorare con shift register customizzati che combinano le quattro strutture appena viste.

---

## I counters

I contatori sono registri addetti a contare in binario: `[000 001 010 011 100 ...]`.
Funziona adoperando dei **flip flop tipo T Negative Edge Triggered**, se non ha queste caratteristiche il circuito non funziona: è fondamentale che la commutazione del clock avvenga sul fronte di discesa.
Quando il counter deve contare l'ingresso $T$ deve essere alto: `T=1`. Così facendo il flip-flop è in configurazione di toggle; ogni volta che il clock raggiunge il fronte negativo i flip flop T commutano.
La commutazione avviene in modo che il primo flip flop commuti con il segnale di clock e tutti gli altri flip flop collegati in cascata ad esso commuteranno in funzione della sua uscita.
Nello specifico, **solo il primo flip flop commuterà in funzione del segnale di clock, tutti gli altri flip flop prenderanno come segnale di clock l'uscita del flip flop precedente e commuteranno in funzione ad esso.**

* **Diagramma del circuito (contatore a 3 bit)**:
  * 3 flip-flop T Negative Edge Triggered in cascata, tutti con ingresso $T = '1'$.
  * Il primo flip-flop riceve $CK$ sul pin di clock e produce $Q_0$.
  * Il secondo flip-flop riceve $Q_0$ sul pin di clock e produce $Q_1$.
  * Il terzo flip-flop riceve $Q_1$ sul pin di clock e produce $Q_2$.

Supponiamo di avere un contatore a 3 bit, quindi con 3 flip flop tipo T, quindi avremmo bisogno di 8 cicli di clock ($2^3 = 8$) per contare da 0 a 7.
Di questo clock identifichiamo i fronti di discesa. Saranno fondamentali per capire quando avviene la commutazione dei flip flop T Negative Edge triggered.

Analizziamo quindi le uscite dei flip flop T:
* **$Q_0$** commuta ad ogni fronte di discesa del clock, partirà da zero e commuterà ad ogni fronte di discesa.
* Come abbiamo detto, la commutazione del secondo flip flop avviene in funzione dell'uscita del primo flip flop e non del segnale di clock, quindi **$Q_1$** commuterà sul fronte di discesa dell'uscita $Q_0$.
* Come possiamo osservare il secondo flip flop commuta più lentamente, effettivamente ciò rispecchia la **conta binaria**: la cifra meno significativa (uscita del I flip flop: $Q_0$) varia ad ogni numero, quindi ad ogni ciclo di clock, mentre la cifra successiva (uscita del II flip flop: $Q_1$) varia ogni due cicli. Ci aspettiamo quindi che il terzo flip flop commuti ancora più lentamente.
* Il terzo flip flop (**$Q_2$**) commuta solo sul fronte di discesa dell'uscita del secondo flip flop ($Q_1$).

Possiamo scrivere i valori logici assunti dalle tre uscite dei flip flop ed osservare che ad ogni ciclo di clock viene incrementato il contatore:

| N° Ciclo di clock | $Q_2$ | $Q_1$ | $Q_0$ | Numero decimale |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 2 |
| 3 | 0 | 1 | 1 | 3 |
| 4 | 1 | 0 | 0 | 4 |
| 5 | 1 | 0 | 1 | 5 |
| 6 | 1 | 1 | 0 | 6 |
| 7 | 1 | 1 | 1 | 7 |
