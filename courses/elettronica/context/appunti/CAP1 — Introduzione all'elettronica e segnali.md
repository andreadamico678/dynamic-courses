# 1. Introduzione all'elettronica

## Classificazione dei segnali

Tipicamente, in elettronica, vengono utilizzati dei segnali per esprimere le due grandezze fisiche principali: tensione e corrente. Un segnale è una rappresentazione di una funzione, possiamo distinguerne due principali tipi:

- **Analogico**: a questa categoria fanno parte quei segnali che sono **continui nel tempo**, possono assumere **qualunque valore** in ogni istante temporale. Un segnale analogico è molto affidabile, tuttavia quando esso viene processato (ad esempio dopo un'amplificazione) questo introduce del **rumore** che potrebbe essere indistinguibile dal segnale originale, più si processa e più alta sarà l'influenza del rumore. Seppur è possibile introdurre una strumentalizzazione che attenui il più possibile il rumore, la presenza di quest'ultimo resta comunque ineliminabile.
  - **Grafico (segnale analogico)**: asse verticale $v(t)$ o $i(t)$, asse orizzontale $t$ (tempo). La curva è continua e liscia, con andamento arbitrario nel tempo.

- **Digitale (Binario)**: il segnale digitale è un **segnale discreto** che può assumere due valori: zero oppure uno. Solitamente, si fissa una soglia e si assume che i valori al di sotto di tale soglia sono bassi (e varranno 0), i valori al di sopra sono detti alti (e varranno 1); in questo modo, se si hanno dei rumori contenuti (non troppo elevati), essi non alterano l'informazione, quindi diremo che avremo una certa **robustezza ai rumori**: basterà mantenere il livello alto per assumere che esso valga 1, a prescindere dall'azione del rumore. Questa robustezza garantisce una migliore elaborazione di questi segnali rispetto ai segnali analogici.
  - **Grafico (segnale digitale binario)**: asse verticale `Amplitude` con livelli `Low level` (0) e `High level` (1) separati da una linea tratteggiata orizzontale indicata come `Soglia`; asse orizzontale $t$. Il segnale è un'onda quadra che commuta tra 0 e 1.

Ad oggi si hanno **segnali digitali multilivello**: nelle memoria flash si lavora non con una sola soglia ma con **tre soglie**: la suddivisione prevede quindi **quattro range** che possono essere interpretati dalle codifiche: `00`, `01`, `10`, `11`.
L'informazione viene conservata nelle memorie con un segnale multilivello che assumerà dei valori codificati in binario a seconda della "regione" in cui si trova (se è al di sotto della soglia 1 allora varrà `"00"`, se si trova tra la soglia 1 e la soglia 2 allora varrà `"01"`...).
- **Diagramma (segnale multilivello)**: asse verticale suddiviso da tre linee orizzontali (`SOGLIA 1`, `SOGLIA 2`, `SOGLIA 3`), asse orizzontale $t$. Le quattro fasce dal basso verso l'alto corrispondono ai codici `00`, `01`, `10`, `11`.

Il dispositivo digitale, chiaramente, non si accorgerà di lavorare su una soglia piuttosto che un'altra. Il costo di un dispositivo che lavora con più soglie è maggiore rispetto ai dispositivi con una unica soglia.
Il difetto principale dell'impiego di più soglie è relativo agli errori: maggiore è il numero delle soglie e più piccoli saranno i range, di conseguenza si fa fronte a più errori (possono essere, ad esempio, confusi i valori che si trovano tra due soglie vicine); per questo motivo esistono dei sistemi basati su codice che servono per rimediare a tali errori (esempio: bit di parità), l'idea è quella di trasferire l'informazione in $N$ bit (ad esempio 8) ed insieme a tali bit trasferirne altri $M$ per il controllo sull'integrità dell'informazione (ad esempio, $M = 1$ se si prevede l'utilizzo di un solo bit di parità); questa soluzione prende il nome di **codice a correzione di errore**.

---

Una ulteriore classificazione dei segnali riguarda la loro forma nel tempo:

- **Segnali tempo continui**: sono i segnali che possono assumere un dato valore in qualsiasi istante temporale, poiché i valori che può assumere sono continui nel tempo. Quindi sono praticamente i **segnali analogici**.
- **Segnali quantizzati**: i segnali continui possono essere elaborati al fine di digitalizzarli, i primi due step per questa trasformazione sono:
  1. **Il campionamento** che esegue la discretizzazione dell'istante temporale, ovvero viene prelevato il valore che il segnale assume nel tempo continuo periodicamente, ad istanti di tempo fissati ed equidistanti.
     Se il segnale è a banda limitata è possibile risalire al segnale continuo d'origine a patto che il campionamento avvenga con una frequenza maggiore o uguale al doppio della banda del segnale (frequenza $f \le 2B$ massima) [Teorema di Shannon-Nyquist].
     - **Grafico (campionamento)**: asse verticale $v(t)$ o $i(t)$, asse orizzontale $t$. Il segnale è rappresentato da una sequenza di impulsi verticali (steli con pallino in cima) equidistanti nel tempo.
  2. **La quantizzazione** che esegue la discretizzazione dei valori assunti dalla funzione, dalla quantizzazione ne consegue che i valori che assumerà il segnale digitalizzato non saranno più dei valori continui ma dei valori discreti, rappresentati da opportuni valori codificati.
     A differenza del campionamento, la quantizzazione è "distruttiva": nella quantizzazione tutti i valori campionati che ricadono all'interno di uno stesso intervallo assumono uno stesso valore quantizzato e questa "approssimazione" porta ad un errore, che prende il nome di **errore di quantizzazione**. Tale errore si ha sempre, per ogni segnale che viene digitalizzato; tuttavia, essendo un errore proveniente dalla digitalizzazione questo non inficia più di tanto una volta che il segnale sarà stato correttamente digitalizzato, che potrà essere elaborato senza problemi.
     Chiaramente, più bit si utilizzano per la quantizzazione e minore sarà l'errore: i range che si formeranno saranno sempre più stretti all'aumentare del numero di bit impiegati, quindi si riuscirà a distinguere meglio il valore dei campioni e a codificarli accuratamente.
     - **Grafico (quantizzazione)**: asse verticale $v(t)$ o $i(t)$ con 8 livelli discreti codificati su 3 bit da `000` a `111` (linee orizzontali), asse orizzontale $t$. I campioni (steli con pallino) vengono arrotondati al livello discreto più vicino.

**Procedura da segnale analogico a digitale:**
1. **Campionamento** $\rightarrow$ Discretizzazione nel tempo
2. **Quantizzazione** $\rightarrow$ Discretizzazione nel range dei valori che può assumere

Il segnale digitale è un segnale che viene creato da un segnale analogico che viene prima discretizzato nel tempo, e successivamente viene quantizzato, e codificato i valori che può assumere; il che fa di esso un segnale che è tempo discreto e quantizzato.

*Nota:* Oltre ai segnali analogici e ai segnali digitali, esiste ad esempio un ramo intermedio in cui i segnali vengono campionati ma mai quantizzati, con opportuni condensatori.

---

## Conversione digitale/analogico (D/A) [Digital-to-Analog]

Un convertitore digitale analogico è un dispositivo che deve convertire $N$ bit (il segnale digitale) in valori analogici (segnale analogico).
Il bit è un puro numero, che pesa l'informazione in maniera posizionale (a seconda della posizione dell'uno avremo $2^0, 2^1, 2^2\dots$), mentre il segnale è dimensionale: viene riferito ad una corrente o ad una tensione; per cui una volta avvenuta la conversione deve essere moltiplicato il numero ottenuto per una opportuno valore di scala, chiamato **fondo scala**.

L'operazione che viene effettuata dai convertitori D/A è la seguente:

$$V_O = \left(b_1 2^{-1} + b_2 2^{-2} + \dots + b_n 2^{-n}\right) V_{FS} \quad \text{for } b_i \in \{0, 1\}$$

dove $V_{FS}$ è la *full-scale voltage* (tutto scalato di $2^n$ per far sì che il numero sia minore di $V_{FS}$).

L'informazione viene ottenuta come somma tra prodotti, ogni prodotto viene calcolato tra il valore del bit (che può essere 0 o 1) e la potenza di 2 che identifica la sua posizione avente esponente negativo; tale sommatoria viene poi moltiplicata per il valore di fondo scala $V_{FS}$.

Se un circuito digitale sfruttasse una tensione pari a $5\text{ V}$, che mediante opportuna digitalizzazione viene interpretata con i valori binari 0 ed 1 a seconda del valore assunto rispetto alla soglia fissata, il valore di fondo scala consente nella conversione digitale/analogica di non ottenere valori che sforino il range di tensioni assumibili, dove il valore di fondo scala $V_{FS}$ è il massimo valore assumibile all'interno del range, per cui in questo caso avremo che $V_{FS} = 5\text{ V}$.

Il più piccolo cambiamento di tensione è identificato dal bit meno significativo $b_n$ (LSB: *Less Significant Bit*) che si presenta quando quest'ultimo cambia da 0 ad 1. Per cui, supponendo che $b_n = 1$ possiamo ottenere il **valore minimo di tensione** $V_{LSB}$ (Less Significant Bit) che prende il nome di **risoluzione del convertitore**:

$$V_{LSB} = b_n 2^{-n} V_{FS} \implies V_{LSB} = 2^{-n} V_{FS}$$

Il valore di fondo scala non può essere mai raggiunto, ci si trova sempre un valore sotto ad esso pari al valore di LSB.
Dualmente, è possibile ricavare anche il **valore massimo di tensione** $V_{MSB}$ (*Most Significant Bit*):

$$V_{MSB} = 2^{-1} V_{FS} = \frac{V_{FS}}{2}$$

