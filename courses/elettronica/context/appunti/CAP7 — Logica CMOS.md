# 7. La logica CMOS

Fino ad ora abbiamo visto come realizzare un circuito logico come l'inverter con l'utilizzo di un MOSFET ed una resistenza; questa logica è chiamata **logica RTL: Resistor-Transistor Logic**. Ad oggi questa logica è molto obsoleta; si basa su un resistore di un solo tipo (NMOS o PMOS) e una serie di resistori.

Un'altra tecnologia usata era quella ad **NMOS completo**, che impiega al posto di una resistenza un secondo **NMOS a svuotamento** che funge da resistenza non lineare. Il vantaggio nell'utilizzo di un NMOS a svuotamento al posto della resistenza sta nella sua integrazione: essendo più piccolo di una resistenza è più facilmente integrabile. Con questa tecnologia è nato il processore Intel 4004.

La rivoluzione però si ebbe con la tecnologia **complementary MOS: CMOS**, che prevedeva l'impiego combinato di un **transistore NMOS** ed un **transistore PMOS** nella stessa fetta di silicio. La CMOS si sviluppò anche perché il PMOS può essere realizzato con i passi dell'NMOS e con l'aggiunta di processi che non rendevano troppo complessa la produzione.

Inizialmente la tecnologia CMOS venne usata perché presentava la caratteristica di godere di una **bassa dissipazione**, grazie ad una rete di NMOS inferiore ed una rete di PMOS superiore; ciò rende la struttura più complessa ma permette una bassa dissipazione, poiché le due reti si alternano dissipando così meno potenza. Inoltre, come vedremo, i circuiti CMOS hanno una **potenza statica pari a zero**, il che vuol dire che non consumano corrente al di fuori della commutazione, differentemente dalla tecnologia RTL che prevede delle dissipazioni anche quando la rete si mantiene in uno stato fisso.

Questa tecnologia venne quindi applicata soprattutto quando era richiesta una bassa dissipazione; non venne inizialmente considerata in altri casi per la sua struttura complessa. Dato che il numero di transistor era contenuto, non vi era ancora bisogno di utilizzare la tecnologia CMOS perché le dissipazioni erano contenute; ad oggi si dissiperebbe troppa energia con una tecnologia RTL, il che l'ha resa obsoleta.

Ad oggi infatti il processo CMOS è quello **più utilizzato**: seppur non sia il più veloce, è in grado di garantire un buon **compromesso tra velocità, dissipazione e capacità di integrazione**.

La tecnologia CMOS impiega solo NMOS e PMOS; nello specifico troveremo sempre, per ogni porta logica, una **rete superiore di PMOS** ed una **rete inferiore di NMOS**. Il numero di transistor per ogni rete dipende, chiaramente, dalla porta che si vuole realizzare.

> **NOTA:** quando si parla di dissipazione, ci riferiamo a quella statica; quella dinamica, che si presenta durante la commutazione, rimane, difatti più commutano, più dissipano.

---

## L'Inverter CMOS

L'inverter in tecnologia CMOS viene realizzato con dispositivi complementari: **nella parte inferiore vi è una rete formata da un solo NMOS e nella parte superiore vi è una rete formata da un solo PMOS**.

I source dei due dispositivi sono collegati alle rispettive alimentazioni:
- Il **PMOS** ha il source collegato all'alimentazione ($V_{DD}$).
- L'**NMOS** ha il source collegato a massa ($V_{SS} = 0$).

Per semplificazione i bulk di entrambi i transistor sono collegati ai source, onde evitare l'effetto body; quindi anche essi saranno collegati alle rispettive alimentazioni.

### Schema circuitale dell'Inverter CMOS
- **Topologia:** Un transistore PMOS ($M_P$) in alto (rete superiore) in serie con un transistore NMOS ($M_N$) in basso (rete inferiore) tra $V_{DD}$ e $V_{SS} = 0$.
- **Connessioni:**
  - $M_P$ (PMOS): Source collegato a $V_{DD}$, Gate collegato all'ingresso $X$, Drain collegato al nodo di uscita $Y$.
  - $M_N$ (NMOS): Drain collegato al nodo di uscita $Y$, Gate collegato all'ingresso $X$, Source collegato a massa ($V_{SS} = 0$).
  - I due Gate sono cortocircuitati insieme e pilotati dall'ingresso $X$; i due Drain sono cortocircuitati insieme e formano l'uscita $Y$.

### Comportamento del circuito

Il comportamento di questo inverter è facilmente deducibile se si pensano i transistor come degli **interruttori pilotati**, dato che si tratta di un circuito digitale.

Per la trattazione avremo bisogno delle tensioni di soglia per dedurre il funzionamento dei transistor; come sappiamo, per trattare con le stesse quotazioni i due transistor avremo una soglia $V_{TN}$ per l'NMOS ed una soglia $|V_{TP}|$ per il PMOS, e supporremo che esse siano uguali: $V_{TN} = |V_{TP}|$.

#### Caso 1: Tensione in ingresso alta ($X = 1$, $V_X = V_{DD}$)
Se la tensione in ingresso è alta ($X = 1$): $V_X = V_{DD}$ e quindi la tensione sarà maggiore della tensione di soglia: $V_X > V_{TN}$ (quindi $V_X > |V_{TP}|$). In questo scenario abbiamo la seguente situazione ($V_{GS} = V_{GSN} = V_{DD}$, dove $V_{GSN}$ è la tensione Gate-Source del transistor N):

