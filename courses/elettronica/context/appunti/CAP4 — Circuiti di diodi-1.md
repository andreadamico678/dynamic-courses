# 4. I circuiti di diodi

## Tipi di analisi di circuiti elettronici

Uno dei principali scopi dell'analisi dei circuiti con i dispositivi elettronici è la determinazione del **punto di lavoro "Q"** di quest'ultimi.  
Il **punto Q** di un dispositivo è caratterizzato dai **valori della coppia corrente-tensione $(I_D, V_D)$** che definisce il punto di funzionamento del diodo sulla caratteristica i-v.

Supponiamo di avere il seguente circuito e iniziamo l'analisi di quest'ultimo a partire dalla sua equazione di maglia:
$$V = I_D R + V_D$$

> **[Circuito — Equivalente di Thévenin con diodo]:**
> - **Topologia:** Maglia singola in serie composta da un generatore indipendente di tensione continua $V = 10\,\text{V}$ (con terminale `+` in alto e `-` in basso), un resistore $R = 10\,\text{k}\Omega$ sul ramo superiore, e un diodo sul ramo destro orientato verticalmente con l'anodo in alto e il catodo in basso.
> - **Riferimenti:** Corrente $I_D$ in senso orario (entrante nell'anodo del diodo); tensione $V_D$ ai capi del diodo con `+` sull'anodo (in alto) e `-` sul catodo (in basso).

Il circuito rappresentato è un equivalente di Thévenin e permette di rappresentare qualsiasi circuito lineare.

La caratteristica i-v del diodo nel circuito è data dal seguente grafico, rappresenta tutti i valori $I_D$ e $V_D$ che esso può assumere. La **soluzione simultanea** di tutte queste condizioni definisce il **punto Q**.

> **[Grafico — Caratteristica i-v del diodo]:**
> - **Assi:** Asse orizzontale: `Diode voltage (V)` da $-1.5$ a $1.5\,\text{V}$ (passo $0.5\,\text{V}$); asse verticale: `Diode current (A)` da $-0.02$ a $0.10\,\text{A}$ (passo $0.02\,\text{A}$).
> - **Curva:** Per $V_D < 0$ (polarizzazione inversa) la corrente rimane pressoché nulla ($I_D \approx 0$). In $(0, 0)$ è indicato il punto di `Zero bias`. Per $V_D > 0$, la corrente resta vicina a zero fino alla `Turn-on voltage` intorno a $\approx 0.6\text{--}0.7\,\text{V}$, oltre la quale cresce esponenzialmente in modo molto ripido raggiungendo $0.08\,\text{A}$ prima di $1.0\,\text{V}$.

Esistono differenti metodi per trovare tale soluzione (il punto Q) che affrontano lo stesso problema ma con metodologie differenti:
- **Analisi grafica con la retta di carico**
- **Analisi con il modello matematico del diodo**
- **Analisi con il metodo del diodo ideale**
- **Analisi con il modello a caduta di tensione costante (CVD)**

In generale, il circuito è governato dall'equazione di maglia e dall'equazione della corrente che attraversa il diodo:
- Equazione di maglia: $V = I_D R + V_D$
- Equazione corrente nel diodo: $I_D = I_S \cdot \left[\exp\left(\frac{v_D}{v_t}\right) - 1\right]$

Queste sono due equazioni in due incognite, le due incognite sono la tensione e la corrente nel diodo: $I_D$ e $V_D$. Una di esse è una equazione trascendente, non lineare, per cui è difficile definire una soluzione in forma chiusa. Per tal motivo ci serviremo dei metodi appena citati.

---

## 1. Analisi grafica con la retta di carico

In alcuni casi la caratteristica i-v di un dispositivo a stato solido può essere disponibile solo in forma grafica. È quindi utile conoscere il metodo grafico che ci consente di ottenere la soluzione simultanea dell'equazione di maglia e quella della corrente che circola nel diodo.

Il punto Q può essere individuato graficando la **retta di carico** nel grafico relativo alla caratteristica i-v del diodo; sull'asse x si assume $V_D$ mentre sull'asse y vi sarà $I_D$.

Si considera l'equazione di maglia e la si scrive esplicitando la corrente $I_D$:
$$V = I_D R + V_D \;\rightarrow\; I_D = \frac{V - V_D}{R}$$

In questo modo si ottiene l'**equazione della retta di carico**.

Questa retta viene inserita nel grafico della caratteristica i-v del diodo, il punto di intersezione è la soluzione che vede coincidere l'equazione di maglia e quella di corrente (infatti abbiamo scritto l'equazione di maglia esplicitando la corrente $I_D$, ricavando quella che è stata definita "equazione della retta di carico").
**L'intersezione delle due curve è il punto di lavoro Q del circuito.**

> **[Grafico — Retta di carico e caratteristica i-v del diodo]:**
> - **Assi:** Asse x: `Diode voltage (V)` da $0$ a $6\,\text{V}$; asse y: `Diode current (A)` da $0$ a $2.00 \times 10^{-3}\,\text{A}$ (passo $2.00 \times 10^{-4}\,\text{A}$).
> - **Curve:**
>   1. `Caratteristica i-v del diodo` (curva viola/rosa): parte da $(0,0)$, rimane pressoché nulla fino a $\approx 0.5\text{--}0.6\,\text{V}$ e poi sale ripidamente superando $2.00 \times 10^{-3}\,\text{A}$ intorno a $0.8\,\text{V}$.
>   2. `Retta di carico (Equaz. di maglia)` / `Load line` (retta viola decrescente): intercetta l'asse y a $(0\,\text{V}, 1.00 \times 10^{-3}\,\text{A})$, passa per $(5\,\text{V}, 5.00 \times 10^{-4}\,\text{A})$ e scende linearmente con pendenza $-1/R$.
> - **Intersezione (`Q-point`):** Intorno a $V_D \approx 0.7\,\text{V}$ e $I_D \approx 9.3 \times 10^{-4}\,\text{A}$.

Per graficare la retta servono due punti dato che essi sono sufficienti per individuarla nello spazio: si prendono i punti in cui $V_D = 0$ e $I_D = 0$;

Supponiamo di avere il circuito equivalente di Thévenin con i seguenti valori: $R = 10\,\text{k}\Omega$ e $V = 10\,\text{V}$, possiamo ottenere i due punti per cui passa la retta di carico come segue:
- $P_1$: Pongo $I_D = 0 \;\rightarrow\; V = I_D R + V_D = V_D \;\rightarrow\; V_D = 10\,\text{V}$
- $P_2$: Pongo $V_D = 0 \;\rightarrow\; V = I_D R + V_D = I_D R \;\rightarrow\; I_D = \frac{V}{R} = \frac{10\,\text{V}}{10\,\text{k}\Omega} = 1\,\text{mA}$

Con queste supposizioni abbiamo ricavato i valori $I_D$ e $V_D$ del diodo, non ci rimane che intersecare la retta passante per questi due punti con il grafico della caratteristica i-v del diodo e si ottiene il punto di lavoro Q.

> **[Grafico — Costruzione schematica della retta di carico]:**
> - **Assi:** $V_D$ in orizzontale, $I_D$ in verticale.
> - **Curve:** Caratteristica esponenziale del diodo (rossa) e retta di carico (blu) passante per $P_2 = (0, 1\,\text{mA})$ sull'asse $I_D$ e $(10\,\text{V}, 0)$ sull'asse $V_D$. Il punto di intersezione è marcato `Q`.

In alternativa, si può fissare la tensione del diodo a circa **$0.6\,\text{V}$**, dato che, sperimentalmente, si è osservato che essa genericamente non si discosta troppo da questo valore quando si ha conduzione di corrente. Per cui si lavora con un modello ideale: quando la corrente è positiva si sostituisce il diodo con un generatore di tensione costante. L'utilizzo di questa tecnica implica che si consideri un diodo ideale, in cui non vi è alcuna caduta di tensione.

Nello specifico, l'approssimazione con un generatore di tensione funziona bene per valori di tensione alti: funziona meglio con $10\,\text{V}$ e peggio con $1\,\text{V}$, infatti, nel caso precedente, sostituendo a $V_D$ il valore $0.6\,\text{V}$ otteniamo: $I_D = \frac{10\,\text{V} - 0.6\,\text{V}}{10\,\text{k}\Omega}$ che è un'approssimazione migliore di: $I_D = \frac{1\,\text{V} - 0.6\,\text{V}}{10\,\text{k}\Omega}$.

Otteniamo pertanto:
$$I_D = \frac{V - V_D}{R} = \frac{10\,\text{V} - 0.6\,\text{V}}{10\,\text{k}\Omega} = 0.94\,\text{mA}$$
$$Q = (0.6\,\text{V}, 0.94\,\text{mA})$$

Con questo metodo abbiamo ottenuto un punto Q con coordinate più precise. Questo metodo è legato all'analisi con il modello a caduta di tensione costante, che affronteremo più avanti.

---

## 2. Analisi con il modello matematico del diodo *(+ preciso ; + passaggi)*

Un secondo metodo per ottenere il punto di lavoro Q consiste nella **risoluzione delle equazioni del diodo**, ottenendo così una soluzione diretta e molto precisa (NB: come vedremo, la soluzione al quale si arriva potrebbe essere più o meno complessa, per tal motivo è spesso preferibile avere una soluzione più approssimata mediante altri metodi piuttosto che una soluzione ricavata con il metodo matematico, che è estremamente precisa ma altrettanto complessa).

Come possiamo notare, l'equazione della corrente che attraversa il diodo ($I_D$) è una equazione trascendente (ha un esponenziale):
$$I_D = I_S \left(e^{\frac{V_D}{V_T}} - 1\right)$$

E questo quindi rende anche l'equazione della corrente di maglia trascendente poiché comprende il termine "$I_D$":
$$V = \mathbf{I_D} R + V_D$$

Proseguire con tali equazioni è difficile: non può essere trovata una diretta soluzione, per cui ci soffermeremo su un'approssimazione matematica che fa al caso nostro: si tratta della serie di Taylor arrestata al primo ordine; in questo modo otterremo un metodo risolutivo iterativo che consente di ricavare una soluzione approssimata.

Per prima cosa deve essere trovata una **"funzione comprimente"** che varia poco quando varia la variabile da cui dipende; per tale definizione possiamo allora dire che l'esponenziale non sarà una funzione comprimente: esso cresce o decresce esponenzialmente al variare del suo argomento, una funzione comprimente potrebbe essere invece il **logaritmo**: poiché varia leggermente al variare del suo argomento. Per questo motivo, prima di procedere, scriviamo $V_D$ in forma logaritmica a partire dalla formula della corrente del diodo $I_D$:
$$I_D = I_S \left(e^{\frac{V_D}{V_T}} - 1\right) \;\rightarrow\; V_D = V_T \ln\left(\frac{I_D}{I_S} + 1\right)$$

Quest'ultima può essere direttamente sostituita nell'equazione di maglia:
$$V = I_D R + V_D = I_D R + \left[V_T \ln\left(\frac{I_D}{I_S} + 1\right)\right]$$

Da questa equazione si porta al primo membro la variabile $I_D$, lasciando il logaritmo che dipende da essa a secondo membro insieme al resto dei termini. Si noti che si dovrà dividere per "$R$" per ottenere solo $I_D$:
$$V = I_D R + \left[V_T \ln\left(\frac{I_D}{I_S} + 1\right)\right] \;\rightarrow\; I_D = \frac{1}{R} \left[V - V_T \ln\left(\frac{I_D}{I_S} + 1\right)\right]$$

Per risolvere questa equazione si stima $I_D$ e si associa ad essa un valore per la prima iterazione, l'iterazione $0$. In questo modo ritroveremo che:
$$[I_D]_1 = \frac{1}{R} \left[V - V_T \ln\left(\frac{[I_D]_0}{I_S} + 1\right)\right]$$

Con $[I_D]_0$ il valore di $I_D$ che è stato assegnato e $[I_D]_1$ il nuovo valore di $I_D$ che si ricava in funzione della corrente assegnata e che verrà utilizzata per la nuova iterazione: l'iterazione $1$.
$$[I_D]_2 = \frac{1}{R} \left[V - V_T \ln\left(\frac{[I_D]_1}{I_S} + 1\right)\right]$$

Arrivati all'iterazione $1$ prenderemo il risultato ottenuto precedentemente e lo inseriremo nel logaritmo, il risultato ottenuto sarà quello che utilizzeremo all'iterazione successiva, la numero $2$. Si procede in questo modo, iterando via via il valore di $I_D$.

In generale, la formula iterativa cui facciamo riferimento è la seguente:
$$[I_D]^{k+1} = \frac{1}{R} \left[V - V_T \ln\left(\frac{[I_D]^k}{I_S} + 1\right)\right]$$

L'iterazione procede fino a quando non si arriva all'iterazione $k$-esima tale che la sua successiva (la $(k+1)$-esima) disti da essa una quantità che sia minore ad un certo errore di tolleranza "$e_T$" prefissato:
$$|I_D^{k+1} - I_D^k| < e_T$$

Da questo possiamo concludere che man mano che si va avanti iterando la corrente, essa converge ad un certo valore. I simulatori lavorano con questo metodo iterativo.

Il primo valore di $I_D$ (che abbiamo chiamato "$[I_D]_0$") è assegnato arbitrariamente; chiaramente, più esso è prossimo al valore a cui converge e meno iterazioni occorrono. Un buon valore di partenza è:
$$[I_D]_0 = \frac{V}{R}$$
Che abbiamo ottenuto nel metodo precedente quando abbiamo supposto che $V_D = 0$.

Ad esempio, supponendo un valore iniziale $I_S = 10\,\text{fA}$ possiamo ottenere:

| step | $I_D$ | $V_D$ |
| :--- | :--- | :--- |
| 0 | $0.93668\,\text{mA}$ | $0.6332\,\text{V}$ |
| 1 | $0.93684\,\text{mA}$ | $0.6316\,\text{V}$ |
| 2 | $0.93684\,\text{mA}$ | $0.6316\,\text{V}$ | ← Q-point

Al più di tre passaggi abbiamo un errore impercettibile per la precisione utilizzata:
$$|I_D^2 - I_D^1| = |0.93684 - 0.93684| = 0$$
Per cui si ottiene così il punto di lavoro: $Q = (0.6216\,\text{V}, 0.93684\,\text{mA})$ *(nota: nella tabella $V_D = 0.6316\,\text{V}$)*.

Si noti che nell'esempio si è trovato una distanza tra le ultime due iterazioni in sequenza praticamente nulla, tuttavia non sempre ciò accade: a volte capita che tale distanza non sia nulla, tuttavia non è un problema finché questo valore si mantiene al di sotto dell'errore di tolleranza.

**NB:** Un procedimento simile torna dei risultati estremamente precisi, tuttavia, l'estrema precisione serve solo al simulatore, per noi è sufficiente avere dei valori accettabili già alla seconda cifra decimale.

---

## 3. Analisi con il modello del diodo ideale *(Modello più semplice consistente in due segmenti, MA - precisione)*

Il diodo, come mostrato dalle sua caratteristica i-v, o dall'equazione della sua corrente:
$$I_D = I_S \left(e^{\frac{V_D}{V_T}} - 1\right)$$
è un dispositivo non lineare. Questa circostanza rende l'analisi dei circuiti con diodi più complessa dell'analisi dei circuiti lineari (come i circuiti resistivi).

Per poter utilizzare le tecniche di analisi **"lineare"**, utilizzate appositamente per i circuiti lineari, è necessario fare ricorso all'**approssimazione lineare a tratti caratteristica del diodo**; nello specifico utilizzeremo due tipologie di approssimazioni, legate a due modelli differenti: l'approssimazione con il modello del diodo ideale e quella con il modello del diodo a caduta di tensione costante (CVD).

Il **modello del diodo ideale** è quello più semplice per il diodo.
- Se il diodo ha una **polarizzazione diretta**, quindi se ha una **corrente positiva $i_D > 0$** allora **la tensione ai suoi capi è nulla**, il che equivale a dire che può essere approssimato con un **cortocircuito**:
  $$v_D = 0 \quad \text{per } i_D > 0$$
  > **[Schema — Diodo ideale in conduzione (Stato ON)]:**
  > Diodo ideale tra anodo $A$ e catodo $C$ con corrente $i_D$ da $A$ a $C$ e tensione $+v_D-$ $\longrightarrow$ sostituito da un **cortocircuito** (`short circuit`) tra $A$ e $C$ con $i_D > 0$ e $v_D = 0$.

- Se il diodo ha una **polarizzazione inversa**, quindi se ha una **tensione negativa $v_D < 0$** allora **la corrente che lo attraversa è nulla**, il che equivale a dire che può essere approssimato con un **circuito aperto**:
  $$i_D = 0 \quad \text{per } v_D < 0$$
  > *(Nota: nel riquadro del PDF è scritto per refuso "$v_D = 0\text{ per } i_D > 0$", ma il testo e il diagramma accanto indicano $i_D = 0$ e $+v_D < 0-$).*
  > **[Schema — Diodo ideale in interdizione (Stato OFF)]:**
  > Diodo ideale tra anodo $A$ e catodo $C$ $\longrightarrow$ sostituito da un **circuito aperto** (`open circuit`) tra $A$ e $C$ con $i_D = 0$ e $+v_D < 0-$.

Per studiare con un modello di diodo ideale al fine di lavorare con equazioni lineari, viene fissato un valore da cui si ricava la corrispettiva condizione:
- *Si fissa $v_D = 0 \;\rightarrow\; \text{Condizione: } i_D > 0$*
- *Si fissa $i_D = 0 \;\rightarrow\; \text{Condizione: } v_D < 0$*

Supponendo $v_D = 0$ il diodo viene praticamente approssimato da un **cortocircuito**; supponendo $i_D = 0$ il diodo viene invece approssimato da un **circuito aperto**.

Possiamo allora pensare di associare al diodo due stati:
- il diodo si trova nello **stato di conduzione** o semplicemente nello **stato on** quando in esso scorre corrente positiva e la tensione ai suoi capi è nulla, quindi quando si comporta come un **cortocircuito**.
- In alternativa, il diodo si trova nello **stato di interdizione** o semplicemente nello **stato off** quando in esso non scorre corrente (che sarà pertanto nulla) ed ha una tensione ai suoi capi non nulla, quindi quando si comporta come un **circuito aperto**.

Una volta che è stato stabilito lo stato di approssimazione del diodo si verifica, mediante equazioni e opportuno grafico, se la condizione viene soddisfatta; in caso contrario (quindi, ad esempio, se si trova con $v_D = 0$ che $i_D < 0$) allora si deve considerare il modello in un altro stato.

Lavorando con tensioni piuttosto alte ($220\,\text{V} - 280\,\text{V}$) il modello risulta essere molto affidabile.  
Il diodo viene scelto in base al range di volt in cui vede lavorare: se deve lavorare da $0$ a $100\,\text{V}$ esso dovrà avere una tensione di breakdown maggiore o uguale a $100\,\text{V}$ per evitare rotture e per rispettare determinati criteri su dissipazioni, etc...

L'analisi allora procede come segue:
1. Si seleziona un modello per il diodo.
2. Si identificano anodo e catodo del circuito e si riportano la tensione $v_D$ e la corrente $i_D$ del diodo.
3. In base alla configurazione del circuito si fa l'ipotesi che il diodo si trovi in una determinata regione di funzionamento (scegliendo se cortocircuito con $v_D = 0$ e $i_D > 0$ oppure un circuito aperto con $i_D = 0$ e $v_D < 0$).
4. Si verifica se i risultati dell'analisi sono in accordo con le ipotesi iniziali.

Il vantaggio nell'utilizzo dell'approssimazione con cortocircuito e/o circuito aperto sta nella **linearità** di questi dispositivi: essendo dei dispositivi lineari, è possibile sfruttare questa approssimazione per linearizzare i circuiti di diodi e lavorare con le leggi che si conoscono.

Graficamente possiamo individuare le incoerenze: il diodo si può trovare in due stati:
- $i_D > 0$ e $v_D = 0$ per cui Q si deve trovare lungo la parte positiva dell'asse y.
- $i_D = 0$ e $v_D < 0$ per cui Q si deve trovare lungo la parte negativa dell'asse x.
Se Q non si trova nelle zone analizzate allora si ha una incongruenza.

> **[Grafico — Caratteristica del diodo ideale (`Ideal diode characteristic`)]:**
> - **Assi:** $v_D$ orizzontale, $i_D$ verticale.
> - **Curva:** Coincide con il semiasse negativo delle ascisse ($i_D = 0$ per $v_D \le 0$) e con il semiasse positivo delle ordinate ($v_D = 0$ per $i_D \ge 0$), con un punto aperto/origine in $(0,0)$.

Con questo modello si lavora per tentativi, ipotizzando per una regione di funzionamento, si applica uno dei due modelli (c.c. o c.a.) prendo i valori e verifico che le condizioni siano rispettate.

### Esempio 1 (Diodo ideale diretto)
Ipotizziamo di avere il seguente circuito contenente un diodo e di approssimare il diodo con il modello di diodo ideale. Avremo:
$$R = 10\,\text{k}\Omega \qquad V = 10\,\text{V}$$

> **[Circuito]:**
> Maglia singola con generatore $V = 10\,\text{V}$ (`+` in alto, `-` in basso) a sinistra, resistore $R = 10\,\text{k}\Omega$ in alto tra il `+` del generatore (nodo $A$) e il nodo $B$, e diodo ideale a destra tra nodo $B$ (anodo) e riferimento inferiore (catodo). Sostituendo il diodo con un cortocircuito tra $B$ e il ramo inferiore, si indica $I_D$ entrante in $B$ verso il basso e $+V_D-$ ai capi del cortocircuito.

