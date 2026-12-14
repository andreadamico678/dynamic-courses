# 5. I Transistori a effetto di campo (MOSFET)

## Il transistor MOSFET e le caratteristiche del condensatore MOS

MOSFET è un acronimo composto: MOS = "Metal-Oxide Semiconductor" e FET = "Field-Effect Transistor", questo acronimo definisce le caratteristiche di questi transistor: essi sono dei semiconduttori che basano il funzionamento combinando metallo e ossido ed il loro funzionamento è detto "a effetto di campo".

Il cuore del MOSFET è il **condensatore MOS** che ne determina l'effettivo funzionamento. Quest'ultimo è formato da un elettrodo superiore ed uno inferiore, separati da uno strato di ossido.

- **L'elettrodo superiore** è realizzato con un metallo, tipicamente in **alluminio** o in **silicio policristallino a drogaggio elevato**, questo elettrodo viene chiamato **gate (G)**.
  - Il silicio policristallino è tipicamente preferito perché consente la realizzazione di capacitatori aventi dimensioni ridotte poiché consentono di gestire al meglio la geometria del capacitore, per non parlare delle proprietà simili a quelle di un metallo.
  - La dimensione del condensatore è di notevole importanza (nello specifico l'altezza, perché le altre misure come la larghezza e lunghezza possono essere definite successivamente, a ragion del fatto che dopo parleremo di misure per unità d'area, per $\text{cm}^2$): le performance di un dispositivo vengono valutate in funzione del tempo $\tau$ che corrisponde al prodotto di una capacità e di una resistenza: $\tau = RC$, questo significa che più bassa è la capacità, minore è il tempo impiegato, quindi migliore è la performance del dispositivo.
  - Anche se l'alluminio ha una resistenza minore del silicio policristallino, quest'ultimo consente di ridurre le dimensioni del condensatore al minimo, ottenendo così una capacità notevolmente ridotta, quindi un vantaggio migliore rispetto a quello che si otterrebbe con l'utilizzo dell'alluminio; di conseguenza, si preferisce il silicio policristallino all'alluminio.
  - Il drogaggio del silicio che forma il gate è nell'ordine di $10^{20}\text{ atomi}$, si noti che il massimo livello di drogaggio si trova nell'ordine di $10^{22}$, al di là di questo valore si perdono le caratteristiche del silicio perché vi sono troppi atomi di drogante, questo fa capire come, per realizzare il transistor MOSFET, si necessita di un drogaggio del gate piuttosto elevato; si parla, infatti, di **silicio degenere** che assume comportamenti simili a quelli di un metallo.

- **L'elettrodo inferiore** è realizzato a partire da una **regione di semiconduttore di silicio** e può essere **di tipo p o di tipo n** (tipicamente è di tipo p); questa parte del capacitore è **debolmente drogata** e prende il nome di **substrato** o **body**.

- **Gate e Body sono fisicamente separati da uno strato di ossido**: il biossido di silicio $\text{SiO}_2$ (il vetro), quest'ultimo è un **eccellente isolante** e può essere realizzato facilmente per ossidazione termica del silicio.
  - È possibile controllare lo spessore dell'ossido di silicio, così come quello degli elettrodi (di Gate e Body).
  - La regione di contatto tra il semiconduttore (body) e l'ossido è detta **superficie MOS (MOS Surface)**.
  - Supporremo durante la trattazione che il substrato sia di tipo p.

> **Diagramma — Struttura del condensatore MOS:**
> Struttura stratificata verticale dall'alto verso il basso:
> 1. **Elettrodo superiore (Metal electrode — "gate"):** strato metallico/polisilicio collegato al terminale di tensione $v_G$.
> 2. **Strato isolante (Oxide):** biossido di silicio ($\text{SiO}_2$) di spessore $T_{OX}$.
> 3. **Elettrodo inferiore (p-type silicon substrate or "body"):** substrato di silicio di tipo p, collegato a massa (potenziale nullo) tramite contatto inferiore.
> L'interfaccia orizzontale tra lo strato `Oxide` e il `p-type silicon substrate or "body"` è evidenziata come **MOS Surface**.

Polarizzando il MOS si verifica **una variazione della carica associata alla regione di semiconduttore**. Questo comportamento potrebbe essere descritto da una proprietà non lineare della tensione di gate $v_G$. Passiamo ad un'analisi in dettaglio del comportamento del condensatore MOS, analizzando il seguente modello che suppone il **collegamento a massa del body**, quindi un potenziale nullo per il substrato, e **tre diverse condizioni di polarizzazione al quale sarà sottoposto il gate: accumulazione, svuotamento e inversione**.