- **L'NMOS si trova in regione di triodo** poiché vale la condizione $V_{GS} > V_{TN}$, quindi l'NMOS sarà **ON** e si comporterà come un resistore $R_{ON}$ pilotato in tensione (di resistenza comunque bassa). Siamo certi che si trovi in triodo perché non può essere in saturazione: la tensione è molto alta e il valore per il quale si finisce in saturazione $V_{DSAT} = V_{DD} - V_{TN}$ si troverà più in basso rispetto al valore della tensione in input: $V_{DSAT} = V_{DD} - V_{TN} < V_{DD} = V_X$.
- **Il PMOS si trova in regione di cutoff.** Ricorda: $V_{SG} = -V_{GS}$, per cui se $V_{GS} > V_{TN} \to (-V_{SG}) > V_{TN} \to V_{SG} < V_{TN}$ e poiché $V_{TN} = |V_{TP}|$ avremo $V_{SG} < |V_{TP}|$ ($V_{SG} = V_{SGP} = 0$, tensione Source-Gate del transistor P). Questo significa che il PMOS sarà **OFF** e si comporterà come un **circuito aperto**.

Quindi in questo scenario la parte inferiore del circuito (con l'NMOS) è attiva, che porterà l'uscita a $0$, creando un percorso resistivo da massa ($V_{SS} = 0$) all'uscita $Y$ (concorde al funzionamento della porta NOT: all'ingresso alto corrisponde un'uscita bassa) e la parte superiore (con il PMOS) è disattivata.

*Circuito equivalente per $X = 1$ ($V_X = V_{DD}$):*
- Tra $V_{DD}$ e $Y$: interruttore aperto (PMOS OFF).
- Tra $Y$ e $V_{SS} = 0$: resistore $R_{ON}$ (NMOS ON).

#### Caso 2: Tensione in ingresso bassa ($X = 0$, $V_X = V_{SS} = 0\text{ V}$)
La situazione duale si trova quando la tensione in ingresso è bassa ($X = 0$): $V_X = V_{SS} = 0\text{ V}$. In questa situazione avremo:

- **L'NMOS si trova in regione di cutoff** poiché ($V_{GSN} = 0$) non viene verificata la condizione di triodo (né tantomeno quella di saturazione dato che $V_X = 0 \to V_{GS} = V_X < V_{TN}$); ne consegue quindi che non si forma il canale tra drain e source, pertanto l'NMOS rimarrà in **OFF**, comportandosi come un **circuito aperto**.
- **Il PMOS si trova in regione di triodo.** Ricorda: $V_{SG} = V_{SGP} = V_{DD}$, per cui se $V_{GS} < V_{TN} \to (-V_{SG}) < V_{TN} \to V_{SG} > V_{TN}$ e poiché $V_{TN} = |V_{TP}|$ avremo $V_{SG} > |V_{TP}|$; ne consegue dunque che il PMOS è **ON** e si comporta esattamente come l'NMOS nel caso precedente: il suo comportamento sarà quello di un resistore $R_{ON}$ pilotato in tensione.

In questo scenario la parte superiore del circuito (con il PMOS) risulterà accesa e porterà la tensione in uscita al valore alto $V_{DD}$, creando un percorso resistivo da $V_{DD}$ all'uscita $Y$ (concorde al funzionamento della porta NOT: all'ingresso basso corrisponde un'uscita alta) e la parte inferiore (con l'NMOS) sarà spenta.

*Circuito equivalente per $X = 0$ ($V_X = V_{SS}$):*
- Tra $V_{DD}$ e $Y$: resistore $R_{ON}$ (PMOS ON).
- Tra $Y$ e $V_{SS} = 0$: interruttore aperto (NMOS OFF).

---

### Complementarietà, dissipazione e capacità di Pad

NMOS e PMOS sono complementari: se uno è ON l'altro è OFF e viceversa. Quando la parte superiore del PMOS crea un percorso resistivo da $V_{DD}$ all'uscita $Y$ la parte inferiore dell'NMOS sarà staccata; in questo modo in uscita dal circuito vi sarà il valore logico alto in funzione di un ingresso basso. Viceversa, quando la parte superiore con i PMOS è staccata la parte inferiore crea un percorso resistivo da massa $V_{SS} = 0$ all'uscita $Y$; in questo modo in uscita dal circuito vi sarà il valore logico basso in funzione di un ingresso alto.

Questo comportamento è stato studiato sugli inverter ma vale per qualsiasi porta logica basata su tecnologia CMOS: **qualunque sia la logica con la tecnologia CMOS vi sarà sempre una parte ON e l'altra OFF**: se è ON la rete superiore con i PMOS è staccata la parte complementare inferiore con gli NMOS e viceversa.

**Si noti che non scorre mai corrente:** non scorre corrente né tra rete PMOS e rete NMOS poiché almeno uno dei due si trova in OFF, né nel ramo di uscita perché c'è un gate.

Quando si crea un chip in cui opera una porta logica si connette il PIN in uscita dalla porta con una zona del chip chiamata **Pad** mediante un filo d'oro detto **Bonding** (nel diagramma: `PORTA` $\to$ `PIN IN` $\to$ filo `BOUNDING` $\to$ `PAD` connesso a una capacità verso massa). Pilotare un circuito così fatto non è semplice come pilotare una singola porta a causa degli effetti capacitivi elevati del Pad rispetto alla singola porta.

La difficoltà sta nel tempo di switching: quando si passa da $1$ a $0$ logico si ha una carica e scarica del condensatore. La costante di tempo $\tau$ dipende anche dal resistore $R_{ON}$, il valore resistivo che assume un transistor quando si trova in regione di triodo, quindi più è grande questo valore resistivo e più tempo si impiega.