Scegliamo una **regione di funzionamento** del diodo, scegliendo uno dei due stati appena discussi, si supponga ad esempio di sostituirlo con un modello nello **stato di on**; questa supposizione è stata guidata dal fatto che il diodo è direttamente polarizzato poiché il generatore eroga corrente "direttamente" nel diodo (dall'anodo al catodo).  
Procederemo studiando il circuito lineare corrispondente, avente un **cortocircuito** al posto del diodo ($v_D = 0$) per poi verificare se la condizione è valida oppure no (se $i_D > 0$ oppure no).

In seguito alle scelte effettuate possiamo sostituire il diodo con il cortocircuito e procedere con lo studio lineare, ricavando $i_D$ e $v_D$:
$$v_D = 0 \text{ per ipotesi}$$
Ricaviamo la corrente $i_D$: essa è l'unica del circuito e pertanto può essere calcolata nel resistore $R$, premettendo che la tensione ai suoi capi sarà data dalla tensione al capo "$A$" che, essendo il capo in comune con il generatore, varrà proprio $10\,\text{V}$ e dalla tensione "$B$" che è nulla essendo il capo del cortocircuito:
$$i_D \triangleq \frac{\Delta V}{R} = \frac{V_A - V_B}{R} = \frac{(10 - 0)\,\text{V}}{10\,\text{k}\Omega} = 1\,\text{mA}$$

Verifichiamo la condizione:
- La corrente ottenuta è positiva ($1\,\text{mA}$), questo significa che la condizione viene rispettata, in accordo con l'ipotesi iniziale che il diodo si trovi nello stato di conduzione (ON):
  $$v_D = 0 \quad i_D > 0$$
Il punto di lavoro Q ottenuto è: $Q = (0\,\text{V}, 1\,\text{mA})$.

### Esempio 2 (Diodo ideale inverso)
Supponiamo adesso di avere il medesimo circuito ma di invertire il verso del diodo: in questo caso la corrente va dal catodo all'anodo, per cui sarà inversa. Dato che il generatore forza una corrente inversa nel diodo e quest'ultimo non può condurre in questa situazione, supporremo che il diodo si trovi nello **stato di off**: con una corrente nulla $i_D = 0$ e con una tensione che si ipotizzi sia negativa $v_D < 0$ (ma che si deve ancora verificare).  
In questo caso verrà sostituito al diodo un **circuito aperto** e si procede con l'analisi lineare:

> **[Circuito]:**
> Identico al precedente, ma il diodo a destra ha il **catodo in alto** (nodo $B$) e l'**anodo in basso**. Sostituendo il diodo con un circuito aperto, la tensione $V_D$ è presa con `-` in alto (catodo) e `+` in basso (anodo).

L'obiettivo, anche in questo caso è quello di trovare $i_D$ e $v_D$.
$$i_D = 0 \text{ per ipotesi}$$
Ricaviamo di conseguenza la tensione e verifichiamo che questa sia negativa. Possiamo ottenere la tensione applicando l'equazione di maglia:
$$V + V_{AB} + v_D = 0$$
Ricaviamo $V_{AB}$ essendo la tensione che si trova ai capi del resistore: essa può essere ricavata analiticamente con la legge di Ohm, essendo $i_D$ l'unica corrente che circola nel circuito si ottiene: $V_{AB} = i_D R = 0 \cdot R = 0\,\text{V}$, di conseguenza si ottiene $v_D$:
$$V + V_{AB} + v_D = 0 \;\rightarrow\; V + v_D = 0 \;\rightarrow\; v_D = -V = -10\,\text{V}$$

Verifichiamo la condizione:
- La tensione ottenuta è negativa ($-10\,\text{V}$), questo significa che la condizione viene rispettata, in accordo con l'ipotesi iniziale che il diodo si trovi nello stato di OFF:
  $$i_D = 0 \quad v_D < 0$$
  *(Nota: nel PDF è scritto per refuso $v_D > 0$, ma il testo conferma che la tensione ottenuta è negativa $-10\,\text{V}$).*
Il punto di lavoro Q ottenuto è: $Q = (-10\,\text{V}, 0\,\text{A})$.

---

La complessità dell'analisi di un circuito contenente diodi aumenta rapidamente al crescere del numero dei diodi. Se il circuito presenta $N$ diodi, il numero di stati possibili è pari a $2^N$; ad esempio, per un circuito di $10$ diodi si devono studiare $1024$ possibili circuiti ideali da analizzare.

---

## 3. Analisi con il modello a caduta di tensione costante (CVD) *(+ veloce ; - preciso)*

In **polarizzazione diretta** (in cui la corrente $i_D$ che scorre nel diodo è positiva) vi è una caduta di tensione quasi costante.

Nell'analisi con il modello a diodo ideale si è verificato che in polarizzazione diretta ($i_D > 0$) viene trascurata la tensione, che viene supposta nulla: $v_D = 0$; questo rende tale modello piuttosto grossolano e affidabile solo quando la tensione fornita al diodo è piuttosto alta.

Il modello del diodo lineare a tratti (ideale) può essere migliorato aggiungendo una tensione costante $V_{\text{ON}}$ in serie al diodo ideale. In questo caso si parla di **modello a caduta di tensione costante** *(spostando il modello ideale a destra)*.  
La presenza della tensione $V_{\text{ON}}$ determina la **traslazione** della caratteristica i-v del diodo ideale.

Per il modello CVD, si possono ottenere due stati:
- **Stato ON:** $i_D > 0 \quad v_D = V_{\text{ON}}$
- **Stato OFF:** $i_D = 0 \quad v_D \le V_{\text{ON}}$

Quindi possiamo affermare che il modello con diodo ideale può essere considerato come un caso speciale di modello CVD (a caduta di tensione costante): è il caso in cui, quando il diodo si trova nello stato di ON, si ha che $v_D = V_{\text{ON}} = 0\,\text{V}$;

- Quando il diodo si trova nello **stato di on** si ha una corrente che lo attraversa positiva e una tensione ai suoi capi costante pari a $V_{\text{ON}}$. In questo scenario il diodo viene sostituito da un **generatore di tensione costante** che eroga, appunto, la tensione $V_{\text{ON}}$:
  $$i_D > 0 \quad v_D = V_{\text{ON}}$$
  > **[Schema — Diodo reale in Stato ON (`on state`)]:**
  > Diodo tra anodo $A$ e catodo $C$ $\longrightarrow$ sostituito da un generatore indipendente di tensione costante $V_{\text{ON}}$ con `+` verso $A$ e `-` verso $C$, corrente $i_D > 0$ da $A$ a $C$ e tensione $v_D = V_{\text{ON}}$.

- Quando il diodo si trova nello **stato di off** si ha l'assenza di corrente, pertanto la corrente $i_D$ è *nulla* mentre si ha una tensione ai suoi capi che è minore o uguale a $V_{\text{ON}}$; per questo motivo esso può essere approssimato, come nel caso del modello con diodo ideale, da un **circuito aperto**:
  $$i_D = 0 \quad v_D \le V_{\text{ON}}$$
  > **[Schema — Diodo reale in Stato OFF (`off state`)]:**
  > Diodo tra anodo $A$ e catodo $C$ $\longrightarrow$ sostituito da un **circuito aperto** tra $A$ e $C$ con $i_D = 0$ e $+v_D < 0-$ (in generale $v_D \le V_{\text{ON}}$).

Quando il diodo si trova nello stato di on il punto di lavoro Q si deve trovare lungo la retta costante che passa per il valore $v_D = V_{\text{ON}}$.  
Quando il diodo si trova nello stato di off il punto di lavoro Q si deve trovare lungo l'asse x, per quei valori che precedono $V_{\text{ON}}$.

> **[Grafico — Caratteristica CVD (`Ideal diode + source characteristic`)]:**
> - **Assi:** $v_D$ orizzontale, $i_D$ verticale.
> - **Curva:** Traslazione verso destra della caratteristica ideale di una quantità $V_{\text{on}}$: $i_D = 0$ sull'asse $v_D$ per $v_D \le V_{\text{on}}$, e semiretta verticale verso l'alto in corrispondenza di $v_D = V_{\text{on}}$ per $i_D > 0$.

Un **valore ragionevole di $V_{\text{ON}}$ è compreso tra $0.7\,\text{V}$ e $0.6\,\text{V}$**. Normalmente si assume che $V_{\text{ON}} = 0.6\,\text{V}$ quando si opera nei circuiti di diodi.

### Esempio (Modello CVD)
Supponiamo di utilizzare un modello CVD per il circuito in figura. Supponiamo che il circuito si trovi nello stato di on dato che l'orientamento del diodo suggerisce una polarizzazione diretta da parte del generatore da $10\,\text{V}$. Sotto questa ipotesi, supponendo che $V_{\text{ON}} = 0.6\,\text{V}$, si deve ricavare che la corrente $i_D > 0$ affinché il modello risulti coerente.

> **[Circuito]:**
> Maglia singola con generatore $V = 10\,\text{V}$ (`+` in alto, `-` in basso), resistore $R = 10\,\text{k}\Omega$ tra nodo $A$ e nodo $B$, e diodo con anodo in $B$ e catodo sul ramo inferiore. Sostituendo il diodo in Stato ON, tra $B$ e il ramo inferiore è inserito un generatore di tensione $V_{\text{ON}}$ (`+` in $B$, `-` in basso), con corrente oraria $I_D$.

$$i_D = \frac{V_A - V_B}{R} = \frac{(10 - 0.6)\,\text{V}}{10\,\text{k}\Omega} = 0.94\,\text{mA}$$

Il modello è coerente poiché $v_D = V_{\text{ON}}$ e $i_D > 0$; il punto di lavoro è $Q = (0.6\,\text{V}, 0.94\,\text{mA})$.  
Questo modello risulta essere più accurato in quanto, rispetto al modello ideale che è stato precedentemente adoperato per approssimare il medesimo circuito, la tensione non è più nulla, ma viene tenuta in considerazione la minima variazione di tensione di $V_{\text{ON}} = 0.6\,\text{V}$ e, di conseguenza, la misura della corrente risulta essere più accurata, passando da $1\,\text{mA}$ a $0.94\,\text{mA}$.

---

## Confronto tra i modelli di diodi

Abbiamo trattato i diversi modelli che linearizzano i diodi e che ne permettono l'utilizzo di equazioni lineari per lavorare con essi, nonostante quest'ultimi siano dei dispositivi non lineari e, pertanto, governati da leggi non lineari.

In seguito alle trattazioni possiamo mettere a confronto questi metodi, servendoci di una tabella che ne confronta i risultati ottenuti approssimando il medesimo circuito formato da un diodo, un resistore ($R = 10\,\text{k}\Omega$) e un generatore di tensione ($V = 10\,\text{V}$).

| Modello utilizzato | Corrente del diodo ($i_D$) | Tensione del diodo ($v_D$) |
| :--- | :--- | :--- |
| Analisi con retta di carico | $0.940\,\text{mA}$ | $0.600\,\text{V}$ |
| Modello matematico | $0.942\,\text{mA}$ | $0.547\,\text{V}$ |
| Modello con diodo ideale | $1.000\,\text{mA}$ | $0\,\text{V}$ |
| Modello CVD | $0.940\,\text{mA}$ | $0.600\,\text{V}$ |

- **Analisi con retta di carico:** il modello grafico è sicuramente quello più immediato ma affinché esso possa essere preciso è necessario affidare tale grafico a strumenti accurati.
- **Modello matematico:** questo è il modello **più accurato**: agendo con l'analisi di Taylor si ottengono dei valori molto precisi, tuttavia, questa precisione non è necessaria poiché, per i calcoli che dovranno essere affrontati in questo contesto, basta una precisione a due cifre decimali. Di conseguenza, è superfluo uno sforzo matematico simile per ottenere un valore "grossolano" per la precisione richiesta. Tuttavia, se si affida il calcolo ad un simulatore, si otterrebbero dei valori estremamente precisi già in sede di simulazione.
- **Modello con diodo ideale:** questo è il modello **più semplice ma grossolano** poiché lavora con un circuito ideale estremamente semplificato ma che, per tal motivo, porta a valori molto approssimati in quanto si analizzano circuiti adoperando un cortocircuito nel caso di diodo nello stato di on e un circuito aperto nel caso di diodo in stato di off, annullando così la tensione e/o la corrente a seconda dello stato del diodo. Si complica in caso di più diodi nello stesso circuito.
- **Modello CVD:** questo modello è **semplice e più accurato del modello ideale** poiché approssima il circuito con diodi ad un circuito lineare in cui opera un generatore di tensione costante nel caso di stato on e un circuito aperto nel caso di diodo in stato di off. L'utilizzo del generatore di tensione al posto del cortocircuito rende conto della piccola variazione di tensione che si ha quando il diodo lavora con polarizzazione diretta, quindi questa non risulterà nulla ma assumerà un valore piccolo detto "$V_{\text{ON}}$", che vale tipicamente $0.6\,\text{V}$ o $0.7\,\text{V}$.

**Lavorando su carta conviene utilizzare il modello CVD, che risulta essere abbastanza accurato e più semplice nel caso di più diodi.**

---

## Analisi di piccolo segnale

In elettronica si affrontano problemi legati a dispositivi non lineari caratterizzati da diversi stati per il diodo, ad esempio, come abbiamo già visto, gli stati di on e off. **Quando un diodo si trova nello stato di "off"** (quindi quando esso è spento) **non può funzionare, affinché esso possa funzionare deve passare allo stato di on. Per cui per il funzionamento è di fondamentale importanza il passaggio del diodo dallo stato "off" allo stato "on".**

In questi casi si applica al dispositivo una tensione di polarizzazione (mediante apposita rete di polarizzazione). **La polarizzazione avviene in un punto di lavoro costante con $i_D$ e $v_D$ costanti.**  
Quindi "Q" è un punto di lavoro fisso, avente coordinate dettate dalla polarizzazione. Quando viene applicato un segnale l'evoluzione procede attorno a questo punto fisso.  
Questo concetto ci porta all'analisi di piccolo segnale, che corrisponde all'analisi di Taylor arrestata al primo ordine. Per trattare questo tipo di analisi ci serviamo del seguente circuito, che prevede un diodo polarizzato da due generatori: un generatore di tensione costante $V_D$ ed un generatore di segnale $v_d$.

> **[Circuito — Polarizzazione DC + piccolo segnale AC]:**
> Maglia singola con due generatori in serie sul ramo sinistro: in basso il generatore di tensione costante $V_D$ (`+` in alto, `-` in basso) e sopra di esso il generatore di segnale $v_d(t)$ (simbolo sinusoidale). Sul ramo destro è collegato il diodo con anodo in alto e catodo in basso.

- $V_D$ è un generatore di tensione costante che mantiene nel dispositivo la tensione $V_D$ e che quindi **mantiene il dispositivo in un punto di lavoro fisso: $Q(V_D, I_D)$**.
- $v_d(t)$ è un generatore di segnale, che **altera il punto di lavoro con una sinusoide**; esso genera una **tensione sinusoidale** che, insieme alla tensione $V_D$ costante, dà un contributo alla tensione totale.

La sinusoide viene centrata in $V_D$ e quindi l'evoluzione avviene attorno al punto di lavoro $Q(V_D, I_D)$ ed i valori oscillano attorno ad esso.

> **[Grafico — Sinusoide centrata in $V_D$]:**
> Onda sinusoidale blu oscillante tra $+v_D$ e $-v_D$ attorno all'asse orizzontale rosso posto a livello $V_D$.

Quando non si ha segnale la corrente nel circuito è costante: $I_D$, ciò conferma quanto detto: in assenza di sinusoide sia tensione che corrente sono costanti e ci si trova nel punto di lavoro fisso: $Q(V_D, I_D)$.  
Quando si aggiunge la componente sinusoidale alla corrente costante si aggiunge una componente incrementale (piccola) $i_d$ ed essa assume la forma:
$$i_D = I_D + i_d$$
Analogamente, la tensione sarà data dal valore costante che la contraddistingue nel punto di lavoro: $V_D$ ed un valore di tensione incrementale $v_d$:
$$v_D = V_D + v_d$$

> **Sintassi:**
> I caratteri e i corrispettivi pedici utilizzati per esprimere corrente e tensione non sono casuali, ma danno informazioni circa la grandezza che si sta considerando:
> - $I_D$: lettera e pedice maiuscoli indicano che la grandezza è costante
> - $i_d$: lettera e pedice minuscoli indicano che la grandezza è incrementale e variabile
> - $i_D$: lettera minuscola e pedice maiuscolo indicano una grandezza variabile composta da un valore costante ed uno incrementale variabile

In questo modo si sta analizzando il circuito suddividendolo in una parte in **DC** (quella correlata al punto fisso in $V_D$ e $I_D$) ed una parte in **AC** (quella legata alle variazioni $v_d$ e $i_d$), in virtù del principio di sovrapposizione. Per applicare tale principio si deve far sì però che i segnali AC siano componenti sufficientemente piccoli, ovvero piccoli segnali, in modo che il loro comportamento sia pressoché lineare (o che comunque possa considerarsi tale mediante approssimazione con la serie di Taylor).

*Il punto di lavoro Q ha delle piccole variazioni. Tale segnale che si sovrappone deve essere piccolo per non alterare il funzionamento del circuito ed in aggiunta causa la variazione della corrente e si sovrappone sulla tensione causando una variazione della $v_D$.*

Per ottenere un modello per piccoli segnali, siamo interessati ad ottenere le relazioni tra variazioni di tensione e variazioni di corrente in un intorno del punto di lavoro $Q = (V_D, I_D)$.  
I valori di tensione e corrente totali del diodo possono essere scritti per componenti: una componente legata alle "condizioni iniziali" in cui si trova il punto di lavoro ($V_D$ e $I_D$) ed una componente incrementale, che altro non è che la variazione attorno al punto di lavoro ($v_d$ e $i_d$):
$$i_D = I_D + i_d(t) \qquad v_D = V_D + v_d(t)$$

Siamo pertanto interessati a verificare il valore delle variazioni attorno al punto Q, che possiamo ottenere mediante l'analisi di piccolo segnale.  
Nel grafico è possibile notare l'andamento della tensione e della corrente: **se la tensione ai capi del diodo aumenta leggermente, si verificherà un aumento della corrente che attraversa il dispositivo**.  
Per variazioni sufficientemente piccole avremo una diretta proporzionalità tra $i_d$ e $v_d$ che, come vedremo, prenderà il nome di conduttanza differenziale del diodo ($g_d$).

> **[Grafico — Linearizzazione attorno al punto Q]:**
> - **Assi:** $v_D\,(\text{V})$ orizzontale (da $0.55$ a $0.80\,\text{V}$), $i_D\,(\text{mA})$ verticale (da $0$ a $1.5\,\text{mA}$).
> - **Curva e tangente:** Curva esponenziale del diodo con punto di lavoro `Q-point` in $(V_D, I_D) = (0.70\,\text{V}, 1.0\,\text{mA})$. Retta tangente gialla passante per il `Q-point` con pendenza $\text{slope in the Q-point} = g_D$.
> - **Segnali:** Sotto l'asse $v_D$ è disegnata una forma d'onda triangolare blu $v_d(t)$ che oscilla tra $v - \Delta v$ e $v + \Delta v$ attorno a $V_D$; proiettata sulla retta tangente, produce a destra una forma d'onda triangolare rossa $i_d(t)$ che oscilla tra $i - \Delta i$ e $i + \Delta i$ attorno a $I_D$.

Vediamo adesso di ottenere il modello di piccolo segnale.  
Il legame funzionale tra corrente e tensione lo si può ricavare dalla formula della corrente che scorre nel diodo:
$$i_D = I_S \left(e^{\frac{v_D}{V_T}} - 1\right)$$

Come detto, quando non vi è alcun segnale (quindi quando il generatore di segnale $v_d$ è spento), non vi sarà alcuna variazione attorno al punto Q, dunque tensione e corrente coincidono con i valori costanti che identificano Q nel piano: $i_D = I_D$ e $v_D = V_D$, quindi si ha:
$$I_D = I_S \left(e^{\frac{V_D}{V_T}} - 1\right)$$

Questa equazione definisce il punto di lavoro (che si può numericamente ottenere con uno dei 4 metodi di analisi visti: metodo grafico con retta di carico, metodo matematico, modello di diodo ideale, modello CVD).  
Questa equazione ha un andamento trascendente ed è impossibile da trattare. Dovremo quindi linearizzarla e per farlo ci affideremo al metodo della serie di Taylor arrestata al primo ordine:
$$f(x) = f(x_0) + \left[\frac{df(x)}{dx}\right]_{x=x_0} \cdot (x - x_0)$$

Si ricordi che la serie di Taylor arrestata al I ordine si utilizza per ottenere un valore quanto più prossimo a quello reale. Derivando la funzione $f(x)$ si ottiene la sua derivata, che è un'altra funzione; per ottenere un valore numerico da quest'ultima, la si valuta quando $x = x_0$.

Associamo dunque la forma dello sviluppo in serie di Taylor arrestata al primo ordine con la formula della corrente che circola nel diodo associando:
- $f(x) \to i_D$, $f(x_0) \to I_D$
- $x \to v_D$, $x_0 \to V_D$

Otteniamo:
$$i_D = I_D + \left[\frac{di_D}{dv_D}\right]_{v_D = V_D} \cdot (v_D - V_D)$$

Da questa formula portiamo al primo membro tutte le correnti, eccezion fatta per la derivata che rimarrà al secondo membro insieme alle tensioni; in questo modo otterremo la seguente relazione corrente-tensione:
$$i_D - I_D = \left[\frac{di_D}{dv_D}\right]_{v_D = V_D} \cdot (v_D - V_D)$$

In questa formula possiamo osservare:
- $(i_D - I_D)$: componente incrementale della corrente, nonché la corrente di piccolo segnale: $i_d = i_D - I_D$ (formula inversa di $i_D = i_d + I_D$).
- $(v_D - V_D)$: componente incrementale della tensione, nonché la tensione di piccolo segnale: $v_d = v_D - V_D$ (formula inversa di $v_D = v_d + V_D$).
- $\left[\frac{di_D}{dv_D}\right]_{v_D = V_D}$: derivata della corrente, calcolata quando $v_D = V_D$; essa assume un valore numerico.

Quindi si può scrivere la formula sostituendo i valori di piccolo segnale dedotti:
$$i_D - I_D = \left[\frac{di_D}{dv_D}\right]_{v_D = V_D} \cdot (v_D - V_D) \;\rightarrow\; i_d = \left[\frac{di_D}{dv_D}\right]_{v_D = V_D} \cdot v_d$$

La derivata calcolata in $v_D = V_D$ è praticamente calcolata nel punto di lavoro Q (poiché ci troviamo in tale punto quando $v_D = V_D$), essa è una **conduttanza** che prende il nome di **conduttanza di piccolo segnale** o **conduttanza differenziale**:
$$g_D = \left[\frac{di_D}{dv_D}\right]_{v_D = V_D}$$

Pertanto possiamo scrivere:
$$i_d = g_D \cdot v_d$$

Possiamo anche definire la **resistenza di piccolo segnale** o **resistenza differenziale**, come reciproco della conduttanza di piccolo segnale:
$$r_D = \frac{1}{g_D}$$

Il modello di piccolo segnale permette di lavorare con equazioni lineari su dispositivi che hanno equazioni non lineari; questo vantaggio non si apprezza molto sui diodi ma lo noteremo maggiormente sui transistor.  
Approssimando con un'espansione in serie di Taylor, dato che quest'ultima approssima una curva a una retta tangente, è bene tener presente che la tensione sia piccola altrimenti l'approssimazione sarebbe eccessivamente grossolana. Lo spostamento dal punto di lavoro deve essere piccolo, in modo che questo si approssimi nello spostamento di un punto lungo una tangente (quindi in seguito all'approssimazione non osserveremo un punto che si muove su una curva ma su una retta tangente).