*(Nota: Sembra un condensatore a facce piane e parallele, a piatti metallici, carichi di elettroni, che si dispongono sulla superficie dei piatti dove le cariche positive si accumulano e le cariche negative si spostano creando un moto. Ma in realtà: un piatto è metallico, l'altro è un semiconduttore.)*

### Condizione di accumulazione (I regione di funzionamento)

Supponendo che il Body sia collegato a massa, e che quindi abbia un potenziale nullo, verifichiamo cosa accade quando **al gate viene applicata una tensione $v_G = V_G$ negativa** rispetto al substrato ($V_G \ll V_{TN}$).

La carica negativa presente sull'elettrodo metallico superiore (il gate) è bilanciata da una carica positiva che si forma nella regione superficiale dell'elettrodo inferiore: lungo la MOS Surface, il semiconduttore sottostante la regione di gate, costituita da lacune.

Collegando il substrato (parte inferiore) a massa si ha una tensione negativa molto minore della tensione di soglia $V_{TN}$. Si ha:
- un accumulo di cariche negative nella prima piastra (gate);
- un accumulo di cariche positive nella seconda piastra (substrato, lungo la MOS Surface).

Questo significa che dall'altra parte dell'ossido, esattamente nella MOS Surface che interfaccia quest'ultimo all'elettrodo semiconduttore, si forma una carica positiva in modo da bilanciare la carica totale.

> **Diagramma — Condensatore MOS in accumulazione ($V_G \ll V_{TN}$):**
> - Terminale Gate superiore: collegato a $V_G \ll V_{TN}$, presenta uno strato di cariche negative (`- - - - - - -`) all'interfaccia metallo-ossido.
> - Strato intermedio: `Oxide` (dielettrico).
> - Substrato inferiore `p`: collegato a massa; subito sotto l'ossido, lungo la MOS Surface, si forma uno strato di cariche positive (`+ + + + + + +`) indicato come **Hole accumulation layer**.
> - Analogia con il condensatore a facce piane e parallele: armatura positiva $+Q$, dielettrico interposto, armatura negativa $-Q$, con differenza di potenziale $\Delta V$ ai capi.

La situazione che si crea è molto simile a quella di un condensatore a facce piane e parallele: si ha una regione carica positivamente ed una carica negativamente, come le armature del condensatore, tra le due regioni si ha un isolante in mezzo: l'ossido, come il dielettrico posto tra le armature.

La carica positiva in un semiconduttore di tipo p è data da ioni positivi o da lacune. In questo caso non si hanno ioni positivi perché non si ha un drogaggio di tipo n, tuttavia si hanno tante lacune. **Si formano tante lacune mobili che si attaccano all'altra superficie dell'ossido (lungo la MOS Surface).**

**La regione in cui si accumulano le lacune prende il nome di regione di accumulazione.** La densità di lacune per centimetro cubo aumenta in tale regione e si dice che **la superficie lavora in accumulazione**.

Si forma un **gradiente di concentrazione** per via delle differenti concentrazioni di elettroni e lacune, tuttavia non circola alcuna corrente di diffusione perché l'ossido funge da isolante ed impedisce il passaggio di corrente.

> **Grafico — Densità di carica $\rho(x)$ $[\text{C}/\text{cm}^3]$ in accumulazione:**
> - Asse orizzontale $x$: profondità attraverso la struttura, divisa in tre regioni tramite linee tratteggiate verticali: **Metallo** ($x < -t_{ox}$), **Ossido $\text{SiO}_2$** ($-t_{ox} < x < 0$), **Semiconduttore Silicio tipo p** ($x > 0$).
> - In $x = -t_{ox}$: impulso negativo (delta di Dirac verso il basso, arancione) che rappresenta le cariche negative accumulate a ridosso del metallo.
> - In $x = 0^+$ (la superficie MOS): impulso positivo (delta di Dirac verso l'alto, blu) che rappresenta le cariche positive supportate dalle lacune che si accumulano in superficie.

### Condizione di svuotamento (II regione di funzionamento)

Supponendo che il Body mantenga un potenziale nullo, essendo collegato a massa, vediamo cosa accade se la **tensione al gate $v_G$ fosse positiva ma comunque minore della tensione di soglia $V_{TN}$** ($V_G < V_{TN}$).

Aumentando la tensione $v_G$ le lacune vengono respinte dalla superficie, la regione di silicio al di sotto dell'ossido è impoverita di portatori liberi. *(Nota: Le cariche negative non possono essere supportate dagli elettroni, perché troppo pochi).*

Applicando una tensione positiva al gate si ha la formazione di carica positiva nell'elettrodo metallico (Gate) e, di conseguenza, si viene a formare della carica negativa nel substrato di silicio (Body).

**La carica però è fissa, quindi non si stabilizzerà lungo la MOS Surface tra il silicio e l'ossido ma più internamente, nel substrato di silicio. Sotto l'ossido si ha una regione svuotata di lacune mobili e si hanno ioni negativi fissi.**

(Questo accade perché il substrato è debolmente drogato di tipo p e quindi avrà lacune mobili che lasciano gli atomi, che diventeranno ioni negativi. Ne consegue dunque che l'unica carica negativa nel substrato è legata proprio a questi ioni, che saranno fissi in quanto legati dai legami covalenti del reticolo, ecco perché si parla di carica negativa "fissa").

La carica positiva nell'elettrodo Gate è bilanciata dalla carica negativa degli atomi accettori ionizzati nella regione svuotata.

La regione di svuotamento si estende per una dimensione $w_d$, normalmente questa è nell'ordine delle decine di micron, in funzione della tensione applicata e dal drogaggio del substrato. Questa zona è la regione di svuotamento e tale condizione è la condizione di svuotamento.

> **Diagramma — Condensatore MOS in svuotamento ($V_G < V_{TN}$):**
> - Terminale Gate superiore: collegato a $V_G < V_{TN}$, presenta cariche positive (`+ + + + +`) all'interfaccia metallo-ossido.
> - Strato intermedio: ossido isolante.
> - Substrato inferiore `p` collegato a massa: immediatamente sotto la MOS Surface si estende una **Depletion layer** di profondità $W_d$ contenente ioni accettori immobili carichi negativamente (`(-) (-) (-) (-) (-)` — *Immobile acceptor ions*).

> **Grafico — Densità di carica $\rho(x)$ in svuotamento:**
> - Asse $x$ diviso in Metallo ($x < -t_{ox}$), Ossido $\text{SiO}_2$ ($-t_{ox} < x < 0$), Semiconduttore Silicio tipo p ($x > 0$).
> - In $x = -t_{ox}$: delta di Dirac positiva (freccia blu verso l'alto).
> - Da $x = 0$ a $x = w_d$: rettangolo negativo (area tratteggiata rossa sotto l'asse $x$) che rappresenta la densità di carica fissa degli ioni accettori. L'altezza di questo blocco si può ricavare sapendo la densità degli atomi del materiale drogante, perché il grafico rappresenta la densità di carica e ogni carica è quella dell'elettrone.

### Condizione di inversione (III regione di funzionamento)

Supponendo che il Body mantenga un potenziale nullo, essendo collegato a massa, vediamo cosa accade se la **tensione al gate $v_G$ fosse positiva ed aumenta fino a superare il valore della tensione di soglia $V_{TN}$** ($V_G > V_{TN}$).

Se progressivamente aumentiamo la tensione positiva all'elettrodo di gate, gli elettroni nel substrato del semiconduttore di silicio (body) vengono attratti verso la superficie, formando così uno **strato superficiale di elettroni** in corrispondenza della MOS Surface.

Gli elettroni, infatti, essendo mobili si spostano in superficie, mentre gli ioni rimangono fissi.

Quando la tensione supera il valore della tensione di soglia la concentrazione superficiale di elettroni diventa maggiore della concentrazione di lacune; si forma così uno strato superficiale di elettroni detto **strato di inversione** (o regione di inversione) e la regione in prossimità della interfaccia ossido-silicio (MOS Surface), originariamente di tipo p, diventa di tipo n.

> **Diagramma — Condensatore MOS in inversione ($V_G > V_{TN}$):**
> - Terminale Gate superiore: collegato a $V_G > V_{TN}$, presenta un'elevata densità di cariche positive (`+ + + + + + + + +`).
> - Strato intermedio: ossido isolante.
> - Substrato inferiore `p` collegato a massa: lungo la MOS Surface si forma un sottile strato di cariche negative mobili (`- - - - - - -`) indicato come **Electron inversion layer**. Sotto di esso permane la **Depletion layer** con gli ioni accettori fissi negativi (`(-)`).

> **Grafico — Densità di carica $\rho(x)$ in inversione:**
> - In $x = -t_{ox}$: delta di Dirac positiva (freccia blu verso l'alto).
> - In $x = 0^+$: delta di Dirac negativa (freccia arancione verso il basso) che rappresenta gli **elettroni mobili** dello strato di inversione.
> - Da $x = 0$ a $x = w_d$: blocco rettangolare negativo (rosso tratteggiato) degli **ioni negativi fissi**.

Ricapitolando quindi:
- quando $V_G \ll V_{TN}$, la superficie è di accumulazione, la capacità è elevata ed è determinata dallo spessore dell'ossido;
- all'aumentare di $V_G$, la regione di svuotamento aumenta la separazione tra le piastre del condensatore, comportando una decrescita della capacità;
- quando $V_G > V_{TH}$ (o $V_{TN}$), si forma la regione di inversione e la capacità aumenta rapidamente ai livelli in cui il suo valore dipendeva dallo spessore dello strato di ossido.

In aggiunta a questo c'è anche da aggiungere che la capacità è di tipo segnale, ma non ci interessa la carica fratto la tensione ($C \neq \frac{Q}{V}$), piuttosto la variazione di carica in risposta ad una variazione di tensione:
$$C = \frac{dQ}{dV}$$

Variazione di carica che possiamo andare a rappresentare riprendendo le rappresentazioni per le varie regioni di funzionamento.

---

### Analisi della capacità di segnale nelle tre regioni

- **Regione di accumulazione:**
  - All'aumentare della tensione aumenta la carica che si deposita a distanza $t_{ox}$.
  - Introduciamo la capacità dell'ossido per unità di superficie, $C''_{ox}$ nella regione di accumulazione:
    $$C'' = \frac{\varepsilon_{ox}}{t_{ox}} \quad [\text{F}/\text{cm}^2 \text{ (o per unità d'area)}]$$
    dove $\varepsilon_{ox}$ è la costante dielettrica dell'ossido di silicio (in generale $C = \frac{\varepsilon}{d} A$ per un condensatore a facce piane e parallele; non moltiplichiamo per l'area perché ci interessa la capacità per unità d'area).

- **Regione di svuotamento:**
  - Il $dQ$ a destra non possiamo metterlo sotto il rettangolo perché è fisso, dipende da $-qN_a$ (dalla concentrazione degli atomi droganti).
  - Le cariche $dQ$ sono uguali ma opposte a $x = -t_{ox}$ e a $x = w_d$ e andranno a bilanciare quelle delle altre parti.
  - Il doppio apice ($C''_{ox}$, $C''_d$) sta per capacità per unità di superficie.
  - Oltre a $C''_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}$, si ha la capacità della regione di svuotamento $C''_d = \frac{\varepsilon_s}{w_d}$.
  - Nella regione di svuotamento il dispositivo si comporta come **due condensatori in serie**, la cui capacità totale è data dall'operatore parallelo delle capacità:
    $$C''_{TOT} = C''_{ox} \parallel C''_d$$

- **Regione di inversione:**
  - La variazione di carica $-dQ$ si localizza nuovamente a $x = 0^+$ (gli elettroni mobili dello strato di inversione), mentre gli ioni negativi fissi restano immobili tra $0$ e $w_d$.
  - Pertanto la capacità torna a essere determinata dal solo spessore dell'ossido:
    $$C'' = C''_{ox}$$

> **Grafico — Curva $C - V_G$ del condensatore MOS (unendo tutte e tre le regioni):**
> - Asse orizzontale: tensione di gate $V_G$ (con origine $0$ e tacca positiva $V_{TN}$).
> - Asse verticale: capacità $C$.
> - **Accumulation ($V_G < 0$):** la curva è piatta al valore massimo $C''_{ox}$.
> - **Depletion ($0 < V_G < V_{TN}$):** la capacità scende rapidamente seguendo $C''_{ox} \parallel C''_d$ fino a raggiungere un minimo $C_{\min}$ prima di $V_{TN}$.
> - **Inversion ($V_G > V_{TN}$):** la capacità risale rapidamente fino a tornare al valore costante $C''_{ox}$.
> - **Circuito equivalente accanto al grafico:** nodo superiore $V_G$ collegato in serie a $C''_{ox}$, nodo intermedio (*Surface potential*), collegato in serie a un condensatore variabile $C_d$, collegato a massa.

---

## Transistore MOSFET a canale n (NMOSFET)

Il MOSFET viene realizzato a partire dal condensatore MOS, aggiungendo **2 diffusioni di tipo n molto drogate ($n^+$)**. Le diffusioni sono in grado di fornire elettroni che possono muoversi al di sotto della regione di gate, se ai terminali della struttura sono applicate delle tensioni opportune.

La struttura e il simbolo circuitale rappresentano un transistor MOSFET a canale n, spesso indicato anche con il termine **transistor NMOS** oppure **NMOSFET**.

Le due diffusioni di tipo n realizzate nelle regioni del substrato adiacenti al gate sono dette regioni di **source (S)** e **drain (D)**. Queste due regioni sono elettricamente sconnesse poiché sono formate da due diodi in configurazione back-to-back.

Tuttavia, quando si aumenta la tensione di gate fino ad assumere un valore maggiore della tensione di soglia ($v_G \gg V_{TH}$), si forma un **canale di tipo n (regione di inversione)** che collega drain e source; questo canale ha una lunghezza pari ad $L$. Quindi la regione di semiconduttore compresa tra source e drain si chiama **regione di canale del MOSFET**.

Le dimensioni del dispositivo sono:
- **La lunghezza di canale $L$**, misurata lungo la direzione parallela al flusso della corrente che scorre nel canale (detta direzione $y$), la quale ad un certo punto non può essere superata perché è bloccata dalla tecnologia usata.
- **La larghezza di canale $W$**, che è sotto il controllo del progettista, misurata lungo la direzione perpendicolare al flusso della corrente (detta direzione $z$).

> **Diagramma — Struttura 3D e sezione trasversale dell'NMOSFET:**
> - **Substrato:** `p-type substrate (body)` con terminale `Body (B)` sul fondo ($v_B, i_B$).
> - **Diffusioni $n^+$:** due pozzetti $n^+$ alle estremità sinistra (`Source region`, terminale `S` con $v_S, i_S$) e destra (`Drain region`, terminale `D` con $v_D, i_D$). Tra ciascuna diffusione $n^+$ e il substrato p è disegnato il simbolo di un diodo (catodo su $n^+$, anodo sul substrato p), a evidenziare la configurazione back-to-back.
> - **Regione di canale:** compresa tra i due pozzetti $n^+$, di lunghezza $L$ e larghezza $W$ (profondità nella vista 3D).
> - **Ossido e Gate:** sopra la regione di canale si trova lo strato di `Silicon dioxide (SiO2)` (tratteggiato, che funge da isolante) e sopra di esso l'elettrodo `Metal (or polysilicon)` che forma il `Gate (G)` ($v_G, i_G$).

In questo modo si può usare il MOSFET come:
- **Switch (interruttore)**
- **Amplificatore**
- **Resistore controllato in tensione:** più aumenta la tensione di gate più aumenta la dimensione del canale e quindi minore è la resistenza.
- **Generatore di corrente/tensione controllato dalla tensione di gate $v_G$:** perché, sotto certe condizioni, aumentando la tensione di gate, viene generata una corrente costante.

Il nome "NMOS" o "NMOSFET" deriva, appunto, dalla formazione di un canale di tipo n che collega direttamente il drain e il source, permettendo il passaggio di corrente che sennò non sarebbe possibile a causa dei diodi.

La **lunghezza di canale $L$** è la caratteristica principale dei **tipi di tecnologia dei processori**: quando, infatti, si parla di "tecnologia a $x\text{ nm}$", tale dimensione si riferisce proprio alla lunghezza del canale che separa drain e source dei transistor che formano i chip della CPU.

Diminuendola si riduce la capacità parassita che interferisce sulle prestazioni: riducendo quest'ultima si riesce a lavorare con velocità maggiori perché si riducono i tempi impiegati (ricorda: $\tau = RC$), quindi riducendo la grandezza del canale si riesce anche a ridurre il tempo. La tecnologia dei processori scala di un fattore circa pari a $\sqrt{2}$: si è passati da $90\text{ nm}$ a $58\text{ nm}$, da $45\text{ nm}$ a $20\text{ nm}$ fino a $5\text{ nm}$. Questo scaling di un fattore pari a $\sqrt{2}$ si ha perché riducendo la larghezza di canale $W$ e la lunghezza di canale $L$ di tale fattore, diminuisce la superficie di un fattore pari a $2$. Infatti, essendo la superficie pari a $S = W \cdot L$, scalando $W$ ed $L$ di un fattore $\sqrt{2}$ si ha lo scaling della superficie: $S = \sqrt{2} \cdot \sqrt{2} = 2$.

In digitale il transistor funziona da switch: è ON se la tensione è alta, OFF se è bassa. Il problema sorge in analogico: in questo caso non funziona come switch ma con segnali più complessi; in questo scenario si progetta il caso in cui la lunghezza di canale $L$ è maggiore per avere performance migliori.

Source e drain idealmente dovrebbero essere allineate con il bordo del dispositivo, per ottimizzare lo spazio utilizzato dal canale; tuttavia non è questo il modello che viene costruito perché con una dislocazione delle maschere non può funzionare il canale, per cui si ha un minimo di sovrapposizione detta **"overlap"**; questo strato di sovrapposizione è minimo e non introduce ulteriori capacità parassite.

> **Dettaglio Overlap:**
> Nell'ingrandimento del bordo tra `Gate` e diffusione `n+` del Drain/Source, l'elettrodo di Gate si sovrappone leggermente alla regione `n+` oltre il bordo della `Channel Region`; questa zona di sovrapposizione è indicata come `OVERLAP`.

Si noti che è possibile anche costruire un **Transistor PMOS**, questo si può ottenere con la formazione di un canale di tipo p.

Il quarto terminale, il **substrato (body)**, serve per non avere una corrente inversa e **si collega al terminale con potenziale minore nel caso di transistor NMOS** o a quello con potenziale maggiore nel caso di transistor PMOS (perché in questo caso sono ribaltati).

In alternativa si connette al source, questo perché il source e drain si decidono secondo la polarizzazione: **il source ha un potenziale minore, il drain ha il potenziale maggiore**. Quindi per collegare il body al terminale con potenziale minore si può collegare quest'ultimo al source.

Dato che, come detto, il PMOS si ottiene invertendo il transistor NMOS, in quest'ultimo caso si avrà il source con potenziale maggiore mentre il drain con potenziale minore. Per i nostri scopi manterremo il body con una polarizzazione fissa.

Il simbolo che rappresenta il transistor NMOS è il seguente; source e drain sono decisi secondo la polarizzazione ma costruttivamente sono identici.
- Al "centro" del simbolo vi è un elemento simile ad un condensatore, che ricorda che non si può entrare una corrente di gate.
- Il body è indicato con una freccia che ricorda un po' la direzione come nel diodo (nel caso di PMOS la freccia sarebbe invertita).
- Il Drain e Source formano due giunzioni PN parassite con il bulk, il quale deve essere polarizzato a bassa tensione per invertire le due giunzioni PN.

> **Simbolo circuitale NMOS:**
> - Terminale `G` (Gate) a sinistra, isolato da una barra verticale parallela alla barra del canale (come un condensatore).
> - Terminale `D` (Drain) in alto, con corrente entrante $i_D$ diretta verso il basso.
> - Terminale `S` (Source) in basso.
> - Terminale `B` (Body) al centro a destra, con freccia entrante rivolta verso il canale (verso sinistra).

---

### Analisi qualitativa del comportamento i-v del transistore NMOS

Cerchiamo di comprendere in modo qualitativo il funzionamento del transistor NMOS. Nell'analisi supporremo di collegare le regioni di source, drain e body a massa. Applicheremo una tensione di gate via via crescente per verificare come si comporta il transistor.

Grazie alla presenza dell'ossido di silicio ($\text{SiO}_2$), che è un materiale isolante, la corrente di gate è praticamente nulla: l'ossido si trova tra il gate (metallo) e il substrato (semiconduttore) per cui impedisce il passaggio diretto di corrente.

Questa struttura "forza" la corrente a proseguire in un unico modo: **se la corrente esiste allora essa deve scorrere dal drain (terminale con il potenziale più alto) al source (terminale con potenziale più basso).**

Il comportamento del transistor viene suddiviso in regioni di funzionamento; a tal proposito definiamo sin da subito una tensione che porta il nome di **tensione di soglia $V_{TN}$**, che utilizzeremo come tensione di riferimento per suddividere le diverse **regioni di funzionamento del transistor**.

1. **$v_{GS} \ll V_{TH}$**
   Applichiamo inizialmente la tensione di gate-source costante $v_G = V_G$ che sia di valore molto inferiore della tensione di soglia: $v_G = V_G \ll V_{TH}$.
   In queste condizioni di polarizzazione le regioni di source e drain sono collegate tra loro attraverso due giunzioni pn con l'anodo in comune, ovvero da **due diodi in configurazione back-to-back**; in questa situazione fluisce attraverso questi due terminali solo una debole corrente di saturazione inversa trascurabile, in altre parole: **drain e source sono ancora elettricamente sconnessi e non vi è praticamente corrente tra drain e source.**
   Permangono, chiaramente, le regioni di svuotamento (*Depletion Region*) associate ai due terminali di drain e source ($n^+$); se non vi fossero avremmo il comportamento di un diodo Schottky e non di un conduttore ohmico.
   > **Diagramma ($V_{GS} \ll V_{TN}$):** Source `S`, Drain `D` e Body `B` collegati a massa; intorno a ciascuna diffusione $n^+$ è presente una regione di svuotamento con ioni negativi fissi (`Immobile acceptor ion`, `Depletion region`), isolate tra loro dal substrato `p`.

2. **$v_{GS} < V_{TH}$**
   Supponiamo di aumentare il valore di $V_{GS}$ mantenendo quest'ultima al di sotto della tensione di soglia: $V_G < V_{TH}$.
   In questa situazione si forma una regione di svuotamento nella zona sottostante l'elettrodo di gate, che si unisce alle regioni di svuotamento associate alle giunzioni di source e drain.
   **Poiché la regione di svuotamento è priva di portatori liberi, la corrente tra i terminali di source e drain è ancora trascurabile ma tra essi si stabilisce una regione di svuotamento in comune.**
   > **Diagramma ($V_{GS} < V_{TN}$):** La `Depletion region` continua sotto il gate unisce le due regioni di svuotamento di Source e Drain.

3. **$v_{GS} > V_{TH}$**
   Aumentando la tensione fornita fino a che superi la tensione di soglia, nella regione di svuotamento si forma **uno strato di inversione costituito da elettroni provenienti dalla regione di source e drain che collega elettricamente le due regioni; in questo modo drain e source sono elettricamente collegati dal canale (strato di inversione).**
   In questo scenario, **se applichiamo tra i due terminali di drain e source una tensione drain-source positiva $v_{DS} > 0$, viene indotto un campo elettrico nel canale: gli elettroni nel canale vengono sospinti dal campo elettrico verso la regione di drain, dando origine a un flusso di corrente tra i due terminali.**
   **La corrente nel canale del transistor NMOS ha verso opposto al flusso di elettroni: entra nel terminale di drain, attraversa il canale, ed esce dal terminale di source: $i_D = i_S$.**
   > **Diagramma ($V_{GS} > V_{TN}$):** Tra le due diffusioni $n^+$ di Source e Drain, subito sotto l'ossido, si forma lo strato continuo `n-type inversion layer` (con cariche negative mobili `-`), circondato inferiormente dalla `Depletion region`.

Affinché possa avvenire il passaggio di corrente è necessario, oltre che applicare una tensione positiva ai capi di drain e source, applicare preventivamente una tensione di gate maggiore della tensione di soglia, affinché si venga a formare il canale che collega elettricamente i terminali source e drain.

Come già detto, il terminale di gate è isolato dal canale, di conseguenza non è permesso il passaggio di corrente, pertanto la **corrente di gate in condizioni stazionarie è nulla: $i_G = 0$.**

**Le giunzioni pn drain-gate e source-gate (o drain-body e source-body) devono essere sempre polarizzate inversamente**, in modo tale che questi diodi siano attraversati solo da deboli correnti inverse. Tali correnti sono usualmente trascurabili, possiamo quindi assumere **che la corrente di substrato sia nulla: $i_B = 0$.**

Dato che la tensione di gate produce un arricchimento (= "enhance") delle cariche migliorando la conduttività del canale (difatti non vi sarebbe alcun canale se non vi fosse un'adeguata tensione di gate), diremo che questo tipo di transistor NMOS è un **MOSFET ad arricchimento (enhancement MOSFET)**.

Esistono dei dispositivi (poco utilizzati) in cui la tensione di soglia $V_{TN}$ è negativa: sono dispositivi NMOS con tensione di soglia negativa. In questi dispositivi se la tensione di gate $V_{GS}$ è nulla il canale si forma (cosa che non accade negli NMOS a soglia positiva); per eliminare il canale si deve scendere al di sotto di $V_{TN}$.
Più avanti parleremo dei transistor PMOS; in questi la situazione è opposta agli NMOS: $V_{TN}$ (o $V_{TP}$) è negativa quando essi sono enhancement (ad arricchimento) e positiva quando sono a svuotamento.

---

### Regione di Triodo del Transistor

Abbiamo visto che la corrente di Gate è nulla vista l'azione di isolamento dell'ossido e che la corrente di Bulk è nulla per l'azione della polarizzazione inversa delle giunzioni pn drain-bulk e source-bulk.

E abbiamo quindi dedotto che la corrente che scorre all'interno del transistor va da drain a source, ammesso che la tensione di gate superi quella di soglia (formazione del canale) e che la tensione che si trova ai capi di drain e source sia positiva.

Per la legge di Kirchhoff la corrente che entra nel terminale di drain deve essere uguale a quella che esce dal terminale di source: $i_S = i_D$.

A tal proposito valutiamo la corrente di drain e source tenendo presente la configurazione in cui body (o bulk) e source sono collegati a massa o ad un potenziale noto; mentre gate e drain sono collegati a due generatori di tensione fittizi che erogano le tensioni $v_{GS}$ e $v_{DS}$ (con $v_{DS} \approx 0$, tensione che si pone molto piccola, e $v_{GS} > V_{TN}$).

> **Diagramma — Configurazione per l'analisi in regione di triodo:**
> - **Source (S):** diffusione $n^+$ a sinistra, collegata a massa (potenziale nullo, $i_S$ uscente).
> - **Gate (G):** collegato al generatore di tensione $v_{GS} > V_{TN}$ (riferito a massa), corrente entrante $i_G = 0$.
> - **Drain (D):** diffusione $n^+$ a destra, collegata al generatore di tensione $v_{DS} \approx 0$ (riferito a massa), corrente entrante $i_D$.
> - **Body (B):** substrato `p` collegato a massa ($i_B = 0$), giunzioni pn con $n^+$ polarizzate inversamente.
> - **Canale:** si estende da $x = 0$ (bordo Source) a $x = L$ (bordo Drain); in un punto generico $x$ scorre la corrente $i(x)$ (verso sinistra/destra nel disegno) e la tensione nel canale rispetto al source è $v(x)$.
> - **Zoom sull'ossido:** strato `GATE` (tensione $V_{GS}$) / `SiO2` (caduta $V_{OX}$) / `CANALE` (tensione $v(x)$ da S a D), con $\Delta V = V_{ox} = V_{GS} - v(x)$.

La corrente di drain $i_D$ può essere determinata considerando il **trasporto di carica nel canale**. Il canale si estende dal source al drain, per una lunghezza totale pari ad $L$.

Definiamo la **tensione $v_{ox}$** come la **tensione ai capi dell'ossido**, quindi come la differenza di potenziale che si trova tra la superficie di contatto gate/ossido e la superficie di contatto di canale/ossido. La tensione di ossido viene pertanto definita tra il gate e un generico punto "$x$" nel canale:
$$v_{ox}(x) = V_{GS} - v(x)$$

In cui $v_{GS}$ è la tensione del "piatto superiore" (la superficie gate/ossido) mentre la tensione variabile $v(x)$ è la tensione variabile nel "piatto inferiore" (la superficie ossido/canale).

Si osservi che $v_{ox}$ varia tra i suoi valori tra $v(0)$ nel source e $v(L)$ nel drain, con:
- $v(0) = 0 \implies v_{ox}(0) = v_{GS}$
- $v(L) = v_{DS} \implies v_{ox}(L) = v_{GS} - v_{DS} = (v_G - v_S) - (v_D - v_S) = v_G - v_D = v_{GD}$

Per cui $v_{GD} \le v_{ox}(x) \le v_{GS}$ (negli appunti è scritto $v_{GS} \le v_{ox}(x) \le v_{GD}$, intendendo l'intervallo tra i due estremi).

> **Grafico — Andamento della tensione lungo il canale ($0 \le x \le L$):**
> - Asse orizzontale: posizione da Source ($x=0$) a Drain ($x=L$).
> - Linea orizzontale superiore: potenziale del Gate costante pari a $V_{GS}$.
> - Retta crescente dal basso verso l'alto: potenziale nel canale $v(x)$ che parte da $v(0)=0$ al Source e arriva a $v(L) = v_{DS}$ al Drain.
> - La distanza verticale tra la linea del Gate e la retta del canale è $v_{ox}(x) = V_{GS} - v(x)$, che al Drain vale $v_{GD} = V_{GS} - v_{DS}$.

La carica del canale in un dato punto "$x$", $Q'(x)$, dipende dalla tensione dell'ossido $v_{ox}(x)$, da quella di soglia $V_{TN}$ e dalla capacità dell'ossido $C''_{ox}$:
$$Q'(x) = -W C''_{ox} [v_{ox}(x) - V_{TN}]$$

Nella formula della carica di canale possiamo distinguere:
- La larghezza $W$
- La capacità per superficie dell'ossido $C''_{ox}$
- La tensione dell'ossido $v_{ox}(x)$
- La tensione di soglia $V_{TN}$

*(Nota: La differenza di tensioni esprime la tensione che è responsabile della carica sotto il transistor e in essa $v_{ox}$ è maggiore di $V_{TN}$. $Q'(x)$ è la carica per unità di lunghezza; il segno meno nella formula si ha perché la carica di canale è una carica di elettroni).*

Nella formula della carica di canale abbiamo usato $C''_{ox}$, la **capacità dell'ossido**. Nello specifico quest'ultima è definita **per unità di superficie** (difatti sono presenti i doppi apici: $C''$ per rimarcare questa definizione), definiamo quindi la **capacità dell'ossido per unità di superficie** come segue:
$$C''_{ox} = \frac{\varepsilon_{OX}}{T_{OX}}$$
in cui $\varepsilon_{OX}$ è la costante dielettrica dell'ossido di silicio: $\varepsilon_{OX} = 3.9\varepsilon_0$, in cui $\varepsilon_0 = 8.854 \cdot 10^{-14}\text{ F/cm}$ e $T_{OX}$ è lo spessore dell'ossido.

Quando si progetta un dispositivo vi sono sempre dei **parametri di progetto** su cui si può operare, e dei **parametri di processo** su cui questo non è possibile:
- **Parametri di progetto:** sono $W$ e $L$, che vengono scelti in base alle proprie esigenze (ma non si può scendere fino ad un certo valore). Quelli verticali, come lo spessore dell'ossido, sono fissati dalla tecnologia, mentre i parametri orizzontali come la superficie ($W, L$) sono controllabili.
- **Parametri di processo:** sono $V_{TN}$, $\mu_n$ e $C''_{ox}$; poiché una volta che la tecnologia di costruzione dei dispositivi è stata definita, tutti questi parametri avranno gli stessi valori. In questo modo sarà possibile operare su tale progettazione affinché si possa ottenere una data caratteristica.

Si noti che $Q'(x)$ è una carica per unità di lunghezza (tra $x$ e $dx$), infatti si ottiene moltiplicando la capacità per superficie $C''_{ox}$ con la larghezza $W$ (se non si inserisse la larghezza $W$ si ha la carica di superficie $Q''$).

In una porzione di canale tra $x$ e $dx$ si ha una corrente:
$$i(x) = \frac{dQ'(x)}{dt} = \frac{Q'(x)\,dx}{dt} = Q'(x)\,u_x(t) \implies i(x) = Q'(x)\,u_x(t)$$
con $u_x(t)$ velocità di carica (degli elettroni).

La velocità è direttamente collegata alla differenza di potenziale che fa muovere le particelle, nonché al campo elettrico che le mobilita:
$$u(x) = -\mu_n \varepsilon_x(x)$$
essendo $\mu_n$ la mobilità e $\varepsilon_x(x)$ la componente del campo elettrico lungo l'asse $x$ (il segno meno si ha perché gli elettroni si muovono in verso opposto rispetto al campo elettrico).

> **Diagramma — Moto degli elettroni nel canale:**
> Canale con potenziale $+$ a sinistra e $-$ a destra (oppure campo elettrico diretto lungo $x$); gli elettroni $e^-$ si muovono con velocità $u_x = -\mu_n \varepsilon_x$.

Si noti anche che la componente del campo elettrico si può scrivere come derivata della tensione ai capi del canale:
$$\varepsilon_x(x) = -\frac{dv(x)}{dx}$$
(Infatti $V = V_B - V_A = -\int_A^B E$).

Effettuando le dovute sostituzioni otteniamo la seguente formula della corrente:
$$i(x) = Q'(x)\,u_x(t) \implies i(x) = \left\{-W C''_{ox} [v_{ox}(x) - V_{TN}]\right\} \cdot \left[-\mu_n \left(-\frac{dv(x)}{dx}\right)\right]$$
Avendo ricavato $v_{ox}(x) = V_{GS} - v(x)$ possiamo sostituirlo nella formula:
$$i(x) = \mu_n W C''_{ox} [V_{GS} - v(x) - V_{TN}] \frac{dv(x)}{dx}$$

In questa espressione il valore $v(x)$ è il valore della tensione calcolata in un punto "$x$" del canale; non conosciamo tale valore e, per rimediare a questo problema, effettuiamo un integrale per calcolare la corrente in tutto il canale, da $0$ a $L$ (la lunghezza di quest'ultimo).

Chiaramente, calcolando l'integrale non si ottiene più la corrente $i(x)$ né tantomeno la tensione $v(x)$ associate al punto "$x$" ma si ottengono corrente e tensione dell'intero canale.

Integriamo inizialmente ambo i membri da $0$ a $L$ dato che "$x$" può muoversi lungo la lunghezza del canale, che appunto va da $0$ a $L$:
$$\int_0^L i(x)\,dx = \int_0^L \mu_n W C''_{ox} [V_{GS} - v(x) - V_{TN}] \frac{dv(x)}{dx}\,dx$$

- **Risolviamo dapprima il termine a primo membro:**
  La corrente è costante in tutto il canale, per questo motivo può essere portata fuori dall'integrale:
  $$\int_0^L i(x)\,dx = -i_D \int_0^L dx = -i_D L$$
  *(Ricorda: $i(x) = -i_D$. Si noti dal disegno che la corrente $i(x)$ e la corrente $i_D$ sono opposte: la prima segue l'andamento dell'asse $x$, pertanto è positiva, la seconda è inversa a questo, quindi negativa).*
  Nello specifico, nel canale la quantità di corrente che entra deve sempre essere uguale a quella che esce, per la legge di Kirchhoff; il canale non è uniforme: è più "ampio" nella zona di source e più "stretto" in quella di drain, pertanto, per mantenere la corrente costante sia in ingresso che in uscita dal canale, la concentrazione di corrente nel source è differente da quella nel drain: più è stretto il canale e maggiore sarà la densità di carica.

- **Dopo di che risolviamo il termine a secondo membro:**
  Per risolvere facilmente questo integrale sarebbe comodo integrare rispetto alle tensioni poiché abbiamo il termine differenziale $\frac{dv(x)}{dx}$; a tal proposito effettuiamo un cambio della variabile di integrazione (semplificando $dx$):
  $$\int_0^{v_{DS}} \mu_n W C''_{ox} [V_{GS} - v(x) - V_{TN}]\,dv$$
  Chiaramente, cambiando la variabile d'integrazione cambiamo anche gli estremi dell'integrale: integreremo le tensioni $v(0) = 0$ (tensione al capo di source che è collegato a massa) e $v(L) = v_{DS}$ (tensione al capo di drain).

  La tensione $V_{GS}$ è costante perché proviene da un generatore di tensione costante così come la tensione di soglia, che consiste in un valore di tensione fisso, pertanto non variano:
  $$\mu_n W C''_{ox} \int_0^{v_{DS}} [V_{GS} - V_{TN} - v(x)]\,dv = \mu_n W C''_{ox} \left[(V_{GS} - V_{TN})\int_0^{v_{DS}} dv - \int_0^{v_{DS}} v(x)\,dv\right]$$
  $$= \mu_n W C''_{ox} \left[(V_{GS} - V_{TN})[v(x)]_0^{v_{DS}} - \left[\frac{v^2(x)}{2}\right]_0^{v_{DS}}\right]$$
  Otteniamo così:
  $$\mu_n W C''_{ox} \left[(V_{GS} - V_{TN}) v_{DS} - \frac{v_{DS}^2}{2}\right] = \mu_n W C''_{ox} \left[V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right] v_{DS}$$

Quindi risolvendo i due integrali otteniamo l'espressione per la corrente (in modulo / considerando il verso entrante di $i_D$):
$$i_D L = \mu_n W C''_{ox} \left[V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right] v_{DS}$$
Portando la lunghezza del canale "$L$" a secondo membro otteniamo la corrente $i_D$:
$$i_D = \mu_n C''_{ox} \frac{W}{L} \left(v_{GS} - V_{TN} - \frac{v_{DS}}{2}\right) v_{DS}$$

**L'equazione della corrente che abbiamo ricavato è la relazione $i$-$v$ della regione di triodo del transistor NMOS.**

La mobilità $\mu_n$ e la capacità per superficie dell'ossido $C''_{ox}$ sono dei parametri di processo, per cui lo sarà anche il loro prodotto $\mu_n C''_{ox}$.
Il valore di $\mu_n$ è di circa $100\text{ cm}^2/(\text{V}\cdot\text{s})$, il valore di $C''_{ox}$ vale circa $100\text{ nF/cm}^2$ quindi $\mu_n C''_{ox}$ ha un'unità $\mu\text{A/V}^2$.

Definiamo questo prodotto sotto i parametri:
$$K'_n = \mu_n C''_{ox} \qquad K_n = \mu_n C''_{ox} \frac{W}{L}$$

Questi prendono il nome di **parametri di transconduttanza** e legano la corrente alle tensioni nelle equazioni dei transistor MOSFET:
- $K'_n$ è espresso per i dispositivi discreti (transistor da acquistare);
- $K_n$ è espresso per il progettista, che può scegliere $W/L$.

*(Nota: questa regione, che collega il drain al source, fa sì che il dispositivo in mezzo sia un resistore non lineare controllato dalla tensione di Gate dove, più aumenta la tensione, più aumenta la carica, minore diventa la resistività).*

Ricapitolando, **la regione di triodo è una regione di operazione in cui un canale resistivo connette direttamente il source e il drain.**
**Questa connessione resistiva esiste fintanto che la tensione ai capi dell'ossido superi quella di soglia in ogni punto del canale:**
$$v_{ox} = V_{GS} - v(x) \ge V_{TN}$$
La tensione nel canale assume il valore massimo all'estremità di drain dove $v(L) = v_{DS}$, questo è il caso limite, il valore massimo assumibile da $v(x)$. Ne consegue che:
$$v_{ox} = V_{GS} - v(x) \ge V_{TN} \implies v_{ox} = V_{GS} - v_{DS} \ge V_{TN}$$
Ne consegue quindi che la condizione su $v_{DS}$ nella regione di triodo è:
$$-v_{DS} \ge V_{TN} - V_{GS} \implies v_{DS} \le (V_{GS} - V_{TN}) = V_{DSAT}$$

Definiamo la tensione di saturazione come: $v_{DSAT} = (V_{GS} - V_{TN})$.
Questa è la tensione del valore della tensione di drain al di là del quale il dispositivo esce dalla regione di triodo ed entra in quella di saturazione; **fintanto che $v_{DS} \le v_{DSAT}$ il dispositivo lavora in regione di triodo**, in cui avremo:
$$i_D = K'_n \frac{W}{L} \left(v_{GS} - V_{TN} - \frac{v_{DS}}{2}\right) v_{DS} \quad \text{per } 0 \le v_{DS} \le v_{GS} - V_{TN}$$

---

### Soglia della Regione di Saturazione

Al di là della tensione di drain di saturazione il transistor entra in regione di saturazione, in cui non vale più l'equazione della corrente $i_D$ vista.

Nella regione di saturazione accade che la tensione di drain cresce, quindi che $v_{DS} > v_{GS} - V_{TN}$ (o $v_{ox} < V_{TN}$), e di conseguenza la tensione ai capi dell'ossido tende ad abbassarsi: $v_{ox} = V_{GS} - v(x)$. Se accade che $v_{ox} < V_{TN}$ si interrompe il canale nel drain, quindi una porzione di canale verrà meno e il drain rimarrà sconnesso (strozzamento / pinch-off).

### Resistenza di conduzione e configurazione a Source Comune

Secondo la rappresentazione schematica del Transistor NMOS si ha:
- il terminale di Gate in cui vi è una raffigurazione simile ad un condensatore che indica l'assenza di corrente nel gate;
- il body o bulk è collegato al source.

**Il transistor viene fatto lavorare in questa configurazione chiamata "configurazione source comune", in cui l'ingresso è il gate, l'uscita è il drain e il terminale di source è comune a ingresso e uscita (poiché esso coincide con il Bulk).**

Ne consegue dunque che da questo dispositivo a 3 terminali si ottiene praticamente un **doppio bipolo**:

> **Diagramma — NMOS in configurazione Source Comune come doppio bipolo:**
> - **Porta d'ingresso (sinistra):** tra `GATE` ($+$) e `SOURCE` ($-$), con tensione $v_{GS}$.
> - **Porta d'uscita (destra):** tra `DRAIN` ($+$) e `SOURCE` ($-$), con tensione $v_{DS}$ e corrente entrante nel drain $i_D$.
> - Rappresentato come blocco `NMOS (CONFIGURAZIONE SOURCE COMUNE)` con terminali `GATE`/`SOURCE` a sinistra e `DRAIN`/`SOURCE` a destra.

Come in ogni doppio bipolo, le grandezze in ingresso e in uscita sono 4:
- **In ingresso abbiamo:**
  1. Tensione di gate-source $v_{GS}$
  2. Corrente di Gate $i_{GS} = 0$ (questa viene spesso omessa perché è nulla dato che l'ossido non permette il passaggio di corrente; tuttavia, a volte capita che con l'effetto tunnel può aumentare il passaggio di qualche elettrone).
- **In uscita abbiamo:**
  3. Tensione di drain-source $v_{DS}$
  4. Corrente di drain $i_{DS}$

Un grafico che permette di capire come funziona il transistor è quello riferito alla porta d'uscita, ovvero quello che analizza la caratteristica $i_{DS} - v_{DS}$.

A tal proposito, eseguiamo lo studio di funzione in cui $y = i_{DS}$ e $x = v_{DS}$:
$$y = i_D = K'_n \frac{W}{L} \left[V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right] v_{DS}$$
Avremo che $K'_n \frac{W}{L}$ e $V_{TN}$ sono costanti, $V_{GS}$ è una variabile e prende il nome di **parametro**; al suo variare variano le curve in questione.

---

### Analisi della caratteristica $i_{DS} - v_{DS}$ in regione di triodo e resistenza di ON

Tutte le curve che si possono ottenere al variare di $V_{GS}$ sono **rami di parabola** perché nell'equazione che relaziona $i_D$ e $v_{DS}$ è presente un termine quadratico $(v_{DS})^2$:
$$y = i_D = K'_n \frac{W}{L} \left[V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right] v_{DS}$$

Quando $v_{DS} = 0$ si ha che $i_D = 0$ (dato che il termine $v_{DS}$ moltiplica tutti gli altri), per cui **le curve passano tutte da zero**.

Se il parametro $V_{GS}$ aumenta, ci si sposta su parabole più alte, mentre se diminuisce ci si sposta su parabole più basse.

Ogni parabola ha un **punto massimo (il vertice)**, che possiamo ottenere calcolando il massimo con lo studio di funzione:
$$\frac{\partial i_D}{\partial v_{DS}} = 0 \implies \frac{\partial}{\partial v_{DS}} \left[K'_n \frac{W}{L} \left(V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right) v_{DS}\right] = 0$$
$$\frac{\partial}{\partial v_{DS}} \left[(V_{GS}) v_{DS} - (V_{TN}) v_{DS} - \frac{v_{DS}^2}{2}\right] = 0$$
$$V_{GS} - V_{TN} - v_{DS} = 0 \implies v_{DS} = V_{GS} - V_{TN} = V_{DSAT}$$

Ciò che abbiamo ottenuto è la condizione per trovarsi in regione di triodo; per questo motivo le parabole sono rappresentate solo fino al loro vertice: perché al di là di esso non si è in condizioni di triodo, si interrompe il canale al drain e il transistor si trova in regione di saturazione.

Possiamo ricavare il **luogo dei punti di massimo**, una curva che passa da tutti i vertici delle parabole e divide la zona del triodo da quella di saturazione.
Per trovare il luogo del punto di massimo si impone la condizione $v_{DS} = V_{GS} - V_{TN}$:
$$i_D \big|_{V_{GS} - V_{TN} = v_{DS}} = K'_n \frac{W}{L} \frac{v_{DS}^2}{2}$$
*(Negli appunti è annotato sinteticamente come curva in funzione di $V_{GS}$: $i_D = K'_n \frac{W}{L} \frac{(V_{GS}-V_{TN})^2}{2}$).*

> **Grafici — Caratteristica $i_{DS} - v_{DS}$:**
> 1. **Parabole al variare di $V_{GS}$:** famiglie di parabole concave verso il basso passanti per l'origine $(0,0)$.
> 2. **Separazione Triodo / Saturazione:** una curva parabolica crescente (azzurra) unisce i vertici (`MAX`) di tutte le parabole; a sinistra di tale curva si trova la **REGIONE DI TRIODO**, a destra la **REGIONE DI SATURAZIONE** (dove le curve proseguono orizzontali/piatte).
> 3. **Regione lineare per piccoli $v_{DS}$ ($0 \le v_{DS} \le 0.8\text{ V}$):** per $V_{GS} = 2\text{ V}, 3\text{ V}, 4\text{ V}, 5\text{ V}$, le curve partono dall'origine come rette con pendenza crescente all'aumentare di $V_{GS}$ (fino a circa $8 \times 10^{-4}\text{ A}$ per $V_{GS} = 5\text{ V}$ a $v_{DS} = 0.8\text{ V}$).

Se $v_{DS}$ è molto piccola il grafico è lineare: le parabole si approssimano a rette e in questa condizione si può ottenere la **resistenza di conduzione**, anche detta **resistenza di ON ($R_{ON}$)**.

Con la tensione di drain molto piccola ($v_{DS} \approx 0$, tanto che $\frac{v_{DS}}{2} \ll V_{GS} - V_{TN}$), possiamo trascurare il termine $\frac{v_{DS}}{2}$:
$$i_D = \mu_n \frac{W}{L} C''_{ox} \left[V_{GS} - V_{TN} - \frac{v_{DS}}{2}\right] v_{DS} \xRightarrow{v_{DS} \approx 0} i_D = \mu_n \frac{W}{L} C''_{ox} [V_{GS} - V_{TN}] v_{DS}$$

In questo modo la formula della corrente di drain in uscita è retta da una relazione in cui figura una **conduttanza** ($\mu_n \frac{W}{L} C''_{ox} [V_{GS} - V_{TN}]$), che la rapporta alla tensione in uscita $v_{DS}$.

Ricordando che la conduttanza è il reciproco della resistenza ($G = \frac{1}{R}$), possiamo affermare che **in regione di triodo la porta di output drain-source si comporta come un resistore il cui valore può essere controllato dalla tensione di gate-source $V_{GS}$.**

Si chiama **resistenza di ON ($R_{ON}$)** perché il transistor NMOS viene anche utilizzato come switch: quando questo è ON assumerà il valore resistivo $R_{ON}$:
$$R_{ON} = \left(\frac{\partial i_D}{\partial v_{DS}}\Big|_{v_{DS} \to 0}\right)^{-1} = \frac{1}{\mu_n \frac{W}{L} C''_{ox} [V_{GS} - V_{TN}]} = \frac{1}{K'_n \frac{W}{L} [V_{GS} - V_{TN}]}$$
Tipicamente, la resistenza di ON assume valori nell'ordine dei $\text{k}\Omega$: $R_{ON} \sim [\text{k}\Omega]$.

---

### Regione di saturazione e strozzamento (pinch-off)

Quando aumenta la tensione al drain $v_{DS}$ oltre i limiti della regione di triodo ($v_{DS} > V_{GS} - V_{TN}$), la tensione dell'ossido al drain diminuisce e, di conseguenza, una parte del canale viene meno (quella vicina al drain). In questa situazione diremo che il transistor NMOS è entrato nella **regione di saturazione**.

Pertanto l'equazione della corrente di triodo non è più valida. Nello specifico, quando $v_{DS}$ supera il limite della regione di triodo, **la corrente non continua ad aumentare con la tensione ma satura ad un valore costante**.

Apparentemente, non essendoci una porzione di canale al drain, vien da pensare che non vi sia corrente; in realtà **la corrente è presente**: infatti non viene eliminato tutto il canale, vi è un'interruzione al drain ma il canale persiste e si estende fino ad una lunghezza inferiore $L' < L$ (con $L$ lunghezza massima del canale). Il canale tende ad esaurirsi in prossimità del drain ma continua a esistere fino a un certo $x'$, con una differenza di potenziale $\Delta V'$. In questo caso gli elettroni vengono "tirati" dal campo elettrico verso il drain ed escono dal source.

#### Riepilogo delle regioni di funzionamento (con schemi fisici):

1. **Regione di cutoff ($v_{GS} < V_{TN}$):**
   - $V_{GS} \ll V_{TN}$: drain e source sono elettricamente sconnessi (due diodi back-to-back); permangono le regioni di svuotamento (*Depletion region*) attorno a $n^+$.
   - $V_{GS} < V_{TN}$: si forma una regione di svuotamento sotto il gate che si unisce a quelle di source e drain; corrente ancora trascurabile.

2. **Regione di triodo ($v_{GS} > V_{TN}$, $v_{DS} < v_{GS} - V_{TN}$):**
   - Si forma lo strato di inversione (canale) che collega elettricamente source e drain.
   - Man mano che aumenta $v_{DS}$ (restando $< v_{GS} - V_{TN}$), diminuisce lo spessore del canale vicino al drain: canale più ampio al source e più stretto al drain, ma quest'ultimo è ancora connesso.

3. **Condizione di strozzamento / pinch-off ($v_{GS} > V_{TN}$, $v_{DS} = v_{GS} - V_{TN}$):**
   - Quando $v_{DS}$ eguaglia $(v_{GS} - V_{TN})$, avviene lo **strozzamento del canale (pinch-off)**: al bordo del drain la tensione dell'ossido vale esattamente $V_{TN}$ e il canale si annulla puntualmente al bordo del drain (*Punto di Pinch-off*).

4. **Regione di saturazione ($v_{GS} > V_{TN}$, $v_{DS} > v_{GS} - V_{TN}$):**
   - Il punto di pinch-off $x_{po}$ non si trova più al bordo del drain ma si sposta verso sinistra (a distanza $L'$ dal source), scollegando il canale dal drain.
   - Nel punto di pinch-off $x_{po}$ la tensione nel canale è:
     $$V_{GS} - v(x_{po}) = V_{TN} \implies v(x_{po}) = V_{GS} - V_{TN}$$
   - E la tensione ai capi dell'ossido in $x_{po}$ è pari a quella di soglia: $v_{ox} = V_{GS} - v(x_{po}) = V_{TN}$.

#### Modello matematico della regione di saturazione

Nella regione di saturazione la corrente è costante e pari al valore massimo assunto al punto di pinch-off ($v_{DS} = V_{GS} - V_{TN}$):
$$i_D\big|_{MAX} = K'_n \frac{W}{L} \left(V_{GS} - V_{TN} - \frac{V_{GS} - V_{TN}}{2}\right)(V_{GS} - V_{TN}) = K'_n \frac{W}{L} \frac{(V_{GS} - V_{TN})^2}{2}$$

Pertanto, in regione di saturazione:
$$i_D = \frac{K'_n}{2} \frac{W}{L} (V_{GS} - V_{TN})^2$$
Questa espressione mostra che in regione di saturazione la corrente di drain ha una **dipendenza di tipo quadratico dalla tensione di gate-source**, ed è **indipendente dalla tensione drain-source**.

Il valore della tensione $v_{DS}$ in corrispondenza del quale si verifica lo strozzamento è indicato con $v_{DSAT}$, la **tensione di saturazione** (o tensione di pinch-off):
$$v_{DSAT} = V_{GS} - V_{TN}$$

> **Grafico — Caratteristica $i_{DS} - v_{DS}$ per $V_{GS} = 3\text{ V}$:**
> - Asse $x$: Drain-source voltage $V_{DS}$ da $0$ a $12\text{ V}$.
> - Asse $y$: Drain-source current $i_D$ da $0$ a $100\ \mu\text{A}$.
> - Per $0 \le V_{DS} \le 2\text{ V}$: la curva segue la parabola della *Linear region equation* (regione di triodo) fino al *Pinch-off point* $V_{DS} = V_{GS} - V_{TN} = 2\text{ V}$, dove $i_D = 50\ \mu\text{A}$. (Oltre $2\text{ V}$ la parabola tratteggiata scenderebbe verso $0$ a $V_{DS} = 4\text{ V}$).
> - Per $V_{DS} > 2\text{ V}$: la curva segue la *Saturation region equation* rimanendo piatta e costante a $50\ \mu\text{A}$.

---

### Modulazione della lunghezza di canale

Fissata la tensione di gate-source $V_{GS}$, in realtà la corrente di drain $i_D$ in regione di saturazione **non rimane esattamente costante ma aumenta lievemente** all'aumentare di $v_{DS}$.

Questo effetto è dovuto al fatto che il punto di pinch-off si sposta verso sinistra, riducendo la lunghezza effettiva del canale da $L$ ad $L'$ ($L' < L$); diminuendo $L$ nella formula $i_D = \frac{K'_n}{2}\frac{W}{L}(V_{GS} - V_{TN})^2$, la corrente aumenta leggermente.

Questo effetto prende il nome di **modulazione della lunghezza di canale**. Poiché il punto di pinch-off è sempre molto vicino al drain, $L'$ non varia molto rispetto ad $L$, quindi l'effetto è minimo.

Definiamo il **parametro $\lambda$**, detto **parametro di modulazione della lunghezza di canale**:
1. Il parametro $\lambda$ è proporzionale a $\frac{1}{L}$:
   $$\lambda \propto \frac{1}{L}$$
2. Il parametro $\lambda$ assume valori tipici nel range:
   $$0\text{ V}^{-1} \le \lambda \le 0.2\text{ V}^{-1}$$

> **Grafico — Caratteristica $i_{DS} - v_{DS}$ con modulazione di canale:**
> - Per $V_{GS} = 2\text{ V}, 3\text{ V}, 4\text{ V}, 5\text{ V}$, nella regione di saturazione ($V_{DS}$ fino a $12\text{ V}$) le curve non sono perfettamente orizzontali ma mostrano una lieve pendenza positiva lineare.

L'andamento della corrente può essere descritto con lo sviluppo di Taylor di $1/L'$, introducendo il fattore $(1 + \lambda v_{DS})$:
$$i_D = \frac{K'_n}{2} \frac{W}{L} (V_{GS} - V_{TN})^2 (1 + \lambda v_{DS})$$

---

### Effetto Body

Finora abbiamo supposto che la tensione tra source e substrato fosse nulla ($v_{BS} = 0$), collegando il body al source/massa. In questa condizione il MOSFET si comporta come un dispositivo a tre terminali (source, drain, gate).

In molti circuiti i terminali di bulk e source sono collegati a tensioni diverse, per cui $v_{BS} \neq 0$ (ovvero $v_{SB} > 0$).

Le caratteristiche $i$-$v$ dipendono dal valore della tensione $v_{SB}$, poiché la **tensione di soglia $V_{TN}$** dipende da quest'ultima:
$$V_{TN} = V_{T0} + \gamma \left(\sqrt{v_{SB} + 2\phi_F} - \sqrt{2\phi_F}\right)$$

Questo fenomeno è detto **effetto Body** o **effetto di substrato**, dove:
- $V_{T0}$ = valore della tensione di soglia per $v_{SB} = 0$;
- $\gamma$ = parametro relativo all'effetto body;
- $2\phi_F$ = parametro relativo al potenziale superficiale.

> **Grafico — Tensione di soglia $V_{TN}$ in funzione di $v_{SB}$:**
> - Asse $x$: $v_{SB}$ da $-1$ a $6\text{ V}$.
> - Asse $y$: $V_{TN}$ da $0$ a $3.00\text{ V}$.
> - A $v_{SB} = 0\text{ V}$, $V_{TN} = V_{T0} = 1.00\text{ V}$; all'aumentare di $v_{SB}$ fino a $5\text{ V}$, $V_{TN}$ cresce in modo sub-lineare (radice quadrata) fino a circa $2.25\text{ V}$.

---

### Modello di grande segnale del transistor NMOS in regione di saturazione

- In **regione di triodo** l'NMOS si comporta come un resistore controllato in tensione ($R_{ON}$):
  $$R_{ON} = \frac{1}{K'_n \frac{W}{L} [V_{GS} - V_{TN}]}$$
- In **regione di saturazione**, trascurando l'effetto di modulazione della lunghezza di canale, la corrente è costante. Pertanto **l'NMOS si comporta come un generatore di corrente controllato in tensione** (dalla tensione di gate-source $v_{GS}$):
  $$i_D = \frac{K'_n}{2} \frac{W}{L} (V_{GS} - V_{TN})^2$$
  con $v_{GS} > V_{TN}$ e $v_{DS} > (v_{GS} - V_{TN})$.
  - Per $V_{TN} > 0$ abbiamo dispositivi ad arricchimento (enhancement / accumulazione).
  - Per $V_{TN} < 0$ abbiamo dispositivi a svuotamento (depletion).

> **Diagramma — Circuito equivalente di grande segnale (saturazione):**
> - **Ingresso:** terminale `G` aperto rispetto a `S`, con tensione $v_{GS}$ tra `G` ($+$) e `S` ($-$).
> - **Uscita:** generatore di corrente controllato di valore $i_D$ diretto da `D` verso `S`, con tensione $v_{DS}$ tra `D` ($+$) e `S` ($-$).

---

Il gate è un elemento in cui non può passare corrente, è formato da condensatori, pertanto si comporta come un circuito aperto. È importante la tensione di gate-source $v_{GS}$ poiché è quella con cui si pilota il generatore.

È comunemente utilizzato un grafico che rappresenta la corrente $i_D$ in funzione della tensione di gate-source $v_{GS}$ (transcaratteristica).

> **Grafico — Transcaratteristica $i_D - v_{GS}$ (Depletion vs Enhancement mode):**
> - Asse $x$: Gate-source voltage $V_{GS}$ da $-4$ a $6\text{ V}$.
> - Asse $y$: Drain-source current $i_D$ da $-50$ a $250\ \mu\text{A}$.
> - **Curva Depletion mode ($V_{TN} = -2\text{ V}$):** parte da $0$ a $V_{GS} = -2\text{ V}$ e cresce quadraticamente (passa per $100\ \mu\text{A}$ a $V_{GS} = 0\text{ V}$).
> - **Curva Enhancement mode ($V_{TN} = +2\text{ V}$):** parte da $0$ a $V_{GS} = +2\text{ V}$ e cresce quadraticamente (passa per $100\ \mu\text{A}$ a $V_{GS} = 4\text{ V}$).
> - **Struttura Depletion NMOS:** simile all'enhancement ma con una regione di canale di tipo n già impiantata (*Implanted n-type channel region*) tra le due diffusioni $n^+$.

---

### Modello di piccolo segnale del transistor NMOS in regione di saturazione

Il transistor in regione di saturazione viene utilizzato in applicazioni analogiche e pertanto è utile utilizzare il suo **modello di piccolo segnale**.
Il modello di piccolo segnale usato per il diodo consisteva nel polarizzare il diodo attorno un punto di lavoro, variando leggermente la tensione ottenendo così una variazione di corrente. In questo caso, avendo un doppio bipolo si deve valutare cosa accade nella porta d'uscita a fronte di un cambiamento nella porta d'ingresso.

Sviluppiamo in serie di Taylor per ricavare il modello di piccolo segnale, ricordando la notazione:
- **Lettera maiuscola + Pedice maiuscolo** $\to$ Costante di polarizzazione attorno al quale spostarsi ($V_{GS}, I_D$).
- **Lettera minuscola + Pedice minuscolo** $\to$ Grandezza incrementale variabile ($v_{gs}, i_d$).
- **Lettera maiuscola + Pedice minuscolo** $\to$ Componente fissa + componente incrementale ($v_{Gs}$ o $i_D$ totale).

Affinché si possa affrontare lo sviluppo in serie di Taylor della corrente $i_D$ è necessario esprimere quest'ultima in funzione delle tensioni da cui dipende: $v_{GS}, v_{DS}, v_{SB}$ (in quanto la tensione $V_{TN}$ nell'equazione di $i_D$ dipende da $v_{SB}$):
$$i_D = \frac{K'_n}{2} \frac{W}{L} (v_{GS} - V_{TN})^2 (1 + \lambda v_{DS}) \qquad V_{TN} = V_{T0} + \gamma \left(\sqrt{v_{SB} + 2\phi_F} - \sqrt{2\phi_F}\right)$$

Lo sviluppo in serie di Taylor per una funzione in tre variabili si valuta in un punto iniziale $P_0 = (x_0, y_0, z_0)$:
$$f(x, y, z) = f(x_0, y_0, z_0) + \left.\frac{\partial f}{\partial x}\right|_{x_0, y_0, z_0} (x - x_0) + \left.\frac{\partial f}{\partial y}\right|_{x_0, y_0, z_0} (y - y_0) + \left.\frac{\partial f}{\partial z}\right|_{x_0, y_0, z_0} (z - z_0)$$

Chiamiamo **"Q-point"** il punto di lavoro iniziale $Q = (x_0, y_0, z_0)$ e assumiamo:
- $x = v_{gs}$, $x_0 = x(Q) = V_{GS}$
- $y = v_{ds}$, $y_0 = y(Q) = V_{DS}$
- $z = v_{bs}$, $z_0 = z(Q) = V_{BS}$
- $f = i_D$, $i_D(Q) = I_D$

Con queste premesse possiamo ricavare lo sviluppo in serie di Taylor della corrente $i_D$:
$$i_D = I_D + \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q (v_{gs} - V_{GS}) + \left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q (v_{ds} - V_{DS}) + \left.\frac{\partial i_D}{\partial v_{BS}}\right|_Q (v_{bs} - V_{BS})$$

Questa è l'espansione in serie di Taylor della corrente, vista come somma di componenti continue (fisse) e componenti variabili (le variazioni di piccolo segnale: $i_D = I_D + i_d(t)$).
Se volessimo ricavare la sola corrente di piccolo segnale $i_d$ dovremo considerare solo le tensioni di piccolo segnale:
$$i_d = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q v_{gs} + \left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q v_{ds} + \left.\frac{\partial i_D}{\partial v_{SB}}\right|_Q v_{sb}$$

La corrente di drain di piccolo segnale ($i_d$) è la somma di tre generatori di corrente controllati in tensione:
- $\left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q v_{gs}$ e $\left.\frac{\partial i_D}{\partial v_{SB}}\right|_Q v_{sb}$ sono **transconduttanze** (generatori di corrente controllati da tensioni diverse da quella ai propri capi).
- $\left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q v_{ds}$ è una **resistenza (conduttanza)**, poiché è un generatore di corrente controllato dalla tensione ai propri capi ($v_{ds}$), equivalente alla legge di Ohm per la **resistenza intrinseca del MOSFET $r_o$**.

> **Diagramma — Modello di piccolo segnale del MOSFET in saturazione:**
> - **Ingresso:** terminale `G` aperto rispetto a `S`, con tensione $v_{gs}$ tra `G` ($+$) e `S` ($-$).
> - **Terminale Body `B`:** con tensione $v_{sb}$ rispetto a `S`.
> - **Uscita (tra `D` e `S`, con corrente entrante $i_d$ e tensione $v_{ds}$):** tre rami in parallelo tra `D` e `S`:
>   1. Generatore di corrente controllato $g_m v_{gs}$ diretto verso il basso (da `D` a `S`).
>   2. Generatore di corrente controllato $g_{mb} v_{sb}$ diretto verso l'alto (da `S` a `D`, per via del segno meno nella definizione).
>   3. Resistore intrinseco $r_o$ in parallelo tra `D` e `S`.

Definiamo i tre parametri del modello di piccolo segnale:

1. **Resistenza intrinseca del MOSFET $r_o$:**
   $$g_o = \frac{1}{r_o} = \left.\frac{\partial i_D}{\partial v_{DS}}\right|_Q$$
   Calcoliamo $g_o$ (questo è l'unico caso in cui teniamo in considerazione la modulazione della lunghezza di canale $(1 + \lambda v_{DS})$):
   $$g_o = \left.\frac{\partial}{\partial v_{DS}} \left[\frac{K'_n}{2} \frac{W}{L} (v_{GS} - V_{TN})^2 (1 + \lambda v_{DS})\right]\right|_Q = \lambda \left[\frac{K'_n}{2} \frac{W}{L} (v_{GS} - V_{TN})^2\right]_Q$$
   Ricordando che $I_D = \left[\frac{K'_n}{2} \frac{W}{L} (V_{GS} - V_{TN})^2\right] (1 + \lambda V_{DS})$:
   $$g_o = \frac{\lambda I_D}{1 + \lambda V_{DS}} \approx \lambda I_D$$
   (approssimando $\lambda V_{DS} \ll 1$). Quindi la resistenza intrinseca del MOSFET vale:
   $$r_o = \frac{1}{g_o} \approx \frac{1}{\lambda I_D}$$

2. **Transconduttanza del MOSFET $g_m$:**
   Trascurando per semplicità la modulazione di lunghezza di canale:
   $$g_m = \left.\frac{\partial i_D}{\partial v_{GS}}\right|_Q = \left.\frac{\partial}{\partial v_{GS}} \left[\frac{K'_n}{2} \frac{W}{L} (v_{GS} - V_{TN})^2\right]\right|_Q = K'_n \frac{W}{L} (V_{GS} - V_{TN})$$
   Esprimendo $g_m$ in funzione della corrente di polarizzazione $I_D$:
   - Moltiplicando e dividendo per $2$ e per $(V_{GS} - V_{TN})$:
     $$g_m = \frac{2 I_D}{V_{GS} - V_{TN}}$$
   - Esprimendo $(V_{GS} - V_{TN}) = \sqrt{\frac{I_D}{\frac{K'_n}{2}\frac{W}{L}}}$:
     $$g_m = \sqrt{2 K'_n \frac{W}{L} I_D}$$
   Abbiamo trovato una relazione quadratica tra $g_m$ e $I_D$: per raddoppiare la transconduttanza si deve quadruplicare la corrente di Drain (o il rapporto $W/L$, fino a quando il MOSFET non entra in regione di sottosoglia).

3. **Transconduttanza di effetto Body $g_{mb}$:**
   $$g_{mb} = -\left.\frac{\partial i_D}{\partial v_{BS}}\right|_Q = \left.\frac{\partial i_D}{\partial v_{SB}}\right|_Q$$
   *(Nota: il segno meno serve per avere un parametro positivo e invertire il verso del generatore).*
   Poiché $i_D$ dipende da $v_{SB}$ tramite $V_{TN}$, si applica la derivata composta:
   $$g_{mb} = \left[\left(-\frac{\partial i_D}{\partial V_{TN}}\right) \cdot \left(\frac{\partial V_{TN}}{\partial v_{SB}}\right)\right]_Q$$
   - Prima derivata: $-\frac{\partial i_D}{\partial V_{TN}}\big|_Q = \frac{\partial i_D}{\partial v_{GS}}\big|_Q = g_m$.
   L'equazione complessiva della corrente di piccolo segnale diventa quindi:
   $$i_d = g_m v_{gs} + \left(\frac{1}{r_o}\right) v_{ds} - g_{mb} v_{bs}$$

---

- Seconda derivata: $\left(\frac{\partial V_T}{\partial v_{SB}}\right)$:
  $$\left(\frac{\partial V_T}{\partial v_{SB}}\right)_Q = \frac{\partial}{\partial v_{SB}} \left[V_{T0} + \gamma \left(\sqrt{v_{SB} + 2\phi_F} - \sqrt{2\phi_F}\right)\right]_Q = \gamma \left[\frac{1}{2} \frac{1}{\sqrt{v_{SB} + 2\phi_F}}\right]_Q$$
  Ricordando che $v_{SB}(Q) = V_{SB}$, possiamo scrivere:
  $$g_{mb} = \left[\left(-\frac{\partial i_D}{\partial V_{TN}}\right)\left(\frac{\partial V_T}{\partial v_{SB}}\right)\right]_Q = g_m \left[\frac{\gamma}{2} \frac{1}{\sqrt{V_{SB} + 2\phi_F}}\right]$$
  *(Nota: negli appunti compare un segno meno davanti a $\frac{\gamma}{2}$ per convenzione sul verso di $v_{bs}$ vs $v_{sb}$, ma in modulo $g_{mb} = \frac{\gamma/2}{\sqrt{V_{SB} + 2\phi_F}} g_m$).*

Tipicamente il valore della transconduttanza di effetto body vale circa il $20\%$ della transconduttanza del transistor: $g_{mb} \approx 0.2\,g_m$.
$g_m$ dipende dalla corrente di polarizzazione e solitamente si trova in un ordine di grandezza pari a circa $10$ volte la corrente: se $I_D$ è nell'ordine di $10\ \mu\text{A}$, $g_m$ sarà nell'ordine di $100\ \mu\text{A/V}$.
Per esprimere la conduttanza in questo scenario si preferisce utilizzare l'unità di misura $\mu\text{A/V}$ anziché Siemens $[\text{S}]$ o $\Omega^{-1}$, perché mette in evidenza che le transconduttanze relazionano correnti $[\text{A}]$ e tensioni $[\text{V}]$.

**Osservazione:** Supponiamo di trascurare il generatore $g_{mb} v_{sb}$ perché il bulk è collegato a source ($v_{sb} = 0$).
$r_o$ si oppone alla condizione di idealità: tanto è più grande la resistenza $r_o$ quanto più ideale sarà il comportamento del generatore (curva piatta in saturazione per $r_o$ grande, curva con pendenza maggiore per $r_o$ piccola).

Riepilogo dei parametri di piccolo segnale dell'NMOS:
$$g_m = \sqrt{2 K'_n \frac{W}{L} I_D} \qquad g_{mb} = \frac{\gamma / 2}{\sqrt{V_{SB} + 2\phi_F}} g_m \qquad r_o = \frac{1}{\lambda I_D}$$

---

## Transistor PMOS

Oltre al MOSFET a canale n, detto NMOS, è possibile realizzare anche **MOSFET a canale p, detti PMOS**.
Il transistor PMOS viene realizzato formando le **regioni di source e drain ($p^+$) in un substrato di tipo n**. Il funzionamento del transistor PMOS è simile a quello del transistor NMOS, a eccezione del verso delle correnti e delle tensioni, che risulta invertito.

In questo transistor si hanno due giunzioni PN che vanno da drain a bulk e da source a bulk. Questi due diodi devono essere polarizzati inversamente, quindi **il bulk deve avere una tensione maggiore** ($v_B > 0$, $v_G < 0$, $v_D < 0$).

A differenza dell'NMOS, **nel PMOS il source ha tensione maggiore del drain**. Resta il fatto che il source può essere collegato al bulk.
Convenzionalmente le correnti vanno rappresentate come se scendessero, motivo per cui con questa rappresentazione **i nodi superiori (Source) hanno potenziale maggiore rispetto a quelli inferiori (Drain)**.

Affinché si formi il canale p deve accadere che: $v_{SG} > -V_{TP}$ o, analogamente, $v_{SG} > |V_{TP}|$ (valido per transistor PMOS ad arricchimento).

Effettuando le seguenti sostituzioni e supposizioni:
1. $v_{DS} \to v_{SD}$
2. $v_{GS} \to v_{SG}$
3. $i_D$ non entra dal drain ma esce da quest'ultimo

ovvero considerando che la corrente esce dal drain e invertendo il verso delle tensioni, è possibile lavorare con le stesse equazioni dell'NMOS:
$$I_D = \frac{K_p}{2} \frac{W}{L} (V_{SG} - |V_{TP}|)^2$$

Parlando dei parametri di transconduttanza, ciò che cambia tra NMOS e PMOS è solo la mobilità, che si riferisce a quella delle lacune: $\mu_p$ ($K'_p = \mu_p C''_{ox}$, $K_p = K'_p \frac{W}{L}$).
Si noti che $\mu_p$ è circa $1/3$ di $\mu_n$, il che rende il PMOS meno performante dell'NMOS, seppur di poco.

Equazioni del PMOS nelle tre regioni di funzionamento:
- **Regione di cutoff:**
  $$i_D = 0 \quad \text{per } v_{SG} \le -V_{TP} \quad (\text{cioè } v_{SG} \le |V_{TP}|)$$
- **Regione di triodo:**
  $$i_D = K_p \left(v_{SG} - |V_{TP}| - \frac{v_{SD}}{2}\right) v_{SD} = \mu_p \frac{W}{L} C''_{ox} \left(v_{SG} - |V_{TP}| - \frac{v_{SD}}{2}\right) v_{SD} \quad \text{per } v_{SD} \le (v_{SG} - |V_{TP}|)$$
- **Regione di saturazione:**
  $$i_D = \frac{K_p}{2} (v_{SG} - |V_{TP}|)^2 (1 + \lambda v_{SD}) = \frac{\mu_p W}{2L} C''_{ox} (v_{SG} - |V_{TP}|)^2 (1 + \lambda v_{SD}) \quad \text{per } v_{SD} \ge (v_{SG} - |V_{TP}|)$$

La tensione di soglia del transistor PMOS (con effetto body) è:
$$V_{TP} = V_{T0} - \gamma \left(\sqrt{v_{BS} + 2|\phi_F|} - \sqrt{2|\phi_F|}\right)$$
Differentemente dall'NMOS, **nel PMOS la tensione di soglia $V_{TP}$ è negativa**.

**La tensione di soglia e il suo abbassamento:**
Apparentemente, abbassando la soglia si potrebbe pensare che si risparmi in energia. Questo, tuttavia, non è totalmente vero se si considerano gli **effetti sotto soglia**, in cui il transistor potrebbe continuare a condurre. Ultimamente si è utilizzato il bulk in modo da assegnare la soglia e far sì che, una volta trovatosi sotto soglia, il transistor si spenga.

---

### Simboli circuitali del MOSFET

1. **Rappresentazione a quattro terminali (G, D, S, B):**
   - **NMOS enhanced:** canale tratteggiato, freccia sul Bulk `B` entrante verso il canale.
   - **NMOS depletion:** canale continuo (non tratteggiato), freccia sul Bulk `B` entrante verso il canale.
   - **PMOS enhanced:** canale tratteggiato, freccia sul Bulk `B` uscente dal canale.
   - **PMOS depletion:** canale continuo, freccia sul Bulk `B` uscente dal canale.

2. **Rappresentazione semplificata a tre terminali (digitale):**
   Viene omesso il Bulk (collegato al terminale più basso per NMOS, più alto per PMOS). Il PMOS viene rappresentato come "negazione" dell'NMOS con un pallino posto davanti al Gate, e con il Source `S` in alto e Drain `D` in basso.

3. **Rappresentazione a tre terminali (analogica, per analogia ai BJT):**
   Non è rappresentato il bulk; una freccia sul terminale di Source `S` indica il verso della corrente: uscente dal Source per NMOS, entrante nel Source per PMOS. Il tratteggio del canale distingue i dispositivi enhanced (tratteggiato) da quelli depletion (continuo).

---

## Complementary MOS Technology: CMOS

I MOSFET hanno avuto grande successo per la facilità con cui si possono inserire PMOS ed NMOS nella stessa fetta di silicio. Questa combinazione sta alla base della **tecnologia CMOS** ed è migliore dei transistor bipolari, con cui si dovrebbe effettuare una duplicazione che porterebbe uno spreco di spazio.

La tecnologia CMOS prevede una fetta di silicio in cui si ha un grande **substrato di tipo p (p-substrate)**, debolmente drogato, con cui si crea l'**NMOS**:
- Vengono create due sacche $n^+$ a cui si collegano i contatti metallici che formeranno i terminali di Source `S` e Drain `D` (se non è presente la regione $n^+$ si ottiene un diodo Schottky e non un contatto ohmico).
- Vengono inseriti il gate metallico/polisilicio e lo strato isolante di ossido sottostante, garantendo un certo overlap con i terminali di drain e source.
- Per polarizzare il bulk `B`, si crea una sacca $p^+$ alla quale si collega il contatto del bulk.

Il **PMOS** viene creato con gli stessi passaggi, con l'unica differenza che viene prima creata una sacca **n-well** (pozzo di tipo n) all'interno del substrato di tipo p, che funge da substrato locale per il PMOS:
- Viene creata la sacca `n-well` (tipo n debolmente drogata).
- Si creano le sacche $p^+$ per i terminali di Source `S` e Drain `D`.
- Si inseriscono gate e ossido isolante con overlap.
- Per polarizzare il bulk `B` del PMOS, si crea una sacca $n^+$ dentro la `n-well`.

**Osservazioni sul CMOS:**
- Gli NMOS condividono tutti lo stesso `p-substrate`, quindi il bulk condiviso dovrà trovarsi al potenziale minore. Se il source di un NMOS ha potenziale maggiore, esso subirà l'effetto body.
- Il PMOS ha un proprio substrato (`n-well`), che può essere collegato direttamente al proprio source evitando l'effetto body.
- Tra i vari transistor sulla fetta di silicio si inseriscono strati spessi di ossido isolante (`Thick SiO2 (isolation)`) per isolarli tra loro.

### I FinFET
Per ridurre al minimo le dimensioni dei transistor e aumentare la densità nei circuiti integrati, sono nati dispositivi che crescono in verticale, come il **FinFET**: il canale è una "pinna" verticale di silicio che collega Source e Drain, avvolta sui tre lati dall'ossido di gate e dal Gate stesso, coprendo meno area sul substrato.

---

## Effetti Capacitivi MOSFET

In tutti i dispositivi elettronici sono presenti **capacità interne (parassite)** che limitano le prestazioni ad alta frequenza: nelle applicazioni digitali limitano il tempo di commutazione, negli amplificatori limitano la banda passante. Le capacità parassite nei MOSFET dipendono dalle regioni di funzionamento e sono funzioni non lineari delle tensioni ai terminali.

1. **La capacità di gate-canale ($C_{GC}$):**
   Nella regione di triodo, in cui è presente un canale continuo tra source e drain, il gate e il canale formano le due armature di un condensatore separate dal dielettrico ($\text{SiO}_2$). La capacità si calcola moltiplicando la capacità per unità di superficie dell'ossido $C''_{ox}$ per l'area del canale $W \cdot L$:
   $$C_{GC} = C''_{ox} W L$$
   Questo è l'effetto capacitivo principale dei transistor MOSFET.

2. **La capacità di overlap ($C_{ov}$):**
   Poiché l'allineamento tra il gate e i terminali $n^+$ non è esatto (per evitare disallineamenti che impedirebbero la formazione del canale), si realizza intenzionalmente un leggero **overlap** di lunghezza $L_{ov}$ su entrambi i lati ($C_{GSO}$ e $C_{GDO}$):
   $$C_{ov} = C''_{ox} W L_{ov}$$
   Questa capacità è molto piccola dato che $L_{ov} \ll L$ (esempio: se $L = 350\text{ nm}$, avremo circa $L_{ov} = 50\text{ nm}$).

---

3. **Capacità di giunzione source-bulk ($C_{SB}$) e drain-bulk ($C_{DB}$):**
   Sono le capacità dei diodi a polarizzazione inversa posti tra source e bulk e tra drain e bulk. Poiché il terminale $n^+$ è immerso nel substrato $p$, le superfici di contatto sono quattro: la base inferiore (contributo di area $A$) e le 3 facce laterali interne (contributo di perimetro $P$, detto *side-wall*):
   $$C_{PN} = \frac{C_{j0} \cdot A}{\left(1 + \frac{V_R}{\phi_j}\right)^{m_j}} + \frac{C_{jsw0} \cdot P}{\left(1 + \frac{V_R}{\phi_j}\right)^{m_{jsw}}}$$
   dove:
   - $C_{j0}$ $[\text{F/cm}^2]$ = capacità di giunzione per area unitaria a polarizzazione nulla;
   - $A = W L_j$ = area inferiore;
   - $C_{jsw0} = C_{j0} x_D$ $[\text{F/cm}]$ = capacità di giunzione per perimetro (side-wall) a polarizzazione nulla;
   - $P = W + 2 L_j$ = perimetro;
   - $V_R$ = tensione inversa (*Reverse*);
   - $\phi_j$ = potenziale di giunzione;
   - $m_j$ e $m_{jsw}$ = *Grading Coefficient* ($1/3 \le m_j \le 1/2$).

   Pertanto, in tutte le regioni sono sempre presenti:
   $$C_{SB} = \frac{C_{j0} A_{SB}}{\left(1 + \frac{v_{SB}}{\phi_j}\right)^{m_j}} + \frac{C_{jsw0} P_{SB}}{\left(1 + \frac{v_{SB}}{\phi_j}\right)^{m_{jsw}}} \qquad C_{DB} = \frac{C_{j0} A_{DB}}{\left(1 + \frac{v_{DB}}{\phi_j}\right)^{m_j}} + \frac{C_{jsw0} P_{DB}}{\left(1 + \frac{v_{DB}}{\phi_j}\right)^{m_{jsw}}}$$

### Riepilogo degli effetti capacitivi nelle tre regioni di funzionamento

- **Regione di triodo:**
  Il canale è uniforme e collega source e drain, quindi metà della capacità gate-canale ($C_{GC} = C''_{ox} W L$) è associata al source e metà al drain, sommate alle rispettive capacità di overlap ($C_{GSO} W$ e $C_{GDO} W$):
  $$C_{GS} = \frac{1}{2} C''_{ox} W L + (C''_{ox} L_{ov}) W = \frac{1}{2} C''_{ox} W L + C_{GSO} W$$
  $$C_{GD} = \frac{1}{2} C''_{ox} W L + (C''_{ox} L_{ov}) W = \frac{1}{2} C''_{ox} W L + C_{GDO} W$$

- **Regione di saturazione:**
  Si ha il pinch-off per cui il canale non arriva al drain: al drain rimane solo la capacità di overlap, mentre al source si associa $\frac{2}{3}$ della capacità gate-canale (a causa della forma triangolare del canale) più l'overlap:
  $$C_{GS} = \frac{2}{3} C''_{ox} W L + (C''_{ox} L_{ov}) W = \frac{2}{3} C''_{ox} W L + C_{GSO} W$$
  $$C_{GD} = (C''_{ox} L_{ov}) W = C_{GDO} W$$

- **Regione di cutoff (o assenza di canale):**
  Non vi è canale, quindi rimane solo la capacità di overlap (e una piccola capacità trascurabile verso il bulk $C_{GB} = C_{GB0} L$):
  $$C_{GS} = (C''_{ox} L_{ov}) W = C_{GSO} W \qquad C_{GD} = (C''_{ox} L_{ov}) W = C_{GDO} W$$

---

### Modello SPICE del MOSFET

In SPICE la sintassi per descrivere il MOSFET è:
```spice
M<name> ND NG NS NB <Model_name> [W=<val.>] [L=<val.>] [AD=<val.>] [AS=<val.>] [PD=<val.>] [PS=<val.>] [M=<val.>]
```
dove:
- `M` = identifica un MOSFET;
- `ND, NG, NS, NB` = nodi di Drain, Gate, Source, Bulk;
- `<Model_name>` = modello del MOSFET salvato preventivamente in SPICE;
- `W, L` = larghezza e lunghezza (di default valgono $100\ \mu\text{m}$);
- `AD, AS` = area di drain e source;
- `PD, PS` = perimetro di drain e source;
- `M` = costante moltiplicativa (transistor in parallelo).

---

## Limitazioni ed effetti del secondo ordine di un MOSFET

### Frequenza di cutoff ($f_T$)
La frequenza di cutoff $f_T$ è la frequenza utile più alta a cui può operare il transistor (in cui può fornire un'amplificazione):
$$f_T = \frac{1}{2\pi} \frac{g_m}{C_{GC}} = \frac{1}{2\pi} \frac{\mu_n C''_{ox} \frac{W}{L} (V_{GS} - V_{TN})}{C''_{ox} W L} = \frac{1}{2\pi} \frac{\mu_n}{L^2} (V_{GS} - V_{TN})$$
$f_T$ è indipendente da $W$ e da $C''_{ox}$, ma ha una forte dipendenza da $L$ ($1/L^2$): riducendo $L$ di un fattore $\sqrt{2}$ (scaling tecnologico), la frequenza raddoppia.

### Limitazioni di alto campo
La diminuzione di $L$ incrementa drasticamente il campo elettrico ($\mathcal{E} \propto V/L$). Ad esempio, per $L = 100\text{ nm}$ e $V_{DS} = 1\text{ V}$, $\mathcal{E} = 10^5\text{ V/cm}$.
L'alto campo elettrico influenza la mobilità in due modi:
1. **Saturazione della velocità:** per $\mathcal{E} \approx 10^4\text{ V/cm}$ la velocità dei portatori satura a $u_{SAT} \approx 10^7\text{ cm/s}$.
2. **Dispersione all'interfaccia Gate-Ossido ($\text{Si-SiO}_2$):** il campo elettrico verticale riduce la mobilità.

Il risultato tende a linearizzare l'equazione della corrente (non più dipendenza quadratica):
$$i_D = \frac{C''_{ox} W}{2} (V_{GS} - V_{TN}) u_{SAT}$$

> **Grafico — Velocità dei portatori / $v_{DS}$ vs campo elettrico $\mathcal{E}$:**
> La curva cresce linearmente fino a $\mathcal{E} \approx 10^4\text{ V/cm}$ dove raggiunge il valore di saturazione $V_{SAT}$ e poi rimane piatta.

### Conduzione di sottosoglia
In realtà la formazione del canale non è brusca a $v_{GS} = V_{TN}$: per $v_{GS} < V_{TN}$ esiste una **corrente di sottosoglia** con andamento **esponenziale** in $v_{GS}$:
$$i_D = I_{D0} \frac{W}{L} \left(1 - e^{-\frac{v_{DS}}{V_T}}\right) e^{\frac{v_{GS} - V_{TN}}{n V_T}} \approx I_{D0} \frac{W}{L} e^{\frac{v_{GS} - V_{TN}}{n V_T}} \quad (\text{per } v_{DS} > 4V_T)$$
dove $I_{D0} = \mu_n C_D V_T^2$, $n = 1 + \frac{C_d}{C''_{ox}}$, $C_D = \frac{\gamma C''_{ox}}{2\sqrt{v_{SB} + 2\phi_F}}$.

> **Grafico — $\log(i_D)$ vs $V_{GS}$:**
> - Asse $y$ logaritmico ($\log I_D$ da $10^{-22}$ a $10^0\text{ A}$), asse $x$ lineare ($V_{GS}$ da $0$ a $3\text{ V}$).
> - Per $V_{GS} < V_{TN} = 1\text{ V}$ (**Regione sottosoglia / Cutoff**), la curva è una retta crescente su scala logaritmica (andamento esponenziale).
> - Per $V_{GS} > 1\text{ V}$ (**Regione sopra soglia / Triodo, Saturazione**), la curva si appiattisce seguendo l'andamento quadratico/lineare.

### Layout del MOSFET
I transistor MOS vengono realizzati fisicamente con 4 maschere:
1. **Maschera 1:** definisce l'**area attiva** del dispositivo, ricoperta da ossido sottile.
2. **Maschera 2 (allineata con maschera 1):** definisce l'elettrodo di **gate** in polisilicio; le regioni di source e drain ($n^+$) vengono ottenute per impiantazione ionica nelle aree attive non coperte dal gate (auto-allineamento, minimizzando l'overlap).
3. **Maschera 3:** realizza le **finestre di contatto**.
4. **Maschera 4:** realizza i **contatti metallici** (Gate, Drain/Source).

---

## Polarizzazione del MOSFET

La polarizzazione del transistor è necessaria affinché esso possa lavorare in una specifica delle 3 regioni di funzionamento, ovvero in un opportuno **punto di lavoro (punto Q)**:
- **Regione di cutoff:** $v_{GS} < V_{TN}$ (non si forma il canale).
- **Regione di triodo:** $v_{GS} > V_{TN}$ e $v_{DS} < V_{DSAT}$.
- **Regione di saturazione:** $v_{GS} > V_{TN}$ e $v_{DS} > V_{DSAT}$.

Il punto Q è definito dalla terna $(I_D, V_{DS}, V_{GS})$ (la corrente di gate è esclusa perché nulla). Poiché i tre valori sono legati tra loro, per convenzione si usa la coppia $(I_D, V_{DS})$ che localizza il punto di lavoro e definisce $V_{GS}$.

---

### Punto di lavoro nei circuiti digitali e nei circuiti analogici

- **Applicazioni digitali:** si è interessati a **muovere** il punto di lavoro tra due stati:
  - **OFF (Cutoff):** circuito aperto ($0$ / $1$ logico).
  - **ON (Triodo):** cortocircuito / bassa resistenza $R_{ON}$.
- **Applicazioni analogiche:** si è interessati a **fissare** il punto di lavoro in una regione specifica, ovvero la **regione di saturazione**, perché il dispositivo si comporta in maniera lineare (come un generatore di corrente controllato dalla tensione).

### MOSFET nei circuiti digitali: l'inverter

Un inverter (porta NOT) è un circuito che, dato un segnale alto in ingresso, ne restituisce uno basso in uscita e viceversa.
> **Circuito — Inverter NMOS con carico resistivo:**
> - Configurazione a source comune (`S` a massa).
> - Ingresso `G`: generatore $v_{GS}$.
> - Uscita `D`: tensione $v_{DS}$ tra `D` e massa, collegata tramite resistore $R_D = 8.3\text{ k}\Omega$ all'alimentazione $V_{DD} = 5\text{ V}$.

L'equazione alla maglia di uscita è:
$$v_{DS} = V_{DD} - (R_D \cdot I_D)$$
- **Per $v_{GS} < V_{TN}$ (Cutoff):** $i_D = 0 \implies v_{DS} = V_{DD} = 5\text{ V}$ (**M1 "off"**, logic "1").
- **Per $v_{GS} > V_{TN}$ e $v_{DS} > (v_{GS} - V_{TN})$ (Saturazione):** la corrente inizia a crescere lentamente, $i_D \approx 0 \implies v_{DS} \approx 5\text{ V}$, poi scende rapidamente al crescere di $v_{GS}$ secondo $v_{DS} = V_{DD} - R_D \frac{K_n}{2}(V_{GS} - V_{TN})^2$.
- **Per $v_{GS} > V_{TN}$ e $v_{DS} \le (v_{GS} - V_{TN})$ (Triodo):** M1 si comporta come $R_{ON}$, formando un partitore di tensione con $R_D$:
  $$v_{DS} = \frac{R_{ON}}{R_{ON} + R_D} V_{DD}$$
  Per $v_{GS} \approx 5\text{ V} = V_{DD}$, $v_{DS} \approx 0\text{ V}$ (**M1 "on"**, logic "0").

> **Grafico — Caratteristica di trasferimento $v_{DS}$ vs $v_{GS}$ dell'inverter:**
> - Asse $x$: $v_{GS}$ da $0$ a $7.0\text{ V}$; Asse $y$: $v_{DS}$ da $0$ a $6.0\text{ V}$.
> - **Cutoff ($0 \le v_{GS} < 1\text{ V}$):** curva piatta a $5.0\text{ V}$.
> - **Saturazione ($1\text{ V} \le v_{GS} < \sim 3.5\text{ V}$):** la curva scende ripidamente passando per l'Amplifier Q-point ($v_{GS} = 2.5\text{ V}, v_{DS} = 3.0\text{ V}$).
> - **Triodo ($v_{GS} \ge 3.5\text{ V}$):** la curva si appiattisce vicino a $0\text{ V}$ (sotto $1\text{ V}$).

### MOSFET nei circuiti analogici: l'amplificatore

In analogico lo stesso circuito dell'inverter viene polarizzato in un punto di lavoro fisso $Q$ nella regione di saturazione (es. $V_{GS} = 2.5\text{ V}$, $V_{DS} = 3.0\text{ V}$).
Applicando in ingresso un piccolo segnale sinusoidale $v_{gs} = 100\text{ mV}$ sovrapposto alla componente continua $V_{GS} = 2.5\text{ V}$, il punto di lavoro oscilla attorno a $Q$ lungo la regione di saturazione, producendo in uscita una sinusoide di ampiezza molto maggiore attorno a $V_{DS} = 3.0\text{ V}$ (e sfasata di $180^\circ$ / invertita). Questo è il principio di **amplificazione**.

---

### Procedura per l'analisi della polarizzazione

Per trovare il punto di lavoro $Q$ di un circuito MOSFET:
1. Si assume una determinata regione di funzionamento (di solito **saturazione**, soprattutto in analogico).
2. Si analizza il circuito per determinare la tensione di gate $V_{GS}$.
3. Dal valore di $V_{GS}$ si determina la corrente $I_{DS}$ e nota quest'ultima si calcola $V_{DS}$.
4. Si verifica l'ipotesi relativa alla regione di funzionamento (in saturazione: $v_{DS} \ge v_{DSAT} = V_{GS} - V_{TN}$).
5. Se l'ipotesi iniziale non è soddisfatta, si modifica e si ripete l'analisi.

*(Nota: in un'analisi carta e penna si ignora $\lambda$. Inoltre, in un NMOS enhanced con $v_{DS} = v_{GS}$ — connessione a diodo — il transistor lavora sempre in saturazione).*

### Polarizzazione a 3 Resistori (Esempio)

> **Circuito — Rete di bias a 3 resistori:**
> - **Maglia di Gate:** generatore $V_{GG} = 10\text{ V}$ collegato a un partitore resistivo formato da $R_2 = 700\text{ k}\Omega$ (verso $V_{GG}$) e $R_1 = 300\text{ k}\Omega$ (verso massa); il nodo intermedio è collegato al Gate `G` dell'NMOS.
> - **Maglia di Drain/Source:** Source `S` a massa; Drain `D` collegato tramite $R_D = 100\text{ k}\Omega$ a $V_{DD} = 10\text{ V}$.
> - **Parametri:** $V_{TN} = 1\text{ V}$, $K_n = 25\ \mu\text{A/V}^2$, $\lambda = 0.02\text{ V}^{-1}$ (trascurato).

**Risoluzione con equivalente di Thévenin al Gate:**
$$V_{EQ} = V_{TH} = \frac{R_1}{R_1 + R_2} V_{GG} = \frac{300}{300 + 700} \cdot 10\text{ V} = 3\text{ V}$$
$$R_{EQ} = R_{TH} = R_1 \parallel R_2 = 210\text{ k}\Omega$$
Applicando la LKT all'ingresso e sapendo che $I_G = 0$:
$$V_{EQ} = R_{EQ} I_G + V_{GS} \implies V_{GS} = V_{EQ} = 3\text{ V}$$
Assumendo la regione di saturazione ($\lambda = 0$):
$$I_D = \frac{K_n}{2} (V_{GS} - V_{TN})^2 = \frac{25 \cdot 10^{-6}}{2} (3 - 1)^2 = 50\ \mu\text{A}$$
Calcoliamo $V_{DS}$:
$$V_{DS} = V_{DD} - R_D I_D = 10 - 100 \cdot 10^3 \times 50 \cdot 10^{-6} = 5\text{ V}$$
**Verifica:** $V_{DS} \ge V_{GS} - V_{TN} \implies 5\text{ V} \ge 2\text{ V}$ (verificato, è in saturazione).

*(Nota sull'errore: trascurare $\lambda$ introduce un errore di circa il $10\%$, accettabile rispetto allo sforzo di calcolo quadruplo richiesto per includerlo).*

### Polarizzazione a 4 Resistori

Il problema del circuito a 3 resistori è la forte dipendenza di $I_D$ dai parametri $K_n$ e $V_{TN}$ (instabili con processo produttivo e temperatura).
Aggiungendo un quarto resistore $R_S$ sul Source si introduce una **retroazione negativa** che stabilizza il punto di lavoro $Q$, impiegando inoltre una sola alimentazione $V_{DD}$ per entrambe le maglie.

> **Circuito — Rete di bias a 4 resistori:**
> - Alimentazione unica $V_{DD} = 10\text{ V}$ in alto, massa ($0\text{ V}$) in basso.
> - Partitore di Gate: $R_2 = 1.5\text{ M}\Omega$ (tra $V_{DD}$ e `G`) e $R_1 = 1\text{ M}\Omega$ (tra `G` e massa).
> - Ramo di Drain/Source: $R_D = 75\text{ k}\Omega$ (tra $V_{DD}$ e `D`) e $R_S = 39\text{ k}\Omega$ (tra `S` e massa).
> - Parametri: $V_{TN} = 1\text{ V}$, $K_n = 25\ \mu\text{A/V}^2$, $\lambda = 0.02\text{ V}^{-1}$.
> - Per l'analisi si duplica idealmente il generatore $V_{DD}$ ($V'_{DD} = 10\text{ V}$) per separare la rete di bias di Gate e applicare Thévenin.

---

#### Calcolo del punto di lavoro nella polarizzazione a 4 resistori

Ricaviamo l'equivalente di Thévenin della maglia di polarizzazione del Gate:
$$V_{EQ} = V_{TH} = \frac{R_1}{R_1 + R_2} V_{DD} = \frac{10^6}{10^6 + 1.5 \cdot 10^6} \times 10 = 4\text{ V}$$
$$R_{EQ} = R_{TH} = R_1 \parallel R_2 = \frac{10^6 \times 1.5 \cdot 10^6}{10^6 + 1.5 \cdot 10^6} = 600\text{ k}\Omega$$

Scrivendo la LKT alla maglia di ingresso (con $I_G = 0$):
$$V_{EQ} = I_G R_{EQ} + V_{GS} + (I_D + I_G) R_S \implies V_{EQ} = V_{GS} + I_D R_S$$
Assumendo la regione di saturazione ($I_D = \frac{K_n}{2} (V_{GS} - V_{TN})^2$):
$$V_{EQ} = V_{GS} + \left[\frac{K_n}{2} (V_{GS} - V_{TN})^2\right] R_S$$

Sottraendo $V_{TN}$ ad ambo i membri otteniamo un'equazione di II grado nell'incognita $x = (V_{GS} - V_{TN})$:
$$\left[\frac{K_n R_S}{2} (V_{GS} - V_{TN})^2\right] + (V_{GS} - V_{TN}) - (V_{EQ} - V_{TN}) = 0$$
Calcolando $\Delta = 1 + 2(V_{EQ} - V_{TN}) K_n R_S$ e prendendo la sola soluzione positiva (poiché in saturazione $V_{GS} - V_{TN} > 0$):
$$(V_{GS} - V_{TN}) = \frac{-1 + \sqrt{1 + 2 K_n R_S (V_{EQ} - V_{TN})}}{K_n R_S}$$

Sostituendo nell'equazione di $I_D$:
$$I_D = \frac{1}{2 K_n R_S^2} \left(\sqrt{1 + 2 K_n R_S (V_{EQ} - V_{TN})} - 1\right)^2$$

Dalla LKT alla maglia d'uscita ($V_{DD} = V_{RD} + V_{DS} + V_{RS}$, con $I_G = 0$):
$$V_{DS} = V_{DD} - (R_D + R_S) I_D = V_{DD} - \left[\frac{R_D + R_S}{2 K_n R_S^2} \left(\sqrt{1 + 2 K_n R_S (V_{EQ} - V_{TN})} - 1\right)^2\right]$$

**Esempio numerico:**
Con $V_{EQ} = 4\text{ V}$, $R_{EQ} = 600\text{ k}\Omega$, $V_{DD} = 10\text{ V}$, $R_D = 75\text{ k}\Omega$, $R_S = 39\text{ k}\Omega$, $K_n = 25\ \mu\text{A/V}^2$, $V_{TN} = 1\text{ V}$:
$$I_D = \frac{\left(\sqrt{1 + (25 \cdot 10^{-6})(39 \cdot 10^3)(4 - 1)} - 1\right)^2}{2 \cdot (25 \cdot 10^{-6})(39 \cdot 10^3)^2} \approx 34\ \mu\text{A}$$
*(Nota: nel testo originale c'è un refuso di battitura con $2 K_n$ vs $K_n$ sotto radice nel calcolo numerico, e $74$ invece di $75$).*
$$V_{DS} = 10 - (75 + 39) \cdot 10^3 \times 34 \cdot 10^{-6} \approx 6.08\text{ V}$$
Il punto Q trovato è $Q = (34\ \mu\text{A}, 6.08\text{ V})$, che soddisfa la condizione di saturazione.

#### Analisi di sensibilità e stabilità nella polarizzazione a 4 resistori

Introduciamo la **funzione di sensibilità**:
$$S_x^y = \lim_{\Delta x \to 0} \frac{\Delta y / y}{\Delta x / x} = \frac{\partial y}{\partial x} \cdot \frac{x}{y}$$
- Se $S_x^y = 10$: una variazione dell'$1\%$ di $x$ porta a una variazione del $10\%$ di $y$ (molto sensibile).
- Se $S_x^y = 0.02$: una variazione del $10\%$ di $x$ porta a una variazione di $y$ dell'$1\%$ (quasi indipendente).

Nella polarizzazione a 4 resistori, se $R_S \to \infty$ (molto grande):
$$I_D = \frac{\left(\sqrt{1 + 2 K'_n R_S (V_{EQ} - V_{TN})} - 1\right)^2}{2 K'_n R_S^2} \approx \frac{2 K'_n R_S (V_{EQ} - V_{TN})}{2 K'_n R_S^2} = \frac{V_{EQ} - V_{TN}}{R_S}$$
Si perde la dipendenza da $K_n$ (parametro instabile) e $I_D$ dipende da $R_S$ (elemento passivo di precisione controllabile).
Inoltre, aumentando $V_{EQ}$ si attenua anche la sensibilità alle variazioni di $V_{TN}$:
- Se $V_{TN} = 1 \pm 0.1\text{ V}$ e $V_{EQ} = 1.5\text{ V}$, $\frac{\Delta(V_{EQ}-V_{TN})}{\langle V_{EQ}-V_{TN} \rangle} = \frac{0.2}{0.5} = \frac{2}{5}$.
- Se $V_{EQ} = 3\text{ V}$, $\frac{\Delta(V_{EQ}-V_{TN})}{\langle V_{EQ}-V_{TN} \rangle} = \frac{0.2}{2} = \frac{1}{10}$.

**Effetto body nella polarizzazione a 4 resistori:**
Se bulk e source non sono connessi ($V_{BS} \neq 0$), l'effetto body fa aumentare $V_{TN}$. Nei calcoli carta e penna si trascura, oppure si procede iterativamente (calcolo con $V'_{TN}$, poi ricalcolo di $V_{TN}$ con effetto body, ecc.).

**Scelta di $R_1$ e $R_2$:**
$R_1$ e $R_2$ devono essere quanto più grandi possibili per ridurre la corrente nel partitore ($I_2 \approx 0.05\,I_{DS}$) e la dissipazione, ma non oltre $1\text{ M}\Omega$ (per $(R_1 + R_2)$) per non introdurre eccessivo **rumore termico** ($S_v = 4kTR$).

---

### Polarizzazione dei PMOS

Nella tecnologia CMOS vengono impiegati sia transistor NMOS sia PMOS. La polarizzazione dei PMOS adopera tecniche pressappoco identiche a quelle dell'NMOS, ma con tensioni negative e corrente $i_D$ uscente dal drain (che scorre da source a drain).

Capovolgendo il PMOS in modo che il **Source `S` sia in alto** (al potenziale maggiore) e il **Drain `D` in basso** (al potenziale minore), e invertendo i pedici delle tensioni ($v_{SD} = -v_{DS}$, $v_{SG} = -v_{GS}$), otteniamo tensioni positive e corrente $i_D$ positiva diretta dall'alto verso il basso, proprio come nell'NMOS.

> **Circuito — Rete a 4 resistori per polarizzare il PMOS:**
> - Alimentazione $V_{DD} = 10\text{ V}$ in alto, massa ($V_{SS} = 0$) in basso.
> - Partitore di Gate: $R_1 = 1\text{ M}\Omega$ (tra $V_{DD}$ e `G`) e $R_2 = 1.5\text{ M}\Omega$ (tra `G` e massa).
> - Ramo Source/Drain: $R_S = 39\text{ k}\Omega$ (tra $V_{DD}$ e `S`) e $R_D = 75\text{ k}\Omega$ (tra `D` e massa).

Ricavando l'equivalente di Thévenin della rete di polarizzazione di Gate:
$$V_{EQ} = \frac{R_2}{R_1 + R_2} V_{DD} \qquad R_{EQ} = R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2}$$

Scrivendo la LKT alla maglia esterna di ingresso ($V_{DD} = V_{RS} + V_{SG} + V_{REQ} + V_{EQ}$, con $I_G = 0$):
$$V_{DD} = I_D R_S + V_{SG} + V_{EQ}$$
Assumendo la regione di saturazione ($I_D = \frac{K_p}{2} (V_{SG} - |V_{TP}|)^2$):
$$V_{DD} = \left[\frac{K_p}{2} (V_{SG} - |V_{TP}|)^2\right] R_S + V_{SG} + V_{EQ}$$
Sottraendo $|V_{TP}|$ si ottiene l'equazione di secondo grado in $(V_{SG} - |V_{TP}|)$:
$$\frac{K_p R_S}{2} (V_{SG} - |V_{TP}|)^2 + (V_{SG} - |V_{TP}|) - (V_{DD} - V_{EQ} - |V_{TP}|) = 0$$
*(Nota: l'equazione è identica a quella dell'NMOS effettuando le sostituzioni $K_n \to K_p$, $V_{TN} \to |V_{TP}|$, $V_{EQ} \to V_{DD} - V_{EQ}$).*

Risolvendo l'equazione di secondo grado:
$$V_{SG} = |V_{TP}| + \frac{1}{K_p R_S} \left(\sqrt{1 + 2 K_p R_S (V_{DD} - V_{EQ} - |V_{TP}|)} - 1\right)$$
$$I_D = \frac{1}{2 K_p R_S^2} \left(\sqrt{1 + 2 K_p R_S (V_{DD} - V_{EQ} - |V_{TP}|)} - 1\right)^2$$

Dalla LKT sulla maglia d'uscita ($V_{DD} = I_D R_D + V_{SD} + I_D R_S$):
$$V_{SD} = V_{DD} - I_D (R_D + R_S)$$
Infine si verifica la condizione di saturazione:
$$V_{SD} \ge V_{SG} - |V_{TP}|$$