Se si aumenta la dimensione della porta per diminuire la resistenza $R_{ON}$, aumenta anche la capacità e ciò si ripercuote sulla porta che la precede; vedremo come creare dei buffer che, mediante sequenze di inverter, gestiscono al meglio gli effetti capacitivi.

Nello switching per ottenere prima uscita alta e poi una bassa si possono avere delle dissipazioni indesiderate; nel passaggio dal modello (1) ($X=0$, PMOS $R_{ON}$, NMOS aperto) al modello (2) ($X=1$, PMOS aperto, NMOS $R_{ON}$) può accadere che:
- per un momento entrambi i transistor PMOS ed NMOS sono **OFF**, quindi **non si ha alcuna dissipazione**;
- per un momento entrambi i transistor PMOS ed NMOS sono **ON**: ne consegue **un'ulteriore dissipazione di potenza**.

Quest'ultima situazione è da evitare perché porta ad una dissipazione in più ed inutile.

---

## Fabbricazione degli inverter CMOS

### Struttura fisica (sezione trasversale)
- Si parte da un **substrato di tipo p** sul quale viene realizzato il **transistore NMOS** (sinistra) e, all'interno di una sacca di tipo n detta **n-well** (destra), viene costruito il **transistore PMOS**.
- **NMOS:** due sacche di tipo $n^+$ formano i terminali di Source ($S$) e Drain ($D$). Una terza sacca di tipo $p^+$ forma il contatto ohmico connesso al substrato (Bulk $B$), collegato a $V_{SS} = 0\text{ V}$ insieme al Source $S$.
- **PMOS (nella n-well):** due sacche di tipo $p^+$ formano i terminali di Drain ($D$) e Source ($S$). Una sacca di tipo $n^+$ forma il contatto ohmico connesso all'n-well (Bulk $B$), collegato a $V_{DD} = 2.5\text{ V}$ insieme al Source $S$.
- Tra i Gate e i substrati troviamo l'ossido. I due Gate sono collegati a $v_I$; i due Drain ($n^+$ dell'NMOS e $p^+$ del PMOS) sono collegati insieme a $v_O$.

Nella sua forma più semplice si parte da un substrato di tipo p dentro il quale è successivamente costruita la n-well. Il PMOS è costruito in una sacca di tipo n all'interno del substrato di tipo p, questa sacca viene detta **n-well**. Gli NMOS invece si trovano tutti collegati al substrato di tipo p.

Nell'NMOS due sacche di tipo $n^+$ formano i terminali di drain e source ed una terza sacca di tipo $p^+$ forma il contatto ohmico connesso al substrato (e in maniera duale la stessa cosa accade nel PMOS nella n-well). Questa peculiarità strutturale viene creata durante la stessa fase di creazione, avvalorando l'abbattimento dei costi introdotto dal CMOS.

Come si può notare, **source e bulk sono connessi tra loro**, in questo modo non si ha effetto body. Possiamo anche notare che l'NMOS è alimentato da $V_{SS} = 0\text{ V}$ mentre il PMOS è alimentato da $V_{DD} = 2.5\text{ V}$.

In digitale per semplicità i bulk non vengono connessi al source, bensì a massa/alimentazione: se si hanno due transistor in cascata, il transistor in alto ha il source connesso al drain del transistor sottostante, che verrà comunque connesso a massa, quindi i bulk vengono sempre connessi all'alimentazione. In questo modo si ha l'effetto body ma ciò conta poco perché il transistor deve funzionare da interruttore correttamente. In un inverter bulk e source sono connessi ma per strutture più complesse ciò non accade, ad esempio non accade per la NOR o per la NAND in cui i bulk sono connessi alle alimentazioni $V_{SS}$ e $V_{DD}$.

Come detto, tra $V_{DD}$ e $V_{SS}$ non c'è alcun percorso e la dissipazione di potenza è solo dinamica; quella statica è nulla dato che si ha dissipazione solo nello switching alto/basso.

---

## Ripasso e premesse (Regioni di funzionamento)

### NMOS
Con $V_{GS} = V_{IN}$ e $V_{DS} = V_{OUT}$:
- **CUTOFF:** $V_{GS} < V_{TN} \implies V_{IN} < V_{TN}$
- **SATURAZIONE:** $V_{GS} > V_{TN}$ e $V_{DS} > V_{GS} - V_{TN} \implies V_{IN} > V_{TN}$ e $V_{OUT} > V_{IN} - V_{TN}$
- **TRIODO:** $V_{GS} > V_{TN}$ e $V_{DS} < V_{GS} - V_{TN} \implies V_{IN} > V_{TN}$ e $V_{OUT} < V_{IN} - V_{TN}$

### PMOS
Con $V_{SG} = V_{DD} - V_{IN}$ e $V_{SD} = V_{DD} - V_{OUT}$:
- **CUTOFF:** $V_{SG} < |V_{TP}| \implies V_{DD} - V_{IN} < |V_{TP}| \implies V_{IN} > V_{DD} - |V_{TP}|$
- **SATURAZIONE:** $V_{SG} > |V_{TP}|$ e $V_{SD} > V_{SG} - |V_{TP}| \implies V_{IN} < V_{DD} - |V_{TP}|$ e $V_{OUT} < V_{IN} + |V_{TP}|$
  *(perché $V_{DD} - V_{OUT} > V_{DD} - V_{IN} - |V_{TP}| \implies -V_{OUT} > -V_{IN} - |V_{TP}| \implies V_{OUT} < V_{IN} + |V_{TP}|$)*
- **TRIODO:** $V_{SG} > |V_{TP}|$ e $V_{SD} < V_{SG} - |V_{TP}| \implies V_{IN} < V_{DD} - |V_{TP}|$ e $V_{OUT} > V_{IN} + |V_{TP}|$