Valutiamo la conduttanza $g_D$:
$$g_D \triangleq \left.\frac{di_D}{dv_D}\right|_Q = \frac{d}{dv_D} \left[I_S \left(e^{\frac{v_D}{V_T}} - 1\right)\right]$$

Nel calcolo di $g_D$ si assume che $v_D = V_D$ perché si sta considerando la derivata nel punto $Q = (I_D, V_D)$.  
Trattandosi di polarizzazione diretta, il valore della tensione è sufficientemente grande ($V_D > 4 V_T$, si trova nell'ordine di circa $100\,\text{mV}$) e quindi può essere trascurato il termine $-1$. Avendo fatto questa presupposizione, eseguiamo il calcolo della derivata, ottenendo quanto segue:
$$g_D = \frac{d}{dv_D}\left[I_S \left(e^{\frac{v_D}{V_T}} - 1\right)\right] = \frac{I_S}{V_T} e^{\frac{V_D}{V_T}}$$

Non conviene mantenere la tensione $V_D$ nella definizione di conduttanza $g_D$: una minima variazione di quest'ultima porta a grandi errori dato che essa si trova all'esponenziale. Possiamo notare che nel risultato ottenuto vi è la corrente di polarizzazione diretta:
$$I_D \approx I_S e^{\frac{V_D}{V_T}} \;\rightarrow\; g_D = \frac{I_D}{V_T}$$

D'altronde, come si può notare dalla tabella *(riportata di seguito)*, adoperando i vari metodi l'errore minore si trova sulle misure di $i_D$ piuttosto che su $v_D$. Questo significa che la corrente di polarizzazione deve essere precisa poiché da essa dipendono i parametri di piccolo segnale, quale $g_D$.

| Modello utilizzato | Corrente diodo ($i_D$) | Tensione diodo ($v_D$) |
| :--- | :--- | :--- |
| Retta di carico | $0.940\,\text{mA}$ | $0.600\,\text{V}$ |
| M. matematico | $0.942\,\text{mA}$ | $0.547\,\text{V}$ |
| M. diodo ideale | $1.000\,\text{mA}$ | $0\,\text{V}$ |
| M. CVD | $0.940\,\text{mA}$ | $0.600\,\text{V}$ |

### Significato geometrico del modello di piccolo segnale
Il modello di piccolo segnale ha anche un significato geometrico:  
Con l'analisi di piccolo segnale si fa variare la tensione di una quantità $\pm \Delta v$. Per farla variare si utilizza un **segnale triangolare sovrapposto**, si tratta di $v_D(t)$.  
Questa variazione si percepisce anche lungo la curva del grafico i-v e porta alla variazione della corrente $i_D$ che si muoverà anch'essa con un **segnale triangolare sovrapposto $i_D(t)$**.

Con l'analisi di piccolo segnale, dato che la curva i-v è difficile da studiare essendo la curva della legge trascendente che unisce $i$ e $v$, si linearizza tale curva con l'analisi di Taylor, approssimando quest'ultima con una **retta tangente** che tocca il punto di lavoro $Q = (0.7\,\text{V}, 1\,\text{mA})$, tale tangente passa per due punti: $(0.7 - \Delta v, 0.001 - \Delta i)$ e $(0.7 + \Delta v, 0.001 + \Delta i)$; come si può osservare, è una buona approssimazione fintanto che il segnale è piccolo.

> *(Nota manoscritta in basso a pagina 12)*:
> **Generatore di tensione costante:** Grafico $I$ (verticale) vs $V$ (orizzontale) con retta verticale rossa a $V = 10$ e livello $I = 0.94\,\text{mA}$.  
> Se volessimo calcolare $\frac{\Delta v}{\Delta i} = 0$. La corrente sale e scende, ma la tensione rimane costante: $\Delta v = 0 \Rightarrow \text{c.c.}$ (cortocircuito). In maniera duale per un generatore di corrente (circuito aperto).

---

## Applicazione del metodo di piccolo segnale

Supponiamo di applicare uno dei quattro modelli trattati per ricavare il punto di lavoro Q, in assenza di piccolo segnale; ad esempio, si ipotizzi che sia stato utilizzato il metodo CVD e che si sia ottenuto $Q = (0.6\,\text{V}, 0.94\,\text{mA})$.

> **[Circuito — Polarizzazione + segnale AC con resistore e diodo]:**
> Maglia singola con sul ramo sinistro un generatore di tensione continua $V_S = 10\,\text{V}$ (`+` in alto, `-` in basso) in serie con un generatore di segnale AC $v_s$ (in alto); sul ramo superiore un resistore $R = 10\,\text{k}\Omega$ percorso dalla corrente $i_D$; sul ramo destro il diodo $D1$ (anodo in alto, catodo in basso) con tensione ai suoi capi $+v_D-$.

L'idea del modello di piccolo segnale è quella di ricavare delle relazioni tra le variazioni di corrente e le variazioni di tensione in un intorno del punto di lavoro Q. I valori totali di tensione e corrente sono dati dalle seguenti relazioni:
$$i_D = I_D + i_d(t) \qquad v_D = V_D + v_d(t)$$

Dato che $I_D$ e $V_D$ sono le condizioni iniziali in cui si trova il punto di lavoro $Q = (V_D, I_D)$, l'obiettivo di tale analisi è quella di ricavare le variazioni di piccolo segnale $v_d$ e $i_d$.

*(L'espansione di Taylor ci dice di considerare la polarizzazione con il modello di piccolo segnale; prendiamo il punto di lavoro dal modello CVD, ponendo $V_D = 0.6\,\text{V}$ e annullando $V_S$).*

Il modello di piccolo segnale studia delle variazioni minime che, mediante linearizzazione, riconducono al caso lineare:
$$i_D = g_D \cdot v_D \;\rightarrow\; v_D = r_D \cdot i_D$$

1. **Avendo ottenuto il punto Q, si valutano i parametri di piccolo segnale del diodo** (a partire dal valore della resistenza differenziale $r_D$):
   $$r_D = \frac{1}{g_D} = \frac{1}{\frac{I_D}{V_T}} = \frac{V_T}{I_D} = \frac{0.025}{0.94\,\text{mA}} = 26.6\,\Omega$$
   *(Nota: nel PDF è scritto $0.0025$ per refuso tipografico, ma il risultato $26.6\,\Omega$ corrisponde a $V_T = 0.025\,\text{V} = 25\,\text{mV}$).*

Una volta trovata la resistenza $r_D$ siamo pronti per sostituire i dispositivi presenti nel circuito del diodo per ottenere un analogo circuito lineare, retto da equazioni lineari opportunamente approssimate.  
Per linearizzare il circuito è necessario quindi sostituire alle componenti presenti gli equivalenti lineari, di conseguenza ragioniamo come segue:
- **Resistenza:** I resistori sono già lineari per definizione, per cui tutte le resistenze che si trovano all'interno del circuito non lineare possono essere mantenute in quanto dispositivi lineari.
- **Diodo:** nel modello di piccolo segnale si è assunto che le variazioni di tensione siano minime e che pertanto la relazione che lega tensione e corrente nel diodo sia lineare:
  $$i_D = I_S \left(e^{\frac{v_D}{V_T}} - 1\right) \;\rightarrow\; i_d = g_D \cdot v_d$$
  Assumendo la formula inversa possiamo vedere l'equazione del diodo come una legge di Ohm applicata alle variazioni di piccolo segnale di corrente e tensione del diodo, pertanto il diodo viene assunto come una resistenza: la **resistenza differenziale $r_D$**.
- **Generatore di segnale:** Il generatore di segnale rimane invariato in quanto quest'ultimo è quello che genera la tensione di piccolo segnale $v_d$.
- **Generatore di tensione:** un caso particolare è quello dei generatori; tenendo presente che si deve analizzare la variazione di tensione, faremo il seguente ragionamento: il generatore di tensione genera una tensione e la mantiene costante ai suoi capi; se si varia la corrente, ai suoi capi la variazione di tensione sarà nulla (con una tensione costante i due capi hanno lo stesso potenziale, per cui la differenza di potenziale è nulla). Quindi, dato che la variazione di tensione è nulla, per l'analisi di piccolo segnale si comporta come un **cortocircuito**.
- **Generatore di corrente:** analogamente al generatore di tensione, si tratta di un caso particolare: esso mantiene la corrente costante; variando la tensione la variazione di corrente corrispondente è nulla, quindi avendo una variazione di corrente nulla, il generatore si comporta come un **circuito aperto**.

2. **Ottenuta la resistenza $r_d$, si linearizza il circuito sostituendo alle componenti gli equivalenti lineari:**

| Componente originale | Equivalente di piccolo segnale | Descrizione |
| :--- | :--- | :--- |
| Resistore $R$ | Resistore $R$ | Il resistore non viene sostituito poiché è già lineare |
| Diodo ($A$ — $K$) | Resistore $r_D$ | Il diodo viene sostituito dal resistore $r_D$ trovato |
| Generatore di segnale $v_d(t)$ | Generatore di segnale $v_d(t)$ | Il generatore di segnale rimane inalterato |
| Generatore di tensione $V_D(t)$ | Cortocircuito | Il generatore di tensione viene sostituito da un cortocircuito* |
| Generatore di corrente $I_D(t)$ | Circuito aperto | Il generatore di corrente viene sostituito da un circuito aperto** |

Con le sostituzioni otteniamo un circuito lineare; risolvendolo otteniamo i valori incrementali $i_d$ e $v_d$:

> **[Circuito — Equivalente lineare di piccolo segnale]:**
> Il circuito originale ($V_S = 10\,\text{V}$ in serie a $v_s$, $R = 10\,\text{k}\Omega$, diodo $D1$) diventa una maglia con $v_s$ sul ramo sinistro (cortocircuitato $V_S$), $R = 10\,\text{k}\Omega$ in alto percorso da $i_d$, e $r_d$ sul ramo destro con tensione $+v_d-$.

3. **Si studia il circuito lineare ottenuto e si deducano i valori di $v_d$ e $i_d$:**  
   Questo circuito si può risolvere con le equazioni lineari di un semplice partitore di tensione, tenendo presente che il diodo è sostituito dalla resistenza $r_D$, per cui la tensione cercata $v_d$ si trova ai suoi capi e la corrente $i_d$ è quella che lo attraversa (che coincide con quella totale nel circuito):
   $$v_d = \frac{r_D}{R + r_D} V_S = \frac{26.6\,V_S}{10027} = 2.65 \cdot 10^{-3} V_S$$
   $$i_d = \frac{V_S}{R_{\text{eq serie}}} = \frac{V_S}{R + r_D} = 99.7 \cdot 10^{-3} V_S$$
   *(Nota: qui $V_S$ indica l'ampiezza del segnale AC $v_s$; inoltre $1 / (10026.6\,\Omega) \approx 99.7 \cdot 10^{-6}\,\text{S}$).*

4. **Avendo i valori di $v_d$ e $i_d$ si ricavano la corrente e la tensione totali:**  
   I valori di corrente e tensione totali sono dati da:
   $$v_D = v_d + V_D \qquad i_D = i_d + I_D$$
   Pertanto, basterà sommare ai valori già ottenuti i valori iniziali del punto di lavoro $Q(0.6\,\text{V}, 0.94\,\text{mA})$:
   $$v_D = v_d + V_D = 2.65 \cdot 10^{-3} V_S + 0.6\,\text{V}$$
   $$i_D = i_d + I_D = 99.7 \cdot 10^{-3} V_S + 0.94\,\text{mA}$$

In conclusione, affermiamo che il modello di piccolo segnale agisce come la **sovrapposizione degli effetti**:
- Si agisce dapprima senza i segnali incrementali, incentrandosi sul punto di lavoro iniziale Q (così abbiamo ricavato $r_d$).
- Si analizza la situazione concentrandosi solo sui segnali incrementali (sostituendo l'equivalente lineare al circuito e ricavando così $v_d$ e $i_d$).
- Si sommano gli effetti studiati nei primi due punti.

Tuttavia, seppur il principio è identico, non si parla direttamente di principio di sovrapposizione degli effetti perché il circuito è non lineare, infatti lo abbiamo linearizzato per procedere come descritto.  
*(Per conseguenze dell'espansione di Taylor facciamo agire prima le componenti di bias e poi quelle di piccolo segnale).*

---

## Esempi di circuiti elettronici con più diodi

### Circuito a 2 Diodi e modello ideale
Supponiamo di avere il seguente circuito col polarizzazione $+15\,\text{V}$ in un capo e $-10\,\text{V}$ nell'altro.

> **[Circuito — Rete a 2 diodi]:**
> - **Nodi e connessioni:**
>   - Nodo $C$ a potenziale $+15\,\text{V}$.
>   - Resistore da $10\,\text{k}\Omega$ tra nodo $C$ e nodo $D$ (corrente $I_1$ da $C$ verso $D$).
>   - Diodo $D1$ collegato verticalmente tra nodo $D$ (catodo in alto) e massa (anodo in basso) — attenzione: nello schema $D1$ ha la punta rivolta verso il basso (anodo in $D$, catodo a massa)! Verificando i segni nell'analisi: $i_{D1}$ entra in $D$ dal basso verso l'alto o da $D$ verso massa: nel punto 2, $i_{D1} - i_1 + i_{D2} = 0 \Rightarrow i_{D1} = i_1 - i_{D2}$, quindi $I_{D1}$ è diretta da $D$ verso massa (anodo in $D$, catodo a massa).
>   - Diodo $D2$ collegato orizzontalmente tra nodo $D$ (anodo a sinistra) e nodo $E$ (catodo a destra), corrente $I_{D2}$ da $D$ a $E$.
>   - Resistore da $5\,\text{k}\Omega$ tra nodo $E$ e nodo $F$ (a potenziale $-10\,\text{V}$).

Assumiamo il modello ideale del diodo, assumendo che esso si trovi nello stato di on: $v_D = 0\,\text{V}$ e $i_D > 0\,\text{A}$ oppure nello stato di off: $i_D = 0\,\text{A}$ e $v_D < 0\,\text{V}$.

Assumeremo per entrambi i diodi un modello ideale in cui entrambi si trovano nello stato di on: sono due cortocircuiti in cui $v_D = 0\,\text{V}$ e $i_D > 0\,\text{A}$. Affinché sia valido il modello deve valere la condizione $i_D > 0$, per cui le correnti nei due diodi devono essere dirette (positive): dovranno scorrere dall'anodo al catodo.  
Ne consegue che se si ottiene una corrente inversa (negativa) si ha un errore e si devono rivedere le equazioni del modello.

1. Avendo supposto che il diodo si trovi nello stato di on effettuiamo le sostituzioni: ogni diodo verrà sostituito da un **cortocircuito**.
2. Ricavato il circuito lineare corrispondente, si risolve per ottenere la corrente e la tensione dei diodi.
   - La corrente $i_1$ nel resistore di $10\,\text{k}\Omega$ è data dalla tensione ai capi "$C$" e "$D$", ovvero alla differenza di potenziale tra i due capi; la tensione al nodo "$C$" è $V_C = +15\,\text{V}$ mentre la tensione al capo "$D$" è nulla perché esso è collegato direttamente a massa (attraverso il cortocircuito $D1$):
     $$i_1 = \frac{V_C - V_D}{R_{10\,\text{k}\Omega}} = \frac{(15 - 0)\,\text{V}}{10\,\text{k}\Omega} = 1.5\,\text{mA}$$
   - La corrente $i_{D2}$ è quella che scorre attraverso il resistore di $5\,\text{k}\Omega$, pertanto si ricava similmente a $i_1$: la tensione è data dalla differenza di potenziale tra i nodi "$D$" ed "$F$", al nodo "$D$" il potenziale è nullo, al nodo "$F$" vale $V_F = -10\,\text{V}$:
     $$i_{D2} = \frac{V_D - V_F}{R_{5\,\text{k}\Omega}} = \frac{(0 - (-10))\,\text{V}}{5\,\text{k}\Omega} = 2\,\text{mA}$$
   - Dalla legge di Kirchhoff applicata al nodo $D$ si ricava la corrente che scorre nel diodo $D1$, $i_{D1}$:
     $$i_{D1} - i_1 + i_{D2} = 0 \;\rightarrow\; i_{D1} = i_1 - i_{D2} = (1.5 - 2)\,\text{mA} = -0.5\,\text{mA}$$

3. Si verifica se le condizioni sugli stati dei diodi sono state rispettate o meno.  
   Quando si suppone che il diodo sia nello stato di on si deve ottenere dal modello lineare adoperato che la corrente che attraversa il diodo sia positiva (diretta), avendo supposto che la tensione ai suoi capi sia nulla.  
   Per il secondo diodo ($D2$), questo risulta verificato in quanto la corrente vale $i_{D2} = 2\,\text{mA}$. Tuttavia, ciò non è verificato per il primo diodo ($D1$): esso è attraversato da una corrente inversa: $i_{D1} = -0.5\,\text{mA}$.  
   Questo significa che il modello ideale del diodo nello stato on può valere solo per il diodo $D2$ ma non per il diodo $D1$, pertanto ci toccherà cambiare modello per quest'ultimo.

4. **In caso di incongruenze, si cambia il modello:**  
   Poiché è stata trovata una incongruenza nel punto 3 (la corrente nel diodo $D1$ è inversa anziché essere diretta), è necessario cambiare il modello del diodo "incongruente".  
   Quello che faremo dunque è mantenere il modello ideale del diodo $D2$: nello stato di on, e cambiare quello del diodo $D1$, che supporremo nello stato di off (con $i_D = 0\,\text{A}$ e $v_D < 0\,\text{V}$, approssimato da un circuito aperto).

   In questa nuova rete è necessario verificare le seguenti condizioni:
   $$\begin{cases} \text{Diodo } D1: & i_{D1} = 0\,\text{A}, \quad v_{D1} < 0\,\text{V} \\ \text{Diodo } D2: & v_{D2} = 0\,\text{V}, \quad i_{D2} > 0\,\text{A} \end{cases}$$

   - La corrente $i_1$ è uguale a $i_{D2}$ poiché nel nodo $D$ entra la corrente $i_1$ ed esce $i_{D2}$ dato che la terza corrente vale zero poiché nel circuito aperto non circola corrente:
     $$\text{Kirchhoff nodo } D: \quad i_{D1} - i_1 + i_{D2} = 0 \;\rightarrow\; 0 - i_1 + i_{D2} = 0 \;\rightarrow\; i_1 = i_{D2}$$
     Si ricava la resistenza equivalente alle due resistenze in serie e si calcola $i_{D2}$ (quindi $i_1$), sapendo che la tensione ai capi di tale resistenza è data dalla differenza delle tensioni in "$C$" e "$F$":
     $$i_1 = i_{D2} = \frac{[15 - (-10)]\,\text{V}}{(10 + 5)\,\text{k}\Omega} = 1.67\,\text{mA}$$
     ✓ La corrente $i_{D2}$ è diretta, in congruenza con quanto supposto ponendo il diodo $D2$ on ($i_{D2} > 0$, $v_{D2} = 0\,\text{V}$).

   - Adesso non resta che ricavare la tensione $v_{D1}$ e verificare la condizione del diodo off ($i_{D1} = 0$, $v_{D1} < 0$). $v_{D1}$ è la tensione tra il potenziale in "$D$" e massa. Per ricavare la tensione in "$D$" si noti che la tensione ai capi del resistore è data dalla tensione al capo "$D$" e quella al capo "$C$", per cui dalla legge di Ohm:
     $$(V_C - V_D) = R_1 i_1 \;\rightarrow\; V_D = V_C - R_1 i_1$$
     Abbiamo che $V_C = +15\,\text{V}$ dallo schema, per cui:
     $$V_D = V_C - R_1 i_1 = 15\,\text{V} - (1.67\,\text{mA} \cdot 10\,\text{k}\Omega) = -1.67\,\text{V}$$
     ✓ La tensione $v_{D1}$ è negativa, in congruenza con quanto supposto ponendo il diodo $D1$ off ($i_{D1} = 0\,\text{A}$, $v_{D1} < 0\,\text{V}$).

   I punti di lavoro che si trovano per i due dispositivi di questo circuito sono quindi:
   $$\text{Diodo } D_1: \quad Q_1 = (-1.67\,\text{V}, 0\,\text{A}) \qquad \text{Diodo } D_2: \quad Q_2 = (0\,\text{V}, 1.67\,\text{mA})$$

---

### Circuito a 3 Diodi e modello CVD
Si determini il punto di lavoro del circuito utilizzando il modello CVD (a caduta di tensione costante).

> **[Circuito — Rete a 3 diodi]:**
> - **Nodi e connessioni:**
>   - Nodo $B$ centrale collegato tramite $R_1 = 10\,\text{k}\Omega$ a $+10\,\text{V}$ (corrente $I_1$ entrante in $B$ dall'alto).
>   - Diodo $D1$ tra nodo $B$ (anodo a destra) e nodo $A$ (catodo a sinistra).
>   - Resistore $R_2 = 10\,\text{k}\Omega$ tra nodo $A$ e $-20\,\text{V}$ (corrente $I_2$ uscente verso il basso).
>   - Diodo $D2$ tra nodo $B$ (anodo a sinistra) e nodo $C$ (catodo a destra).
>   - Resistore $R_3 = 10\,\text{k}\Omega$ tra nodo $C$ e $-10\,\text{V}$ (corrente $I_3$ uscente verso il basso).
>   - Diodo $D3$ tra nodo $C$ (catodo a sinistra) e massa $D$ (anodo a destra, collegato a massa).

Con tre diodi vi sono $8$ possibili stati, come mostrato in tabella. Un metodo spesso utilizzato per individuare il punto di partenza è quello di **considerare tutti i diodi nello stato di off**.

| $D1$ | $D2$ | $D3$ |
| :--- | :--- | :--- |
| **Off** | **Off** | **Off** |
| Off | Off | On |
| Off | On | Off |
| Off | On | On |
| On | Off | Off |
| On | Off | On |
| On | On | Off |
| On | On | On |

L'analisi di questo circuito è immediata poiché le tensioni ai capi sono note e possono essere direttamente ricavate le tensioni finali dei tre diodi (con tutti i diodi aperti):
$$V_{D1} = V_B - V_A = (10 - (-20))\,\text{V} = 30\,\text{V} \qquad V_{D2} = V_B - V_C = (10 - (-10))\,\text{V} = 20\,\text{V}$$
$$V_{D3} = V_D - V_C = (0 - (-10))\,\text{V} = 10\,\text{V}$$

Come è evidente, tutti e tre i diodi vanno in contrapposizione con il modello adoperato per essi: nessun diodo può trovarsi in stato di off perché per nessuno di essi si ha la condizione $v_D < 0$.

Non ci resta allora che supporre tutti i diodi on e vedere se il modello risulta essere consono al circuito. Si ricordi che nel caso di modello CVD in stato in on il diodo viene sostituito da un generatore di tensione che segnala la caduta di tensione; tale generatore fissa $V_{\text{CVD}} = 0.6\,\text{V}$.

In questo modello la condizione di on di un qualsiasi diodo diventa: $v_D = 0.6\,\text{V}$ e $i_D > 0$. Avendo fissato il valore di $v_D$ non ci resta che stabilire il valore della corrente per i tre diodi.  
La corrente nei diodi si può trovare in funzione delle correnti che circolano nei resistori, mediante leggi di Kirchhoff:
$$i_{D1} = i_2 \qquad i_{D2} = i_1 - i_{D1} = i_1 - i_2 \qquad i_{D3} = i_{D2} - i_3$$

Per ricavare le correnti nei resistori si devono ricavare le tensioni ai singoli nodi al quale si trovano collegate le resistenze:
$$V_A = -0.6\,\text{V} \qquad V_B = -0.6 - (-0.6)\,\text{V} = 0\,\text{V} \qquad V_C = -0.6\,\text{V}$$
*(Dalla massa $V_D = 0\,\text{V}$, attraverso $D3$ on si ha $V_C = -0.6\,\text{V}$; attraverso $D2$ on si ha $V_B = V_C + 0.6\,\text{V} = 0\,\text{V}$; attraverso $D1$ on si ha $V_A = V_B - 0.6\,\text{V} = -0.6\,\text{V}$).*

Avendo ottenuto le tensioni dei singoli nodi possiamo ricavare le correnti che attraversano le singole resistenze:
$$i_1 = \frac{10\,\text{V} - V_B}{R_1} = \frac{10\,\text{V} - 0\,\text{V}}{10\,\text{k}\Omega} = 1\,\text{mA}$$
$$i_2 = \frac{V_A - (-20\,\text{V})}{R_2} = \frac{-0.6 + 20}{10\,\text{k}\Omega} = 1.94\,\text{mA}$$
*(Nota: nel PDF è scritto $-0.6\text{V} + 10 = 19.4\text{V}$ per refuso, ma il risultato $19.4\text{V} / 10\text{k}\Omega = 1.94\,\text{mA}$ è corretto).*
$$i_3 = \frac{V_C - (-10\,\text{V})}{10\,\text{k}\Omega} = \frac{(-0.6 - (-10))\,\text{V}}{10\,\text{k}\Omega} = \frac{9.4\,\text{V}}{10\,\text{k}\Omega} = 0.94\,\text{mA}$$

Avendo ricavato le correnti dei singoli resistori ricaviamo quelle dei diodi mediante le leggi di Kirchhoff applicate ai nodi:
- $i_{D1} = i_2 = 1.94\,\text{mA}$ *(nel PDF è scritto $1\,\text{mA}$ per refuso)*  
  ✓ Questa corrente è diretta e rispetta la condizione di on: $i_D > 0\,\text{A}$ e $v_D = 0.6\,\text{V}$.
- $i_{D2} = i_1 - i_{D1} = 1\,\text{mA} - 1.94\,\text{mA} = -0.94\,\text{mA}$  
  ✗ Questa corrente è inversa e va contro la condizione di on.
- $i_{D3} = i_{D2} - i_3 = -0.94 - 0.94 = -1.88\,\text{mA}$ *(nel PDF: $-1.86\,\text{mA}$)*  
  ✗ Questa corrente è inversa e va contro la condizione di on.

Le correnti $i_{D2}$ e $i_{D3}$ sono correnti inverse, non ammissibili in condizioni di on, per tale motivo dovremo cambiare il modello, provando ad esempio ad assumere che il diodo $D_2$ si trovi nello stato di off:

Ricaviamo praticamente due circuiti distinti: (1) e (2).  
Nel circuito (1) si trovano due resistenze in serie ($R_1$ e $R_2$), con un generatore da $0.6\,\text{V}$ in mezzo; questo può essere spostato in serie per calcolare la corrente:
$$i_{D1} = \frac{10\,\text{V} - (-20\,\text{V} + 0.6\,\text{V})}{R_1 + R_2} = \frac{(10 + 19.4)\,\text{V}}{(10 + 10)\,\text{k}\Omega} = 1.47\,\text{mA}$$
Il diodo $D_1$ si trova nello stato di on, la corrente è diretta quindi il risultato è concorde a quanto supposto.

Abbiamo supposto che il diodo $D_3$ si trovi nello stato di on, lo verifichiamo come segue:
$$i_{D3} = \frac{V_C - (-10\,\text{V})}{R_3} = \frac{(-0.6 - (-10))\,\text{V}}{10\,\text{k}\Omega} = 0.94\,\text{mA}$$

Infine verifichiamo che il diodo $D_2$ si trovi nello stato di off, come supposto:
$$\text{circuito aperto} \;\rightarrow\; i_{D2} = 0 \qquad v_{D2} = V_B - V_C = (10\,\text{V} - 10\,\text{k}\Omega \cdot i_1) - (-0.6\,\text{V}) = -4.10\,\text{V}$$
I valori trovati sono congruenti allo stato off: $i_D = 0\,\text{A}$, $v_D < 0.6\,\text{V}$.

I punti di lavoro dei diodi sono:
$$Q_{D1} = (1.47\,\text{mA}, 0.6\,\text{V}); \qquad Q_{D2} = (0\,\text{mA}, -4.10\,\text{V}); \qquad Q_{D3} = (0.94\,\text{mA}, 0.6\,\text{V})$$

---

## I circuiti rettificatori *(Diodo utile per ottenere una tensione continua da una alternata)*

La corrente della rete elettrica è sinusoidale, diremo quindi che i circuiti raddrizzatori sono alimentati da **corrente alternata AC**, ovvero una **corrente sinusoidale a frequenza costante ed ampiezza fissata**.  
La tensione sarà anch'essa sinusoidale, tipicamente (in Europa) la sinusoide che la caratterizza ha **frequenza di $50\,\text{Hz}$ e ampiezza avente un valore efficace di $230\,\text{V}$ ed un valore massimo di $325\,\text{V}$ ($230 \cdot \sqrt{2}$)**.

La rete elettrica prevede l'utilizzo di un segnale sinusoidale perché la sinusoide è vantaggiosa per il trasporto, tuttavia, essa non è utilizzabile per i dispositivi collegati alla rete: questi, infatti, necessitano di una corrente continua affinché possano mantenere l'alimentazione e funzionare correttamente. Inoltre, non possono funzionare con una tensione pari a $230\,\text{V}$, tipicamente essi funzionano a tensioni più basse.  
Quindi a fronte di quanto detto possiamo soffermarci su due importanti **svantaggi** nell'uso dei segnali sinusoidali provenienti dalla rete elettrica:
- I dispositivi funzionano solo con segnali costanti (che non passino da $-A$ ad $A$ come la sinusoide).
- I dispositivi non possono funzionare con tensioni alte come $230\,\text{V}$.

Per far funzionare qualsiasi dispositivo collegato alla rete serve una corrente costante e stabile.  
I **circuiti rettificatori**, detti anche **circuiti raddrizzatori**, sono un'importante applicazione dei diodi. Il circuito raddrizzatore trasforma una tensione alternata (AC) a valor medio nullo in una corrente continua unidirezionale a valor medio diverso da zero.

Al raddrizzatore viene affiancato un filtro, che viene aggiunto per eliminare le residue ondulazioni della forma d'onda in modo da ottenere una tensione d'uscita continua (DC). I circuiti raddrizzatori sono usualmente utilizzati per convertire la potenza distribuita dalla rete in regime sinusoidale (con tensione $230\,\text{V}$ e frequenza $50\,\text{Hz}$ nelle reti europee) in tensioni continue che alimentano i diversi dispositivi elettronici, come i PC. Tutti gli alimentatori per i sistemi elettronici contengono dei raddrizzatori.

Possiamo schematizzare la rete elettrica e la connessione di un qualsiasi carico (dispositivo elettronico) con il seguente schema a blocchi:

> **[Schema a blocchi — Alimentatore lineare AC/DC]:**
> `ac line (120 V rms, 60 Hz)` $\longrightarrow$ **Power transformer** (trasforma la tensione alternata da un valore alto a uno basso $v_S$) $\longrightarrow$ **Diode rectifier** (raddrizza la sinusoide in semionde positive) $\longrightarrow$ **Filter** (condensatore in parallelo, forma d'onda quasi continua con ripple residuo) $\longrightarrow$ **Voltage regulator** (stabilizza la tensione d'uscita $V_O$ e corrente $I_L$) $\longrightarrow$ **Load** (carico).

- **Trasformatore:** è formato da induttori accoppiati, con il rapporto tra le spire di quest'ultime essi possono trasformare la tensione d'ingresso in una certa tensione in uscita. Il trasformatore prende la corrente e la tensione sinusoidali in ingresso e ne diminuisce l'ampiezza, adeguandola al carico. L'utilizzo del trasformatore ovvia al problema dell'alta tensione della rete poiché la adegua a quella richiesta dal dispositivo, che solitamente è minore di quella fornita dalla rete.
- **Diodi rettificatori:** consiste nel circuito rettificatore, rettifica la sinusoide in modo che vengano eliminate le parti negative di quest'ultima, può funzionare in due modi:
  1. Eliminano definitivamente la parte negativa, lasciando così solo quella positiva. Il dispositivo che effettua ciò si chiama **raddrizzatore a semionda** (usando un solo diodo, lascia passare solo le semionde positive di $s(t) = A\sin(\omega t)$ e azzera quelle negative).
  2. Ribaltano la parte negativa rendendola positiva, in tal caso si parla di **raddrizzatore a doppia semionda** (entrambe le semionde diventano positive tra $0$ e $+A$).
  I valori in uscita da questo circuito saranno positivi ma ancora oscillanti (la sinusoide non oscilla più tra valori negativi e positivi, si hanno le parti di sinusoide che oscillano da $0$ a $+A$, solo nella parte positiva).
- **Filtro:** Il filtro serve a non far oscillare il segnale. La soluzione più banale è quella di utilizzare un condensatore come filtro, che attraverso la carica mantiene pressoché costante il valore della tensione. **Dal filtro esce un segnale che prende il nome di "ripple".**
- **Regolatore di tensione:** Se non è ancora sufficiente l'azione del filtro, può essere passato il ripple al regolatore di tensione (*voltage regulator*, come ad esempio un diodo Zener che con una polarizzazione inversa porterà ad una variazione di corrente notevole ma ad una tensione pressoché costante).

Ad oggi vi sono dispositivi che funzionano anche senza questo circuito, come i telefonini, poiché si riesce a convertire la tensione con dei transistor (che funzionano come degli switch on/off).

---

### I circuiti raddrizzatori a semionda con carico resistivo

Il circuito raddrizzatore a semionda impiega un solo diodo e ad esso si connette un carico qualsiasi: un generatore di tensione sinusoidale $v_S$, che genera una tensione $v_I = V_P \sin(\omega t)$, viene connesso in serie con un diodo $D_1$ e un resistore di carico $R$.

> **[Circuito — Raddrizzatore a semionda]:**
> Maglia singola con generatore sinusoidale $v_S = V_P \sin(\omega t)$ (`+` in alto, `-` in basso) sul ramo sinistro, diodo $D1$ (anodo a sinistra, catodo a destra) sul ramo superiore percorso da $i_D$, e resistore di carico $R$ sul ramo destro con tensione d'uscita $+v_O-$ ai suoi capi.

Il ciclo di funzionamento del circuito può essere suddiviso in funzione della sinusoide: vi sarà una parte del periodo della tensione sinusoidale in cui il suo valore è positivo ($v_I > 0$) e la restante parte in cui la tensione sarà negativa ($v_I < 0$).

- **Durante la prima metà del ciclo ($v_I > 0$):** il generatore forza una corrente positiva nel diodo che si trova pertanto in conduzione (**stato on**).
  > **[Circuito e grafico]:** $D1$ sostituito da un cortocircuito (`D1: ON`), corrente $i_D > 0$. Nel grafico `Input voltage (V)` vs `Time (s)` (da $0$ a $0.02\,\text{s}$, ampiezza $10\,\text{V}$), le semionde positive sono marcate `Diode on`.
- **Nella seconda metà del ciclo ($v_i < 0$):** poiché il diodo non può essere attraversato da corrente negativa (a meno che non si trovi in condizione di rottura, dato che la corrente può passare solo dall'anodo al catodo), significa che esso si troverà in interdizione (**stato off**).
  > **[Circuito e grafico]:** $D1$ sostituito da un circuito aperto (`D1: OFF`), corrente $i_D = 0$. Le semionde negative sono marcate `Diode off`.

Per rappresentare le situazioni discusse abbiamo utilizzato, per semplicità, il **modello di diodo ideale**.
- Quando il diodo è nello stato di on il generatore di tensione $v_S$, che fornisce la tensione in ingresso, è connesso all'uscita sicché la tensione in uscita, quella del diodo, coincide con essa: $v_o = v_s$.
- Quando il diodo è nello stato di off non fluisce corrente nella resistenza e pertanto la tensione di uscita (che è quella nel resistore) è nulla: $v_o = 0$.
In questo circuito il diodo è nello stato di on per metà periodo e nello stato di off per la parte rimanente del periodo.

Possiamo utilizzare anche il modello circuitale del diodo in polarizzazione diretta mediante il **modello a caduta di tensione costante (CVD)**; in questo caso la tensione d'uscita $v_o$ risulta minore rispetto a quella di ingresso ($V_P \sin \omega t$) di una quantità pari alla caduta sul diodo:

> **[Circuito — Raddrizzatore a semionda con modello CVD]:**
> Diodo $D1$ sostituito in Stato ON da un generatore di tensione costante $V_{\text{ON}}$ (`+` a sinistra, `-` a destra).

Nello stato di off l'uscita continuerà a valere $0$ (anche per il modello CVD è prevista l'approssimazione con un circuito aperto, quindi il caso è analogo a quello visto per il modello di diodo ideale); differente è invece il valore dell'uscita nel caso di stato on: nel modello CVD si approssima il diodo con un generatore che eroga la caduta di tensione sul diodo, per cui non avendo il cortocircuito previsto nel modello ideale, l'uscita sarà differente e varrà:
$$v_o = (V_P \sin \omega t) - V_{\text{ON}} \qquad \text{con } (V_P \sin \omega t) \ge V_{\text{ON}}$$

Quindi l'uscita sarà un segnale shiftato verso il basso della quantità "$V_{\text{ON}}$".  
Conviene applicare il modello CVD quando si vuole sfruttare l'**attenuazione dovuta a $V_{\text{ON}}$**; se non si vuole usufruire di tale vantaggio è sufficiente anche l'utilizzo del modello di diodo ideale.

> **[Grafico — Tensione d'ingresso e d'uscita con modello CVD]:**
> - **Curva nera:** Tensione in ingresso $V_P \sin(\omega t)$.
> - **Curva verde:** Tensione in uscita $v_o = (V_P \sin \omega t) - V_{\text{ON}}$, che è nulla finché l'ingresso non supera la soglia $V_{\text{ON}}$, poi segue la sinusoide traslata verso il basso di $V_{\text{ON}}$, e torna a zero quando l'ingresso scende sotto $V_{\text{ON}}$.

Durante il periodo in cui il diodo si trova nello stato di on, con il modello CVD l'uscita vale:
$$v_o = (V_P \sin \omega t) - V_{\text{ON}}$$
E il tutto vale fintanto che $v_{\text{in}} > V_{\text{ON}}$, ovvero fintanto che il diodo è acceso; una volta che il diodo si spegne la tensione in uscita vale zero, esattamente come per il modello di diodo ideale.

---

### Il raddrizzatore ed i collegamenti con i dispositivi adiacenti

Il circuito raddrizzatore, come abbiamo detto, è impiegato nel collegamento tra un carico e la rete, affinché esso possa rendere positiva la tensione per il corretto funzionamento, tagliando fuori le oscillazioni negative della sinusoide.  
Il raddrizzatore non può funzionare da solo; vi sono infatti due problematiche cui non abbiamo fatto fronte:
1. La tensione che giunge dalla rete elettrica è maggiore della tensione che prevedono i dispositivi, quindi servirebbe attenuarla correttamente prima di utilizzarla nel circuito raddrizzatore.
2. Il segnale che viene fornito in uscita dal circuito raddrizzatore assume valori positivi ma ancora non è un segnale continuo: è ancora un segnale oscillante che non può essere utilizzato dal carico.

**Soluzione 1 (Trasformatore):**  
Per ovviare al problema della differenza tra la tensione della rete elettrica e la tensione richiesta si utilizza un **trasformatore** per **convertire la tensione alternata a $230\,\text{V}$ e $50\,\text{Hz}$ fornita dalla rete nella tensione richiesta**. Il principio di funzionamento del trasformatore si basa sull'elettromagnetismo: mediante l'azione magnetica si conduce la corrente tramite le spire di due induttori accoppiati. Questo comportamento garantisce, inoltre, un livello di sicurezza aggiuntivo: il trasformatore porta all'**isolamento galvanico** del circuito raddrizzatore. Infatti, dato che il funzionamento è elettromagnetico, il trasformatore è elettricamente sconnesso dal circuito raddrizzatore, questo fa sì che un eventuale problema nella rete non infici sul circuito, offrendo così una "schermatura". L'alimentazione spetta quindi al trasformatore, che sostituirà quindi il generatore nel circuito.

> **[Circuito — Raddrizzatore alimentato da trasformatore]:**
> Primario del trasformatore alimentato dal generatore AC $v_1$; secondario del trasformatore che fornisce $+v_I = V_P \sin(\omega t)-$ al circuito composto da diodo $D1$ in serie con il resistore di carico $R$ (tensione d'uscita $+v_O-$).

**Soluzione 2 (Filtro capacitivo):**  
La tensione di uscita del raddrizzatore a semionda non può essere direttamente utilizzata poiché la maggior parte dei circuiti elettronici richiedono tensioni di alimentazione in continua. In media il segnale proveniente dal circuito raddrizzatore è costante ma ancora oscillante, serve un filtro che rende il segnale continuo, come il filtro con condensatore o altri filtri formati da circuiti più complessi.

---

### Raddrizzatore con filtro capacitivo (Rivelatore di picco)

Il circuito raddrizzatore può essere quindi affiancato ad un filtro che ne migliori il segnale in uscita, annullando le oscillazioni e rendendo di fatto l'uscita continua.  
Apporteremo dunque delle modifiche al circuito raddrizzatore, inserendo quello che prende il nome di **filtro capacitivo**: un condensatore che renderà continua l'uscita mediante il suo processo di carica. Tale condensatore verrà inserito al posto del resistore visto nel circuito, pertanto il raddrizzatore sarà formato dal trasformatore, che come abbiamo detto "adatta" la tensione proveniente dalla rete e funge quindi da alimentatore sostituendo il generatore di tensione, dal diodo e dal condensatore (che sostituisce il resistore). **Il condensatore viene anche detto rivelatore di picco.**

> **[Circuito — Rivelatore di picco]:**
> Al posto del resistore $R$ sul ramo destro del raddrizzatore a semionda viene collegato un condensatore $C$ ai cui capi si preleva la tensione d'uscita $+v_O-$.

Consideriamo dapprima il condensatore scarico ($v_o = 0\,\text{V}$); quando la tensione di ingresso assume valori positivi il diodo passa in conduzione (stato di on), collegando il condensatore al generatore di tensione che lo approssima ($V_{\text{ON}}$). La tensione ai capi del condensatore è data da una differenza tra tensione di ingresso e la caduta sul diodo. Man mano che la tensione aumenta il condensatore inizia a caricarsi fino a che la sua tensione ai capi raggiunge $v_S = V_P \sin(\omega t) - V_{\text{ON}}$.

Una volta raggiunto il picco, grazie al suo andamento sinusoidale, la tensione inizia a decrescere; in questo caso la corrente che attraversa il diodo tende a diventare negativa, pertanto il diodo si stacca ma il condensatore mantiene la sua carica. In questo modo il condensatore viene isolato dal resto del circuito e smetterà di caricarsi. Dato che il condensatore è sconnesso, non vi è alcun collegamento che permette la sua scarica e pertanto rimane carico, conservando così una carica ai suoi capi costante ($V_P - V_{\text{ON}}$).

> **[Grafico — Segnale d'ingresso vs Segnale d'uscita del rivelatore di picco]:**
> - **Curva nera:** Segnale d'ingresso sinusoidale.
> - **Curva rossa (Segnale d'uscita):** Parte da $0$, segue la carica durante il primo quarto di periodo (`Diodo ON`) fino al valore di picco $V_P \sin(\omega t) - V_{\text{ON}}$, dopodiché rimane perfettamente costante (retta orizzontale rossa) al valore di picco mentre il diodo resta spento (`Diodo OFF`).

Il diodo non ammette un passaggio di corrente inversa, di conseguenza si comporta come un circuito aperto e non fa passare corrente. Questo impone al condensatore di mantenere la carica, che non potendola scaricare la mantiene costante per tutto il semiperiodo in cui il diodo si trova nello stato di off. Non appena il diodo si ritrova nello stato di on si comporterà come un generatore e il condensatore si ritroverà già carico.

Questo è il risultato che si stava cercando poiché si è riusciti a mantenere costante il valore della sinusoide. Tuttavia, il circuito non può essere solo quello che abbiamo rappresentato: questo circuito infatti andrebbe bene se non vi fosse collegato un carico; **il carico assorbe potenza, quindi la tensione che si è riusciti a mantenere costante con il condensatore non rimane tale se vi è il carico.**

---

### Raddrizzatore a semionda con carico RC

Abbiamo visto come mantenere costante la tensione con un filtro con rivelatore di picco (un condensatore che mantiene la carica quando il diodo è nello stato di off), tuttavia abbiamo trascurato cosa avviene quando si collega un carico al circuito.

Per utilizzare la tensione d'uscita occorre inserire un carico; il carico assorbe potenza quindi la tensione nel circuito rilevatore di picco ideale non rimane costante. Data la sua caratteristica di assorbimento di potenza possiamo simulare il carico con uno dei seguenti dispositivi collegati a valle del circuito rettificatore:
- un generatore di corrente, con corrente fissa
- un resistore (carico resistivo), con corrente che dipende dalla tensione (Legge di Ohm)

Supponiamo il carico sia resistivo per semplicità; in questo caso il condensatore potrà scaricarsi attraverso la resistenza nel periodo in cui il diodo è off. Nel circuito ci ritroveremo, oltre al condensatore, un resistore collegato a valle, per cui avremo un blocco R-C (condensatore $C$ in parallelo al resistore $R$, ai capi dei quali si misura $v_O$).

#### Differenza tra il circuito con filtro e circuito con carico RC
Possiamo già introdurre un'importante differenza con il circuito raddrizzatore con filtro rivelatore di picco: in quest'ultimo era presente solo un condensatore mentre nel nuovo circuito in cui è presente anche il carico è presente un blocco R-C. Ciò che accade è che quando il diodo è nello stato di off (quindi quando viene sostituito da un circuito aperto), resta isolato il circuito R-C e la tensione ai capi del condensatore si scarica nel resistore; precedentemente ciò non accadeva perché a rimanere isolato era solo il condensatore, per cui non aveva modo di scaricare tensione.  
In pratica, questa scarica, la si può interpretare come **l'assorbimento in potenza da parte del carico**.

#### Comportamento grafico del circuito raddrizzatore con carico RC
Tracciamo un grafico in cui rappresenteremo l'uscita del nuovo circuito con il carico ad esso connesso (e anche il segnale in uscita del circuito raddrizzatore con filtro $V_P - V_{\text{ON}}$ per riferimento).  
Collegando un carico resistivo al circuito, questo si comporta come segue:
- Quando il diodo è **ON** viene caricato il condensatore e la resistenza riceve la corrente richiesta; in questa situazione il grafico del segnale in uscita segue quello di ingresso (traslato di $V_{\text{ON}}$).
- Arrivato al picco del segnale in ingresso, il diodo entra in regione di **OFF**, comportandosi come circuito aperto. Viene quindi isolato il circuito RC.
- Questa volta il carico resistivo permette la **scarica del condensatore** (andamento esponenziale decrescente fino al successivo incrocio con la semionda positiva d'ingresso, generando l'ondulazione di ripple).

Avremo quindi un primo momento in cui il diodo è on, in cui il circuito carica il condensatore e fornisce la corrente richiesta al carico ed un secondo momento in cui il diodo si spegne ed il blocco RC si scarica.

> **[Grafico — Confronto ingresso, uscita senza carico e uscita con carico RC]:**
> - **Curva nera:** Ingresso $v_I = V_P \sin(\omega t)$ (picco $V_I$).
> - **Curva blu:** Uscita raddrizzatore senza carico $v_o = (V_P \sin \omega t) - V_{\text{ON}}$ (picco $V_I - V_{\text{ON}}$).
> - **Curva verde/gialla (`Uscita raddrizzatore con carico`, $v_O$):** Segue la curva blu in salita fino al picco $V_I - V_{\text{ON}}$, poi decresce lentamente (scarica RC) durante il resto del periodo fino a incontrare nuovamente la semionda positiva successiva.

#### Scarica di un circuito RC
Quando si tratta la scarica di un circuito RC, si parte da una condizione iniziale ($t < 0$) in cui il condensatore è carico, per cui la tensione ai suoi capi ha raggiunto un valore massimo "$V$" e il circuito è ancora chiuso.  
All'istante $t = 0$ viene aperto il tasto e nel circuito inizia il processo di scarica: la tensione accumulata dal condensatore inizia a scaricarsi sul resistore con un andamento esponenziale, essa decresce con un andamento:
$$v_o(t) = V e^{-\frac{t}{RC}} = V e^{-\frac{t}{\tau}}$$
Con $\tau = RC$ costante di tempo che dipende dal resistore $R$ e dal condensatore $C$ del circuito.

L'equazione trascendente della scarica è difficile da trattare, tuttavia, sotto la condizione in cui $t \ll RC$ si può approssimare l'esponenziale con la serie di Taylor:
$$e^x = 1 + x \quad \text{con } x \ll 1$$
Per cui otterremo:
$$v_o(t) = V e^{-\frac{t}{\tau}} \;\stackrel{t \ll RC}{\Longrightarrow}\; v_o(t) = V \left(1 - \frac{t}{\tau}\right)$$

In questa situazione il decadimento sarà lineare. Il grafico pertanto non sarà quello di un esponenziale ma consisterà in una retta che decade fino a toccare l'asse x nel punto $\tau$.

> **[Grafico — Scarica esponenziale vs lineare]:**
> - Nel grafico esponenziale $V(t)$ parte da $V$ a $t=0$ e decade asintoticamente a $0$ in circa $5\tau$.
> - Nel grafico linearizzato $v_c(t)$ parte da $V_0$ a $t_0$ e scende lungo una retta tangente rossa che tocca l'asse $t$ in $\tau = RC$ (passando per $0.37 V_0$ sull'esponenziale a $t = \tau$).

Applichiamo quanto detto per la scarica di un circuito RC al caso in esame: come detto, la scarica di un blocco RC è regolata da un esponenziale decrescente, pertanto è molto veloce. Tuttavia, nel caso di raddrizzatore a semionda con carico RC, non siamo orientati ad una scarica molto veloce, anzi **vogliamo la scarica sia parecchio lenta, per cui $\tau$ dovrà essere molto grande**. Lavoreremo quindi in situazioni in cui:
$$t \ll \tau \;\rightarrow\; t \ll RC$$
Sotto questa condizione si può approssimare l'esponenziale con la serie di Taylor ($e^x = 1 + x$, $x \ll 1$). Assumendo che il valore di tensione massima ai capi del condensatore sia $V$, la legge esponenziale decrescente che caratterizza l'andamento della tensione ai capi del circuito RC diventerà la seguente equazione lineare:
$$V_o(t) = V e^{-\frac{t}{\tau}} \approx V\left(1 + \left(-\frac{t}{\tau}\right)\right) = V\left(1 - \frac{t}{\tau}\right)$$
*(Lineare, non è più esponenziale).*

Come abbiamo detto, trattando l'approssimazione lineare dell'espressione trascendente della tensione, trattiamo praticamente un grafico consistente in una retta decrescente, che tocca l'asse x (dei tempi) nel valore pari a $\tau$.  
*Esempio:* supponiamo che il periodo del segnale sia pari a $25\,\text{ms}$ e che la costante di tempo secondo le componenti utilizzate sia pari a $\tau = RC = 100\,\text{ms}$. Questo risultato ci sta ad indicare che la tensione (linearizzata) decresce circa al quarto periodo $4\tau$.

Ricapitolando, quando il diodo si trova in off questo viene sostituito da un circuito aperto, pertanto il blocco R-C si trova isolato e inizia il processo di scarica. Avendo supposto $t \ll \tau$ si ottiene un decadimento lineare in questa regione.  
Appena la tensione nel circuito riprende ad aumentare e assume un valore maggiore della caduta di tensione ai capi del diodo, quest'ultimo riprende a condurre, ritornando nello stato di on, fino alla prossima decrescita di tensione, quando il diodo rientra nuovamente in regione di off.

Possiamo suddividere il grafico in tre "regioni", la prima è esclusiva ed avviene solo una volta dal momento del collegamento, la seconda e la terza si alternano fintanto che il carico è connesso alla rete:
- **(1)** si parte dalla **prima carica del condensatore**
- **(2)** si ha la **scarica del condensatore** fino a che il diodo non torna nello stato di on (quando la tensione in ingresso supera quella di caduta ai capi del diodo)
- **(3)** una volta ritornato nello stato di on si ha una **breve carica del condensatore**, che riprende così la carica persa.

Al differenza del circuito rivelatore di picco ideale, la tensione di uscita del circuito raddrizzatore con carico RC non è ancora costante ma è caratterizzata da una tensione di ondulazione detta **"Ripple voltage"**.  
La tensione di Ripple $v_R$ è la differenza tra la tensione massima di picco del segnale di tensione in ingresso ($V_P - V_{\text{ON}}$) e quella minima raggiunta ai capi del condensatore.

---

#### Calcolo della tensione di Ripple
Come già detto, possiamo definire la **tensione di ripple $v_R$** come la differenza tra la tensione massima di picco del segnale $V_P - V_{\text{ON}}$ di tensione in ingresso e quella raggiunta ai capi del condensatore.

Vediamo dunque come ricavare tale tensione di Ripple:  
Il circuito è progettato per lavorare in condizione $t \ll RC$, per cui lavoreremo con le approssimazioni del caso.  
Per lavorare meglio **spostiamo il riferimento in $t' = 0$, da dove inizia la scarica del condensatore**, in questo modo si scrive direttamente l'equazione di scarica e non si deve scrivere il tratto di salita legato alla prima carica del condensatore (regione 1 del grafico).
$$[\text{Si noti che } \omega t' = \omega t - \frac{\pi}{2}]$$

Per identificare la tensione di ripple è necessario **ricavare i punti $P_1$ e $P_2$ dal quale passa la retta che identifica il decadimento lineare della tensione ai capi del condensatore**.
- Il primo punto è noto: $P_1$ si trova esattamente nel picco, sull'asse y (delle tensioni):
  $$P_1: V_P - V_{\text{ON}}$$
- Il secondo punto ($P_2$) è dato dall'intersezione tra la sinusoide e la retta che approssima l'esponenziale.  
  Definiamo allora $\Delta T$ la distanza tra il punto $P_2$, intersezione tra sinusoide ed esponenziale, ed il punto di picco $(V_P - V_{\text{ON}})$.  
  $\Delta T$ è praticamente il punto in cui avviene la ri-carica del condensatore (regione 3 del grafico).  
  Il periodo "$T$" si sposta dal picco $(V_P - V_{\text{ON}})$ al prossimo picco; dato che il punto che vogliamo trovare precede il picco della quantità $\Delta T$, siamo interessati al punto:
  $$P_2: V_O(T - \Delta T)$$

Il punto $P_2$ è praticamente dato dalla legge della scarica, infatti da $P_1$ a $P_2$ vi è la scarica del blocco RC, per cui:
$$P_2: V_o(t - \Delta T) = (V_P - V_{\text{ON}}) e^{-\frac{T - \Delta T}{RC}}$$
Mentre il punto $P_1$, come detto, si trova in $t' = 0$ ed è pari al valore massimo di tensione:
$$P_1: v(0) = (V_P - V_{\text{ON}})$$

La tensione di ripple è praticamente la distanza tra i due punti trovati, quindi la differenza tra i due:
$$v_R \triangleq \overline{P_1 P_2} = (V_P - V_{\text{ON}}) - (V_P - V_{\text{ON}}) e^{-\frac{T - \Delta T}{RC}}$$
$$v_R = (V_P - V_{\text{ON}}) \left(1 - e^{-\frac{T - \Delta T}{RC}}\right)$$

Un progetto ben fatto soddisfa due condizioni:
1. $t \ll RC$
2. $\Delta T$ è molto piccolo, quindi trascurabile.

Sotto la prima ipotesi ($t \ll RC$) possiamo sfruttare l'approssimazione lineare di Taylor, per cui sostituiremo:
$$e^{-\frac{T - \Delta T}{RC}} \;\rightarrow\; \left[1 - \left(\frac{T - \Delta T}{RC}\right)\right]$$
Sostituendo nella formula appena ottenuta troviamo:
$$v_R = (V_P - V_{\text{ON}})\left(1 - e^{-\frac{T - \Delta T}{RC}}\right) \approx (V_P - V_{\text{ON}})\left(1 - \left(1 - \frac{T - \Delta T}{RC}\right)\right) \approx (V_P - V_{\text{ON}})\left(\frac{T - \Delta T}{RC}\right)$$

Sotto la seconda ipotesi ($\Delta T$ trascurabile) possiamo semplificare ulteriormente l'equazione, rimuovendo il parametro $\Delta T$:
$$v_R \approx (V_P - V_{\text{ON}})\left(\frac{T}{RC}\right)$$

Chiaramente seppur questa approssimazione semplifica la trattazione, è anche vero che essa porta ad un **errore di sovrastima del ripple**, che non viene più calcolato tra $P_1$ e $P_2$ ma tra i punti $P_1$ e $P_3$, ovvero tra i due picchi e non tra un picco in $P_1$ e l'intersezione tra la sinusoide e l'uscita del circuito $P_2$ che si trovava in $v_O(T - \Delta T)$.  
Questo errore è tanto più pesante quanto più ripido è il decadimento della curva, tipicamente non va oltre al $5\%$ o $10\%$.  
$v_R$ deve avere un errore di sovrastima al di sotto dell'$1\%$ se il caso di applicazione è di natura analogica, come ad esempio per gli amplificatori per l'acustica. Se l'impiego avviene in un circuito digitale va bene un errore attorno al $5\text{--}10\%$.  
Sotto la condizione:
$$v_R \le 10\% (V_P - V_{\text{ON}})$$
vale l'approssimazione adottata perché l'errore è sufficientemente trascurabile.

Si noti che $\frac{V_P - V_{\text{ON}}}{R}$ è per definizione una corrente; si tratta della **corrente in continua che assorbe il carico**:
$$i_{\text{DC}} \triangleq \frac{V_P - V_{\text{ON}}}{R}$$
Possiamo quindi riscrivere l'equazione della tensione di Ripple in funzione della corrente assorbita dal carico:
$$v_R \approx (V_P - V_{\text{ON}})\left(\frac{T}{RC}\right) \;\rightarrow\; v_R \approx i_{\text{DC}} \left(\frac{T}{C}\right)$$

**NB!** Si noti che nella trattazione del circuito raddrizzatore a semionda con carico RC è stato adottato il modello CVD per linearizzare il diodo: infatti quest'ultimo veniva trattato come generatore nello stato di on e come circuito aperto nello stato di off. Tuttavia è bene specificare che lo stesso discorso è applicabile con una trattazione più semplificata con il modello di diodo ideale, nel quale il diodo viene sostituito ad un cortocircuito nello stato di on e da un circuito aperto nello stato di off. Le formule che si andrebbero a trovare sarebbero analoghe a quelle ricavate con il modello CVD, la differenza sostanziale sta nel fatto che non si tiene conto della caduta di tensione nel diodo data da "$V_{\text{ON}}$", pertanto andrebbe sostituito direttamente "$V_P$" ove figura "$V_P - V_{\text{ON}}$".

---

#### Variabili da settare in sede di progettazione: la capacità del condensatore $C$
Per realizzare un circuito raddrizzatore a semionda con carico RC bisogna tenere conto delle variabili che abbiamo utilizzato nelle formule. Dal punto di vista progettuale vi sono alcune grandezze che possono essere scelte ed altre no. Quindi nella progettazione del circuito raddrizzatore con carico è bene sapere quali parametri sono progettuali, quali sono costanti e quali sono imposti dalle specifiche date dal committente.
$$v_R \approx (V_P - V_{\text{ON}})\left(\frac{T}{RC}\right)$$
- **$T$:** è dato dalla rete, **è fisso e non si può scegliere**. È l'inverso della frequenza del segnale sinusoidale proveniente dalla rete; dato che tale frequenza è di $50\,\text{Hz}$, il periodo $T$ sarà: $T = \frac{1}{f} = \frac{1}{50} = 20\,\text{ms}$ *(nel PDF è scritto $25\,\text{ms}$ per refuso, ma $1/50 = 20\,\text{ms}$)*.
- **$(V_P - V_{\text{ON}})$:** è una **tensione fornita dal committente**. Si noti che $V_{\text{ON}}$ è una tensione dipendente dal materiale del diodo, per diodi al silicio vale $0.6\,\text{V}$ o $0.7\,\text{V}$.
- **$R$:** rappresenta il carico da alimentare, può avere una **resistenza fissa e nota a priori** oppure **variabile**. Nel caso sia variabile viene scelta valutando il caso peggiore, quando $R$ è minima e quindi la tensione ripple è massima. Questa resistenza è comunque **espressa dal committente**.
- **$e_R$:** con "$e_R$" vogliamo indicare l'errore di sovrastima della tensione di ripple, questo normalmente non deve superare il $10\%$ ma a volte potrebbe essere esplicitamente **richiesto dal committente** e viene specificato in funzione di $(V_P - V_{\text{ON}})$.
- $\rightarrow$ **$C$:** è una **variabile di progettazione scelta da noi**.

L'attenzione del progettista è quindi rivolta alla sola **capacità del condensatore** del filtro nel circuito raddrizzatore, per cui l'equazione su cui lavorare è:
$$C = \left(\frac{V_P - V_{\text{ON}}}{V_R}\right) \cdot \frac{T}{R}$$
Questa capacità è quella che si deve ottenere affinché il circuito dia in uscita una certa tensione di ripple $V_R$.  
Si noti che la quantità $\left(\frac{V_P - V_{\text{ON}}}{V_R}\right)$ è l'inverso della tensione di ripple espressa in percentuale (se viene richiesta all'$1\%$ questo rapporto vale $100$).

---

#### Intervallo di conduzione e angolo di conduzione
Quando abbiamo trattato la tensione di ripple abbiamo supposto che "$\Delta T$" nella formula sia trascurabile poiché una quantità suficientemente piccola.  
Tuttavia, è bene capire quanto valga questo tempo, che prende il nome di **intervallo di conduzione**, in quanto questo è l'intervallo in cui il diodo si trova nello stato di on e, quindi, conduce corrente.  
L'intervallo di conduzione $\Delta T$ è un intervallo molto breve in cui il diodo si trova nello stato di on, per tutto il resto dell'evoluzione il diodo si trova nello stato di off; quindi possiamo dire che il diodo si trova perlopiù nello stato di riposo tranne in piccoli intervalli in cui viene attraversato da una corrente molto alta che fa recuperare al condensatore la carica persa durante il periodo precedente, in cui è avvenuto il processo di scarica del blocco RC; tale intervallo è proprio $\Delta T$.

Equivalentemente all'intervallo temporale possiamo anche definire l'**intervallo di fase** che prende il nome di **angolo di conduzione $\theta_C$**.  
I parametri $\Delta T$ e $\theta_C$ assumono un ruolo importante nel progetto degli alimentatori in corrente continua.

Per ricavare l'intervallo di conduzione $\Delta T$ si devono eguagliare le due curve analizzate fino ad ora: la sinusoide (uscita del circuito raddrizzatore con filtro) e la retta di decadimento della tensione ai capi del condensatore (nella risposta del circuito raddrizzatore con il carico RC).  
Partendo dal punto $P_1$, lungo l'asse centrato in $t' = 0$, si trasla di un quarto di periodo la sinusoide ottenendo così un coseno, infatti:
$$\sin\left(\omega t - \frac{\pi}{2}\right) = -\cos(\omega t) \quad \text{(con riferimento al picco: } \cos(\omega t')\text{)}$$
Potremmo quindi identificare il segnale di uscita del circuito raddrizzatore con filtro (la sinusoide) come segue:
$$v_o(t) = V_P \cos(\omega t') - V_{\text{ON}}$$

Dovremmo focalizzare l'attenzione sul punto $P_2$, che si trova in corrispondenza di $T - \Delta T$: in questo punto avremo che la curva della tensione di ripple (parte evidenziata in rosso) assume il valore: $(V_P - V_{\text{ON}}) - V_R$, mentre nel medesimo punto la sinusoide vale: $V_P \cos[\omega(T - \Delta T)] - V_{\text{ON}}$ dato che, come detto, il punto $P_2$ si trova in prossimità di $t' = T - \Delta T$.

Uguagliamo i valori delle due curve in $P_2$, in prossimità di $T - \Delta T$, in questo modo potremo ricavare il valore di $\Delta T$:
$$V_P \cos[\omega(T - \Delta T)] - V_{\text{ON}} = (V_P - V_{\text{ON}}) - V_R$$
$$V_P \cos(\omega T - \omega \Delta T) = V_P - V_R$$
Si noti che $\omega T \triangleq 2\pi$, per cui il coseno assume la seguente forma:
$$\cos(\omega T - \omega \Delta T) \;\rightarrow\; \cos(2\pi - \omega \Delta T)$$
Ma sottrarre $2\pi$ equivale a fare un giro antiorario della circonferenza, ottenendo praticamente la stessa quantità di seno e coseno: $\cos(2\pi - \omega \Delta T) = \cos(\omega \Delta T)$.  
Sostituendo nella formula trattata otteniamo:
$$V_P \cos(\omega \Delta T) = V_P - V_R$$

L'angolo "$\omega \Delta T$" è molto piccolo, possiamo usare l'espressione in serie di Taylor per approssimarlo:
$$\cos(x) \approx 1 - \frac{1}{2} x^2$$
Così facendo stiamo praticamente approssimando il coseno lungo la circonferenza nella parabola in evidenza.  
Con questa approssimazione otteniamo:
$$V_P \cos(\omega \Delta T) = V_P - V_R \;\rightarrow\; V_P \left[1 - \frac{1}{2}(\omega \Delta T)^2\right] = V_P - V_R$$

Risolviamo l'equazione per ottenere $\Delta T$:
$$V_P \left[1 - \frac{1}{2}(\omega \Delta T)^2\right] = V_P - V_R$$
$$V_P - \frac{1}{2} V_P (\omega \Delta T)^2 = V_P - V_R$$
$$-\frac{1}{2} V_P (\omega \Delta T)^2 = -V_R \;\stackrel{\text{cambio segno}}{\Longrightarrow}\; \frac{1}{2} V_P (\omega \Delta T)^2 = V_R$$
$$(\omega \Delta T)^2 = V_R \cdot \frac{2}{V_P} \;\Longrightarrow\; (\Delta T)^2 = \frac{1}{\omega^2} \cdot \frac{2 V_R}{V_P} \;\Longrightarrow\; \Delta T = \frac{1}{\omega} \cdot \sqrt{\frac{2 V_R}{V_P}}$$

$$\Delta T = \frac{1}{\omega} \cdot \sqrt{\frac{2 V_R}{V_P}}$$

---

#### Corrente del diodo
L'intervallo di conduzione $\Delta T$ è l'intervallo in cui il diodo conduce corrente, quindi è direttamente correlato al concetto di corrente che attraversa il diodo.  
L'intera carica persa dal condensatore in ogni ciclo deve essere ripristinata dalla corrente che attraversa il diodo durante il breve intervallo di conduzione $\Delta T$, il che determina elevati valori della corrente del diodo.  
La carica persa nel periodo $(T - \Delta T)$, durante la scarica del condensatore, viene ripresa nel breve periodo di carica $\Delta T$, in cui entra la corrente nel diodo.  
Poiché $\Delta T$ è un breve intervallo, per riprendere la quantità di carica perduta si deve fornire al diodo un'elevata corrente.

Per capire meglio il concetto basiamoci sul grafico della tensione: essa è proporzionale alla quantità di carica nelle armature del condensatore ($q = C \cdot \Delta V$), quindi possiamo basarci sul grafico della tensione, che avrà un andamento simile a quello della corrente.  
Da $0$ a $(T - \Delta T)$ la perdita di carica è piccola perché l'intervallo di tempo al quale avviene la scarica è grande; da $\Delta T$ a $T$ (ovvero nell'intervallo di durata $\Delta T$) avviene il processo di carica del condensatore, la corrente deve essere grande perché si deve riprendere la carica persa in un tempo più piccolo.  
Questo significa che se viene persa una quantità di carica $-\Delta Q$ nell'intervallo $[0 - (T - \Delta T)]$ deve essere ripristinata con una carica $+\Delta Q$, nell'intervallo di durata $\Delta T$; quest'ultima la si ricava come integrale della corrente nel tempo.

Analizziamo in dettaglio la corrente:  
Essa è caratterizzata da un segnale triangolare periodico: un treno di segnali triangolari che rappresentano la corrente utilizzata per caricare il condensatore. L'altezza del triangolo equivale all'intensità di corrente ($I_P$) e la base consiste nel periodo impiegato dal processo di carica: $\Delta T$.

La carica deve rimanere costante: se da $0$ a $T - \Delta T$ il condensatore si scarica perdendo una quantità di carica $-\Delta Q$, nel processo di carica dovrà riacquistare una quantità di carica pari a $+\Delta Q$, in modo da mantenere costante il livello di carica sulle armature.  
La quantità di carica si ottiene, per definizione, come **integrale della corrente nel tempo**. Essendo la corrente una funzione triangolare e calcolando l'integrale come area sottesa dalla curva della corrente, possiamo ricavare la quantità di carica come semiprodotto tra base e altezza del triangolo (formula dell'area del triangolo):
$$\Delta Q_{\text{CARICA}} = \frac{I_P \cdot \Delta T}{2}$$
Questa è la quantità di carica del condensatore al tempo $\Delta T$, quella che viene accumulata durante la carica.

Supponendo di avere una tensione di ripple $V_R$ trascurabile, possiamo ottenere anche la quantità di carica durante il processo di scarica del condensatore da $0$ a $T - \Delta T$:  
Con una tensione di ripple trascurabile si ottiene una corrente praticamente costante sulla resistenza. In tal caso il suo valore sarà pari alla legge di Ohm applicata alla caduta di tensione ai capi di $R$ e la resistenza $R$ stessa, questa coincide praticamente con la corrente in continua $I_{\text{DC}}$:
$$i_{\text{SCARICA}} = \frac{V_P - V_{\text{ON}}}{R} = I_{\text{DC}}$$
Da cui otteniamo la quantità di carica moltiplicando la corrente per l'intervallo di tempo in cui avviene la scarica $[0 - (T - \Delta T)]$:
$$\Delta Q_{\text{SCARICA}} = \frac{(V_P - V_{\text{ON}})}{R} (T - \Delta T) = I_{\text{DC}} (T - \Delta T)$$

**NB!** In realtà la corrente è data da una tensione che decresce linearmente, per il modello che abbiamo visto; quindi sarebbe necessario tenere in considerazione il valore $(V_P - V_{\text{ON}}) - V_R$, tuttavia abbiamo supposto che $V_R$ sia trascurabile, in questo modo si semplifica la trattazione. Questa approssimazione però ci porta a supporre che la tensione si mantiene costante.

Uguagliamo le due quantità di carica (poiché la quantità di carica nel condensatore dovrà mantenersi costante sia che esso si trovi in carica che in scarica):
$$\Delta Q_{\text{CARICA}} = \Delta Q_{\text{SCARICA}} \;\rightarrow\; \frac{I_P \cdot \Delta T}{2} = I_{\text{DC}} (T - \Delta T)$$

---

#### La corrente ripetitiva *(repetitive current o rectified current)*
Il segnale di corrente può essere suddiviso in due parti:
- Una corrente di primo picco che prende il nome di **surge current** ed è la corrente necessaria per dare la prima carica al condensatore.
- Una **corrente ripetitiva** (*repetitive current*), è la corrente che attraversa periodicamente il diodo, durante i processi di carica e scarica del condensatore.

Avendo trattato l'equazione che mette a confronto la quantità di carica durante il processo di carica e scarica del condensatore possiamo ottenere il **picco della corrente ripetitiva** che attraversa il diodo durante questi periodi.  
Partendo dall'equazione che eguaglia la quantità di carica durante la carica e la scarica del condensatore:
$$\Delta Q_{\text{CARICA}} = \Delta Q_{\text{SCARICA}} \;\rightarrow\; \frac{I_P \cdot \Delta T}{2} = I_{\text{DC}} (T - \Delta T)$$
Possiamo definire il valore analitico del **picco di corrente ripetitiva**:
$$\frac{I_P \cdot \Delta T}{2} = I_{\text{DC}} (T - \Delta T) \;\rightarrow\; I_P = \frac{2}{\Delta T} [I_{\text{DC}} (T - \Delta T)] = 2 I_{\text{DC}} \left(\frac{T - \Delta T}{\Delta T}\right)$$
Siccome $\Delta T \ll T$ possiamo approssimare come segue:
$$I_P \approx 2 I_{\text{DC}} \left(\frac{T}{\Delta T}\right)$$

Questa è l'equazione di un altro **parametro di progetto**: oltre alla capacità $C$ del condensatore del filtro è necessario scegliere un diodo opportuno: nella scelta deve essere tenuta in considerazione la massima corrente ripetitiva che esso sopporta, quindi la corrente di picco $I_P$.

---

#### La corrente di spunto iniziale *(initial surge current)*
Quando l'alimentatore viene acceso, una corrente elevata attraversa il diodo; questa corrente carica completamente il condensatore e prende il nome di **surge current** (o **corrente di spunto**).  
La corrente di surge si manifesta durante il primo quarto di ciclo; durante questo intervallo la corrente che fluisce attraverso il diodo è approssimativamente espressa dalla seguente formula:
$$i_d(t) = i_c(t) \approx C \left[\frac{d}{dt}(V_P \sin(\omega t))\right]$$

**NB!** Si dovrebbe derivare $(V_P \sin(\omega t) - V_{\text{ON}})$ ma si può approssimare a $(V_P \sin(\omega t))$ perché $V_{\text{ON}}$ è una costante e con la derivata sparisce.  
Derivando si ottiene il seguente risultato:
$$i_d(t) \approx C \left[\frac{d}{dt}(V_P \sin(\omega t))\right] = C [V_P \omega \cos(\omega t)]$$

Il valore di picco della corrente di surge si trova praticamente quando $t = 0^+$, basterà quindi sostituire questo valore nell'argomento del coseno per ottenere tale picco; ricordando che $\cos(0) = 1$ si ha:
$$I_{\text{SC}} = \omega C V_P$$

Questo valore di picco è un **parametro di progetto** che, insieme al picco di corrente ripetitiva, dà indicazioni circa la scelta del diodo; a seconda del massimo valore di corrente ripetitiva e del massimo valore di corrente surge viene scelto un determinato diodo piuttosto che un altro.

*Avendola solo all'inizio non riscalda il dispositivo, ma esso comunque deve riuscire a sopportarla. Invece la corrente di picco ripetitivo riscalda il dispositivo (grandi impulsi).*

La situazione in cui ci troviamo è la seguente:  
La corrente impulsiva nel condensatore è molto più grande di quella del resistore, che pertanto non viene considerata.  
Nel condensatore deve essere prima fornita un'alta tensione, ad esempio $10\,\text{V}$, e poi ripetutamente una tensione più piccola, ad esempio $100\,\text{mV}$, per riportare la tensione ai capi del condensatore al picco.  
La corrente è praticamente proporzionale alla tensione, infatti hanno un comportamento simile: inizialmente viene fornita la corrente di surge, cioè una corrente molto grande, successivamente viene ripetutamente fornita una tensione più piccola. Quindi la corrente è proporzionale alla tensione e al tempo di carica e/o scarica.

Nel datasheet di un diodo sono specificati i picchi delle due correnti citate: parleremo di **"maximum average forward rectified current"** ($I_{(\text{AV})}$) per il picco della corrente ripetitiva e di **"Peak forward surge current"** ($I_{\text{FSM}}$) per il picco della corrente di spunto iniziale. Questi devono essere valutati congiuntamente, in modo che siano minori o uguali ai valori stabiliti, affinché non vengano recati danni permanenti al diodo.

> **[Tabella — Estratto Datasheet Serie 1N4001–1N4007]:**
> - Picco ripetitivo: `Maximum average forward rectified current` ($I_{(\text{AV})}$) $= 1.0\,\text{A}$
> - Primo picco: `Peak forward surge current` ($I_{\text{FSM}}$) $= 30.0\,\text{A}$

---

#### La tensione inversa di picco
Ai capi del condensatore la tensione rimane circa $(V_P - V_{\text{ON}})$ mantenuta costante dal condensatore stesso.  
Ai capi del generatore invece la tensione oscilla tra il picco di massimo e quello di minimo della sinusoide $[V_P \sin(\omega t)]$.  
Nello specifico, dato che la sinusoide oscilla tra i valori $-1$ ed $1$, avremo che la tensione del generatore oscilla da un valore di massimo pari a $V_P$ ad un valore minimo $-V_P$.

$\rightarrow$ **Perché $-V_P$ e non $-(V_P - V_{\text{ON}})$?**  
Perché lo shift con $-V_{\text{ON}}$ si ha solo dopo il diodo, prima di esso la sinusoide è pura (si noti, infatti, che $V_{\text{ON}}$ è proprio la caduta di tensione ai capi del diodo); il valore $(V_P - V_{\text{ON}})$ lo possiamo osservare nella curva della tensione finale dell'intero circuito e non del singolo generatore. Il valore minore di tensione viene assunto quando $\sin(\omega t) = -1$, quindi in $-V_P$.

Occorre anche tener conto delle specifiche relative alla **tensione di rottura del diodo** utilizzato nei circuiti raddrizzatori (**tensione di breakdown**), detta specifica della **tensione inversa di picco (PIV: Peak Inverse-Voltage)** del diodo raddrizzatore.

> **Ricorda: Tensione di Breakdown**
> Quando il diodo funziona in polarizzazione inversa al suo interno non vi è corrente e la tensione ai suoi capi assume un valore negativo, il valore di **tensione inversa**.  
> Un eccessivo aumento della tensione inversa porta alla rottura della giunzione, portando il diodo nella **regione di breakdown** in cui vi è un rapido aumento della tensione inversa; questo porta ad un aumento della corrente inversa, quindi il diodo inizia a condurre corrente inversa. Questo sta alla base del funzionamento dei diodi Zener, che possono condurre corrente sotto polarizzazione inversa con il metodo a valanga o il metodo Zener.  
> Il valore per cui si apprezza un aumento tale di tensione inversa da far finire il diodo nella regione di breakdown prende il nome di **tensione di breakdown $V_Z$**.

Ci chiediamo allora quale sia la massima tensione inversa $V_{\text{REV}}$ sopportata dal diodo affinché esso non arrivi in breakdown.  
Per calcolare il massimo valore di tensione inversa che il diodo può sopportare si valuta il caso peggiore: quando all'anodo giunge un valore di tensione pari al **picco minimo della sinusoide: $-V_P$** e al catodo, connesso al condensatore, si ha la **tensione $(V_P - V_{\text{ON}})$**.  
In questo caso il diodo deve essere in grado di sostenere una tensione inversa almeno pari a:
$$\text{PIV} = V_{\text{RevMax}} = (V_P - V_{\text{ON}}) - (-V_P) = 2 V_P - V_{\text{ON}} \approx 2 V_P$$
$$\text{PIV} \approx 2 V_P$$
Vale a dire che **i diodi utilizzati nei circuiti raddrizzatori a semionda devono avere una specifica relativa al PIV pari al doppio del valore di picco della tensione del generatore di segnale $v_s$**.

Nel datasheet la tensione PIV prende il nome di **"maximum dc blocking voltage"** ($V_{\text{DC}}$, ad es. $50\,\text{V}$ per 1N4001 fino a $1000\,\text{V}$ per 1N4007).  
Di solito in un alimentatore la specifica relativa al PIV viene definita con un margine di sicurezza pari almeno al $25\%$ fino al $50\%$.  
Se, ad esempio, sia $2 V_P = 20\,\text{V}$ si sceglierà un diodo con $\text{PIV} \ge 30\,\text{V}$ per ragioni di sicurezza che riguardano l'invecchiamento del componente, il surriscaldamento, ecc...

---

#### Dissipazione di potenza del diodo
In generale la dissipazione di potenza di un dispositivo dipende da tensione e corrente:
$$P = V \cdot i$$
Negli alimentatori a elevate correnti la dissipazione di potenza nel diodo raddrizzatore può diventare significativa. La dissipazione media di potenza nel diodo è definita da:
$$P_D = \frac{1}{T} \int_0^T v_D(t)\, i_D(t)\, dt$$

Questa espressione è definita da un integrale, pertanto può essere semplificata assumendo quanto segue:
- Possiamo considerare che il diodo dissipa solo se è acceso: quando è spento la corrente è nulla quindi assumeremo che non vi sia dissipazione (se $i = 0$ allora $P = i \cdot V = 0$).
- Quindi si ha dissipazione solo quando il diodo è attraversato dalla corrente, quindi quando si trova nello stato di on. Quando il diodo è acceso la tensione ai suoi capi è piccola e vale circa $V_{\text{ON}}$ (infatti nel modello CVD approssimiamo il diodo in stato di on con un generatore di piccola tensione: la caduta di tensione $V_{\text{ON}}$, che si trova tra $0.6\,\text{V}$ e $0.7\,\text{V}$ nei diodi al silicio).
- Si faccia inoltre caso che il diodo si trova nello stato di On solo per brevi intervalli: da $T - \Delta T$ a $T$, i brevi intervalli di carica del condensatore.

Sotto queste ipotesi possiamo:
- Assumere che la tensione sia pari a $V_{\text{ON}}$ dato che si sta lavorando nell'intervallo in cui il diodo è on e, inoltre, $V_{\text{ON}}$ si può anche portare fuori dall'intervallo di integrazione in quanto costante.
- Cambiare gli estremi di integrazione, riferendoli all'intervallo sul quale si lavora, quello di conduzione: $[(T - \Delta T) - T]$:
  $$P_D = \frac{1}{T} \int_0^T v_D(t)\, i_D(t)\, dt \;\rightarrow\; P_D = \frac{V_{\text{ON}}}{T} \int_{T - \Delta T}^T i_D(t)\, dt$$

Si noti che nell'intervallo di integrazione $[(T - \Delta T) - T]$ la corrente assume una forma triangolare, pertanto l'integrale corrisponde all'area sottesa da questa curva, ovvero l'area del triangolo avente altezza $I_P$ e base $\Delta T$:
$$P_D = \frac{V_{\text{ON}}}{T} \int_{T - \Delta T}^T i_D(t)\, dt \;\rightarrow\; P_D = \frac{V_{\text{ON}}}{T} \left[\frac{I_P \cdot \Delta T}{2}\right]$$
La quantità appena ottenuta dall'integrale è pari al prodotto della corrente in continua per il periodo ($I_{\text{dc}} \cdot T$):
$$P_D = \frac{V_{\text{ON}}}{T} \left[\frac{I_P \cdot \Delta T}{2}\right] \;\rightarrow\; P_D = \frac{V_{\text{ON}}}{T} [I_{\text{dc}} \cdot T] = V_{\text{ON}} \cdot I_{\text{dc}}$$
Semplificando i periodi otteniamo che la dissipazione di potenza è data dal prodotto della corrente continua di uscita e della tensione diretta sul diodo; è come se nel diodo passasse sempre corrente continua e si abbia sempre tensione diretta (che è il caso di conduzione, in cui abbiamo considerato che vi sia dissipazione).
$$P_D = V_{\text{ON}} \cdot I_{\text{dc}}$$

#### Dissipazione di potenza per la caduta ohmica del diodo
Un'ulteriore causa di dissipazione di potenza è rappresentata dalla **caduta ohmica relativa al diodo**.  
Nei circuiti trattiamo il diodo dal punto di vista ideale; in realtà esso è formato da una zona centrale svuotata e due regioni neutre laterali, tali regioni sono resistive, che comportano quindi una resistività interna nel diodo.

> **[Schema — Resistenza parassita interna del diodo]:**
> Diodo reale composto da regione `p` (con resistenza $R_p$) collegata all'Anodo $A$ e regione `n` (con resistenza $R_n$) collegata al Catodo $K$, schematizzato come un diodo ideale $D$ in serie a una resistenza interna $R_S$.

Le due regioni "p" ed "n" formano due percorsi resistivi; in totale nel diodo si ha un percorso resistivo dato dalla serie di questi due:
$$R_S = R_p + R_n$$
Quindi il diodo ha una resistenza interna $R_S$ che dissipa potenza. La potenza mediamente dissipata da questa resistenza può essere calcolata come:
$$P_D = \frac{1}{T} \int_0^T i_D^2(t) \cdot R_S\, dt$$
Nel caso della forma triangolare della corrente, il risultato ottenuto da questo integrale è il seguente:
$$P_D = \frac{\Delta T}{T} \cdot \frac{1}{3} I_P^2 \cdot R_S = \frac{4}{3} \frac{T}{\Delta T} I_{\text{dc}}^2 R_S$$
*(A basse correnti è trascurabile; ad alte correnti può diventare la causa dominante della dissipazione di potenza).*

---

### Raddrizzatore a semionda con tensione di uscita negativa
Il circuito utilizzato fino ad ora suppone che la tensione di uscita sia positiva, tuttavia si può anche fornire una tensione negativa: il circuito rappresentato può anche essere utilizzato per ottenere una tensione di uscita negativa in due modi:

1. **Spostando la massa:** Collegando la messa a terra (massa) al potenziale "+" del carico (nodo $A$) si può ottenere una tensione negativa: calcolando la differenza di potenziale ai nodi $A$ (potenziale maggiore, a massa $0\,\text{V}$) e $B$ (potenziale minore) si ottiene:
   $$v_O = v_A - v_B = 0 - v_B \;\rightarrow\; v_O < 0$$
2. **Invertendo il diodo:** Analogamente, si può ottenere una tensione negativa di uscita invertendo il diodo (catodo verso il trasformatore, anodo verso il carico $C \parallel R$), forzando così il condensatore a scaricarsi/caricarsi al contrario: se il diodo è invertito non può scorrere corrente positiva, quindi il diodo conduce durante la semionda negativa della tensione del trasformatore. La tensione d'uscita vale:
   $$V_{\text{dc}} = -(V_P - V_{\text{ON}})$$
   In questo caso, se il condensatore è elettrolitico deve essere invertito perché non è simmetrico (ha un terminale positivo ed uno negativo).

> **Curiosità:** Un carico rappresentato in un circuito è alimentato da un solo filo, in realtà prevede anche un secondo filo (il riferimento di massa) che chiude il circuito e fa in modo che valga la legge di Kirchhoff: $\text{corrente in ingresso} = \text{corrente in uscita}$. In questo modo si garantisce che il circuito sia sempre chiuso.

---

### Raddrizzatore a doppia semionda

Abbiamo fino ad ora usufruito di un raddrizzatore a singola semionda con un rilevatore di picco (filtro capacitivo) per alimentare un carico resistivo con una tensione che prende il nome di "tensione di ripple".  
Tuttavia, il raddrizzatore a singola semionda lavora solo sui valori positivi della tensione sinusoidale in ingresso, non considerando le oscillazioni negative; sarebbe utile lavorare anche sulla parte negativa del segnale, ribaltandola, ottenendo così un **raddrizzatore a doppia semionda**.  
Così facendo la scarica del condensatore impiega un tempo minore, quindi **si riduce la tensione di ripple**.

Per la realizzazione di un circuito raddrizzatore a doppia semionda è necessario l'utilizzo di un **trasformatore a presa centrale** per generare due tensioni di uguale ampiezza ma sfasate di $180^\circ$.  
Il trasformatore a presa centrale consiste in due induttori accoppiati di cui il secondario ha fuori un filo che lo spezza in due (collegato a massa), più o meno come un partitore. Il trasformatore a presa centrale è più costoso del normale trasformatore per la sua realizzazione più complessa.

> **[Circuito — Raddrizzatore a doppia semionda con trasformatore a presa centrale]:**
> - **Primario:** Alimentato da $v_S = V_P \sin(\omega t)$.
> - **Secondario a presa centrale:** Diviso in due avvolgimenti uguali tra nodo $A$ (in alto), nodo centrale $B$ (collegato a massa) e nodo $C$ (in basso); ai capi di ciascun avvolgimento è presente $+v_I-$ (con `+` in alto e `-` in basso).
> - **Diodi e carico:** Diodo $D1$ con anodo in $A$ e catodo collegato al nodo d'uscita; diodo $D2$ con anodo in $C$ e catodo collegato allo stesso nodo d'uscita. Il nodo d'uscita alimenta il parallelo $C \parallel R$ riferito a massa, con tensione d'uscita $+v_O-$.

Il circuito raddrizzatore a doppia semionda è formato da **due diodi che lavorano in parallelo**: quando un diodo si trova nello stato di on l'altro si troverà nello stato di off e viceversa, dando così vita ad un alternarsi delle tensioni, che porta allo sfasamento di $180^\circ$.  
Per le tensioni positive lavora $D1$, in quelle negative lavora $D2$; in questo modo si hanno due raddrizzatori a singola semionda che lavorano in parallelo (uno per le tensioni positive e l'altro per quelle negative).

Nell'induttore secondario, la sistemazione delle due spire è identica: in entrambe la corrente entra dal capo superiore, il che fa sì che il terminale superiore sia quello a potenziale maggiore (+) mentre quello inferiore avrà un potenziale minore (-). Il funzionamento alternato dei diodi è garantito dalla messa a terra presente tra le due spire (nodo $B$):

- **Semionda positiva ($v_S > 0$):**
  $$v_1 = V_A - V_B = V_A - 0 = V_A \;\rightarrow\; v_1 > 0$$
  $$v_2 = V_B - V_C = 0 - V_C = -V_C \;\rightarrow\; v_2 < 0$$
  Al diodo $D1$ arriverà una corrente diretta, quindi si troverà nello stato di **on**, mentre il diodo $D2$ si ritroverà sotto l'effetto di una tensione negativa (inversa), quindi il diodo $D2$ è nello stato di **off** (circuito aperto).

- **Semionda negativa ($v_S < 0$):**
  $$v_1 = V_A - V_B = V_A - 0 = V_A \;\rightarrow\; v_1 < 0$$
  $$v_2 = V_B - V_C = 0 - V_C = -V_C \;\rightarrow\; v_2 > 0$$
  Stavolta nel diodo $D1$ non circolerà corrente in quanto inversa (**off**), mentre il diodo $D2$ si troverà nello stato di **on** perché sarà attraversato da corrente diretta.

In questo modo si ottiene l'andamento alternato di cui si è parlato: in uscita dal circuito vi sarà sempre un segnale positivo (quando agisce $D1$ l'uscita è quella di $D1$, quando agisce $D2$ l'uscita è quella di $D2$). Nei due semiperiodi la corrente nel carico RC assume la stessa direzione; in ciascun semiperiodo viene utilizzata una metà del trasformatore.

> **Variante negativa:** Si può invertire la polarità di entrambi i diodi $D1$ e $D2$ (catodi verso $A$ e $C$, anodi uniti al carico), ottenendo un raddrizzatore a doppia semionda che lavora con una tensione negativa, lavorando così nei fronti negativi della sinusoide.

#### Precisione del raddrizzatore a doppia semionda
Per avere un raddrizzatore a doppia semionda si necessita di una accurata precisione riguardo al sincronismo dei segnali che alimentano i due diodi, altrimenti si potrebbero non ottenere gli effetti desiderati. La precisione è uno dei motivi per cui il costo dei raddrizzatori a doppia semionda sono maggiori di quelli a singola semionda.

---

#### Confronto tra il raddrizzatore a semionda ed il raddrizzatore a doppia semionda
Il raddrizzatore a doppia semionda, a differenza del raddrizzatore a singola semionda, prevede un **tempo minore per la scarica del condensatore**: se nel raddrizzatore a singola semionda si impiegava un intero periodo $T$ per la scarica del condensatore, nel raddrizzatore a doppia semionda, dato che non si ha l'eliminazione delle semionde negative ma il ribaltamento di quest'ultime, la scarica dura molto meno ($T/2$).  
Di conseguenza, **a parità di tensione di ripple dimezza la capacità del condensatore e, dualmente, a parità di capacità del condensatore dimezzerà la tensione di ripple**.

---

### Raddrizzatore a doppia semionda con ponte

Il raddrizzatore a ponte a doppia semionda si propone di gestire il segnale sinusoidale in ingresso da raddrizzare con **4 diodi**: due diodi per la "corrente di andata" e altri due per la "corrente di ritorno".  
Con l'aggiunta di altri due diodi, **lo schema del raddrizzatore a ponte a doppia semionda non richiede il trasformatore a presa centrale**; questo semplifica in parte il circuito perché il trasformatore è un componente avente dimensioni elevate.

> **[Circuito — Ponte di Graetz (4 diodi)]:**
> - **Ingresso:** Secondario del trasformatore normale (senza presa centrale) con tensione $+v_S = V_P \sin(\omega t)-$ tra il morsetto superiore (nodo di ingresso $+$) e il morsetto inferiore (nodo di ingresso $-$).
> - **Ponte a 4 diodi ($D1, D2, D3, D4$):**
>   - Il morsetto superiore del secondario è collegato all'anodo di $D2$ (verso il nodo `+` del carico) e al catodo di $D3$ (verso massa).
>   - Il morsetto inferiore del secondario è collegato all'anodo di $D1$ (verso il nodo `+` del carico) e al catodo di $D4$ (verso massa).
> - **Carico:** Parallelo $C \parallel R$ collegato tra il nodo `+` del carico (catodi comuni di $D1, D2$) e massa (anodi comuni di $D3, D4$), con tensione d'uscita $+v_O-$.

L'obiettivo di questo circuito è quello di far arrivare la corrente al carico sia nel caso di semionde positive che nel caso di semionde negative; in quest'ultimo caso dovranno essere ribaltate le semionde (concetto di "doppia semionda").  
Quando la corrente è positiva, quindi diretta ($i_D > 0$), viene generata verso l'alto (uscente dal polo `+`) e raggiunge il diodo che la condurrà direttamente al carico. Quando invece è negativa, ovvero inversa ($i_R < 0$), questa è diretta verso il basso (uscente dal polo `-`) e saranno utilizzati dei diodi per invertire il flusso di corrente, ribaltando quest'ultima e facendo sì che si comporti praticamente come la corrente diretta. Con questo metodo riusciremo a mantenere una corrente positiva, in modo che al carico non arrivi una corrente alternata che oscilla tra valori negativi e valori positivi ma una corrente di soli valori positivi.

Progettiamo quindi passo dopo passo il circuito rappresentato, per capirne il funzionamento:
- La connessione dal trasformatore al carico con filtro avviene con un diodo $D2$.
- La connessione inversa, dal carico con filtro al trasformatore, avviene con un diodo in conduzione inversa $D4$ per evitare che la corrente vada in senso opposto.
- Quindi i due diodi "più esterni" ($D2$ e $D4$) servono per la circolazione della corrente diretta, ovvero la corrente che si ricava in funzione delle semionde positive della tensione di rete ("corrente di andata" e "corrente di ritorno").
- Quando la corrente sinusoidale raggiunge la semionda negativa, la corrente è uscente dal polo negativo del generatore; per far sì che nel carico entri sempre nello stesso verso, si collegano i due diodi "più interni" ($D3$ e $D1$) per la gestione del flusso di corrente inversa.

Evidenziamo i due flussi:
- **Semionda positiva ($v_S > 0$, corrente diretta $i_D > 0$):** Dal polo positivo del trasformatore (`+`) passa attraverso $D2$, attraversa il carico $C \parallel R$ dall'alto verso il basso, ed esce attraversando $D4$, tornando così al polo `-` del generatore.
- **Semionda negativa ($v_S < 0$, corrente inversa $i_R < 0$):** Parte dal polo negativo del trasformatore (`-`), entra in $D3$ (non può passare da $D4$), attraversa il carico $C \parallel R$ sempre dall'alto verso il basso, esce e attraversa $D1$, per poi raggiungere nuovamente il polo `+` del generatore.

Le due correnti non entrano mai in conflitto perché si presentano in intervalli alterni (semiperiodo positivo vs semiperiodo negativo).

#### Vantaggi e svantaggi del raddrizzatore con ponte
- ✗ **Svantaggio:** vengono impiegati due diodi in più nella gestione del flusso di corrente, per cui si hanno **due ulteriori cadute di tensione** (caduta complessiva di $2 V_{\text{ON}} \approx 1.2\text{--}1.4\,\text{V}$ per coppia). Ad alte tensioni è irrilevante, ma a basse tensioni ($5\text{--}7\,\text{V}$) è rilevante.
- ✓ **Vantaggio:** si recuperano due semionde con un circuito semplice e più economico rispetto al raddrizzatore a doppia semionda che impiega il trasformatore a presa centrale.

*(Nota: la rappresentazione romboidale classica del ponte di Graetz è del tutto equivalente allo schema disegnato).*

#### Calcolo del PIV nel ponte a diodi
- **Semionde positive ($v_S > 0$):** conducono $D2$ e $D4$; $D1$ e $D3$ sono in **off**. Al nodo $A$ (dopo $D2$) si ha $V_A = V_P - V_{\text{ON}}$; al nodo $B$ si ha $V_B = -V_{\text{ON}}$; sull'uscita si ha $V_{\text{OUT}} = V_P - 2 V_{\text{ON}}$. Pertanto:
  $$V_{D1} = 0 - V_A = -(V_P - V_{\text{ON}}) = -V_P + V_{\text{ON}} \approx -V_P$$
  $$V_{D3} = V_B - V_{\text{OUT}} = -V_{\text{ON}} - (V_P - 2 V_{\text{ON}}) = -V_P + V_{\text{ON}} \approx -V_P$$
- **Semionde negative ($v_S < 0$):** conducono $D1$ e $D3$; $D2$ e $D4$ sono in **off**. Analogamente:
  $$V_{D2} = V_A - V_{\text{OUT}} = -V_{\text{ON}} - (V_P - 2 V_{\text{ON}}) = -V_P + V_{\text{ON}} \approx -V_P$$
  $$V_{D4} = 0 - V_B = 0 - (V_P - V_{\text{ON}}) = -V_P + V_{\text{ON}} \approx -V_P$$

In tutti i casi la tensione inversa di picco vale:
$$\text{PIV} = -V_P + V_{\text{ON}} \approx -V_P \quad (\text{in modulo: } \text{PIV} \approx V_P)$$

---

### Confronto tra raddrizzatori

| Parametri Rettificatore | Rettificatore a singola semionda | Rettificatore a doppia semionda (presa centrale) | Rettificatore a doppia semionda con ponte |
| :--- | :--- | :--- | :--- |
| **Filtro capacitivo** | ✗ $C = \frac{V_P - V_{\text{ON}}}{V_R} \frac{T}{R}$ | ✓ $C = \frac{V_P - V_{\text{ON}}}{V_R} \frac{T}{2R}$ | ✓ $C = \frac{V_P - V_{\text{ON}}}{V_R} \frac{T}{2R}$ |
| **PIV Rating** | ✗ $2 V_P$ | ✗ $2 V_P$ | ✓ $V_P$ |
| **Corrente di Picco (a parità di $V_R$)** | ✗ Alta: $I_P$ | ✓ Ridotta: $\frac{I_P}{2}$ | ✓ Ridotta: $\frac{I_P}{2}$ |
| **Surge Current (corrente di primo picco)** | ✗ Alta | ✓ Ridotta (proporzionale a $C$) | ✓ Ridotta (proporzionale a $C$) |
| **Complessità / Costo** | Minore complessità, ma condensatore grande | Condensatori più piccoli, solo 2 diodi, ma richiede trasformatore a presa centrale costoso | Condensatori più piccoli, niente trasformatore a presa centrale, ma richiede 4 diodi (doppia caduta $2V_{\text{ON}}$) |

---

### Demodulatore AM

Un esempio di applicazione del circuito raddrizzatore lo ritroviamo nel **demodulatore AM**, utilizzato per estrarre le informazioni che viaggiano in un segnale modulato in ampiezza (AM).

Un segnale, per essere trasportato, non può mantenere la sua forma naturale ma deve prima essere modulato in ampiezza, in frequenza o in fase.  
La modulazione in ampiezza consente di trasportare un segnale contenente un'informazione (modulante) mediante un altro segnale detto "portante", ad ampiezza maggiore e frequenza $f_c$ alta (pulsazione $\omega_c$).

Ad esempio, per trasportare un segnale a $5\,\text{kHz}$ su una portante a $50\,\text{kHz}$ si modula l'ampiezza del segnale portante:
$$v_{\text{AM}} = 2V \sin(\omega_c t)(1 + \sin \omega_M t)$$
*(nel PDF: $2V \sin(w_c t (1 + \sin w_M t))$)*, in cui $\omega_c$ è la pulsazione della portante ($f_c = 50\,\text{kHz}$) e $\omega_M$ è la pulsazione del segnale modulante ($f_M = 5\,\text{kHz}$).

A seguito della modulazione, unendo tutti i picchi del segnale modulato si ottiene l'**"inviluppo"**, che contiene l'informazione da trasmettere. Tale forma dell'inviluppo può essere recuperata utilizzando un raddrizzatore a semionda.

> **[Circuito e Netlist SPICE — Demodulatore AM]:**
> - **Generazione segnale:** `Vx` ($50\,\text{kHz}$, ampiezza $2$) e `Vy` ($5\,\text{kHz}$, ampiezza $1$) moltiplicati tramite generatore pilotato `EAM 1 0 VALUE={V(x)*V(y)}`.
> - **Raddrizzatore:** Resistore `R1` ($1\,\text{k}\Omega$) tra nodo `1` e nodo `2`, diodo `D1` (`D1N4148`, anodo in `2`, catodo in `3`), resistore `R2` ($5\,\text{k}\Omega$) e condensatore `C1` ($20\,\text{nF}$) in parallelo tra nodo `3` e massa `0`, seguiti da un filtro passa-basso `R3` ($10\,\text{k}\Omega$ tra `3` e `4`) e `C2` ($2\,\text{nF}$ tra `4` e `0`).

Creiamo un raddrizzatore per ottenere l'inviluppo: la carica/scarica del condensatore segue il segnale, per questo motivo si necessita di una tensione di ripple $V_R$ che permetta anche notevoli cali di tensione, per seguire al meglio il segnale modulato.  
Per capire quanto debba valere il periodo, e quindi il semiperiodo di carica e scarica, ci si deve basare sulla frequenza del segnale modulato.

Si noti che il segnale modulato $V_{\text{AM}}$ che arriva dall'antenna deve prima essere amplificato poiché è troppo basso, non adatto per essere elaborato da un circuito con diodi, dato che questi impongono una certa caduta di tensione (nell'ordine di $0.6/0.7\,\text{V}$). Il segnale in uscita dal nodo 4 sarà anch'esso basso e sarà amplificato successivamente.

Per distinguere due segnali modulati in ampiezza occorre un filtro LC, un circuito RLC con una resistenza $R$ molto bassa; quest'ultimo genera un picco di risonanza: muovendo la manopola della radio per selezionare la stazione si muove il valore dell'induttore e quindi si sposta la frequenza di risonanza, centrando il picco di risonanza in opportune frequenze si ottiene la stazione desiderata, trascurando le altre frequenze.

L'analisi di Fourier della componente a $5\,\text{kHz}$ restituisce un'ampiezza di questo segnale pari a $0.55570$ ($\approx 0.5$), le componenti di seconda, terza e quarta armonica hanno un'ampiezza minore. La distorsione armonica totale (THD) è piuttosto elevata: circa il $10.52\%$ perché il circuito è molto semplice e poco realistico.

---

## Il regolatore di tensione (regolazione di tensione con diodo Zener)

Abbiamo finora visto come raddrizzare una tensione sinusoidale proveniente dalla rete con circuiti formati da un certo numero di diodi e con un filtro capacitivo (circuiti di primo ordine RC o di ordine superiore, come i circuiti RLC).  
Tuttavia, se è vero che il raddrizzatore rende il segnale positivo, evitando le oscillazioni negative, è anche vero che in uscita da quest'ultimo si ha ancora un segnale ondulatorio (seppur solamente positivo); per "appiattirlo" serve un **regolatore di tensione** che prenda l'uscita dal raddrizzatore e la renda costante.

Un **diodo Zener** è caratterizzato dal fatto che in condizione diretta funziona come un diodo a giunzione pn, mentre se polarizzato con corrente inversa entra in una terza regione ove, appena raggiunta la tensione $-V_Z$, inizia a scorrere corrente inversa nel diodo, a differenza del diodo a giunzione pn che non permette passaggio di corrente inversa.

Dato che il diodo Zener permette la conduzione di corrente in entrambi i versi (diretta ed inversa), è possibile alimentarlo **invertendolo**, in modo da avere una **corrente inversa $i_R$ (o $i_Z$) che lo attraversi da catodo ad anodo**, ottenendo così una **tensione positiva**.

Approssimiamo il nuovo grafico del diodo orientato inversamente in maniera asintotica, mediante rette:
- Al di sopra di $V_Z$ si ha una corrente inversa $I_R = -I_D$ (con pendenza $1/R_Z$); al di sotto della tensione $V_Z$ la corrente è nulla.
- La pendenza della corrente è data dalla resistenza $R_Z$; se quest'ultima fosse nulla ($R_Z = 0\,\Omega$) la retta della corrente sarebbe esattamente ortogonale all'asse delle tensioni, il che significa che la tensione sarebbe costante, qualsiasi sia la corrente.

Dal grafico possiamo dedurre il seguente modello per diodo Zener:
$$I_R = \begin{cases} 0 & \text{per } V_R < V_Z \\ \dfrac{V_R - V_Z}{R_Z} & \text{per } V_R > V_Z \end{cases} \qquad \text{Se } R_Z = 0\,\Omega \;\rightarrow\; I_R = \begin{cases} 0 & \text{per } V_R < V_Z \\ V_R = V_Z & \text{per } I_R > 0 \end{cases}$$

> **[Schema — Modello equivalente del diodo Zener in polarizzazione inversa]:**
> Diodo Zener orientato con catodo in alto e anodo in basso (corrente inversa $i_R$ entrante nel catodo dall'alto) $\longrightarrow$ sostituito da un resistore $R_Z$ in serie a un generatore di tensione costante $V_Z$ (`+` in alto verso il catodo, `-` in basso verso l'anodo).

Il regolatore di tensione è un circuito formato da un'unica maglia avente un generatore di tensione, un resistore ed un diodo Zener.  
**È importante inserire una resistenza insieme al diodo:** se il circuito è alimentato con un generatore di $20\,\text{V}$, $5\,\text{V}$ servono al diodo per funzionare, gli altri $15\,\text{V}$ devono cadere sulla resistenza. **Senza la resistenza si brucia il diodo.**

### Esempio di circuito Zener
Generatore $20\,\text{V}$ (`+` in alto, `-` in basso), resistore $R = 5\,\text{k}\Omega$ in alto, diodo Zener sul ramo destro con catodo in alto e anodo in basso ($V_Z = 5\,\text{V}$, $R_Z = 100\,\Omega$).  
Sostituendo al diodo il modello che lo approssima ($V_Z = 5\,\text{V}$ in serie a $R_Z = 100\,\Omega$):
$$V_{\text{TOT}} = 20\,\text{V} - 5\,\text{V} = 15\,\text{V} \qquad R_{\text{TOT}} = 5000\,\Omega + 100\,\Omega = 5.1\,\text{k}\Omega$$
$$i_Z = \frac{V_{\text{TOT}}}{R_{\text{TOT}}} = \frac{(20 - 5)\,\text{V}}{(5000 + 100)\,\Omega} = \frac{15\,\text{V}}{5.1\,\text{k}\Omega} = 2.94\,\text{mA}$$
*(Nota: nel PDF è scritto $(20-5)\text{V} = 25\text{V}$ per refuso, ma $15\text{V}/5.1\text{k}\Omega = 2.94\,\text{mA}$ è il risultato esatto riportato).*  
NB: Se avessimo trascurato la resistenza $R_Z = 100\,\Omega$ avremmo ottenuto l'approssimazione $I = \frac{15\,\text{V}}{5000\,\Omega} = 3\,\text{mA}$.

Si noti che $i_D$ e $i_Z$ sono opposte: $i_Z = -i_D > 0$. Noi prenderemo in considerazione il modello del diodo Zener attraversato da corrente inversa $i_Z$.

---

### Regolatore di tensione con carico $R_L$
In un circuito così formato è possibile mantenere costante la tensione ai capi del diodo Zener. Per questo motivo è possibile utilizzare quest'ultimo per stabilizzare l'uscita oscillante del raddrizzatore con filtro, **collegando in parallelo il diodo Zener al carico $R_L$**: collegando il carico in parallelo con il diodo essi condivideranno la stessa tensione; dato che ai capi del diodo la tensione è pressoché costante, lo sarà anche ai capi del carico.

> **[Circuito — Regolatore di tensione a diodo Zener con carico $R_L$]:**
> - **Maglia I (Regolatore):** Generatore $V_S = 20\,\text{V}$ (`+` in alto, `-` in basso), resistore $R = 5\,\text{k}\Omega$ percorso da $I_S$, e diodo Zener ($V_Z = 5\,\text{V}$, $R_Z = 0\,\Omega$) in parallelo con catodo in alto e anodo a massa, percorso verso il basso dalla corrente inversa $I_Z$.
> - **Maglia II (Carico):** Resistore di carico $R_L$ (es. $5\,\text{k}\Omega$, $R_L > R_{\text{min}}$) collegato in parallelo al diodo Zener, percorso verso il basso dalla corrente $I_L$.

Il circuito mantiene costante la tensione ai capi del carico a patto che la corrente inversa entrante nel diodo sia positiva: **$I_Z > 0$**.

La corrente inversa $I_Z$ si può ottenere con la legge di Kirchhoff al nodo superiore:
$$I_Z = I_S - I_L$$
Dalla legge di Ohm applicata alle due maglie:
$$\text{I Maglia: } I_S = \frac{V_S - V_Z}{R} \qquad \text{II Maglia: } I_L = \frac{V_Z}{R_L}$$
Affinché il diodo Zener mantenga una tensione costante, deve essere soddisfatta la condizione:
$$I_Z = I_S - I_L > 0 \;\rightarrow\; I_S > I_L$$

$V_S$, $R$ e $V_Z$ sono noti/fissi, quindi $I_S = \frac{V_S - V_Z}{R}$ è costante. $I_L = \frac{V_Z}{R_L}$ invece è variabile poiché dipende dal carico resistivo $R_L$.  
Quando $R_L$ diminuisce, $I_L$ inizia a crescere; quando $I_L = I_S$ il circuito smette di funzionare come regolatore di tensione.

#### Resistenza di carico minima $R_{\text{MIN}}$
Imponendo $I_S > I_L$ si ricava il valore minimo di $R_L$ affinché il circuito funzioni da regolatore di tensione:
$$\frac{V_S - V_Z}{R} > \frac{V_Z}{R_L} \;\rightarrow\; R_L > \frac{R}{\frac{V_S}{V_Z} - 1} = R_{\text{MIN}}$$
Se non viene soddisfatta questa condizione ($R_L < R_{\text{MIN}}$), allora $I_L$ aumenta fino a raggiungere $I_S$, quindi $I_Z = 0$: il regolatore esce fuori dalla zona di regolazione (**"drop out of regulation"**).

**Esempio numerico:** Con $V_S = 20\,\text{V}$, $V_Z = 5\,\text{V}$, $R = 5\,\text{k}\Omega$, $R_L = 5\,\text{k}\Omega$:
$$I_Z = I_S - I_L = \frac{(20 - 5)\,\text{V}}{5\,\text{k}\Omega} - \frac{5\,\text{V}}{5\,\text{k}\Omega} = 3\,\text{mA} - 1\,\text{mA} = 2\,\text{mA} > 0$$
*(Nota: nel PDF è scritto $2\,\text{mA}$ per $I_L$ e $I_Z = 1\,\text{mA}$).*  
Il valore minimo di $R_L$ è:
$$R_L > \frac{5\,\text{k}\Omega}{\frac{20\,\text{V}}{5\,\text{V}} - 1} = \frac{5000\,\Omega}{4 - 1} = 1.67\,\text{k}\Omega \approx 1.7\,\text{k}\Omega \;\rightarrow\; R_L > 1.7\,\text{k}\Omega$$

---

### Effetto della resistenza interna $R_Z$ del diodo Zener
Abbiamo fino ad ora approssimato il diodo Zener con un modello che lo sostituiva con un generatore di tensione $V_Z$, tuttavia il diodo ha una propria resistenza interna $R_Z$ (es. $R_Z = 100\,\Omega$).  
Non trascurando $R_Z$, non si hanno due maglie separate; lavoriamo quindi con le tensioni ai nodi e la legge di Kirchhoff:
$$I_S = I_Z + I_L \;\rightarrow\; \left(\frac{V_S - V_L}{R}\right) = \left(\frac{V_L - V_Z}{R_Z}\right) + \left(\frac{V_L}{R_L}\right)$$
*(Nota: nel PDF al primo membro è scritto $(V_S - V_Z)/R$, ma con $V_L$ ai capi del nodo superiore si ricava $V_L = 5.19\,\text{V}$).*  
Sostituendo $V_L$ nella legge di Ohm si ottiene la corrente $I_Z$:
$$I_Z = \frac{V_L - V_Z}{R_Z}$$
Non trascurando la resistenza interna nel modello del diodo aumenta la caduta di tensione su di essa. Quando si ha una tensione di ripple, se questa aumenta, viene spostata la tensione: si ha un aumento di corrente che, cadendo su $R_Z$, fa spostare la tensione d'uscita.

#### Diodo Zener in Spice
Spice impiega tre parametri per la specifica di un diodo Zener:
1. `BV`: Breakdown Voltage, tensione di breakdown
2. `IBV`: corrente corrispondente alla Breakdown Voltage (supposta nulla nella funzione lineare a tratti)
3. `RS`: resistenza interna nel diodo (chiamata $R_Z$)

---

### Indici di bontà dei regolatori di tensione

1. **Line Regulation (Regolazione di linea):**  
   Questo parametro dà informazioni circa la **stabilità della tensione in uscita in funzione della tensione in ingresso** (misura quanto la variazione di tensione in uscita $\Delta V_L$ risente della variazione di tensione in ingresso $\Delta V_S$):
   $$\text{Line Regulation} = \frac{dV_L}{dV_S}$$
   *(Esempio: una Line Regulation di $1/100$ significa che $100\,\text{mV}$ di ripple in ingresso producono $1\,\text{mV}$ di ripple in uscita).*

2. **Load Regulation (Regolazione di carico):**  
   Parametro che indica come varia la tensione in uscita in funzione della variazione di corrente nel carico (dimensionalmente è in $\Omega$, o $\text{V/A}$):
   $$\text{Load Regulation} = \frac{dV_L}{dI_L}$$
   - Per una **corrente di carico fissa** (carico approssimato da un generatore di corrente costante, $R_L = \infty \Rightarrow 1/R_L = 0$):
     $$\text{Load Regulation} = \frac{R_Z}{R + R_Z}$$
   - Per una **corrente di carico variabile** (carico resistivo $R_L$):
     $$\text{Load Regulation} = -\frac{R_Z}{\frac{1}{R} + \frac{1}{R_Z}} \cdot \dots = -(R \parallel R_Z)$$

#### Derivazione per il circuito regolatore precedente
Dall'equazione al nodo:
$$\frac{V_S - V_L}{R} = \frac{V_L - V_Z}{R_Z} + \frac{V_L}{R_L} \;\rightarrow\; V_L = \frac{\frac{V_S}{R} + \frac{V_Z}{R_Z}}{\frac{1}{R_Z} + \frac{1}{R_L} + \frac{1}{R}}$$
Derivando rispetto a $V_S$:
$$\text{Line Regulation} = \frac{dV_L}{dV_S} = \frac{1}{R\left(\frac{1}{R_Z} + \frac{1}{R_L} + \frac{1}{R}\right)}$$
Se la corrente assorbita dal carico è costante ($R_L \to \infty$):
$$\frac{dV_L}{dV_S} = \frac{1}{R\left(\frac{1}{R} + \frac{1}{R_Z}\right)}$$

---

### Alimentatori e carica batterie per telefoni cellulari

Il circuito raddrizzatore a semionda con trasformatore è impiegato in applicazioni come gli alimentatori e i caricabatterie per dispositivi elettronici portatili.

> **[Schema — Alimentatore switching / caricabatterie isolato]:**
> - **Ingresso AC ($86\text{--}265\,\text{V}$):** Ponte raddrizzatore a 4 diodi ($D1, D2, D3, D4$) con condensatore di filtro $C_1$.
> - **Stadio di isolamento e step-down:** Trasformatore di isolamento (`isolation and step-down transformer`) pilotato da un interruttore isolato otticamente (`optically isolated switch`), con rete di protezione $R, D6$ sul primario.
> - **Uscita DC:** Diodo raddrizzatore $D5$, filtro LC ($C_2, L, C_3$) per ottenere $V_O$, e blocco di retroazione (`Feedback control circuitry`) che pilota lo switch ottico.

L'alimentatore è costituito da un piccolo trasformatore e da un diodo raddrizzatore. Il trasformatore riesce a lavorare a diverse tensioni ($86\text{--}265\,\text{V}$), funzionando sia con la rete elettrica europea che americana.  
Lo switch è pilotato dalla tensione in uscita tramite un circuito di feedback (con un riferimento fisso a $1.2\,\text{V}$). L'isolamento galvanico tra rete e carico è garantito dal trasformatore e dall'accoppiamento ottico dello switch.

---

## Comportamento dinamico del diodo usato come switch: il diodo in commutazione

Nell'elettronica di potenza il diodo può essere impiegato come un **interruttore (switch)**, passando dallo stato di conduzione (on) a quello di interdizione (off).  
Fino ad ora abbiamo ipotizzato che il diodo possa passare da uno stato all'altro in maniera istantanea, tuttavia esso è soggetto ad **effetti capacitivi**, pertanto **il passaggio dallo stato on a quello di off (e/o viceversa) non può avvenire in maniera immediata**.

Per capire meglio cosa accade durante i passaggi di stato si utilizza un circuito con un generatore di tensione $v_1$ che oscilla tra $+1.5\,\text{V}$ e $-1.5\,\text{V}$ (onda quadra con commutazione a $t = 7.5\,\text{ns}$), una resistenza $R_1 = 750\,\Omega$ in serie al diodo $D1$.

### Condizioni a regime
- **Con $V_1 = +1.5\,\text{V}$:** a regime si ha una caduta di circa $0.75\,\text{V}$ ai capi del diodo ($V_D = 0.75\,\text{V}$) e i restanti $0.75\,\text{V}$ cadono ai capi della resistenza $R_1 = 750\,\Omega$, così che la corrente è $I_D = 1\,\text{mA}$.
- **Con $V_1 = -1.5\,\text{V}$:** a regime non scorre corrente ($I_D = 0$), non vi è caduta su $R_1$ ($V_R = 0\,\text{V}$) e la tensione di $-1.5\,\text{V}$ cade interamente ai capi del diodo.

### Accensione del diodo *(Veloce)*
Inizialmente, quando il diodo è ancora spento, la tensione ai suoi capi vale $0\,\text{V}$. All'istante dell'accensione ($t = 0$), la tensione d'ingresso sale a $1.5\,\text{V}$ e cade tutta ai capi della resistenza perché il diodo è ancora off. Di conseguenza la corrente iniziale vale:
$$i_{\text{on}\to\text{off}} = \frac{1.5\,\text{V}}{750\,\Omega} = 2\,\text{mA}$$
Durante il periodo di turn-on, il diodo si accende e la sua tensione cresce esponenzialmente da $0\,\text{V}$ a $0.75\,\text{V}$; in questo breve lasso di tempo la corrente passa esponenzialmente da $2\,\text{mA}$ a $1\,\text{mA}$ ($i_{\text{on}} = \frac{0.75\,\text{V}}{750\,\Omega} = 1\,\text{mA}$).  
Tanto più piccola è la capacità del diodo quanto più breve sarà il transitorio ($\tau = RC$).

### Spegnimento del diodo *(Lenta)*
Fintanto che il diodo è on viene accumulata nelle regioni neutre ($p$ e $n$) una certa quantità di carica; nel passaggio da on a off devono essere svuotate queste regioni.  
Appena si inverte la corrente ($V_1$ passa da $+1.5\,\text{V}$ a $-1.5\,\text{V}$ a $t = 7.5\,\text{ns}$), inizia il processo di svuotamento di carica: ma fintanto che la carica non sarà totalmente esaurita, ai capi del diodo permane la tensione costante a $0.75\,\text{V}$ e scorre una corrente inversa di picco $I_R$.  
Il tempo impiegato per lo svuotamento è maggiore di quello di turn-on e prende il nome di **Storage Time** (seguito dal **Recovery transient** fino a raggiungere $-1.5\,\text{V}$ e $I_D = 0$).

Mentre la tensione in input decade bruscamente con una funzione gradino, la tensione del diodo permane costante per tutta la durata dello storage time e decade successivamente.  
Deve trascorrere lo Storage Time per smaltire la carica accumulata nelle zone neutre durante il periodo in cui il diodo è acceso; in questo caso si ha l'eccezione in cui **il diodo ha polarizzazione diretta ($V > 0$) ma la corrente che lo attraversa è inversa ($i < 0$)** (è stata invertita ed è pertanto iniziato il processo di spegnimento).

Durante lo storage time la tensione ai capi del diodo è costante a $0.75\,\text{V}$, quella ai capi del resistore è la restante:
$$V_R = V_1 - V_D = -1.5\,\text{V} - 0.75\,\text{V} \approx -2.25\,\text{V} \quad (\text{nel PDF: } -2.2\,\text{V})$$
*(NB: La tensione $V_1$ è negativa perché dopo $7.5\,\text{ns}$ in input la tensione passa a $-1.5\,\text{V}$).*  
Da cui si ottiene la corrente inversa:
$$i_R = \frac{V_R}{R} = -\frac{2.2\,\text{V}}{750\,\Omega} \approx -3\,\text{mA}$$

Una volta esaurita la carica immagazzinata il diodo impiega un recovery time per spegnersi.  
Turn-on time e Recovery Time sono molto piccoli; quello che potrebbe essere rilevante è lo Storage Time, che dipende dalla carica che viene accumulata nelle regioni neutre:
$$\tau_s = \tau_T \ln\left[1 + \frac{|I_F|}{|I_R|}\right] = 5 \cdot \ln\left[1 + \frac{|1.1|}{|2.9|}\right] = 1.6\,\text{ns}$$
*(Nota: per evitare questo fenomeno si può usare il **Diodo Schottky**).*

---

## Fotodiodi e fotorivelatori

Un **fotodiodo** è un **diodo a giunzione pn in cui le coppie elettrone-lacuna vengono create illuminando la regione di svuotamento**. Il diodo è in **polarizzazione inversa**; quando viene illuminato si irradia e il campo elettrico generato fa muovere elettroni e lacune, generando così corrente. Quindi non vi è corrente fintanto che non vi è illuminazione perché la polarizzazione è inversa; con l'illuminazione si genera una corrente per lo spostamento di elettroni e lacune.

Se la regione di svuotamento viene illuminata da una radiazione a frequenza sufficientemente elevata, i fotoni incidenti possono fornire l'energia necessaria affinché alcuni elettroni nella banda di valenza passino in banda di conduzione, creando una coppia elettrone-lacuna. Affinché avvenga l'assorbimento di un fotone, occorre che l'energia del fotone $E_F$ sia maggiore dell'energia di gap del semiconduttore $E_G$:
$$E_F = h \nu = h \cdot \left(\frac{c}{\lambda}\right) \ge E_G$$
dove $c = 6.626 \cdot 10^{-34}\,\text{J}\cdot\text{s}$ (costante di Planck $h$), $\nu$ = frequenza radiazione, $\lambda$ = lunghezza d'onda radiazione, $c = 3 \cdot 10^8\,\text{m/s}$ velocità della luce.

I fotodiodi non sono realizzati con silicio perché questo ha scarse proprietà ottiche: per generare corrente non è sufficiente la sola stimolazione luminosa, servirebbe anche una data quantità di moto delle particelle.

> **[Grafico — Caratteristica i-v del fotodiodo]:**
> - **Assi:** `Diode voltage (V)` da $-1.5$ a $1.5\,\text{V}$; `Diode current (A)` da $-0.002$ a $0.010\,\text{A}$.
> - **Curva:** Quando il diodo non è illuminato (`No illumination`) la caratteristica è quella di un normale diodo ($i \approx 0$ per $V_D < 0$). Quando viene illuminato (`Illuminated`), la caratteristica viene traslata verso il basso di una quantità pari alla fotocorrente $-i_{\text{PH}}$.

L'assorbimento di fotoni crea una corrente aggiuntiva $i_{\text{PH}}$, funzione della quantità di luce utilizzata. Pertanto il modello del fotodiodo prevede un **generatore di corrente $i_{\text{PH}}$ in parallelo al diodo** (orientato dal catodo verso l'anodo).

> **[Circuito — Fotodiodo con resistore di polarizzazione]:**
> Alimentazione $+V_B$ in alto, resistore $R$ tra $+V_B$ e il nodo d'uscita $v_O$; tra $v_O$ e massa è collegato il fotodiodo in polarizzazione inversa (catodo in $v_O$, anodo a massa), modellato con un generatore di corrente $i_{\text{PH}}$ verso il basso in parallelo al diodo ideale.

- Quando il diodo non è illuminato è in condizione di off: non scorre corrente nel resistore, quindi $v_o = V_B$.
- In presenza di luce il generatore $i_{\text{PH}}$ "tira" corrente dalla resistenza e $v_o$ si abbassa:
  $$v_o = V_B - (R \cdot i_{\text{PH}})$$
La corrente in uscita dal circuito mantiene un andamento esponenziale del tipo:
$$i_o = \left[I_S \left(e^{\frac{v_o}{V_T}} - 1\right)\right] - i_{\text{PH}}$$

### La cella solare
La **cella solare** sotto illuminazione costante porta alla produzione di una corrente costante $i_{\text{PH}}$. Essa è un dispositivo da cui prelevare potenza: il fotodiodo, una volta illuminato, produce corrente; quest'ultima può essere prelevata dalla cella e utilizzata.

> **[Grafico — Caratteristica i-v della cella solare]:**
> - **Assi:** `Cell voltage V_C (V)` da $-1$ a $1\,\text{V}$; `Cell current I_C (A)` da $-1.0$ a $1.5\,\text{A}$.
> - **Curva:** Nel primo quadrante ($V_C > 0, I_C > 0$, convenzione da generatore con $I_{\text{PH}}$ uscente verso il carico), la curva parte da $(0\,\text{V}, I_{\text{SC}} = 1.0\,\text{A})$, resta quasi piatta fino a $\approx 0.6\,\text{V}$ passando per il punto di massima potenza $P_{\text{max}}$, e scende ripidamente fino a tagliare l'asse delle tensioni in $(V_{\text{OC}} \approx 0.7\,\text{V}, 0\,\text{A})$.

- **Circuito aperto:** lasciando il circuito aperto, la tensione $V_{\text{OC}}$ (*Open Circuit Voltage*) ai suoi capi è pari alla caduta di tensione del diodo: $V_{\text{OC}} = 0.7\,\text{V}$ (o $0.6\,\text{V}$), con corrente nulla: $(i = 0, v = 0.7\,\text{V})$.
- **Cortocircuito:** cortocircuitando la cella, la tensione in uscita è nulla mentre la corrente è massima e pari a $i_{\text{PH}} = I_{\text{SC}}$ (es. $1\,\text{A}$): $(i = 1\,\text{A}, v = 0\,\text{V})$.

In entrambi i casi estremi la potenza è nulla ($P = V \cdot I$). L'obiettivo è lavorare sempre nel punto **$P_{\text{MAX}}$** in cui si ottiene il massimo valore di potenza:
$$P_{\text{MAX}} = (i_{\text{MAX}}, v_{\text{MAX}}) \;\rightarrow\; P_{\text{MAX}} = (1\,\text{A}, 0.7\,\text{V}) \text{ (idealmente)}$$

---

## Diodi emettitori di luce: i LED

Il **LED** funziona al contrario del fotodiodo: quest'ultimo produce coppie elettrone-lacuna una volta stimolato dalla luce; nel LED invece **vengono fatte ricombinare le coppie elettrone-lacuna**: l'elettrone scende da banda di conduzione a banda di valenza mediante corrente e, in questo processo, emette un fotone.

Si genera un $\Delta E$ che si manifesta con un fotone; il valore di $\Delta E$ determina la lunghezza d'onda emessa. Variando tale valore si ottengono vari colori.  
I LED non sono in silicio date le scarse qualità ottiche di questo materiale (il processo di emissione di fotoni nel silicio è molto meno efficiente che in semiconduttori composti III-V come l'arseniuro di gallio $\text{GaAs}$, che producono radiazione visibile o infrarossa con opportune bande proibite).