Quindi il convertitore D/A ha in ingresso un numero di bit che identificano il segnale digitale ed in uscita il segnale analogico $V_O$ (tensione d'uscita).

- **Schema a blocchi (DAC)**: Un blocco a forma di pentagono/freccia verso destra etichettato `Digital-to-analog converter (DAC)`. A sinistra entra un bus a $n$ bit etichettato `n-bit binary input data (b_1, b_2, ..., b_n)`. In basso ha il riferimento a massa (GND). A destra esce la tensione analogica $v_O$ tra il morsetto `+` (uscita del blocco) e il morsetto `-` (riferito a massa).

---

## Conversione analogico/digitale (A/D) [Analog-to-Digital]

Un segnale tempo continuo può essere convertito da analogico a digitale se è sempre possibile campionarlo e quantizzarlo.
Il campionamento avviene alla frequenza di Nyquist (maggiore o uguale al doppio della banda); una volta campionato, il segnale viene quantizzato: viene suddiviso il range dei valori che esso può assumere e ad ogni intervallo ottenuto si associa una codifica opportuna, ottenendo così i valori digitali.

- **Schema a blocchi (ADC)**: Un blocco a forma di pentagono/freccia verso destra etichettato `Analog-to-digital converter (ADC)`. A sinistra entra la tensione analogica $v_X$ tra il morsetto `+` e il morsetto `-` (riferito a massa). In basso ha il riferimento a massa. A destra esce un bus a $n$ bit etichettato `n-bit binary output data (b_1, b_2, ..., b_n)`.

Quando si quantizza un segnale questo sarà soggetto ad un **errore di quantizzazione** inevitabile, dovuto alla discretizzazione del segnale continuo (poiché si stanno discretizzando i valori che esso può assumere). L'errore è dato dalla seguente formula:

$$v_\varepsilon = \left[v_X - \left(b_1 2^{-1} + b_2 2^{-2} + \dots + b_n 2^{-n}\right) V_{FS}\right]$$

dove $v_X$ è il segnale originale. Al segnale analogico $v_X$ viene sottratta una sommatoria di prodotti; tale prodotti sono dati dai bit moltiplicati per 2 elevato alla posizione di ogni bit con segno negativo.

Se, ad esempio, si ha il seguente segnale analogico e lo si converte in digitale, quando avviene la quantizzazione di quest'ultimo, il valore $v_X$ verrà associato al valore codificato `011`, che otteniamo mediante opportuna formula. Tuttavia, com'è evidente, il valore originale si discosta da quello quantizzato di una quantità pari a $v_\varepsilon$, tale quantità è l'errore di quantizzazione. Quando verrà riconvertito in analogico il segnale, il campione in questione assumerà un valore differente, quello che si discosta della quantità pari a $v_\varepsilon$. Possiamo vedere $v_\varepsilon$ come la distanza tra i vari codici utilizzati per la quantizzazione.

- **Grafico (errore di quantizzazione su curva continua)**: asse verticale con livelli discreti `000`–`111`, asse orizzontale tempo. Una curva continua crescente (rossa) passa in un istante al valore $v_X$ compreso tra `011` e `100`; il valore quantizzato viene arrotondato a `011`, evidenziando lo scarto verticale $v_\varepsilon$.

Il valore dell'errore di quantizzazione è **sempre minore del valore di fondo scala**, poiché quest'ultimo viene moltiplicato per una serie di $2^{-k}$ (con $k$ valore che va da $0$ a $n$), che equivale praticamente a dividere per $2^k$, quindi ne consegue che l'errore di quantizzazione non sarà mai maggiore o uguale al valore di fondo scala:

$$V_\varepsilon < V_{FS} \cdot 2^{-n} \implies V_\varepsilon < \frac{V_{FS}}{2^n}$$

Nel grafico possiamo notare un esempio della rappresentazione dei valori quantizzati, che prevede nell'asse $x$ i valori che vanno da $0$ a $V_{FS}$ (Valore di fondo scala) a cui vengono associati i valori nell'asse $y$ i valori codificati, ottenuti dalla legge:

$$v_\varepsilon = \left[v_X - \left(b_1 2^{-1} + b_2 2^{-2} + \dots + b_n 2^{-n}\right) V_{FS}\right]$$

Nell'esempio si passa da un livello all'altro una volta trascorso un passo pari a $\frac{V_{FS}}{2^n}$ (nel testo indicato come $\frac{V_{FS}}{2}$ per il caso specifico / gradino).

- **Grafico (caratteristica di trasferimento ADC a 3 bit)**:
  - **Grafico superiore**: asse $x$ `Input voltage` da $0$ a $V_{FS}$ (tacche a $\frac{V_{FS}}{4}, \frac{V_{FS}}{2}, \frac{3V_{FS}}{4}, V_{FS}$); asse $y$ `Binary output code (b1 b2 b3)` da `000` a `111`. La curva è una funzione a gradini (staircase) con ampiezza di ciascun gradino pari a $1\text{ LSB}$.
  - **Grafico inferiore**: asse $x$ `Input voltage` (allineato al precedente da $0$ a $V_{FS}$); asse $y$ `Quantization error (LSB)` da $-1.5$ a $1.5$. La curva è un'onda a dente di sega centrata sullo zero che oscilla tra $-0.5\text{ LSB}$ e $+0.5\text{ LSB}$ (ampiezza picco-picco $1\text{ LSB}$).

Con questa tecnica l'errore di quantizzazione è sempre minore di $\text{LSB}$ ma può assumere un valore sia negativo che positivo: i valori vanno da $-\text{LSB}/2$ a $\text{LSB}/2$.

---

### Esempio (DAC a 10 bit)

*Un convertitore D/A a 10 bit ha un valore di fondo scala $V_{FS} = 5.12\text{ V}$.*
1. *Qual è la tensione in output per un ingresso binario: `[11 0001 0001]`?*
2. *Qual è la tensione minima del cambiamento di tensione (la risoluzione del convertitore)?*
3. *Qual è la dimensione del MSB (Most Significant Bit)?*

**Soluzione:**
1. Per trovare il valore della tensione in output dovremo applicare la formula per la conversione digitale/analogico:
   $$V_O = \left(b_1 2^{-1} + b_2 2^{-2} + b_3 2^{-3} + b_4 2^{-4} + b_5 2^{-5} + b_6 2^{-6} + b_7 2^{-7} + b_8 2^{-8} + b_9 2^{-9} + b_{10} 2^{-10}\right) V_{FS}$$
   I bit $[b_1 \dots b_{10}]$ sono quelli posti in ingresso al sistema, per cui per `[11 0001 0001]` avremo:
   $$V_O = \left[(1 \cdot 2^{-1}) + (1 \cdot 2^{-2}) + (0 \cdot 2^{-3}) + (0 \cdot 2^{-4}) + (0 \cdot 2^{-5}) + (1 \cdot 2^{-6}) + (0 \cdot 2^{-7}) + (0 \cdot 2^{-8}) + (0 \cdot 2^{-9}) + (1 \cdot 2^{-10})\right] (5.12)$$
   $$V_O = \left[(1 \cdot 2^{-1}) + (1 \cdot 2^{-2}) + (1 \cdot 2^{-6}) + (1 \cdot 2^{-10})\right](5.12) = 3.925\text{ V} \implies \boxed{V_O = 3.925\text{ V}}$$

2. Per calcolare la risoluzione del convertitore $\text{LSB}$ dobbiamo moltiplicare la tensione di fondo scala per $2^{-n}$:
   $$V_{LSB} = 2^{-n} V_{FS} = 2^{-10} \cdot 5.12 = \frac{1}{1024} \cdot 5.12 = 0.005\text{ V} \implies \boxed{V_{LSB} = 5\text{ mV}}$$

3. Per calcolare il valore più significativo $\text{MSB}$ dovremo moltiplicare il valore di fondo scala per $2^{-1}$:
   $$V_{MSB} = 2^{-1} V_{FS} = \frac{1}{2} \cdot 5.12 = 2.56\text{ V} \implies \boxed{V_{MSB} = 2.56\text{ V}}$$

### Esempio (ADC a 8 bit)

*Un convertitore A/D a 8 bit ha un valore di fondo scala $V_{FS} = 5\text{ V}$.*
1. *Qual è il valore digitale in output per una tensione (ingresso analogico) pari a $1.2\text{ V}$?*
2. *Qual è la tensione corrispondente ad $1\text{ LSB}$?*

**Soluzione:**
1. Per convertire il valore analogico di tensione nel corrispettivo digitale dovremo effettuare una conversione analogico/digitale per numeri con la virgola e otterremo che: $\boxed{V = 0011\ 1101}$
2. Per ottenere la tensione corrispondente ad $1\text{ LSB}$ (la risoluzione del convertitore) effettueremo la divisione tra il valore di fondo scala e la massima potenza del 2 prevista dal convertitore ad 8 bit *(nota: negli appunti è riportato $5.12$ nel calcolo numerico)*:
   $$V_{LSB} = 2^{-n} V_{FS} = 2^{-8} \cdot 5.12 = \frac{1}{256} \cdot 5.12 = 0.0195\text{ V} \implies \boxed{V_{LSB} = 19.5\text{ mV}}$$

---

## Notazione

Seppur in molti circuiti si ragiona sia in termini di corrente continua (DC voltage, *Direct Current*) sia in termini di valori a tempo varianti di tensione e corrente:

Esistono dei circuiti che vengono alimentati da corrente continua, ovvero da dei segnali detti **segnali di polarizzazione** poiché quest'ultimi permettono ad un circuito non lineare di mantenere uno stato, ovvero di mantenersi in una certa regione di funzionamento specifica.
Al segnale di polarizzazione viene sovrapposto un **piccolo segnale** che serve per definire un certo spazio sul quale lavorare all'interno della regione di funzionamento.

Per cui il segnale che alimenta questo circuito può essere visto come la somma (= la sovrapposizione) di due segnali: il segnale costante di polarizzazione per il mantenimento dello stato ed il piccolo segnale variabile; per distinguere queste tipologie di segnale definiremo:

| Descrizione | Notazione |
| :--- | :--- |
| **Il segnale totale**, somma della componente di polarizzazione e della componente variabile, con una **lettera minuscola ed un pedice maiuscolo**, questi segnali sono dati dalla somma tra una componente continua (il segnale di polarizzazione) ed una variabile nel tempo (il segnale variabile), quindi sono espressi in funzione del tempo: $v_T(t)$ | $v_T(t) = V_{DC} + v_{\text{sig}}(t)$ <br> $i_T(t) = I_{DC} + i_{\text{sig}}(t)$ |
| **La componente costante in corrente continua**, detta anche **componente di polarizzazione**, con una **lettera maiuscola e pedice maiuscolo** (`DC`): $V_{DC}$ | $V_{DC}$, $I_{DC}$ |
| **La componente variabile** con **lettera minuscola e pedice minuscolo**, viene espressa in funzione del tempo poiché varia nel tempo: $v_{\text{sig}}(t)$ | $v_{\text{sig}}(t)$, $i_{\text{sig}}(t)$ |

La notazione non è così rigida invece sulle resistenze, le conduttanze e sui vari dispositivi, a differenza dei segnali infatti questi possono essere espressi sia con le lettere maiuscole che con quelle minuscole:

$$G_x = \frac{1}{R_x}$$

È bene rispettare queste notazioni perché lavoreremo con circuiti non lineari, sul quale dovremo applicare apposite trasformazioni o metodi utili per trattarli come circuiti lineari.

---

## Generatori pilotati

Vengono utilizzati quattro generatori controllati (o pilotati): possono essere generatori di tensione o di corrente che possono essere controllati in tensione oppure in corrente.

| Tipo di generatore | Sigla | Descrizione | Schema circuitale |
| :--- | :--- | :--- | :--- |
| **Generatore di corrente controllato in tensione** | **VCCS** (*Voltage-Controlled Current Source*) | Sarà uno dei più utilizzati, prevede il controllo in tensione, nel grafico $v_1$; è uno dei più utilizzati poiché è il modello ideale che emula il comportamento di un transistor. | Porta di ingresso (sinistra): terminali aperti con tensione $v_1$ (`+` sopra, `-` sotto). Porta di uscita (destra): generatore di corrente a rombo con freccia verso il basso di valore $g_m v_1$. |
| **Generatore di tensione controllato in tensione** | **VCVS** (*Voltage-Controlled Voltage Source*) | È il generatore più semplice, è un generatore di tensione che viene controllato in tensione. | Porta di ingresso (sinistra): terminali aperti con tensione $v_1$ (`+` sopra, `-` sotto). Porta di uscita (destra): generatore di tensione a rombo (`+` sopra, `-` sotto) di valore $A v_1$. |
| **Generatore di corrente controllato in corrente** | **CCCS** (*Current-Controlled Current Source*) | Insieme al generatore di tensione controllato in corrente è meno utilizzato. | Porta di ingresso (sinistra): cortocircuito percorso da corrente $i_1$ verso il basso. Porta di uscita (destra): generatore di corrente a rombo con freccia verso il basso di valore $\beta i_1$. |
| **Generatore di tensione controllato in corrente** | **CCVS** (*Current-Controlled Voltage Source*) | Insieme al generatore di corrente controllato in corrente è meno utilizzato. | Porta di ingresso (sinistra): cortocircuito percorso da corrente $i_1$ verso il basso. Porta di uscita (destra): generatore di tensione a rombo (`+` sopra, `-` sotto) di valore $K i_1$. |

*NB: siamo perlopiù interessati a generatori di tensione.*

---

## Ordini di grandezza e risultati "credibili"

Normalmente quando operiamo dobbiamo prestare attenzione ai risultati che ricaviamo: essi dovranno essere ragionevoli affinché possano risultare (almeno) credibili; per questo motivo è bene spendere alcune parole sui range sul quale spaziano le grandezze con il quale opereremo:

- Non troveremo mai una capacità pari a $1\text{ F}$ (1 Farad), normalmente **le capacità si aggirano nell'ordine dei picoFarad ($\text{pF}$) o dei microFarad ($\mu\text{F}$)**.
- **La tensione dei generatori di tensione si trovano nel range $10\text{–}20\text{ V}$**, esistono anche generatori con tensioni minori ma non verranno adoperati in questo contesto.
- **Le resistenze** si trovano in range svariati: si trovano nel **range che va da $10\ \Omega$ ad alcuni gigaOhm ($\text{G}\Omega$)**.
- A parte alcune eccezioni (come i circuiti a pompe di carico, che non tratteremo), **le tensioni continue non possono superare le tensioni di alimentazione**: se si sta alimentando un circuito con $10\text{ V}$ non si potranno avere delle tensioni che scendono al di sotto di $0\text{ V}$ e al di sopra di $10\text{ V}$.
- **L'ampiezza picco-picco di un segnale variabile** (un segnale a corrente alternata, quindi avente forma sinusoidale) **non può superare la differenza tra il valore massimo e quello minimo con cui viene alimentato il circuito**: se si sta alimentando un circuito con $10\text{ V}$ il segnale a corrente alternata dovrà variare tra $0$ e $10\text{ V}$ non altrove.
- **Le correnti che tratteremo nei circuiti saranno nel range dei microAmpere ($\mu\text{A}$) fino a centinaia di milliAmpere ($100\text{ mA}$)**.

---

## Concetti fondamentali sulla teoria dei circuiti

La teoria dei circuiti ci fornisce degli elementi fondamentali al fine della risoluzione dei problemi di elettrotecnica.

Quando si tratta un circuito è sempre bene segnalare quali siano i versi di percorrenza di tensione e corrente, siano quelli effettivi o meno. **I versi della tensione sono rappresentati da un `+` e un `-` e si assume che essa vada da `-` a `+` (oppure da `+` a `-` a seconda della convenzione adottata, in figura la freccia della tensione punta verso il `+`), quelli della corrente sono indicati da una freccia.**

- Parleremo di **corrente e tensione accordate** (convenzione degli utilizzatori) quando i loro versi di percorrenza sono opposti tra loro (e, di fatto, fisicamente è così: la tensione si sposta da `-` a `+` mentre la corrente fa il percorso inverso, entrando dal morsetto `+`); quando ciò accade vale la legge di Ohm così come la si conosce:
  $$v = R \cdot i$$
  - **Circuito (convenzione accordata)**: Resistore $R$ tra due nodi. La corrente $i$ entra da sinistra verso destra; la tensione $v$ ha il polo `+` a sinistra e `-` a destra (freccia da `-` a `+` verso sinistra).

- Parleremo invece di **corrente e tensione non accordate** se entrambe condividono lo stesso verso (quindi se la tensione va da `-` a `+` e la corrente percorre il circuito nell'esatto verso della tensione); in questo caso non può essere applicata direttamente la legge di Ohm: deve essere prima immesso un segno `-` per indicare che, ad esempio, la corrente sta proseguendo nel verso opposto a quello convenzionale (quello fisico):
  $$v = -(R \cdot i)$$
  - **Circuito (convenzione non accordata)**: Resistore $R$ tra due nodi. La corrente $i$ entra da sinistra verso destra; la tensione $v$ ha il polo `+` a destra e `-` a sinistra (o freccia della corrente e della tensione nello stesso verso).

Il trucco sta nel leggere la legge come $\Delta V = R \Delta i$, leggendo così si dovrà necessariamente inserire gli opportuni segni per indicare la differenza a seconda del punto di ingresso e di uscita della corrente.

---

### Il partitore di tensione (R in serie)

Il partitore di tensione serve per capire come di ripartisce la tensione all'interno di un circuito, nello specifico esso può essere applicato **quando la corrente è condivisa tra due resistori** (NB: se condividono la stessa corrente sono in serie).

- **Circuito (partitore di tensione)**: Maglia chiusa con generatore indipendente di tensione $v_S$ (`+` sopra, `-` sotto), resistore $R_1$ in serie sul ramo superiore con tensione $v_1$ (`+` a sinistra, `-` a destra), e resistore $R_2$ sul ramo verticale destro con tensione $v_2$ (`+` sopra, `-` sotto). La corrente di maglia $i_S$ scorre in senso orario.

Supponiamo che la corrente condivisa sia $i_S$ e che quest'ultima è accordata con le tensioni nei resistori; in questo modo potremo esplicitare quest'ultime con la I legge di Ohm:

$$v_1 = i_S \cdot R_1 \qquad v_2 = i_S \cdot R_2$$

Ci poggiamo sulla **Legge di Kirchhoff delle tensioni (LKT)**: *"La somma algebrica delle tensioni agenti in un cammino chiuso (una maglia) è uguale a zero"* per ricavare la tensione totale del circuito $v_S$:

$$v_1 + v_2 - v_S = 0 \implies v_S = v_1 + v_2 = (i_S \cdot R_1) + (i_S \cdot R_2) \implies v_S = i_S \cdot (R_1 + R_2)$$

In questo modo possiamo ricavare la corrente in comune ai due resistori come:

$$i_S = \frac{v_S}{R_1 + R_2}$$

Sostituendo la corrente così com'è stata trovata si ricavano le **equazioni del partitore di tensione**:

$$v_1 = \frac{R_1}{R_1 + R_2} v_S \qquad v_2 = \frac{R_2}{R_1 + R_2} v_S$$

La tensione che si pone ai capi di una delle due resistenze è pari al prodotto tra la tensione totale nel circuito (o nella maglia) $v_S$ ed il rapporto tra la resistenza in questione e la somma delle due resistenze.

---

### Il partitore di corrente (R in parallelo)

Analogamente, è possibile ricavare il partitore di corrente, che serve per capire come si ripartisce la corrente all'interno di un circuito; nello specifico esso può essere applicato **quando la tensione è condivisa tra due resistori** (NB: se condividono la stessa tensione allora i resistori sono in parallelo).

- **Circuito (partitore di corrente)**: Tre rami in parallelo tra il nodo superiore (`+`) e il nodo inferiore (`-`) con tensione condivisa $v_S$. Il primo ramo a sinistra contiene il generatore di corrente $i_S$ (freccia verso l'alto); il secondo ramo contiene $R_1$ percorso da $i_1$ verso il basso; il terzo ramo contiene $R_2$ percorso da $i_2$ verso il basso.

Supponiamo che la tensione condivisa sia $v_S$ e che quest'ultima è accordata con le correnti nei resistori; in questo modo potremo esplicitare quest'ultime con la formula inversa della I legge di Ohm:

$$i_1 = \frac{v_S}{R_1} \qquad i_2 = \frac{v_S}{R_2}$$

Ci poggiamo sulla **Legge di Kirchhoff delle correnti (LKC)**: *"La somma algebrica delle correnti agenti in un nodo è uguale a zero"* per ricavare la corrente $i_S$ (totale del circuito); prendendo il nodo superiore avremo $i_S$ entrante e $i_1, i_2$ uscenti, per cui:

$$-i_1 - i_2 + i_S = 0 \implies i_S = i_1 + i_2$$

Sostituendo i valori di $i_1$ e $i_2$ si può ricavare la tensione:

$$i_S = i_1 + i_2 = \frac{v_S}{R_1} + \frac{v_S}{R_2} = \left(\frac{1}{R_1} + \frac{1}{R_2}\right) v_S = \left(\frac{R_1 + R_2}{R_1 R_2}\right) v_S \implies v_S = \frac{R_1 R_2}{R_1 + R_2} i_S = (R_1 \parallel R_2) i_S$$

Sostituendo la tensione così com'è stata trovata si ricavano le **equazioni del partitore di corrente**:

$$i_1 = \frac{R_2}{R_1 + R_2} i_S \qquad i_2 = \frac{R_1}{R_1 + R_2} i_S$$

*(Nota: nel testo originale la frase conclusiva recita "La corrente che attraversa una delle due resistenze è pari al prodotto tra la corrente totale nel circuito...").*

---

### Il Teorema di Thévenin

Il teorema di Thévenin afferma che è sempre possibile ricondurre una rete sotto opportune ipotesi (lineare, tempo invariante, ...) ad un circuito equivalente detto **rete di Thévenin**, che prevede un generatore ed una resistenza equivalente collegati **in serie** (generatore di tensione).

- **Circuito equivalente di Thévenin**: Generatore indipendente di tensione $V_{th}$ (`+` sopra, `-` sotto) in serie con una resistenza $R_{th}$ tra i due morsetti di uscita.
  - $V_{th} = \text{tensione a vuoto (senza carico = infinito = c.a.)}$
  - $R_{th} = \text{resistenza equivalente alla porta (del carico) quando si spengono i generatori indipendenti}$

Quindi è sempre possibile "semplificare" una rete complessa formata da diversi generatori indipendenti o dipendenti e da elementi lineari riconducendo quest'ultima ad una rete più semplice, la rete di Thévenin formata da un generatore equivalente, detto anche **generatore di Thévenin $V_{TH}$** ed una resistenza equivalente, detta anche **resistenza di Thévenin $R_{TH}$**.

Supponiamo di avere due circuiti collegati (`CIRCUITO 1` e `CARICO 2` collegati da due fili): uno formato da una serie di resistenze e generatori ed uno puramente passivo formato da solo resistori; per "isolare" gli effetti dei due circuiti dovremo ricondurre questi due a due circuiti di Thévenin.

1. **Semplificazione del circuito passivo (rete 2):** Essendo formato da soli resistori (o da qualsiasi elemento passivo che può essere visto come un'impedenza $Z$, senza alcun generatore o comunque con dei generatori dipendenti che non possono essere attivi da soli), ci basterà semplicemente inserire un **generatore di prova** (sia esso di corrente o di tensione) e ricavare i valori di $I_T$ (corrente di test) e $V_T$ (tensione di test); dal loro rapporto si ricava la resistenza $R_{EQ2} = \frac{V_T}{I_T}$.

2. **Semplificazione del primo circuito (rete 1):** Dovremo applicare il teorema di Thévenin poiché il circuito in questione non è passivo (vi sono dei generatori indipendenti al suo interno):
   - Per ricavare la **tensione di Thévenin $V_{TH}$** si deve scollegare il carico dal circuito (la rete 2) e si deve valutare quanto vale la tensione ai capi dei morsetti "liberi" (a vuoto). La tensione che si sta cercando sarà espressa in funzione della rete in questione (la prima) e del generatore al suo interno.
   - Per ricavare la **resistenza equivalente di Thévenin $R_{TH}$** si deve considerare il circuito in questione annullando i generatori, spegnendoli:
     - **il generatore di tensione si spegne con un cortocircuito** ($V = 0$)
     - **il generatore di corrente si spegne con un circuito aperto** ($i = 0$)
     Così facendo il circuito è diventato passivo (non ci sono generatori indipendenti attivi), quindi si calcola il valore della resistenza inserendo un generatore di prova, sia esso di tensione o di corrente, e si calcola $R_{TH} = \frac{V_T}{I_T}$ come rapporto tra la tensione di prova e la corrente di prova.

Il metodo di Thévenin è un mezzo molto potente poiché **rende il circuito indipendente dal carico**, trasformandolo in un circuito equivalente più semplice.
Avendo applicato il teorema di Thévenin si è trasformato il circuito iniziale in una rete equivalente, formata da una rete di Thévenin (composta da $R_{TH}$ e $V_{TH}$) ed una resistenza equivalente $R_{EQ2}$, che insieme formano un partitore di tensione.

---

### Il Teorema di Norton

Il teorema di Norton è il duale del teorema di Thévenin: afferma che è sempre possibile ricondurre una rete sotto opportune ipotesi (lineare, tempo invariante, ...) ad un circuito equivalente detto **rete di Norton**, un generatore ed una resistenza equivalente collegati **in parallelo**.

- **Circuito equivalente di Norton**: Generatore indipendente di corrente $i_n$ (freccia verso l'alto) in parallelo con una resistenza $R_n$, collegati ai due morsetti di uscita.

Supponiamo di avere nuovamente i due circuiti collegati: uno formato da una serie di resistenze e generatori ed uno puramente passivo. Quest'ultimo è riducibile ad una resistenza equivalente, per cui ci occuperemo di trattare il circuito 1, riducendolo ad un circuito equivalente di Norton, per farlo dovremo calcolare i valori $i_{NO}$ ed $R_{NO}$:

1. **Per calcolare la corrente del generatore di Norton $i_{NO}$** si scollega il circuito dal carico e si inserisce tra i due morsetti un **cortocircuito**, dopo di che viene letta la corrente in quest'ultimo ramo ($I_{NO}$).
2. **Per calcolare la resistenza equivalente di Norton $R_{NO}$** si procede esattamente come nel metodo di Thévenin (infatti le due resistenze sono praticamente equivalenti, $R_N = R_{TH}$): si deve "passivizzare" il circuito spegnendo i generatori indipendenti (generatore di tensione $\rightarrow$ cortocircuito; generatore di corrente $\rightarrow$ circuito aperto). Una volta passivizzata la rete, si inserisce un generatore di prova ($V_T, I_T$) e si calcola $R_N = \frac{V_T}{I_T}$.

*Regola pratica:*
- Se l'uscita ha una **$R$ bassa** rispetto al carico conviene l'equivalente di **Thévenin**.
- Se l'uscita ha una **$R$ alta** rispetto al carico conviene l'equivalente di **Norton**.

---

### Il massimo trasferimento di potenza in un modello Thévenin/Norton

Quando si approssima un circuito ad un modello Thévenin o ad un modello Norton, si intende successivamente lavorare con quest'ultimo.
Uno dei calcoli che potrebbe interessare uno di questi due modelli è legato alla **potenza massima trasferibile** dal sistema approssimato, ovvero quale sia la potenza massima che possa essere trasferita in uscita dalla rete approssimata dal modello di Thévenin (o di Norton).

Per rispondere a questa domanda esiste il **teorema del massimo trasferimento di potenza** che eviteremo di dimostrare, di cui daremo solo l'enunciato:

> *"Avendo un circuito approssimato da un modello di Thévenin (o equivalentemente da un modello di Norton), possiamo affermare che si ha il massimo trasferimento di potenza quando il carico a cui è collegato tale modello ha un'impedenza pari alla resistenza di Thévenin."*

Quindi supponendo di avere un circuito approssimato di Thévenin cui resistenza interna sia pari a $R_{th} = 32\ \Omega$, affinché questo circuito possa erogare la potenza massima possibile deve accadere che la resistenza del carico a cui viene collegato sia pari a $32\ \Omega$.

- **Circuito (massimo trasferimento di potenza)**: Generatore di tensione alternata $v_{th} = 2\text{ V}$ in serie con $R_{th} = 32\ \Omega$, collegato ai morsetti di uscita ad un blocco `CARICO` contenente un resistore da $32\ \Omega$.

---

### Esempio – Modello Thévenin

*Si supponga di voler ottenere il modello di Thévenin del seguente circuito (che, come vedremo più avanti, corrisponde al modello di un transistor in una particolare configurazione). Questo circuito contiene un generatore di tensione $v_S$, un partitore di tensione con due resistenze ed un generatore pilotato (che è pilotato in corrente da $i_1$ amplificata da $\beta$).*

- **Circuito di partenza**:
  - Nodo di riferimento inferiore (massa comune).
  - Ramo di sinistra: generatore indipendente di tensione $v_S$ (`+` sopra, `-` sotto) tra massa e nodo A.
  - Ramo superiore sinistro: resistore $R_1 = 20\text{ k}\Omega$ tra nodo A e nodo B, percorso da corrente $i_1$ da sinistra verso destra.
  - Ramo centrale (parallelo al nodo B): generatore dipendente di corrente $\beta i_1$ (con $\beta = 50$, freccia verso l'alto, dalla massa al nodo B).
  - Ramo destro (parallelo al nodo B): resistore $R_S = 1\text{ k}\Omega$ tra nodo B e massa.
  - Morsetti di uscita a destra in parallelo a $R_S$: `+` al nodo B, `-` a massa, tensione $v_o$.

Riducendo il seguente circuito ad un circuito equivalente di Thévenin si semplifica il lavoro: anziché lavorare con un circuito più o meno complesso si lavora con un partitore di tensione; questo rende più facile il lavoro quando si deve studiare il comportamento di questo circuito associato ad un carico esterno.

Per ottenere il circuito equivalente di Thévenin ci occorre ottenere la tensione del generatore di Thévenin $V_{TH}$ e la resistenza equivalente di Thévenin $R_{TH}$:

1. **Tensione di Thévenin $V_{TH}$:**
   Si dovrà lasciare il circuito "sconnesso" da eventuali carichi e calcolare la tensione ai capi dei morsetti (infatti $V_{TH}$ corrisponde a $v_o$ a vuoto).
   Applicando la legge di Kirchhoff al nodo B: avremo le correnti $i_1$ e $\beta i_1$ entranti e la corrente $i_R$ che attraversa il resistore $R_S$ uscente dal nodo.
   La tensione ai capi di $R_S$ è $V_{TH}$ poiché è in parallelo con i morsetti, per cui $i_R = \frac{V_{TH}}{R_S}$. Quindi applicando la LKC al nodo otteniamo:
   $$i_1 + \beta i_1 = \frac{v_{th}}{R_S}$$
   Vogliamo ottenere $V_{TH}$ in funzione di $v_S$. Sul ramo di $R_1$, ai capi della resistenza vi è $v_S$ a sinistra e $v_{th}$ a destra:
   $$i_1 = \frac{v_s - v_{th}}{R_1}$$
   Raccogliamo $i_1$ nell'equazione di Kirchhoff e sostituiamo:
   $$i_1 + \beta i_1 = \frac{v_{th}}{R_S} \implies (\beta + 1)\frac{v_s - v_{th}}{R_1} = \frac{v_{th}}{R_S}$$
   Risolvendo per $v_{th}$ in funzione di $v_s$:
   $$\frac{\beta + 1}{R_1} v_s = \left(\frac{\beta + 1}{R_1} + \frac{1}{R_S}\right) v_{th} \implies v_{th} = \frac{(\beta + 1) R_S}{(\beta + 1) R_S + R_1} v_s$$
   *Osservazione (F.D.T. unitaria):* Da questa equazione possiamo capire come si comporta il circuito: esso riporta in uscita la tensione che si trova in ingresso con una lieve attenuazione, poiché il rapporto $\frac{(\beta + 1)R_S}{(\beta + 1)R_S + R_1} \approx 1$ (dato che $\beta = 50$, $(\beta + 1)R_S$ è piuttosto alto e $R_1$ è trascurabile rispetto ad esso). Diremo che per valori tipici l'uscita insegue la tensione in ingresso.

2. **Resistenza equivalente di Thévenin $R_{TH}$:**
   Andremo a spegnere il generatore indipendente in ingresso al circuito ($v_s$ sostituito da un cortocircuito, fatta eccezione del generatore pilotato $\beta i_1$), passivizzando la rete, dopo di che si inserisce un generatore di prova $v_x$ ai morsetti di uscita (che eroga una corrente $i_x$ entrante nel nodo B). Si ricava la resistenza equivalente come:
   $$R_{TH} = \frac{v_x}{i_x}$$
   Si noti che la tensione $v_x$ è la stessa che si trova ai capi dei rami del generatore pilotato, del resistore $R_S$ e del resistore $R_1$ poiché sono tutti in parallelo.
   Applicando la LKC al nodo B: in ingresso avremo $i_1 + \beta i_1$ e $i_x$, in uscita $i_R$:
   $$(i_1 + \beta i_1) + i_x = i_R$$
   Sul ramo di $R_1$, la tensione ai suoi capi è $-v_x$ (poiché il morsetto `+` di $v_x$ è collegato al lato destro di $R_1$, mentre il lato sinistro è a massa):
   $$i_1 = -\frac{v_x}{R_1}$$
   Sostituendo (e ricordando che $i_R = \frac{v_x}{R_S}$):
   $$-\frac{v_x}{R_1} - \beta \frac{v_x}{R_1} + i_x = \frac{v_x}{R_S} \implies i_x = \left(\frac{\beta + 1}{R_1} + \frac{1}{R_S}\right) v_x$$
   Il coefficiente tra parentesi è la conduttanza equivalente $\frac{1}{R_{TH}}$, quindi:
   $$R_{th} = R_S \parallel \frac{R_1}{\beta + 1}$$
   Per l'operatore parallelo viene considerato perlopiù la resistenza minore; siccome $R_1$ è scalata per un guadagno piuttosto elevato ($\beta = 50$), avremo che $R_{TH} \approx \frac{R_1}{\beta+1}$ (nel testo è scritto $R_{TH} \approx R_1$ come refuso per $\frac{R_1}{\beta+1}$).

---

### Operatore parallelo

Quando viene effettuato il calcolo di un parallelo tra due resistenze ci si trova sempre davanti ad una forma del tipo $R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$.
Per questo motivo è utile definire l'**operatore parallelo**, che definisce il calcolo del parallelo tra due dispositivi:

$$R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2} \qquad \left(\text{da } \frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2},\ G_{eq} = G_1 + G_2\right)$$

Nell'operatore parallelo prevale la resistenza più piccola, quindi quando si hanno in parallelo delle resistenze di ordine differente, l'operatore parallelo tiene conto solo della resistenza più piccola, poiché **in parallelo il termine dominante è quello più piccolo**.
Dualmente, diremo che **in serie il termine dominante è quello più grande**.

---

### Esempio – Modello Norton

*Si supponga di voler ottenere il modello di Norton dello stesso circuito dell'esempio precedente ($v_S$, $R_1 = 20\text{ k}\Omega$, $\beta i_1$ con $\beta = 50$, $R_S = 1\text{ k}\Omega$).*

A differenza del modello di Thévenin, per ricavare il modello di Norton non basterà "staccare" il carico dal circuito, servirà anche **mettere un cortocircuito tra i morsetti del circuito** in modo da avere un circuito chiuso.
Cortocircuitando i due morsetti si annulla l'effetto della resistenza $R_S$: il cortocircuito ha una resistenza nulla, per cui la corrente preferirà passare per il cortocircuito e non per il resistore $R_S$, questo ci porta a poter rimuovere quest'ultimo.
*(NB: in parallelo "vince" il ramo con resistenza minore, come afferma l'operatore parallelo; lo stesso risultato si otterrebbe con il partitore di corrente).*

1. **Corrente di Norton $i_{no}$:**
   Nel cortocircuito scorre la corrente di Norton $i_{no}$. Applicando la LKC al nodo superiore:
   $$i_{no} = i_1 + \beta i_1$$
   La tensione ai capi di $R_1$ è data dalla differenza tra $v_S$ (a sinistra) e la tensione del cortocircuito (a destra, pari a $0\text{ V}$), quindi:
   $$i_1 = \frac{v_s}{R_1}$$
   Sostituendo otteniamo:
   $$i_{no} = i_1 + \beta i_1 \implies i_{no} = \frac{v_s}{R_1} (1 + \beta)$$

2. **Resistenza equivalente di Norton $R_{no}$:**
   Si calcola analogamente alla resistenza di Thévenin: si annullano i generatori indipendenti ($v_s = 0$) e si inserisce un generatore di prova ($v_x, i_x$):
   $$R_{no} = R_{th} = R_S \parallel \frac{R_1}{\beta + 1}$$

---

## Spettro di frequenza per i segnali elettronici

L'analisi di Fourier mostra che qualsiasi segnale periodico può essere suddiviso in una serie infinita di **componenti sinusoidali**, che formano la **serie di Fourier**; se il segnale non è periodico si può considerare quest'ultimo come parte di un segnale periodico (una troncatura) ed eseguire la medesima operazione. Quando il segnale è non periodico, la serie di Fourier prende il nome di **Trasformata di Fourier** ma il concetto è il medesimo, applicato a contesti differenti.

Ognuna di queste componenti sinusoidali è formata da una distinta:
- ampiezza
- frequenza
- fase

Lo spettro di frequenza presenta due componenti: che possono essere viste come parte reale e parte immaginaria o, più efficientemente, come **modulo e fase**:
- **Il modulo** dà informazione circa il valore della potenza del segnale per una certa frequenza.
- **La fase** dà informazione circa lo sfasamento della componente sinusoidale rispetto alle altre che compongono la serie.

Lo spettro di un segnale aperiodico è continuo e ha un ampio range di frequenze, mentre un segnale periodico ha uno spettro discreto; ciò differenzia la serie di Fourier dalla trasformata di Fourier.

- **Grafici (confronto dominio del tempo vs frequenza)**:
  - *Spettro di banda limitata*: asse $x$ frequenza $f$ (da $0$ a $4.5\text{ MHz}$), asse $y$ `Amplitude`. Curva continua che si annulla a $4.5\text{ MHz}$.
  - *Segnale periodico*: a sinistra `Forma d'onda` $y(t)$ su $t\ [\text{ms}]$ (onda periodica non sinusoidale); a destra `Spettro (discreto)` $Y(f)$ su $f\ [\text{Hz}]$ con righe spettrali discrete alle armoniche $100, 200, 300, 400\text{ Hz}$.
  - *Segnale aperiodico*: a sinistra `Forma d'onda` (pacchetto d'onda oscillante smorzato nel tempo); a destra `Spettro (continuo)` (inviluppo continuo su tutte le frequenze).

L'elettronica lavora su dispositivi che prevedono differenti frequenze, per cui si lavora a frequenze su range differenti. Per dispositivi che devono avere una certa velocità (quindi con una banda piuttosto elevata) avremo bisogno di una certa elettronica, che può essere meno precisa rispetto a dei trasferimenti che devono essere più accurati e non per forza veloci.

---

### Serie di Fourier

I segnali periodici contengono delle componenti spettrali che si trovano solo a determinate frequenze discrete; è possibile ricavare la frequenza fondamentale del segnale periodico: se questo ha un periodo $T$, la frequenza sarà pari all'inverso del periodo: $f = 1/T$.

Supponendo di avere un segnale periodico, è possibile suddividere quest'ultimo in frequenza, vedendolo come sommatoria di più componenti sinusoidali, ognuna ad una determinata frequenza: $f_0, f_1 \dots$
Nello specifico, il segnale lo si può vedere come sommatoria di una componente continua che chiameremo $c_0$ ed una serie di componenti che si trovano a frequenze multiple di quella che chiameremo "frequenza fondamentale" $f_0$.

Possiamo scrivere allora il segnale come segue:

$$v(t) = c_0 + \sum_{n=1}^{\infty} c_n \sin\left(n\omega_0 t + \phi_n\right)$$

Nel tempo e nella frequenza non si può avere la medesima precisione: quando si ricava una componente in frequenza, non è detta che essa ricada esattamente alla frequenza $f$, è possibile che vi sia una certa incertezza che possa far traslare leggermente il segnale nello spettro. L'incertezza diventa tanto più piccola quanto più grande è il periodo del segnale.

Supponiamo di avere un segnale onda quadra relativo ad una tensione, avente un'ampiezza pari a $V_0$ ed un periodo pari a $T = 1/f_0$ (con $f_0$ frequenza fondamentale). Allora questa può essere rappresentata dalla serie di Fourier:

$$v(t) = V_{DC} + \frac{2V_0}{\pi} \left(\sin \omega_0 t + \frac{1}{3} \sin 3\omega_0 t + \frac{1}{5} \sin 5\omega_0 t + \dots\right)$$

con $\omega_0 = 2\pi f_0 = 2\pi/T$.
Come si può osservare, si ha una componente continua $V_{DC}$ (componente continua della tensione, la componente di polarizzazione) ed una sommatoria di termini multipli dispari di un singolo termine ($f_0$).

- **Grafico (onda quadra e spettro)**:
  - *Sopra*: asse $y$ `Amplitude`, asse $x$ $t$ (tacche a $0, T, 2T, 3T$). Onda quadra centrata su $V_{DC}$ con ampiezza picco-picco $V_0$.
  - *Sotto*: asse $y$ `Amplitude`, asse $x$ $f$ (tacche a $0, f_0, 2f_0, 3f_0, 4f_0, 5f_0$). Righe spettrali a $0$ (componente DC), $f_0, 3f_0, 5f_0$ con ampiezze decrescenti ($1, 1/3, 1/5$).

Un aspetto interessante del leggere il corrispondente in frequenza del segnale è legato alla **linearità**: spesso in elettronica si lavora con gli amplificatori, quest'ultimi dovrebbero essere quanto più lineari possibili poiché, se così fossero, quando in ingresso ad essi è posto un certo segnale sinusoidale, tali amplificatori daranno in uscita lo stesso segnale sinusoidale amplificato in ampiezza, alla stessa frequenza.
Utilizzando dei transistor per realizzare un amplificatore, si realizza implicitamente un amplificatore non lineare poiché i transistor sono degli elementi non lineari; esistono delle tecniche per rendere il comportamento di quest'ultimo lineare ma resterà comunque un minimo effetto dato dalla non linearità "naturale" del sistema.

---

### Distorsione armonica e THD

È quindi utile misurare la **bontà della linearità del circuito**; per farlo si può agire in maniera sperimentale: viene posto in ingresso al sistema una sinusoide avente un'elevata ampiezza e si legge il valore in uscita; il segnale in uscita che ci aspettiamo sarà una sinusoide che avrà una certa componente principale.
Tuttavia, inevitabilmente, a causa della non linearità "intrinseca" del sistema, saranno presenti anche delle **componenti spettrali indesiderate**: se si pone in ingresso una sinusoide che ha uno spettro (discreto poiché il segnale è periodico) che coincide con una sola riga in corrispondenza della frequenza fondamentale $f_0$, può capitare che in uscita si ottiene una sinusoide il cui spettro abbia una riga in $f_0$ e altre righe dovute alle distorsioni introdotte. Questi disturbi\* prendono il nome di **distorsione armonica**.

Per misurare l'entità di questi disturbi (e quindi, dualmente, la bontà della linearità) vengono adoperati dei parametri. Analizzando lo sviluppo di Fourier della sinusoide in uscita, otteniamo le componenti della sinusoide in questione, da cui possiamo ricavare le componenti di distorsione armonica: supponendo che $c_1$ sia il coefficiente della componente fondamentale, saremo interessati ai coefficienti delle componenti che vanno da $c_2$ a $c_k$, che saranno quelle "in più" dovute alla distorsione.

Per ottenere il contributo dell'armonica di distorsione si deve dividere la componente in questione per l'armonica fondamentale, così si ottiene il **coefficiente di distorsione armonica ($\text{HD}$)**: tanto più piccolo è quest'ultimo, quanto migliore sarà il dispositivo (tanto più si avvicina ad essere lineare poiché tanto minore sarà l'azione delle armoniche di distorsione). Per la componente di distorsione $k$-esima avremo:

$$\text{HD}_k = \frac{c_k}{c_1}$$

Se fossimo stati interessati al disturbo della seconda armonica di distorsione: $\text{HD}_2 = \frac{c_2}{c_1}$ e così via... Il valore $\text{HD}$ deve essere suficientemente basso a seconda dell'applicazione (per le applicazioni audio deve essere molto basso, ad esempio).

Se si vuole ottenere la totalità del disturbo introdotto, andrebbero sommati tutti i disturbi delle componenti armoniche; tuttavia, non siamo interessati alla somma delle componenti, bensì al **contributo in potenza del segnale** e, dato che la potenza è proporzionale al quadrato del segnale, andremo a sommare i quadrati delle componenti.
($c_1/c_2$ è un rapporto fra tensioni; se si effettua il rapporto tra i quadrati $c_2^2/c_1^2$ allora si rapportano le potenze).

Vengono allora sommati i rapporti tra i quadrati: $\frac{c_2^2}{c_1^2} + \frac{c_3^2}{c_1^2} + \dots = \text{HD}_2^2 + \text{HD}_3^2 + \dots$ e facendo la radice quadrata della somma di ottiene la **distorsione armonica totale (Total Harmonic Distortion): $\text{THD}$**

$$\text{THD} = \sqrt{\sum_{k=2}^{\infty} \text{HD}_k^2}$$

Il $\text{THD}$ può essere misurato in percentuale o in DeciBel $[20 \log_{10}(x)]$.

*\*NB: Parliamo di "disturbo" e non di "rumore" perché con quest'ultimo termine ci si riferisce al rumore bianco, che è un particolare disturbo che non può essere rimosso.*

Ha senso parlare di distorsione armonica solo quando il segnale in questione proviene da un sistema lineare, altrimenti non avrebbe senso. Si noti anche che se il segnale è lineare la frequenza fondamentale è una sola ($f_0$).

#### Esempio (Sistema audio a 16 bit e scala logaritmica)
Supponiamo di avere un sistema audio a 16 bit; supponiamo di avere una componente di fondo scala a frequenza fondamentale $f_0$ che chiameremo $c_1$. Come abbiamo detto, i segnali digitali sono ottenuti a seguito di un campionamento ed una quantizzazione; quest'ultima operazione introduce il rumore di quantizzazione, perciò nello spettro del segnale troviamo delle righe dovute ai disturbi introdotti dalla quantizzazione.
La distanza tra il valore di fondo scala, rappresentato dalla componente $c_1$, e le componenti del disturbo di quantizzazione, che si trovano nel "noise floor", sarà pari a $c_1 / 2^{16}$, ovvero $1\text{ LSB}$, in percentuale:

$$\frac{c_1}{2^{16}} = 15.26 \cdot 10^{-6} = 0.00153\%$$

Se per questo segnale si utilizzasse un amplificatore che ha una distorsione totale $\text{THD} = 0.03\%$ si sentirebbe l'effetto della distorsione, poiché $0.03\% > 0.00153\%$, si avrebbe una riga spettrale aggiuntiva legata al disturbo che sarebbe più alta del noise floor. Chiaramente, dato che i valori sono molto piccoli, ci accorgeremo della differenza solo utilizzando una **scala logaritmica** (in $\text{dB}$): il noise floor è a $-90\text{ dB}$ ed il $\text{THD}$ si trova a $-70\text{ dB}$; se avessimo utilizzato una scala lineare la differenza sarebbe stata impercettibile.

Il $\text{THD}$ è un disturbo che rende meno fedele un segnale audio ma che spesso viene ricercato come parametro qualitativo, seppur il suo effetto è negativo ai fini del risultato finale. Differente è la situazione per il rumore bianco che dà in sottofondo il "fruscio" inevitabile.

---

## Gli amplificatori

I segnali analogici vengono normalmente elaborati da **amplificatori lineari**, che devono amplificare il segnale senza distorcere quest'ultimo.
L'amplificatore lineare agisce sull'ampiezza e/o sulla fase del segnale, senza alterarne la frequenza originale. Un buon amplificatore lineare amplifica (sia in ampiezza che in fase) il segnale per tutte le sue frequenze in maniera costante ed uniforme (allo stesso modo amplifica sia ad alta che a bassa frequenza).

Se un segnale complesso ha molte componenti, la linearità dell'amplificatore permette di utilizzare il **principio di sovrapposizione degli effetti**: l'amplificatore lavorerà sulle singole componenti del segnale periodico complesso (sulle singole righe spettrali $c_k$).
Quindi se entra un segnale avente due componenti, una a frequenza $1\text{ kHz}$ e l'altra a frequenza $2\text{ kHz}$, l'amplificatore lineare elabora separatamente le due componenti e darà in uscita un segnale con una componente elaborata a $1\text{ kHz}$ ed una componente elaborata a $2\text{ kHz}$ (ovvero senza alterarne la frequenza, ma solo ampiezza e/o fase della componente in questione).

Se è presente la distorsione armonica questo principio perde di efficacia: se, allo stesso segnale, si aggiungono delle armoniche di distorsione che agiscono a frequenza $2\text{ kHz}$, la componente del segnale in corrispondenza a tale frequenza viene influenzata dalle distorsioni. Tuttavia, fintanto che la distorsione armonica è suficientemente bassa il suo effetto può essere trascurato.

Supponiamo di trovarci in una situazione in cui non vi è azione di distorsione armonica e analizziamo il comportamento di un amplificatore lineare.
Supponiamo che in ingresso vi sia un segnale sinusoidale di tensione:

$$v_s(t) = V_S \sin(\omega_s t + \phi) \quad \text{(input)}$$

dove $V_S$ è l'ampiezza, $\omega_s$ la frequenza (pulsazione) e $\phi$ la fase.
Se l'amplificatore è lineare, l'uscita andrà ad alterare solo ampiezza e/o fase, lasciando inalterata la frequenza:

$$v_o(t) = V_O \sin(\omega_s t + \phi + \theta) \quad \text{(output)}$$

Dato che la frequenza è sempre la stessa, i circuiti degli amplificatori vengono trattati con i **fasori** (numeri complessi in cui si assume che la frequenza sia costante):
- **IN:** $v_s(t) = V_S \sin(\omega_s t + \phi) \implies \mathbf{v_s} = V_S \angle \phi$
- **OUT:** $v_o(t) = V_O \sin(\omega_s t + \phi + \theta) \implies \mathbf{v_o} = V_O \angle (\phi + \theta)$

Lavorando con tale notazione possiamo esprimere l'amplificazione (guadagno) come rapporto tra i due fasori:

$$A = \frac{\mathbf{v_o}}{\mathbf{v_s}} = \frac{V_O \angle (\phi + \theta)}{V_S \angle \phi} = \frac{V_O}{V_S} \angle \theta$$

### Tipi di amplificatori

Possiamo distinguere due tipi di amplificatori:

1. **Amplificatore single-ended (a ingresso singolo)**:
   Vi è un segnale di ingresso a cui ne corrisponde uno di uscita (opportunamente amplificato) ed un collegamento a massa comune sia in ingresso che in uscita; quindi la tensione in ingresso si ottiene tra un nodo positivo (di ingresso) e la massa, e quella in uscita si ottiene tra un nodo positivo (di uscita) e lo stesso valore di massa.
   - **Schema**: Triangolo etichettato `A` con ingresso `+` ($v_s$ rispetto a massa), uscita `+` ($v_o = A v_s$ rispetto a massa) e terminale inferiore comune collegato a massa.
   - **Vantaggio:** Semplicità realizzativa.
   - **Svantaggio:** Scarsa reiezione dei disturbi.

2. **Amplificatore differenziale**:
   Il segnale in ingresso viene amplificato ma stavolta il collegamento a massa non è comune in ingresso ed in uscita. La tensione posta in ingresso è quella che si trova tra un nodo in ingresso positivo (`+`) ed un altro negativo (`-`), mentre in uscita la tensione sarà data da un nodo positivo ed il collegamento a massa.
   Questo amplificatore implica una complessità circuitale maggiore (vi è un nodo in più rispetto all'amplificatore single-ended) però è migliore per quanto riguarda la robustezza ai rumori: se si dovesse avere un disturbo in ingresso di tipo additivo, con l'amplificatore single-ended i disturbi vengono riportati anche in uscita, con quello differenziale ciò non accade.
   - **Schema**: Triangolo etichettato `A` con due ingressi (`+` e `-`) a cui è applicata $v_s$, e uscita $v_o = A v_s$ rispetto a massa.
   - **Vantaggio:** Ottima reiezione dei disturbi.
   - **Svantaggio:** Complessità realizzativa.

*Esempio (disturbo da Neon):* Un Neon emana radiazioni che portano dei disturbi nei collegamenti (i fili). Nell'amplificatore single-ended tale disturbo ($D$) agisce sul filo positivo in ingresso ed è indistinguibile dal segnale utile, quindi viene amplificato e riportato in uscita. Se si utilizza un amplificatore differenziale il disturbo ($N$, *Noise*) agisce su entrambi i fili di ingresso (`+` e `-`); poiché il circuito amplifica la differenza, la componente $N$ comune ai due fili viene automaticamente eliminata, amplificando solo la tensione utile $v_s$. Anche quando il disturbo non agisce esattamente nella stessa maniera nei due fili, la differenza è comunque minima e la situazione è migliore rispetto al single-ended.

### Amplificatore invertente

Un **amplificatore invertente** è un amplificatore che amplifica negativamente, quindi che "ribalta" l'ampiezza del segnale: quando l'ampiezza del segnale originale è positiva quella del segnale amplificato sarà negativa e viceversa.
Nell'esempio in figura l'amplificatore prende in ingresso una sinusoide $v_s = \sin(2000\pi t)\text{ V}$ centrata in $0$ e con ampiezza pari a $1\text{ V}$ e la amplifica di $A = -5$ (invertendone e quintuplicandone l'ampiezza).
- **Grafico**: asse $x$ `Time (sec)` da $0$ a $0.0025\text{ s}$ (periodo $T = 0.001\text{ s}$); asse $y$ $v_o\text{ (volts)}$ da $-6$ a $+6\text{ V}$. La curva tratteggiata (`Input voltage`) oscilla tra $-1\text{ V}$ e $+1\text{ V}$; la curva continua (`Output voltage`) oscilla in controfase tra $-5\text{ V}$ e $+5\text{ V}$.

---

## Amplificatore Operazionale (OpAmp)

L'amplificatore operazionale è un modello ideale di amplificatore, che può essere realizzato con dei modelli che si avvicinano quanto più possibili ai valori ideali.
Assumiamo l'amplificatore operazionale come un **amplificatore differenziale**, che amplifica la differenza tra due terminali in ingresso (positivo $v_+$ e negativo $v_-$), dando in uscita l'amplificazione della differenza tra i terminali:

$$v_o = A_v (v_+ - v_-)$$

- **Simbolo circuitale (OpAmp)**: Triangolo con ingresso non invertente `+` ($v_+$) e ingresso invertente `-` ($v_-$), corrente in ingresso $i = 0$, guadagno interno $A_v = \infty$, e terminale di uscita $v_o$.

Le caratteristiche che contraddistinguono l'amplificatore operazionale da un qualsiasi amplificatore differenziale sono ideali e sono le seguenti:
1. **Guadagno di tensione infinito ($A_v = \infty$)**: questa è la caratteristica fondamentale; non esistono dei guadagni infiniti ma possiamo assumerli tali quando questi hanno dei valori finiti ma molto alti.
2. **Resistenza in ingresso infinita ($R_{in} = \infty$)**: seppur irrealizzabile, teoricamente utilizzando un condensatore si ha una resistenza infinita (quindi $i = 0$ ai morsetti di ingresso).
3. **Resistenza in uscita nulla ($R_{out} = 0$)**: la resistenza nulla non esiste, tuttavia è sempre possibile utilizzare dei mezzi di conduzioni a resistenza molto bassa, prossima allo zero.
4. **Banda passante infinita ($BW = \infty$)**: la banda passante non può essere infinita però può essere realizzabile una banda finita che lavora come se fosse infinita.

Queste sono caratteristiche estremamente ideali ma aiutano a comprendere come lavora questo amplificatore.

---

### Retroazione negativa nell'OpAmp

Questo amplificatore risente di un problema: ha un guadagno infinito, per cui qualsiasi differenza minima di segnale (sia esso $1\text{ V}$ o $1\ \mu\text{V}$) darà in uscita un guadagno estremamente alto.
Tale problema implica che questo sistema non può essere direttamente utilizzato **in catena aperta** (a ciclo aperto) ma deve essere utilizzato **in retroazione negativa**: deve essere riportata una frazione dell'uscita in ingresso (deve essere "retroazionata"), sottraendola all'ingresso, affinché il sistema si stabilizzi; diremo dunque che **la retroazione stabilizza il sistema, rendendo la sua uscita finita (stabile)**.

In catena aperta il sistema non può essere controllato: viene impostato preventivamente un valore affinché si ottenga il valore desiderato ma non può essere controllata l'evoluzione, vale a dire che non può essere effettuato alcun controllo affinché il valore assuma dei valori "guidati" a seconda della situazione.
Per effettuare il controllo, la retroazione deve essere negativa: si deve sottrarre l'uscita all'istante precedente all'ingresso attuale.

*[Esempio: se si ha un sistema addetto alla guida autonoma, lo sterzo può essere girato preimpostando un valore con un controllo in catena diretta, oppure guidato istante per istante con un controllo in catena chiusa. La differenza sostanziale è che il sistema in catena aperta non ha reiezione ai disturbi: se nella strada vi è del terriccio o è bagnata la sterzata viene compromessa e potrebbe avvenire un incidente; con il sistema in catena chiusa questo non accade poiché il sistema di controllo è consapevole, istante per istante, di ciò che accade e monitora il percorso adattandosi ai "disturbi" che sorgono, grazie alle uscite che vengono opportunamente retroazionate in ingresso.]*

Per lavorare con questo amplificatore si deve dunque beneficiare del controllo in retroazione, realizzando la **retroazione negativa**; per farlo in maniera circuitale si sfrutta un **partitore di tensione**: in questo modo la tensione uscente dai due resistori sarà pari a:

$$V = \frac{R_1}{R_1 + R_2} V_O$$

In questo modo viene riportata una parte di uscita in ingresso e si può controllare l'amplificatore operazionale. Il terminale positivo viene collegato a massa.

- **Circuito (OpAmp in retroazione negativa)**: OpAmp con $A_v = \infty$, terminale `+` collegato a massa, uscita $v_o$. Dall'uscita $v_o$ parte un partitore resistivo composto da $R_2$ (tra $v_o$ e nodo $V$) e $R_1$ (tra nodo $V$ e massa). Il nodo $V$ è collegato al terminale invertente `-` ($v_-$).

Sotto questa condizione viene stabilizzato l'amplificatore, ovvero viene reso finito il guadagno di tensione posto in ingresso; lavorando così nella condizione in cui **l'uscita è finita**:

$$|V_O| < \infty$$

Per stabilizzare l'amplificatore si sono utilizzati entrambi gli ingressi di quest'ultimo, quindi è naturale chiedersi: dove viene posto l'ingresso dell'amplificatore operazionale? Vi sono due possibili collegamenti, entrambi validi:
- **In ingresso, nel terminale positivo.** In questo caso il segnale verrà amplificato di una quantità $A$, avremo un **amplificatore non invertente**.
- **Nel ramo in retroazione, dove è presente il resistore $R_1$.** Così facendo il segnale andrà al terminale negativo, per cui l'amplificatore si comporterà come un **amplificatore invertente**: amplificherà negativamente ($-A$).

---

### Amplificatore operazionale invertente

Fissiamo i riferimenti di tensioni e correnti; nel circuito possiamo notare un generatore $v_S$ che genera la tensione che dovrà essere amplificata, un partitore di tensione con due resistenze per la retroazione e l'amplificatore. Possiamo notare che l'ingresso dell'amplificatore (la tensione generata da $v_S$) è posta in ingresso nel terminale negativo dato che si tratta di un amplificatore operazionale invertente.

- **Circuito (amplificatore operazionale invertente)**:
  - Generatore di tensione $v_S$ (`+` sopra, `-` a massa) collegato tramite il resistore $R_1$ al terminale invertente `-` dell'OpAmp. La corrente $i_1$ scorre da $v_S$ verso il nodo `-`.
  - Terminale non invertente `+` collegato a massa.
  - Resistore di retroazione $R_2$ collegato tra il nodo `-` e l'uscita $v_o$, percorso da corrente $i_2$ dal nodo `-` verso $v_o$.
  - Corrente entrante nel morsetto `-` indicata come $i_- = 0$.

La retroazione impone che l'uscita sia finita, quindi che $|V_O| < \infty$.
Se chiamassimo con $v_+$ la tensione in ingresso al terminale positivo e con $v_-$ la tensione al terminale negativo dell'amplificatore, otterremmo che l'uscita $v_o$ è data da:

$$v_o = A_v (v_+ - v_-) \implies (v_+ - v_-) = \frac{v_o}{A_v}$$

Ma dato che una delle caratteristiche principali dell'amplificatore operazionale è quella di avere un guadagno in tensione infinito ($A_v \to \infty$), quel che si ottiene dalla formula appena scritta è che la differenza tra le tensioni dei terminali è pari a $0$ (poiché $v_o / A_v = v_o / \infty = 0$); questo significa che **l'amplificatore operazionale tende a far uguagliare le tensioni ai due terminali**.
In altre parole si ha una **equipotenzialità dei nodi** (massa virtuale): uno dei due terminali viene forzato dall'amplificatore operazionale affinché esso assuma lo stesso potenziale dell'altro terminale.
Poiché il potenziale al terminale positivo è pari a zero, dato che è collegato a massa, il potenziale al terminale negativo sarà forzato ad assumere il valore $0$, anche se quest'ultimo non è collegato a massa (quando vi è il collegamento a massa la corrente si sposta verso la massa, stavolta non è così poiché il potenziale tende a zero ma non vi è alcun collegamento a massa).

Dal momento in cui non vi è allora una differenza tra i due terminali non è più corretto assumere che l'amplificatore operazionale sia un amplificatore differenziale, infatti esso non viene utilizzato come amplificatore differenziale ma come amplificatore singolo.

Assumendo la condizione fondamentale:

$$v_- = v_+ = 0$$

Possiamo ottenere le correnti che scorrono nei due resistori, per ottenere a loro volta la corrente nel circuito, trovando così la tensione in uscita.
La corrente $i_1$ dipende dal potenziale $v_S$ e dal potenziale $v_-$ ai capi di $R_1$; la corrente $i_2$ dipende dal potenziale $v_-$ e dal potenziale $v_o$ ai capi di $R_2$:

$$i_1 = \frac{v_s - v_-}{R_1} = \frac{v_s}{R_1} \qquad i_2 = \frac{v_- - v_o}{R_2} = -\frac{v_o}{R_2}$$

Applichiamo la legge di Kirchhoff al nodo del terminale negativo: $i_1 = i_2 + i_-$; poiché una delle caratteristiche del circuito è che la resistenza in ingresso sia infinita ($R_{in} = \infty$), allora la corrente entrante nel terminale negativo è nulla: $i_- = 0$, quindi: $i_1 = i_2$.
Sostituendo $i_1$ e $i_2$ otteniamo la relazione tra la tensione in ingresso e quella in uscita:

$$i_1 = i_2 \implies \frac{v_s}{R_1} = -\frac{v_o}{R_2} \implies \boxed{v_o = -\frac{R_2}{R_1} v_s}$$

Il segnale amplificato è dato dal segnale in ingresso moltiplicato per un rapporto tra resistenze. L'alto guadagno dell'amplificatore permette la realizzazione manipolando le sole resistenze, con alta precisione.

---

### Approssimazioni reali dell'OpAmp e retroazione positiva

Le caratteristiche ideali di un amplificatore operazionale ($A_v = \infty$, $R_{in} = \infty$, $R_{out} = 0$, $BW = \infty$) sono vere solo nella modellistica, nella realtà non sono fisicamente realizzabili. Tuttavia è possibile realizzare delle opportune approssimazioni che più si avvicinano a questi valori ideali:

1. **Guadagno di tensione infinito ($A_v = \infty$):** Nella realtà non esiste un guadagno infinito: significa che il segnale assume il massimo valore (in positivo o in negativo) della tensione: se nei terminali positivo e negativo di alimentazione vi sono $+10\text{ V}$ e $-10\text{ V}$, il segnale di tensione a guadagno infinito assumerà un valore strettamente prossimo a $\pm 10\text{ V}$.
2. **Resistenza in ingresso infinita ($R_{in} = \infty$):** Lo stesso criterio vale per la resistenza in ingresso, in realtà questo equivale a dire che la resistenza ha un elevato valore.
3. **Resistenza in uscita nulla ($R_{out} = 0$):** Ogni filo ha una resistenza intrinseca che si oppone al passaggio di corrente, seppur di minimo valore. La retroazione agisce positivamente sotto questo aspetto: se si ha un guadagno pari a $10\,000$ ed una resistenza pari a $100\ \Omega$, mettendo in retroazione il guadagno si ottiene una resistenza in uscita pari a $100 / 10\,000$ che, seppur non sia un valore nullo, è comunque un valore molto piccolo che si avvicina a zero.
4. **Banda passante infinita ($BW = \infty$):** I segnali con il quale si lavora rientrano tutti in un range di frequenze definito, per cui quando si utilizza un amplificatore operazionale che lavora ad una banda maggiore di quella del segnale (quindi in un range di frequenze maggiore), si può approssimare che la banda sia infinita poiché la banda del segnale viene interamente "coperta" dalla banda dell'amplificatore.

*NB:* L'effetto di attenuazione dell'uscita, ovvero di stabilizzazione ad un livello finito di quest'ultima, è data dalla **retroazione negativa**; si noti che è fondamentale che la retroazione sia negativa poiché si dovrà sottrarre all'ingresso (che è ipoteticamente infinito) il valore in uscita al medesimo istante (rendendolo così sempre più piccolo).
Utilizzando una **retroazione positiva**, l'uscita viene sommata all'ingresso per cui per gli amplificatori sarebbe devastante: l'ingresso, che è già instabile (infinito), viene reso ancor più instabile sommando ad esso il valore in uscita. Nonostante per l'amplificatore operazionale sia deleterio utilizzare una retroazione positiva, quest'ultima trova il suo impiego nel caso di alcuni dispositivi quali il **Trigger di Schmitt**: quest'ultimo è un comparatore utilizzato per risolvere i problemi di meta-stabilità nella conversione analogico/digitale, che ha una doppia soglia e che sfrutta la retroazione positiva per il suo funzionamento. Tipicamente la retroazione positiva destabilizza il sistema; l'unico modo in cui è possibile utilizzarla al fine di controllare il sistema è quando il guadagno complessivo è minore o uguale a $1$.

---

## Evoluzione di un sistema: regime stazionario, regime sinusoidale e fasori

L'evoluzione di un sistema si può suddividere in **transitorio** e **regime**: il transitorio è l'evoluzione del sistema durante il tempo impiegato a stabilizzarsi; una volta stabilizzato il sistema arriverà a regime.

Possiamo suddividere due tipologie di regime:
- **Regime stazionario:** al tendere del tempo all'infinito risulta che $x(t) = X$, vale a dire che la legge del sistema raggiunge una condizione stabile (regime) costante (stazionaria).
  Il regime stazionario si può ottenere a partire dal regime sinusoidale quando la pulsazione della sinusoide è pari a zero: $\omega = 0$, poiché in tal caso avendo una corrente (o una tensione) $i = k \cos(\omega t)$ si otterrebbe $i = k$.
  - **Grafico**: asse $x$ tempo, asse $y$ ampiezza. A sinistra una curva oscillante irregolare (`Transitorio`); a destra di una linea verticale blu la curva diventa una retta orizzontale costante $x(t) = X$ (`Regime stazionario`).
- **Regime sinusoidale:** al tendere del tempo all'infinito risulta che $x(t) = \cos(\omega t)$, vale a dire che la legge del sistema raggiunge una condizione stabile (regime) sinusoidale, ovvero una curva confinata tra i valori $-1$ e $1$ con oscillazioni costanti.
  - **Grafico**: asse $x$ tempo, asse $y$ ampiezza. A sinistra `Transitorio` irregolare; a destra `Regime sinusoidale` rappresentato da una sinusoide regolare $\sin(\omega t)$.

Quando ci troviamo in regime sinusoidale tutti i segnali che abbiamo sono delle sinusoidi (tensioni sinusoidali, correnti sinusoidali, ecc.).
Per questo motivo è conveniente passare al **dominio dei fasori**: il fasore è la **rappresentazione di un valore sinusoidale attraverso un numero complesso**. Quindi utilizzando i fasori possiamo affrontare i problemi a regime sinusoidale con i numeri complessi.

Una sinusoide del tipo:
$$a(t) = \sin(\omega t + \varphi)$$
in cui $\omega$ è la pulsazione e $\varphi$ è la fase, è rappresentabile da un **fasore** del tipo:
$$A = A_n e^{j\varphi}$$

Parlando allora di tensione alternata (e/o di corrente alternata), dato che parliamo di segnali sinusoidali, possiamo associare ad essi dei fasori:
- $v(t) \to V$
- $i(t) \to I$

Nel dominio trasformato dei fasori valgono le leggi fondamentali: LKC ($\sum I = 0$), LKT ($\sum V = 0$) e la I legge di Ohm ($V = Z \cdot I$). Mentre per la LKC e la LKT non cambia nulla, per quanto riguarda la legge di Ohm non avremo la classica resistenza ma l'**impedenza $Z$**; per tal motivo sarà utile "convertire" capacità, resistenza e induttanza in impedenze così da poter applicare la legge di Ohm a tutti i componenti trasformati:

| Resistore | Condensatore | Induttore |
| :--- | :--- | :--- |
| $Z_R = R\ [\Omega]$ | $Z_C = \frac{1}{j\omega C} = -j \frac{1}{\omega C}\ [\Omega]$ | $Z_L = j\omega L\ [\Omega]$ |

Il termine $j\omega$ è quello che nelle trasformate di Laplace viene inteso come valore $s$, per cui utilizzando la trasformata di Laplace assumeremo sempre che $s = j\omega$, per cui scriveremo:

| Resistore | Condensatore | Induttore |
| :--- | :--- | :--- |
| $Z_R = R\ [\Omega]$ | $Z_C = \frac{1}{sC}\ [\Omega]$ | $Z_L = sL\ [\Omega]$ |

È bene però precisare che esistono le **reattanze** che le impedenze possono essere definite in funzione di esse:

$$X_C = \frac{1}{\omega C} \to Z_C = j X_C \qquad (\text{con segno } -j \text{ nella convenzione standard})$$
$$X_L = \omega L \to Z_L = j X_L$$

Le reattanze vengono definite solo per condensatore ed induttore, in quanto i resistori vengono automaticamente trasformati in impedenze in quanto già definite in Ohm.

---

## Risposta in frequenza e diagrammi di Bode

Supponiamo di avere un circuito lineare, cui in ingresso viene posto un segnale sinusoidale, proveniente da un generatore di tensione:

$$V_{IN} = V_A \sin(\omega t + \varphi_A)$$

Supponiamo che in uscita avremo una tensione che sarà anch'essa sinusoidale e avrà la forma:

$$V_{OUT} = V_B \sin(\omega t + \varphi_B)$$

- **Schema a blocchi**: Generatore $V_i$ che invia $V_{IN} = V_A \sin(\omega t + \varphi_A)$ (sinusoide) a un blocco $\Sigma$, da cui esce $V_{OUT} = V_B \sin(\omega t + \varphi_B)$ (sinusoide).

Se il circuito è lineare, come già detto, **la frequenza resta invariata**, contando che la frequenza in questo caso è $f = \omega / 2\pi$ (nel testo indicato come $f = \omega t$); possiamo quindi affermare che tra $V_{IN}$ e $V_{OUT}$ variano solamente l'ampiezza (da $V_A$ a $V_B$) e la fase (da $\varphi_A$ a $\varphi_B$).

È allora possibile costruire un grafico in cui è presente nell'asse $x$ le frequenze e, fissando $V_A$ e $\varphi_A$ (tipicamente si fissano in modo che $V_A = 1$ e $\varphi_A = 0$ per comodità), vengono studiati i valori di $V_B$ e $\varphi_B$ possibili (ovvero le ampiezze e le fasi del segnale in uscita).
Studiandoli in questo grafico si trovano i valori di ampiezza e fase del segnale in funzione della frequenza: $V_B(f)$ e $\varphi_B(f)$.
Quello che è interessante è calcolare il guadagno ovvero il modulo, espresso come rapporto tra l'ampiezza in uscita e quella in ingresso ($G$) e la differenza di fase ($\Delta\varphi$):

$$G = \frac{V_B(f)}{V_A} \qquad \Delta\varphi = \varphi_B - \varphi_A$$

Assegnando $V_A = 1$ si evita di dover calcolare il rapporto (ecco perché spesso si cerca di mettere in ingresso al sistema un gradino/sinusoide unitario) e con $\varphi_A = 0$ non si deve calcolare alcuna differenza.
Quello che si è calcolato prende il nome di **risposta in frequenza** e si può rappresentare mediante due grafici: il grafico Modulo/Frequenza (ampiezze) e quello Fase/Frequenza.

---

### Analisi in frequenza di un circuito R-C (Filtro passa-basso)

Si supponga di avere un circuito R-C che viene alimentato da un generatore di tensione alternata, ovvero un generatore che eroga una tensione di forma sinusoidale $V_i$ e supponiamo che in uscita dal circuito vi sia una tensione $V_O$, anch'essa di forma sinusoidale.

- **Circuito (R-C passa-basso)**: Generatore di tensione alternata $V_i$ collegato tra massa e il terminale sinistro del resistore $R$. Il terminale destro di $R$ è collegato al morsetto superiore del condensatore $C$ (e all'uscita $V_O$). Il morsetto inferiore di $C$ è collegato a massa.

Passando alle impedenze mediante la trasformazione di Laplace possiamo scrivere:

$$Z_C = \frac{1}{sC} \qquad Z_R = R$$

e così facendo possiamo trattare tutti i dispositivi come resistenze e trovare quindi la tensione in uscita come risultato di un partitore di tensione: dato che essa coincide praticamente con la tensione ai capi del ramo in cui si trova il condensatore, possiamo applicare la legge del partitore all'impedenza $Z_C$:

$$V_O = \frac{Z_C}{Z_C + R} V_i = \frac{\frac{1}{sC}}{R + \frac{1}{sC}} V_i = \frac{1}{1 + sCR} V_i$$

La risposta in frequenza è data dal modulo del rapporto tra la tensione in uscita e quella in ingresso quando viene sostituito ad $s$ il valore $j\omega$ (poiché quest'ultima è la componente di frequenza): $\left|\frac{V_O}{V_i}\right|_{s=j\omega}$.
Per cui, per ottenere la risposta in frequenza del circuito dovremo assumere che $s = j\omega$, trasformando il risultato che abbiamo ottenuto come:

$$V_O = \frac{1}{1 + sCR} V_i \implies V_O = \frac{1}{1 + j\omega CR} V_i$$

A questo punto possiamo ricavare il modulo dalla classica applicazione di quest'ultimo, ricordando che il modulo di un numero complesso si trova come $|\bullet| = \sqrt{\text{Re}^2 + \text{Im}^2}$:

$$\left|\frac{V_o}{V_i}\right| = \frac{1}{\sqrt{1 + (\omega CR)^2}}$$

E, poiché la definizione di pulsazione di un segnale sinusoidale è $\omega = 2\pi f$, possiamo ulteriormente sostituire:

$$\left|\frac{V_o}{V_i}\right| = \frac{1}{\sqrt{1 + (\omega CR)^2}} \implies \left|\frac{V_o}{V_i}\right| = \frac{1}{\sqrt{1 + (2\pi f CR)^2}}$$

- **Grafico (scala lineare)**: asse $x$ frequenza $f$, asse $y$ modulo $\left|\frac{V_o}{V_i}\right|$. La curva parte da $1$ per $f = 0$ (poiché $1/1 = 1$) e decresce dolcemente all'aumentare di $f$, con punto di flesso/taglio indicato a $f = \frac{1}{2\pi CR}$.

In realtà non viene mai utilizzata la scala lineare poiché il segnale deve essere analizzato in range estesi di frequenze, per questo motivo si utilizza una **rappresentazione logaritmica**: i valori di ampiezza e quelli di frequenza vengono rappresentati mediante una scala logaritmica.

Questa rappresentazione è quella che viene affrontata nei **diagrammi di Bode** e consente la rappresentazione della risposta in frequenza in una scala logaritmica, che è più consona rispetto a quella lineare. Nella rappresentazione possiamo notare un punto da cui inizia la discesa della curva; tale punto ha un significato notevole, viene chiamato **frequenza di taglio** (nel testo indicata come "costante di tempo", $\tau = \frac{1}{2\pi CR}$ per la frequenza di taglio $f_t = \frac{1}{2\pi CR}$).

- **Grafico (diagramma di Bode asintotico)**: asse $x$ $f$ in scala logaritmica `[Log]`, asse $y$ modulo in scala logaritmica `[Log]`. La spezzata asintotica è orizzontale fino al punto di rottura $\frac{1}{2\pi CR}$, poi scende linearmente con pendenza negativa costante.

---

## La risonanza

Il concetto di risonanza è legato ad un fenomeno fisico: essa si verifica quando un sistema oscillante (forzato) viene sottoposto ad una sollecitazione periodica (un segnale in ingresso, ad esempio) pari all'oscillazione stessa del sistema; l'effetto della risonanza è la **progressiva amplificazione dell'oscillazione stessa** (infatti, come vedremo, in prossimità della frequenza per il quale si ha la risonanza si ha un aumento delle ampiezze, ovvero dei moduli della funzione).
Un fenomeno di risonanza provoca in genere un **aumento significativo dell'ampiezza delle oscillazioni**, che corrisponde ad un **notevole accumulo di energia all'interno del sistema oscillante**, per questo motivo è sempre bene poter controllare la risonanza e le oscillazioni, per non recare danni permanenti al sistema.

Nei diagrammi di Bode il modulo alla risonanza si ricava dal diagramma dei moduli, nel punto più alto della curva, che prende il nome di **picco di risonanza**; in corrispondenza di quest'ultimo infatti si trova il **modulo alla risonanza in $\text{dB}$ ($M_R$)** e la frequenza per il quale si ottiene tale valore viene detta **frequenza di risonanza ($f_R$)**.

- **Grafico (picco di risonanza su Bode)**: asse $x$ `Frequenza` (scala logaritmica da $1\text{ Hz}$ a $10\text{ kHz}$), asse $y$ `MODULO` in $\text{dB}$ (da $-42\text{ dB}$ a $+24\text{ dB}$). La curva parte piatta intorno a $16\text{ dB}$, sale fino al `Picco di Risonanza` ($M_R$) alla frequenza $f_R$, e poi scende rapidamente verso $-42\text{ dB}$.

Quando ci si trova in prossimità della frequenza di risonanza, il valore della curva, sia essa una tensione, è maggiore del valore della tensione in ingresso al sistema: se quest'ultimo ha in ingresso una tensione $V_{in} = 5\text{ V}$ la tensione in prossimità della frequenza di risonanza $V_R$ sarà maggiore di $5\text{ V}$.
Per questo motivo è sempre bene gestire la risonanza: se non si prevedesse un adeguato metodo di gestione di quest'ultima (ad esempio con una opportuna rete a T-ponticellato), si potrebbe incorrere a danni irreversibili.
Dopo il picco di risonanza la risposta in frequenza del sistema cala: il sistema tenderà a non rispondere più.

Ciò che accade in un circuito R-L-C durante la frequenza di risonanza è che **induttore e condensatore si scambiano energia**; si può dimostrare che **più grande è la resistenza e più piccola è la risonanza** (tanto più piccolo sarà il picco, quindi il valore del modulo alla risonanza).
Questo significa che in tali circuiti il picco di risonanza della risposta in frequenza della tensione tende ad infinito quando la resistenza è nulla.

- **Circuito (RLC serie)**: Generatore di tensione alternata $V_{in}$ tra nodo `0` (massa) e nodo `1`; resistore $R_1 = 200\ \Omega$ tra nodo `1` e nodo `2`; induttore $L_1 = 125\text{ mH}$ tra nodo `2` e nodo `3`; condensatore $C_1 = 1\ \mu\text{F}$ tra nodo `3` e nodo `0` (massa).
- **Confronto grafico ($R_1 = 200\ \Omega$ vs $R_1 = 50\ \Omega$)**: Riducendo la resistenza da $200\ \Omega$ a $50\ \Omega$, il picco di risonanza nel diagramma di Bode cresce notevolmente. Se $R_1 = 0$, la risonanza è praticamente infinita (caso ideale).

### La risonanza in frequenza e le oscillazioni nel tempo

Tempo e frequenza, come abbiamo già detto, sono correlati; per cui ad una rappresentazione in frequenza ne corrisponde una rappresentazione nel dominio del tempo.
Il concetto di risonanza in frequenza è correlato a quello di oscillazione nel tempo: **in corrispondenza di un picco di risonanza nella rappresentazione in frequenza si hanno delle oscillazioni nel dominio temporale**. Man mano che aumenta la risonanza automaticamente aumentano le oscillazioni.

Come abbiamo detto, in un circuito RLC il resistore gioca un ruolo fondamentale nel concetto di risonanza: minore è la resistenza e maggiore sarà il picco di risonanza. A questo concetto adesso aggiungeremo un'informazione in più: **minore è la resistenza del circuito e maggiore sarà il numero di oscillazioni**.
Nel caso estremo (ma ideale) in cui la resistenza è nulla avremo dunque un circuito che in frequenza avrà una risonanza infinita e nel tempo oscillerà all'infinito, senza mai fermarsi. Normalmente, nei circuiti stabili, la risonanza è finita e il circuito tende ad oscillare fino ad un tempo finito, al di là del quale si stabilizzerà.

- **Tabella di confronto ($R_1 = 200\ \Omega$ vs $R_1 = 50\ \Omega$)**:
  - **Frequenza (Risonanza)**: al diminuire della resistenza ($200\ \Omega \to 50\ \Omega$) cresce il picco di risonanza.
  - **Tempo (Oscillazioni)**: al diminuire della resistenza ($200\ \Omega \to 50\ \Omega$) cresce il numero e la durata delle oscillazioni smorzate prima della stabilizzazione.

---

## Risposta in frequenza degli amplificatori (Filtri)

Ci sono alcuni amplificatori progettati in modo da lavorare in maniera "selettiva" sullo spettro di frequenza, lavorando in maniera differente a seconda del range di frequenza; tali amplificatori prendono il nome di **filtri**.
Un filtro è un particolare circuito che, rispetto alla banda di frequenze di un segnale, **fa passare alcune regioni dello spettro del segnale** (un certo range di frequenze) e **rigetta tutto il resto** (tutte le altre frequenze). Le frequenze che fa passare le può amplificare o, in generale, non attenuare (quindi passano o "direttamente" senza subire alcuna amplificazione oppure amplificate) mentre quelle rigettate vengono attenuate con una massima attenuazione (per "tagliarle" dallo spettro).

Ad esempio, il circuito R-C può essere visto come un filtro di scarsa qualità (filtro passa-basso reale): dalla sua forma di risposta in frequenza vediamo come esso fa passare le frequenze basse (`Regione passante`) e rigetta quelle alte (`Regione rigettata`), ma con una transizione graduale e poco precisa.

Dal punto di vista ideale i filtri possono essere classificati a seconda del lavoro che eseguono, ovvero della loro selettività:

1. **Filtro passa-basso (Low-Pass Amplifier: LP)**
   Il filtro fa passare tutte le frequenze al di sotto di $f_H$, amplificandole di un'ampiezza $A$ e rigetta tutte le frequenze che si trovano al di sopra di $f_H$ con un'amplificazione pari a $0$ (attenuazione infinita).
   - **Grafico ideale**: asse $x$ $f$, asse $y$ `Amplitude`. Rettangolo di altezza $A$ da $f = 0$ a $f = f_H$ (`REGIONE PASSANTE`), poi $0$ per $f > f_H$.

2. **Filtro passa-alto (High-Pass Amplifier: HP)**
   Il filtro fa passare tutte le frequenze al di sopra di $f_L$ (nel testo indicato come $f_H$, in figura $f_L$), amplificandole di una quantità $A$ e rigetta tutte le frequenze al di sotto di tale soglia.
   - **Grafico ideale**: asse $x$ $f$, asse $y$ altezza $A$. Vale $0$ per $f < f_L$, poi vale $A$ per $f > f_L$ (`REGIONE PASSANTE`).

3. **Filtro passa-banda (Band-Pass Amplifier: BP)**
   Il filtro fa passare tutte le frequenze che si trovano nella banda delimitata da $f_L$ (Low) e $f_H$ (High) e rigetta le frequenze al di fuori di essa.
   - **Grafico ideale**: asse $x$ $f$, asse $y$ altezza $A$. Rettangolo di altezza $A$ tra $f_L$ e $f_H$ (`REGIONE PASSANTE`), $0$ altrove.
   - *Esempio:* I filtri per la ricezione dei canali televisivi o delle stazioni radio (da $88$ a $108\text{ MHz}$, modulazione FM in frequenza, a differenza dei cellulari che hanno modulazione digitale).

4. **Filtro elimina banda (Band-Reject Amplifier: BR)**
   È il filtro duale al filtro passa banda: il filtro rigetta tutte le frequenze che si trovano nella banda delimitata da $f_L$ e $f_H$ e fa passare le frequenze al di fuori di essa.
   - **Grafico ideale**: asse $x$ $f$, asse $y$ altezza $A$. Vale $A$ per $f < f_L$ e per $f > f_H$ (`REGIONE PASSANTE`), $0$ tra $f_L$ e $f_H$.

5. **Filtro passa tutto (All-Pass Amplifier: AP)**
   Il filtro fa passare tutte le frequenze amplificandole di un fattore $A$ e lavora sulle fasi per apportare le dovute modifiche di fase (es. per effettuare uno shift temporale su tutte le frequenze).
   - **Grafico ideale (modulo)**: asse $x$ $f$, asse $y$ altezza $A$. Rettangolo piatto di altezza $A$ su tutte le frequenze (`REGIONE PASSANTE`).

---

## Variazione degli elementi

I circuiti spesso possono funzionare in teoria ma non in pratica: è possibile che accada che un circuito progettato su carta funzioni teoricamente ma non funzioni al simulatore oppure che vi siano circuiti che funzionano al simulatore ma non funzionano quando vengono montati nella breadboard.
Queste differenze nascono dal fatto che quando si lavora a livello teorico si utilizzano dei modelli ideali scarri, che non approssimano bene i dispositivi reali. Più i modelli sono semplici (più i calcoli sono semplici) e peggio rappresentano la realtà.

### Tolleranza

I reali dispositivi come i componenti passivi (resistori) o i semiconduttori, sono caratterizzati da un parametro che prende il nome di **tolleranza**: se viene acquistata una resistenza da $1\text{ k}\Omega$ il valore di quest'ultima non sarà esattamente pari a $1000\ \Omega$ ma si discosterà da quest'ultimo valore di una quantità che viene chiamata tolleranza, una incertezza di misura.
Se, in questo caso, la tolleranza è del $\pm 10\%$ significa che la resistenza può realmente assumere un valore tra i $900\ \Omega$ ($1000 - 10\%$) e i $1100\ \Omega$ ($1000 + 10\%$).

Si deve quindi realizzare un circuito in modo da prevedere gli effetti delle tolleranze, sapendo così se il circuito finale può sopportare tali effetti. Chiaramente, minore è la tolleranza e maggiore sarà il valore (costo) del dispositivo poiché risulterà essere più preciso; di conseguenza si deve trovare il giusto compromesso per gestire i costi.

### Resistenze integrate vs resistenze discrete (Sui dischi di silicio)

Nei circuiti integrati le resistenze hanno delle tolleranze elevate (fino al $30\%$) e non possono essere modificate altrimenti poiché sono prefabbricate. Tuttavia, le resistenze integrate si comportano differentemente dai resistori comprati singolarmente:
- **Resistenze discrete (comprate singolarmente):** Quando vengono comprate delle resistenze singole aventi una tolleranza del $5\%$, queste sono disaccoppiate, per cui potrebbe accadere che se esse sono (sulla carta) due resistenze da $1\text{ k}\Omega$ con tolleranza del $5\%$, avremo una resistenza $R_1 = 950\ \Omega$ e una resistenza $R_2 = 1050\ \Omega$, per cui i valori sono indipendenti tra loro e possono variare all'interno del range $[950\text{–}1050]\ \Omega$.
- **Resistenze integrate:** In un circuito integrato le resistenze si trovano nella stessa piastra di silicio e si trovano molto vicine tra loro. Prendendo ad esempio due resistenze, dato che il processo di fabbricazione è lo stesso, se una delle due resistenze varia del $30\%$, anche l'altra varierà della medesima quantità.
  Le resistenze integrate hanno una tolleranza assoluta che riguarda il rapporto di entrambe: tale tolleranza è piuttosto grande, ma la tolleranza relativa alla singola resistenza integrata è molto piccola: se si fa dipendere la tolleranza dal rapporto delle due resistenze gli errori sulle singole sono molto più piccoli.

Il guadagno di un amplificatore invertente è legato al rapporto delle resistenze che lo compongono:

$$v_o = -\frac{R_2}{R_1} v_s$$

Questo significa che se prendessimo delle resistenze non integrate potremmo raggiungere un'incertezza elevata data dalla somma delle tolleranze delle singole resistenze (ad esempio $+10\%$ per una e $-10\%$ dell'altra, per un totale del $20\%$ di tolleranza complessiva). In un circuito integrato le resistenze sono correlate: entrambe variano di una stessa quantità influenzandosi reciprocamente (entrambe variano, ad esempio, di $+10\%$), nella stessa direzione, per cui ne segue che la tolleranza complessiva è minore per i componenti di un circuito integrato.

#### Le resistenze integrate ed il drogaggio
Le resistenze integrate vengono costruite "modificando" il silicio che le compone: le resistenze sono inizialmente composte da silicio puro e vengono drogate con atomi di alcuni elementi droganti come Boro, Fosforo e Arsenico che alterano la **resistività**.
Il drogaggio può avvenire con tecniche di fusione (la resistenza viene messa in forno in cui vi sono gas di materiale drogante) oppure viene "bombardata" da ioni di elementi droganti.
La resistenza sarà un cristallo di silicio combinato con elementi droganti che ne alterano le proprietà; ad esempio si potrebbe aggiungere qualche elettrone, aumentandone la conducibilità (meno resistività).
Vi sono delle leggi che legano la geometria della resistenza alle proprietà che gli atomi di drogaggio introducono al silicio; grazie a questa legge è sempre possibile risalire al valore della resistenza integrata. Poiché questo procedimento riguarda tutte le resistenze, che vengono realizzate in parallelo, queste avranno la stessa tolleranza.

Il vantaggio del circuito integrato consiste nel fatto che la progettazione è in parallelo per tutte le resistenze, a differenza dei circuiti non integrati che fanno interagire dei resistori differenti con tolleranze differenti.

---

### Temperatura ed età del circuito

Anche in questo caso, nei circuiti integrati, vale il fatto che se entrambi gli elementi sono accoppiati, inciderà la temperatura, quindi il rapporto si mantiene sempre molto preciso.
La progettazione circuitale su simulatore (e su carta) non tengono conto della **temperatura circostante**: il resistore, ad esempio, si comporta in maniera differente anche in funzione della temperatura.
Un altro parametro che non viene tenuto in considerazione è **l'età del circuito**: con il tempo il circuito invecchia e si degrada, per cui la componentistica non assumerà i valori effettivamente aspettati. Alla base di questo fenomeno vi è l'**elettromigrazione**: gli atomi di metallo che vengono pervasi dalla corrente vengono urtati dagli elettroni in movimento e, con il passare del tempo, sono soggetti a spostamenti. Spostandosi potrebbe accadere che degli atomi, che prima erano in contatto, lentamente si separano e viene a crearsi un "buco" che determina un calo di prestazioni poiché separa gli atomi.

Il progettista deve tenere in considerazione delle variazioni che possono sorgere per la tolleranza, la temperatura o la degradazione del circuito. Ci sono principalmente due metodi di analisi:

1. **Analisi del caso peggiore (worst case analysis / corner analysis):**
   Si assume che il circuito lavori nel caso peggiore, si considerano le variazioni dei componenti e si lavora quando questi si trovano nei **"corner"**, ovvero nelle regioni estreme.
   Ad esempio, con un resistore di $1\text{ k}\Omega$ con tolleranza del $\pm 10\%$ si troverà in una situazione di corner a sinistra quando $R = 900\ \Omega$ o in una situazione di corner a destra se $R = 1.1\text{ k}\Omega$.
   I corner sono gli estremi del range di valori assumibili da un resistore o un qualunque dispositivo, per cui ognuno di essi avrà un corner a destra ed uno a sinistra: per ogni dispositivo si hanno 2 corner (per un resistore sono 2 corner, per due resistori i corner sono 4, ecc.).
   L'analisi del caso peggiore, chiamata anche "corner analysis", è quindi molto onerosa perché si devono andare a contare molti casi. Quest'analisi non tiene in considerazione solo la tolleranza ma anche altri parametri come il voltaggio che erogano i generatori o la variazione di temperatura: parliamo di **corner PVT (Process-Voltage-Temperature)**.
   - **Diagramma (Corner Analysis per 2 resistenze)**: Quadrato nel piano $(R_2, R_1)$ delimitato da $[R_2 - 10\%, R_2 + 10\%]$ sull'asse orizzontale e $[R_1 - 10\%, R_1 + 10\%]$ sull'asse verticale. I punti di corner sono i 4 vertici del quadrato.

2. **Analisi Monte Carlo:**
   Dato che l'analisi del caso peggiore è molto onerosa, si può assumere un'analisi differente, denominata **Analisi Monte Carlo**: quest'ultima non va a cercare il caso peggiore poiché è estremamente improbabile (è difficile che si venga a realizzare la situazione in cui tutti i componenti si trovino nel caso peggiore), ma tiene in considerazione l'andamento delle variazioni in maniera statistica.
   Ad esempio, se un resistore ha una tolleranza del $\pm 10\%$, significa che la resistenza è una variabile gaussiana che può variare entro un certo range; il simulatore allora farà un dato numero di prove (ad esempio $100$) in cui varia in maniera statistica il valore della resistenza entro il range di valori assumibili. L'uscita che si ottiene in tutti i casi è anch'essa una variabile gaussiana, di cui è possibile studiarne la media e la varianza.
   - **Diagramma (Monte Carlo per 2 resistenze)**: Stesso quadrato $[R_2 \pm 10\%] \times [R_1 \pm 10\%]$ con numerosi punti campionati casualmente all'interno dell'area del quadrato.

La *worst case analysis* è fin troppo completa, la *Monte Carlo* è meno precisa ma suficientemente efficace, con una **precisione pari a $1/\sqrt{N}$** con $N$ numero di simulazioni (con $400$ simulazioni avremmo $\frac{1}{\sqrt{400}} = \frac{1}{20} = 5\%$ di precisione); più aumentano le simulazioni e migliore sarà l'approssimazione della media.

---

### Modello matematico per la tolleranza

La **distribuzione uniforme**, rispetto alla distribuzione gaussiana, è quella più sviluppata per le variazioni a livello globale nel circuito. Questo significa che quando si parla di una tolleranza del $\pm 10\%$ di un dispositivo si intende una distribuzione uniforme, mentre quando si prendono dei componenti integrati con tolleranza complessiva del $30\%$ si ha che la variazione di quest'ultima ha una distribuzione uniforme ma la piccola differenza tra le due resistenze è descritta tramite una distribuzione gaussiana; tale variazione prende il nome di **variazione di mismatch**.

Il modello matematico della tolleranza di un dispositivo (anche non integrato) si basa su una distribuzione uniforme e prevede che il valore della resistenza spazi tra un valore minimo ed uno massimo dato dallo scostamento tra la resistenza e la tolleranza stessa:

$$R_{\text{nom}}(1 - \varepsilon) \le R \le R_{\text{nom}}(1 + \varepsilon)$$

La funzione di densità di probabilità (PDF) $p(r)$ è data da un rettangolo (`rect`) che spazia da $R_{\text{nom}}(1 - \varepsilon)$ a $R_{\text{nom}}(1 + \varepsilon)$ con un'altezza $\frac{1}{2\varepsilon R_{\text{nom}}}$ sistemata in modo che l'area risulti unitaria:

$$\int_{-\infty}^{+\infty} p(r)\,dr = 1$$

- **Grafico (PDF uniforme)**: asse $x$ $r$ con tacche a $R_{\text{nom}}(1-\varepsilon)$, $R_{\text{nom}}$, $R_{\text{nom}}(1+\varepsilon)$; asse $y$ $p(r)$ con altezza costante $\frac{1}{2\varepsilon R_{\text{nom}}}$ nell'intervallo $[R_{\text{nom}}(1-\varepsilon), R_{\text{nom}}(1+\varepsilon)]$ e $0$ altrove.

---

#### Esempio (Corner Analysis su partitore di tensione)

*Si calcoli la tensione minima e quella massima assumibile in un circuito composto da un partitore di tensione in cui i resistori $R_1$ ed $R_2$ hanno una tolleranza del $5\%$ e il generatore di tensione del $10\%$. Si adoperi l'analisi del caso peggiore (Corner Analysis).*

- **Circuito**: Generatore $V_S = 15\text{ V}\ (10\%)$ in serie con $R_2 = 36\text{ k}\Omega\ (5\%)$ e $R_1 = 18\text{ k}\Omega\ (5\%)$; uscita $V_O$ ai capi di $R_1$.

Utilizzando i valori nominali, la tensione $V_O$ ai capi di $R_1$ si trova come:

$$V_O^{\text{nom}} = \frac{R_1^{\text{nom}}}{R_1^{\text{nom}} + R_2^{\text{nom}}} V_S^{\text{nom}} = \frac{18\text{ k}}{18\text{ k} + 36\text{ k}} \times 15 = 5\text{ V}$$

Procedendo con la corner analysis dovremo trovare un totale di 6 corner (2 per ogni dispositivo). Tuttavia, valutiamo direttamente i corner che massimizzano e minimizzano $V_O$:

- **Valore massimo $V_O^{\max}$:** si trova quando $V_S$ è massimo, $R_1$ è massimo ed $R_2$ è minimo:
  - $V_S^{\max} = 1.1 \cdot 15 = 16.5\text{ V}$
  - $R_1^{\max} = 1.05 \cdot 18\text{ k}\Omega$
  - $R_2^{\min} = 0.95 \cdot 36\text{ k}\Omega$
  $$\boxed{V_O^{\max} = \frac{V_S^{\max}}{1 + \frac{R_2^{\min}}{R_1^{\max}}} = \frac{15 \times 1.1}{1 + \frac{36 \times 0.95}{18 \times 1.05}} = 5.87\text{ V}}$$

- **Valore minimo $V_O^{\min}$:** si trova quando $V_S$ è minimo, $R_1$ è minimo ed $R_2$ è massimo:
  $$\boxed{V_O^{\min} = \frac{V_S^{\min}}{1 + \frac{R_2^{\max}}{R_1^{\min}}} = \frac{15 \times 0.9}{1 + \frac{36 \times 1.05}{18 \times 0.95}} = 4.20\text{ V}}$$

Nominalmente questo partitore eroga una tensione di $5\text{ V}$, in realtà potrebbe erogare una qualsiasi tensione tra $4.20\text{ V}$ e $5.87\text{ V}$. È molto difficile che si presentino i casi estremi appena calcolati ($4.20\text{ V}$ e $5.87\text{ V}$) perché si dovrebbe presentare la situazione in cui tutti e tre i componenti del circuito si trovino contemporaneamente nel loro caso peggiore.

---

### Coefficienti di temperatura

Tutti i componenti variano in funzione della temperatura; è quindi necessario che il progettista possa prevedere questo e possa rendere il circuito efficiente anche in caso di temperature avverse.
- **Prodotti commerciali:** range $[0^\circ, 70^\circ]\text{ C}$
- **Prodotti militari:** range $[-55^\circ, +85^\circ]\text{ C}$
- **Ambienti automobilistici o aerospaziali:** temperature ancora più estreme.

Tipicamente la variazione di temperatura è misurata sperimentalmente ed ha il seguente andamento:

$$P = P_{\text{nom}} \left(1 + \alpha_1 \Delta T + \alpha_2 \Delta T^2\right)$$

La componente $\Delta T$ è la differenza tra una temperatura misurata ed una temperatura nominale assunta a $27^\circ\text{C}$: $\Delta T = T - T_{\text{nom}}$.
Questa componente è soppesata dal **coefficiente lineare $\alpha_1$** e, per i dispositivi più sofisticati, viene richiesta anche la componente quadrica $\Delta T^2$ soppesata dal **coefficiente non lineare $\alpha_2$**.
Spesso siamo interessati alla sola componente lineare con un coefficiente $\alpha_1$ che ha un'unità di misura come $\% / ^\circ\text{C}$ (ad esempio: $0.1\% / ^\circ\text{C} = 1 \cdot 10^{-3}$). In alternativa, viene utilizzata come unità di misura $\text{ppm} / ^\circ\text{C}$ (parti per milione / grado centigrado): $1000\text{ ppm} / ^\circ\text{C} = 0.1\% / ^\circ\text{C}$ ($1\text{ ppm} = 10^{-6}$).

In **Spice** per specificare il modello di un resistore che dipende dalla temperatura si utilizza la seguente sintassi:
```text
R(T) = R(TNOM) * [1 + TC1*(T - TNOM) + TC2*(T - TNOM)^2]
```
in cui:
- `TNOM` = Temperatura nominale di $27^\circ$ (può essere variata)
- `T` = Temperatura al quale viene simulato il comportamento del circuito
- `TC1` = Coefficiente di primo ordine (lineare) $\alpha_1$
- `TC2` = Coefficiente di secondo ordine (non lineare) $\alpha_2$

---

## Esempio pratico: il lettore MP3

Il lettore MP3 è un dispositivo per la riproduzione musicale dei brani: esso emana dei segnali digitali corrispondenti ai brani ad un convertitore che li converte in analogico e li trasmette ad un amplificatore che amplifica i segnali e li manda in output verso l'uscita jack a cui saranno collegate delle cuffie per l'ascolto.

Il circuito dell'MP3 è piuttosto complesso ma, volendo dare una rappresentazione estremamente semplicistica, possiamo vederlo con un opportuno **equivalente di Thévenin** in cui vi è una tensione di Thévenin $V_{TH} = 2\text{ V}$ ed una resistenza di Thévenin $R_{TH} = 32\ \Omega$.

- **Circuito (MP3 equivalente Thévenin)**: Generatore di tensione alternata $v_{th} = 2\text{ V}$ in serie con $R_{th} = 32\ \Omega$ collegato ai morsetti di uscita.

Trattando questo circuito equivalente possiamo, ad esempio, ragionare sulla potenza in uscita: se le cuffie sono un carico da $8\ \Omega$ collegato a questo modello di Thévenin, parte della potenza viene sprecata perché viene dissipata nel circuito. Dal **teorema del massimo trasferimento di potenza** sappiamo che **si ha il massimo trasferimento di potenza solo quando la resistenza di carico (quella delle cuffie in questo caso) è pari alla resistenza interna del circuito (quella di Thévenin)**.
Il massimo trasferimento di potenza si ha solo se le cuffie hanno un'impedenza pari a $32\ \Omega$, in tal caso la potenza sarà pari a $15\text{ mW}$.

Il sistema deve anche avere una determinata banda al quale lavorare: siccome deve emanare dei segnali audio, la banda che viene utilizzata per tali segnali si trova nel range $20\text{ Hz}\text{–}20\text{ kHz}$.
La distorsione armonica totale ($\text{THD}$) deve essere adeguata: avendo due cuffie non si può pretendere di alta fedeltà del suono, una $\text{THD}$ al di sotto dello $0.1\%$ risulta essere più che adeguata al caso.

Nel caso di cuffie bluetooth il circuito si "sposta" nelle cuffie: il dispositivo (ad oggi lo smartphone) manda i segnali di controllo in input alle cuffie che altro non sono che un circuito avente un convertitore digitale/analogico, un amplificatore, ecc.
Le cuffie sono dei sistemi analogici a tutti gli effetti: dal punto di vista elettronico non sono altro che degli attuatori analogici con determinata resistenza. Per questo motivo è necessario lavorare con i convertitori digitale/analogico: il segnale viene elaborato in digitale ma deve essere opportunamente convertito affinché possa essere utilizzato (udito, in questo caso). La maggior parte dell'elettronica lavora in digitale ma tratta alcuni dispositivi come i sensori, per il quale è necessario un'opportuna conversione in analogico per lavorarci. In generale, nelle regioni di interfaccia si deve lavorare in analogico.

---

## Esempio pratico: il ricevitore FM

Il ricevitore FM, ovvero una radio, può essere visto come il seguente schema a blocchi:

- **Schema a blocchi (Ricevitore FM)**:
  1. `Antenna` $\to$ `RF amplifier and filter` ($88\text{–}108\text{ MHz}$)
  2. $\to$ `Mixer` (riceve anche il segnale da `Local oscillator`, $77.3\text{–}97.3\text{ MHz}$)
  3. $\to$ `IF amplifier and filter` ($10.7\text{ MHz}$)
  4. $\to$ `FM detector`
  5. $\to$ `Audio amplifier` ($50\text{ Hz}\text{–}15\text{ kHz}$) $\to$ `Speaker`

Vi è un'antenna addetta alla ricezione dei segnali; a seguire un amplificatore che amplifica il segnale elettrico generato dall'antenna quando riceve il segnale, poiché quest'ultimo è un segnale molto debole (si tratta di una tensione nell'ordine dei $\mu\text{V}$); il segnale uscente dall'amplificatore viene ulteriormente filtrato da un filtro passa-banda per eliminare gli eventuali rumori, il segnale uscente dal filtro avrà una frequenza tra gli $88$ e i $108\text{ MHz}$.

Successivamente si "miscela" il segnale amplificato con un altro segnale proveniente da un dispositivo: **l'oscillatore locale**, che si accorda al segnale in ingresso per abbassarne la frequenza. Tipicamente, tutti i segnali miscelati vengono centrati nella frequenza $10.7\text{ MHz}$. Questa operazione è possibile grazie ad un dispositivo che prende il nome di **mixer**, un moltiplicatore che esegue la **moltiplicazione tra la sinusoide in entrata** (il segnale proveniente dall'antenna opportunamente amplificato) **e la sinusoide generata dall'oscillatore locale**.
Quando viene eseguita la moltiplicazione tra due sinusoidi il risultato che si ottiene in uscita sono altre **due sinusoidi sovrapposte: una con la frequenza pari alla somma delle frequenze dei segnali moltiplicati ed un'altra con la frequenza data dalla differenza delle frequenze dei medesimi segnali**.

Il segnale dell'oscillatore locale si accorda alla sinusoide in ingresso in modo tale che, ad esempio, se il segnale in ingresso è a frequenza $88\text{ MHz}$, il segnale dell'oscillatore sarà a $77.3\text{ MHz}$.
In questo modo avremo un segnale uscente dal moltiplicatore formato da due sinusoidi: una che avrà frequenza data dalla differenza tra le frequenze dei due segnali, quindi pari a $10.7\text{ MHz}$ ($88 - 77.3 = 10.7$), e l'altra data dalla somma dei medesimi, quindi pari a $165.3\text{ MHz}$ ($88 + 77.3 = 165.3$) sovrapposta alla prima.
Le due sinusoidi hanno delle frequenze molto differenti, ben spaziate, che possono essere ben distinte nello spettro. **Viene filtrata la sinusoide ad alta frequenza** e viene mantenuta quella centrata a frequenza più bassa, in $10.7\text{ MHz}$.

Da questo segnale a frequenza $10.7\text{ MHz}$ si deve estrarre il contenuto informativo (il suono da riprodurre). Il segnale è costituito da tre principali grandezze: Ampiezza, frequenza e fase. Da qui nascono:
- **Modulazione in ampiezza (Amplitude Modulation: AM):** è la modulazione più semplice ma quella meno performante poiché è soggetta alle condizioni atmosferiche esterne.
- **Modulazione in frequenza (Frequency Modulation: FM):** è la modulazione più utilizzata oggi; siccome la frequenza è legata al numero di volte che si passa dallo $0$, non dipende da condizioni esterne per cui non è soggetta a disturbi atmosferici; sia che il segnale sia amplificato o attenuato, questo viene comunque trasferito senza problemi.
- **Modulazione in fase**

Il messaggio viene tirato fuori dall'**FM detector** se è stata utilizzata la modulazione FM. In uscita dall'FM detector vi è il **segnale in banda base**, ovvero un segnale che si trova nella banda $0\text{–}20\text{ kHz}$. Questo segnale deve essere portato in output verso uno **speaker**, viene passato allora ad un **amplificatore** che lo amplifica e lo inoltra allo speaker.

### Come lavora il mixer

La sinusoide in ingresso, quella del segnale amplificato, avrà la seguente forma:

$$A_{RF} \sin(\omega t) = A_{RF} \sin\left[\omega_{M0} + \omega_M(t)\right] t$$

Si noti che $\omega$ è formata da una parte legata alla portante $\omega_{M0}$ ed una parte che varia $\omega_M(t)$ e che contrassegna la variazione attorno alla portante dovuta all'informazione audio che trasporta (modulando in frequenza, gli scostamenti sono comunque molto piccoli, al massimo $100\text{ kHz}$).

Il mixer esegue una moltiplicazione con la sinusoide dell'oscillatore locale che avrà la forma:

$$A_{LO} \sin(\omega_{LO} t)$$

Facendo la moltiplicazione di questi due segnali sinusoidali si ottiene un'uscita composta da altre due sinusoidi: una avente la frequenza data dalla somma delle frequenze dei segnali di partenza ("Sinusoide Somma") ed una con la frequenza data dalla differenza delle medesime ("Sinusoide differenza"):

$$A_{RF} A_{LO} \left\{ \cos\left[\left(\left(\omega_{M0} + \omega_M(t)\right) + \omega_{LO}\right) t + \varphi_1\right] + \cos\left[\left(\left(\omega_{M0} + \omega_M(t)\right) - \omega_{LO}\right) t + \varphi_2\right] \right\}$$

La sinusoide dell'oscillatore locale viene scelta accordata alla sinusoide in ingresso al mixer, nello specifico alla portante $\omega_{M0}$, in modo che **la sinusoide avente come frequenza la differenza delle frequenze venga accuratamente centrata alla frequenza $10.7\text{ MHz}$**, per cui è importante che la differenza $\omega_{M0} - \omega_{LO}$ sia pari a $10.7\text{ MHz}$, così che la sinusoide sia centrata in tale valore e si discosti da esso solo per la quantità rappresentata da $\omega_M$, che rappresenterà il messaggio modulato in frequenza.

- **Grafico (spettro in uscita dal mixer e filtraggio)**: asse $x$ frequenza, asse $y$ ampiezza. A bassa frequenza ($10.7\text{ MHz}$) è presente la componente differenza (picco centrale con bande laterali); ad alta frequenza ($(\omega_{M0} + \omega_M(t)) + \omega_{LO}$) è presente la componente somma. Una curva di risposta del filtro passa-basso (`Filtro`, linea rossa) lascia passare la banda centrata a $10.7\text{ MHz}$ e attenua la componente somma ad alta frequenza.

È necessario utilizzare il mixer perché si abbassa la frequenza di un fattore $10$ (abbassando la frequenza si riesce a lavorare con più precisione perché la sinusoide si evolverà più "lentamente") e si riesce a customizzare meglio il segnale affinché possa lavorare centrato in $10.7\text{ MHz}$.