---

## Transcaratteristica dell'Inverter CMOS

Vediamo come calcolare la transcaratteristica di questo inverter: ipotizzando di far variare la tensione in ingresso $v_{in}$ dal valore GND (massa: $V_{SS} = 0$) al valore massimo $V_{DD} = 5\text{ V}$ e $V_{TN} = |V_{TP}| = 1\text{ V}$, vediamo come si comporta in uscita.

### Regione (1): $v_I < V_{TN}$
Supponiamo che inizialmente la tensione in ingresso alla porta sia bassa: $V_{IN} < V_{TN}$.
In questa prima regione (1) avremo l'**NMOS in cutoff** poiché $v_{in} < V_{TN}$. Quando quest'ultimo è in cutoff, il **PMOS si trova sicuramente in triodo** perché l'NMOS è un circuito aperto; di conseguenza $v_{out}$ è direttamente collegata a $V_{DD}$, quindi la tensione è maggiore di $|V_{TP}|$ dato che $V_{SG} = V_{DD} - v_{in} > |V_{TP}|$.

- **Grafico (Regione 1):** Nel piano $(V_{IN}, V_{OUT})$, per $0 \le V_{IN} < V_{TN}$, la curva è piatta al valore massimo $V_{OUT} = V_{DD}$.
- **Circuito equivalente:** PMOS in regione di TRIODO ($R_{ON}$ tra $V_{DD}$ e $Y = V_{OUT}$), NMOS in regione di CUTOFF (aperto tra $Y$ e $V_{SS}$).

### Regione (2): $V_{TN} < v_I \le v_o - |V_{TP}|$
Aumentiamo la tensione in ingresso, ritrovandoci così nella regione (2); superata la tensione di soglia, l'**NMOS inizia a condurre** trovandosi nella regione di **saturazione**: $V_{DSAT} = (V_{GS} - V_{TN})$ è molto piccola ma $v_{DS}$ è molto grande, ciò comporta che il **PMOS si mantiene in triodo** mentre l'NMOS inizia ad uscire dalla regione di cutoff comportandosi come un **generatore di corrente**, mantenendo costante la corrente che lo attraversa ($I_N \propto (V_{IN} - V_{TN})^2$).
Il PMOS si comporterà come un resistore $R_{ON}$ dato che è in triodo.
In questa regione la tensione in uscita inizia a diminuire: nello specifico la tensione in ingresso cresce e quella in uscita diminuisce.

- **Grafico (Regione 2):** Nel piano $(V_{IN}, V_{OUT})$, a partire da $V_{IN} = V_{TN}$, la curva scende dolcemente (concavità verso il basso) fino all'intersezione con la retta $V_{OUT} = V_{IN} + |V_{TP}|$ (confine tra triodo e saturazione del PMOS).
- **Circuito equivalente:** PMOS in TRIODO ($R_{ON}$ tra $V_{DD}$ e $Y = V_{OUT}$), NMOS in SATURAZIONE (generatore di corrente $I_N \propto (V_{IN} - V_{TN})^2$ verso $V_{SS}$).

### Regione (3): $v_I \approx V_{DD}/2$
Aumentando la tensione in ingresso anche il **PMOS entra in regione di saturazione**; affinché ciò accada si deve verificare la condizione: $V_{SD} > V_{SDSAT}$.
$$v_{SD} = V_{DD} - v_o, \qquad v_{SDSAT} = V_{SG} - |V_{TP}| = V_{DD} - v_I - |V_{TP}|$$
Per cui avremo:
$$v_{SD} > V_{SDSAT} \to (V_{DD} - v_o) > V_{DD} - v_I - |V_{TP}| \to -v_o > (-v_I - |V_{TP}|) \implies \boxed{v_o < v_I + |V_{TP}|}$$
La retta $v_{out} = v_{in} + |V_{TP}|$ è una retta shiftata verso l'alto di $|V_{TP}|$ che suddivide il piano in due: al di sopra di essa il PMOS si trova in regione di triodo, al di sotto di essa si trova in saturazione.

La stessa cosa accade all'NMOS: anch'esso raggiungerà la condizione di triodo e uscirà dalla saturazione. In saturazione accade che $v_{DS} > V_{DSSAT}$:
$$v_{DS} = v_o, \qquad V_{DSAT} = v_{GS} - V_{TN} = v_I - V_{TN}$$
Per cui avremo:
$$\boxed{v_o > v_I - V_{TN}}$$
La retta $v_{out} = v_{in} - V_{TN}$ è una retta shiftata verso il basso di $V_{TN}$ e separa la regione di saturazione dell'NMOS (sopra) da quella di triodo (sotto).

Tra queste due rette si trova la **regione (3)**: i dispositivi PMOS ed NMOS si comportano come **due generatori di corrente** ($I_P \propto (V_{DD} - V_{IN} - |V_{TP}|)^2$ e $I_N \propto (V_{IN} - V_{TN})^2$).
In una situazione ideale in cui non si ha l'effetto di modulazione della lunghezza di canale si otterrebbe una retta perfettamente perpendicolare all'asse $x$ (pendenza infinita, resistenza di Norton infinita $R_N = \infty$); aggiungendo tale effetto la tensione in uscita subisce un'inclinazione. In questa regione non si lavora perché vi è un'alta sensitivity ed una variazione in ingresso porta ad un'uscita instabile (infatti in digitale si adoperano PMOS ed NMOS in triodo e in cutoff, non in saturazione!).

> **NOTA:** Il tratto tracciato nella regione (3) non è detto che sia esattamente al centro ($V_{DD}/2$): può essere spostato e lo spostamento dipende dai fattori di forma (dalla progettazione, dal dispiegamento delle regioni nei substrati).

### Regione (4): $v_o + V_{TN} < v_I \le V_{DD} - |V_{TP}|$
Continuando ad aumentare la tensione in ingresso $v_{in}$ ci troviamo nella regione (4): il **PMOS permane in saturazione** mentre l'**NMOS entra in regione di triodo**. In questa regione l'ingresso sarà alto ma comunque compreso tra i "valori limite" delle regioni di saturazione di PMOS ed NMOS: $(v_o + V_{TN}) < v_{in} < (v_o + |V_{TP}|)$. L'uscita assumerà un valore basso, infatti l'uscita si trova tra una tensione costante mantenuta dal PMOS (generatore di corrente $I_P \propto (V_{DD} - V_{IN} - |V_{TP}|)^2$) e viene regolata dall'NMOS ($R_{ON}$), che collega l'uscita $Y$ al valore di tensione $V_{SS} = GND = 0\text{ V}$. Questa regione permane fino al valore $v_I = V_{DD} - |V_{TP}|$.

### Regione (5): $v_I \ge V_{DD} - |V_{TP}|$
Superato il valore $V_{IN} = V_{DD} - |V_{TP}|$ il **PMOS finisce in cutoff** (circuito aperto) mentre l'**NMOS si mantiene in triodo** ($R_{ON}$), pertanto $v_{out} = 0$ dato che il PMOS è sconnesso e l'NMOS crea un collegamento resistivo diretto a massa (GND).

### Tabella riassuntiva della transcaratteristica

| Region | Input | Output | NMOS | PMOS |
| :---: | :--- | :---: | :---: | :---: |
| 1 | $v_I < V_{TN}$ | $V_H = V_{DD}$ | Cutoff | Triode |
| 2 | $V_{TN} < v_I \le v_o - \|V_{TP}\|$ | High | Saturation | Triode |
| 3 | $v_I \approx V_{DD}/2$ | $V_{DD}/2$ | Saturation | Saturation |
| 4 | $v_o + V_{TN} < v_I \le V_{DD} - \|V_{TP}\|$ | Low | Triode | Saturation |
| 5 | $v_I \ge V_{DD} - \|V_{TP}\|$ | $V_L = 0$ | Triode | Cutoff |

*(Si noti che in questa trattazione si è supposto che PMOS ed NMOS abbiano la stessa soglia: $V_{TN} = |V_{TP}|$.)*

---

## Logica CMOS (Modello ad interruttori)

I transistor possono essere trattati come banali interruttori:
- l'**NMOS** viene trattato come **cortocircuito (ON)** quando il segnale di gate è alto ($G=1$) mentre viene trattato da **circuito aperto (OFF)** quando il segnale di gate è basso ($G=0$).
  *(In realtà quando il transistor NMOS è ON esso si comporta come un resistore $R_{ON}$, ma trascureremo questo aspetto perché la resistenza entra in gioco solo quando si deve trattare la commutazione del circuito, in cui si hanno delle dinamiche temporali con effetti resistivi e capacitivi RC. Fintanto che il circuito è statico, non passa corrente, quindi avere una resistenza o avere un cortocircuito è praticamente la stessa cosa).*
- Dualmente, il **PMOS** viene trattato come **circuito aperto (OFF)** quando il segnale di gate è alto ($G=1$) mentre viene trattato da **cortocircuito (ON)** quando il segnale di gate è basso ($G=0$).

**Notazione:** l'NMOS rimane uguale al simbolo standard, mentre il PMOS viene rappresentato con il **"pallino" sul Gate**, rappresentandolo come negazione dell'NMOS. Con questa notazione non è necessario specificare la posizione di drain e source per distinguere i due transistor.

---

### NOT (Inverter)
- **Simbolo logico:** triangolo con pallino in uscita, ingresso $A$, uscita $Y = \overline{A}$.
- **Circuito CMOS:** PMOS in alto tra $V_{DD}$ e $Y$ (Gate su $A$); NMOS in basso tra $Y$ e $GND$ (Gate su $A$).
- **Funzionamento:**
  - $A = 0$ ($v_{in} = 0$): PMOS ON, NMOS OFF $\implies Y$ connessa a $V_{DD} \implies Y = 1$.
  - $A = 1$ ($v_{in} = 1$): PMOS OFF, NMOS ON $\implies Y$ connessa a $GND \implies Y = 0$.

| $A$ | $Y$ |
| :---: | :---: |
| 0 | 1 |
| 1 | 0 |

---

### Porta NAND
Una porta NAND deve dare in uscita la logica negativa di una AND: tornerà un'uscita bassa ($Y=0$) solo quando entrambi gli ingressi sono alti ($A=1, B=1$), ed un'uscita alta ($Y=1$) per tutti i restanti casi.

- **Topologia CMOS (NAND a 2 ingressi):**
  - **Parte Superiore (PUN - PMOS in parallelo):** Due PMOS ($M_{P1}$ con Gate $A$, $M_{P2}$ con Gate $B$) collegati in parallelo tra $V_{DD}$ e l'uscita $Y$ (entrambi i Source a $V_{DD}$, entrambi i Drain a $Y$).
  - **Parte Inferiore (PDN - NMOS in serie):** Due NMOS ($M_{N1}$ con Gate $A$, $M_{N2}$ con Gate $B$) collegati in serie tra l'uscita $Y$ e $GND$ (Drain di $M_{N1}$ a $Y$, Source di $M_{N1}$ al Drain di $M_{N2}$, Source di $M_{N2}$ a $GND$).
  - I bulk dei PMOS sono connessi a $V_{DD}$; i bulk degli NMOS sono connessi a $GND$.

- **Tabella di verità:**

| $A$ | $B$ | $Y$ | Stato PMOS ($M_{P1}, M_{P2}$) | Stato NMOS ($M_{N1}, M_{N2}$) |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 1 | ON, ON | OFF, OFF |
| 0 | 1 | 1 | ON, OFF | OFF, ON |
| 1 | 0 | 1 | OFF, ON | ON, OFF |
| 1 | 1 | 0 | OFF, OFF | ON, ON |

**Osservazione:** Suddividendo il circuito in **parte inferiore** e **parte superiore**, possiamo affermare che **se nella parte inferiore troviamo dei transistor in serie allora nella parte superiore vi saranno dei transistor in parallelo e viceversa**: vi deve sempre essere una corrispondenza tra le due reti, le due parti collegano l'uscita con due logiche complementari. Se le due parti non lavorassero in maniera alternata si avrebbe un cortocircuito o un'uscita sconnessa.

**Definizione di Serie e Parallelo:**
- **Serie:** connessione in cascata, con due transistor connessi l'uno sopra l'altro, con drain e source in comune.
- **Parallelo:** due transistor aventi drain collegati tra loro e source collegati tra loro.

---

### Porta NOR
La porta NOR è speculare alla NAND: si ha un'uscita sempre bassa ($Y=0$), tranne quando entrambi gli ingressi sono congiuntamente bassi ($A=0, B=0$), nel qual caso l'uscita sarà alta ($Y=1$).

- **Topologia CMOS (NOR a 2 ingressi):**
  - **Parte Superiore (PUN - PMOS in serie):** Due PMOS ($M_{P1}$ con Gate $A$, $M_{P2}$ con Gate $B$) collegati in serie tra $V_{DD}$ e l'uscita $Y$.
  - **Parte Inferiore (PDN - NMOS in parallelo):** Due NMOS ($M_{N1}$ con Gate $A$, $M_{N2}$ con Gate $B$) collegati in parallelo tra l'uscita $Y$ e $GND$.

- **Tabella di verità:**

| $A$ | $B$ | $Y$ | Stato PMOS ($M_{P1}, M_{P2}$) | Stato NMOS ($M_{N1}, M_{N2}$) |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 1 | ON, ON | OFF, OFF |
| 0 | 1 | 0 | ON, OFF | OFF, ON |
| 1 | 0 | 0 | OFF, ON | ON, OFF |
| 1 | 1 | 0 | OFF, OFF | ON, ON |

---

### Collegamenti in serie e in parallelo dei transistor
- Quando si devono ricreare le soluzioni in uscita in cui si **necessitano congiuntamente due valori specifici in ingresso**, devono essere collegati dei transistor **in serie** (es. NOR: $A=0, B=0 \to Y=1$ richiede due PMOS in serie; NAND: $A=1, B=1 \to Y=0$ richiede due NMOS in serie).
- Per le restanti combinazioni basterà un solo valore per riconoscere l'uscita: questa condizione sufficiente si può ricavare collegando i transistor **in parallelo** (es. NOR: basta un ingresso alto affinché $Y=0 \to$ NMOS in parallelo; NAND: basta un ingresso basso affinché $Y=1 \to$ PMOS in parallelo).

---

## Strutture Generali (PUN e PDN)

Per logiche più complesse si generalizza quanto visto per NAND e NOR. L'uscita $Y$ si trova tra due reti:
1. **PUN (Pull-Up Network):** rete superiore formata da soli **PMOS**; conduce solo quando gli ingressi sono bassi e collega l'uscita $Y$ a $V_{DD}$.
2. **PDN (Pull-Down Network):** rete inferiore formata da soli **NMOS**; conduce quando gli ingressi sono alti e collega l'uscita $Y$ a massa ($GND = 0$).

- Quando $Y = 0$: PDN è ON, PUN è OFF.
- Quando $Y = 1$: PDN è OFF, PUN è ON.

> **NOTA:** A differenza di quanto visto con i singoli MOSFET, entrambe le reti non possono essere accese contemporaneamente, ma possono essere spente allo stesso tempo, ma in tal caso l'uscita $Y$ non sarà determinata.

### Leggi di De Morgan e Dualità
- $\overline{x + y} = \overline{x} \cdot \overline{y}$ (NOR = AND con ingressi negati)
- $\overline{x \cdot y} = \overline{x} + \overline{y}$ (NAND = OR con ingressi negati)

Più in generale possiamo vedere il PMOS come la "negazione" dell'NMOS:
- **Dispositivi in parallelo** $\equiv$ **OR logico**:
  - In PDN (NMOS in parallelo): $Y = \overline{A + B}$ (somma i segnali per poi invertirli).
  - In PUN (PMOS in parallelo): $Y = \overline{A} + \overline{B}$ (inverte gli ingressi per poi sommarli).
- **Dispositivi in serie** $\equiv$ **AND logico**:
  - In PDN (NMOS in serie): $Y = \overline{A \cdot B}$ (moltiplica i segnali per poi invertirli).
  - In PUN (PMOS in serie): $Y = \overline{A} \cdot \overline{B}$ (inverte gli ingressi per poi moltiplicarli).

---

## Altre funzioni logiche: realizzazione mediante PDN e PUN

Supponiamo di voler realizzare la seguente funzione logica:
$$Y = \overline{A \cdot (B + C \cdot D)}$$

### 1. Sintesi della PDN (Pull-Down Network)
Consideriamo l'output complementare $\overline{Y}$ in funzione di ingressi non negati:
$$\overline{Y} = A \cdot (B + C \cdot D)$$
- $C \cdot D \to$ AND $\to$ $M_C$ e $M_D$ in **serie**.
- $B + C \cdot D \to$ OR $\to$ $M_B$ in **parallelo** alla serie $(M_C, M_D)$.
- $A \cdot (B + C \cdot D) \to$ AND $\to$ $M_A$ in **serie** al blocco parallelo $[M_B \parallel (M_C - M_D)]$.

*Netlist PDN (NMOS):*
- $M_A$ (Gate $A$): Drain a $Y$, Source al nodo intermedio $N_1$.
- $M_B$ (Gate $B$): Drain a $N_1$, Source a $GND$.
- $M_C$ (Gate $C$): Drain a $N_1$, Source al nodo intermedio $N_2$.
- $M_D$ (Gate $D$): Drain a $N_2$, Source a $GND$.

### 2. Sintesi della PUN (Pull-Up Network)
Si può ricavare in due modi:
1. **Per dualità dalla PDN:** scambiando i collegamenti in parallelo con collegamenti in serie e viceversa.
2. **Con il teorema di De Morgan:** esprimendo $Y$ in funzione di soli ingressi disgiuntamente negati:
$$Y = \overline{A \cdot (B + C \cdot D)} = \overline{A} + \overline{B + C \cdot D} = \overline{A} + \overline{B} \cdot \overline{C \cdot D} = \overline{A} + \overline{B} \cdot (\overline{C} + \overline{D})$$

*Netlist PUN (PMOS):*
- $M_A$ (Gate $A$): Source a $V_{DD}$, Drain a $Y$ (in parallelo al resto della rete).
- $M_B$ (Gate $B$): Source a $V_{DD}$, Drain al nodo intermedio $P_1$.
- $M_C$ (Gate $C$) e $M_D$ (Gate $D$): in parallelo tra $P_1$ (Source) e $Y$ (Drain).

### Regola generale di sintesi
- **PDN:** si sintetizza esprimendo $\overline{Y} = f(A, B, C, \dots)$ con ingressi non negati. Se figurano ingressi negati (es. $\overline{B}$), si usa una variabile di comodo $x = \overline{B}$.
- **PUN:** si sintetizza esprimendo $Y = f(\overline{A}, \overline{B}, \overline{C}, \dots)$ con ingressi negati (o per dualità dalla PDN).
- Tipicamente si implementano funzioni già minimizzate con mappe di Karnaugh o metodo di Quine-McCluskey.

---

## Stima del ritardo di propagazione di una porta CMOS

Il **ritardo di propagazione ($\tau_p$)** intercorre quando si dà in input un segnale e si attende la risposta in uscita; si valuta misurando la distanza temporale tra i segnali di input e output, una volta che entrambi raggiungono il **50% del valore massimo** ($\frac{V_{DD}}{2}$).

Per semplificare lo studio, si ipotizza un **segnale di ingresso ideale a gradino** (transistor immediatamente ON o OFF), evitando di dover integrare su tutte le regioni di funzionamento.

### Ritardo High $\to$ Low ($\tau_{PHL}$)
Supponiamo che per $t < 0$ l'uscita sia alta ($v_o = V_H = V_{DD}$) e l'ingresso sia basso ($v_i = V_L = 0\text{ V}$). A $t = 0$ l'ingresso commuta a $V_{DD}$:
- La PDN (NMOS) è ON, la PUN (PMOS) è OFF.
- Il condensatore di carico $C_L$ (che rappresenta la capacità totale sul nodo di uscita) si scarica da $V_{DD}$ a $0\text{ V}$ attraverso la resistenza equivalente dell'NMOS in triodo $R_N$:
$$R_N = \frac{1}{K_n (V_H - V_{TN})}$$
*(supponendo $R_N$ costante per semplicità).*

La scarica esponenziale del circuito $R_N C_L$ è:
$$v_o(t) = V_{DD} \cdot e^{-\frac{t}{R_N C_L}}$$
Imponendo la condizione al 50% per $t = \tau_{PHL}$:
$$v_o(\tau_{PHL}) = \frac{V_{DD}}{2} \implies V_{DD} \cdot e^{-\frac{\tau_{PHL}}{R_N C_L}} = \frac{V_{DD}}{2} \implies e^{-\frac{\tau_{PHL}}{R_N C_L}} = \frac{1}{2}$$
Passando al logaritmo naturale:
$$-\frac{\tau_{PHL}}{R_N C_L} = \ln\left(\frac{1}{2}\right) \approx -0.69 \implies \boxed{\tau_{PHL} = 0.69 \, R_N C_L}$$

### Ritardo Low $\to$ High ($\tau_{PLH}$)
Supponiamo ora che per $t < 0$ l'uscita sia bassa ($0\text{ V}$) e a $t = 0$ l'ingresso commuti da $V_{DD}$ a $0\text{ V}$:
- La PUN (PMOS) è ON, la PDN (NMOS) è OFF.
- Il condensatore $C_L$ si carica da $0\text{ V}$ a $V_{DD}$ attraverso la resistenza equivalente del PMOS in triodo $R_P$:
$$R_P = \frac{1}{K_p (V_H - |V_{TP}|)}$$

La carica esponenziale del circuito $R_P C_L$ è:
$$v_o(t) = V_{DD} \left(1 - e^{-\frac{t}{R_P C_L}}\right)$$
Imponendo $v_o(\tau_{PLH}) = \frac{V_{DD}}{2}$:
$$V_{DD} \left(1 - e^{-\frac{\tau_{PLH}}{R_P C_L}}\right) = \frac{V_{DD}}{2} \implies 1 - e^{-\frac{\tau_{PLH}}{R_P C_L}} = \frac{1}{2} \implies e^{-\frac{\tau_{PLH}}{R_P C_L}} = \frac{1}{2}$$
$$\implies \boxed{\tau_{PLH} = 0.69 \, R_P C_L}$$

### Simmetria e dimensionamento ($W/L$)
Poiché $V_{TN} = |V_{TP}|$, l'unica differenza tra $R_P$ ed $R_N$ risiede nelle costanti $K_p$ e $K_n$, che differiscono per le mobilità ($\mu_n \approx 3\mu_p$, la mobilità delle lacune è circa 3 volte più piccola di quella degli elettroni):
$$K_n = C''_{ox} \left(\frac{W}{L}\right)_n \mu_n, \qquad K_p = C''_{ox} \left(\frac{W}{L}\right)_p \mu_p$$
Per avere tempi simmetrici ($\tau_{PHL} = \tau_{PLH}$) il PMOS dovrebbe essere 3 volte più grande dell'NMOS:
$$\left(\frac{W}{L}\right)_p = 3 \left(\frac{W}{L}\right)_n$$
Tuttavia, aumentando le dimensioni aumentano anche gli effetti capacitivi, quindi si adotta una via di mezzo:
$$\left(\frac{W}{L}\right)_p \approx 2 \left(\frac{W}{L}\right)_n$$

### Tempo di salita/discesa e tempo di propagazione
- **Rise Time ($t_r$) / Fall Time ($t_f$):** tempo impiegato dal segnale per passare dal **10% al 90%** (o viceversa) del valore finale.
- **Propagation Delay ($\tau_{PHL}, \tau_{PLH}$):** distanza temporale tra il **50%** dell'ingresso ($\frac{V_H + V_L}{2}$) e il **50%** dell'uscita.

---

## Buffer in cascata

Le capacità di ingresso tipiche di una porta logica vanno dai $10$ ai $100\text{ fF}$ ($10^{-12}\text{ F}$), con ritardi abbondantemente sotto $1\text{ ns}$. Tuttavia, per pilotare carichi esterni al chip o linee con molti transistor (es. $10\text{--}50\text{ pF}$, $10^{-9}\text{ F}$), è necessario utilizzare un **buffer**.

### L'inverter minimo e le sue limitazioni
Un inverter minimo ha resistenza $R$ e capacità di ingresso $C$, e pilota un carico $C_L$ con ritardo $\tau \approx R C_L$.
Se aumentiamo la larghezza $W$ di un fattore $m$ ($W' = m W_{\min}$):
- La resistenza diminuisce di un fattore $m$: $R' = \frac{R}{m}$, riducendo il ritardo verso il carico: $\tau = \frac{1}{m} R C_L$.
- **Problema:** aumenta proporzionalmente la capacità interna di Gate-Source $C_{GS} = C''_{ox} W L$, che diventa $mC$. Il problema viene quindi spostato dall'uscita all'ingresso della porta.

### Utilizzo del buffer (cascata di inverter)
Per ottimizzare il sistema si usa una **cascata di $N$ inverter** di dimensioni crescenti, in cui ogni stadio è **$\beta$ volte più grande** del precedente:
- Stadio 1 (dimensione $1$): capacità $C$, resistenza $R$.
- Stadio 2 (dimensione $\beta$): capacità $\beta C$, resistenza $R/\beta$.
- ...
- Stadio $N$ (dimensione $\beta^{N-1}$): capacità $\beta^{N-1} C$, resistenza $R/\beta^{N-1}$, che pilota il carico $C_L = \beta^N C$.

Ogni stadio vede una capacità $\beta$ volte la propria capacità di ingresso, quindi ogni stadio ha lo stesso ritardo:
$$\tau_i = \beta R C = \beta \tau_0 \qquad (\text{dove } \tau_0 = RC)$$
Il ritardo totale su $N$ stadi è:
$$\tau_\beta = N \beta \tau_0$$
Poiché $C_L = \beta^N C \implies \beta = \left(\frac{C_L}{C}\right)^{\frac{1}{N}}$, sostituiamo $\beta$:
$$\tau_\beta = N \left(\frac{C_L}{C}\right)^{\frac{1}{N}} \tau_0$$

### Ottimizzazione di $N$ e $\beta$
Passando al logaritmo naturale per semplificare la derivata rispetto a $N$:
$$\ln(\tau_\beta) = \ln(N) + \frac{1}{N} \ln\left(\frac{C_L}{C}\right) + \ln(\tau_0)$$
Derivando rispetto a $N$ e uguagliando a zero:
$$\frac{d \ln(\tau_\beta)}{dN} = \frac{1}{N} - \frac{1}{N^2} \ln\left(\frac{C_L}{C}\right) = 0 \implies \boxed{N_{\text{opt}} = \ln\left(\frac{C_L}{C}\right)}$$
*(Nota: nel testo originale degli appunti è presente un segno $+$ nell'equazione intermedia, ma il risultato finale $N_{\text{opt}} = \ln(C_L/C)$ è corretto).*

Sostituendo $N_{\text{opt}}$ in $\beta$:
$$\beta_{\text{opt}} = \left(\frac{C_L}{C}\right)^{\frac{1}{\ln(C_L/C)}} \implies \ln(\beta_{\text{opt}}) = 1 \implies \boxed{\beta_{\text{opt}} = e \approx 2.72}$$

Tenendo conto anche delle capacità parassite di uscita non incluse nel modello ideale, il valore ottimo pratico si trova nell'intervallo:
$$2.5 \le \beta_{\text{opt}} \le 4$$
Tipicamente si sceglie **$\beta_{\text{opt}} = 3$** oppure **$\beta_{\text{opt}} = 4$** (ogni porta successiva è 3 o 4 volte più grande della precedente).
