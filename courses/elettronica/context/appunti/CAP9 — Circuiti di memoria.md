# CAP9 — Circuiti di memoria

*(Nota: la pagina 1 del PDF è una copertina/pagina vuota con una linea orizzontale.)*

---

## Concetti basici - Tipi e architetture

La memoria del computer può essere suddivisa in due tipi:
1. memoria principale e
2. memoria di archiviazione di massa.

La memoria principale è generalmente la memoria più rapidamente accessibile da cui vengono eseguite le istruzioni nei programmi.

Inoltre è di solito una memoria ad accesso casuale (RAM, *Random Access Memory*), in cui il tempo necessario per memorizzare (scrivere) e per recuperare (leggere) informazioni è indipendente dalla posizione fisica in cui le informazioni sono memorizzate.

C'è da aggiungere anche che:
- la memoria principale è a diretto contatto con il processore;
- la memoria di massa è una memoria esterna dove vengono immagazzinati i programmi.

Una memoria è:
- **volatile** se richiede un'alimentazione elettrica per mantenere le informazioni memorizzate (in caso di alimentazione staccata viene perso tutto) $\rightarrow$ **La memoria principale è volatile**;
- **non volatile** se può conservare le informazioni senza alimentazione elettrica $\rightarrow$ **La memoria di massa è non volatile**.

Infine, una memoria può essere:
- una memoria di lettura/scrittura (R/W) o
- una memoria di solo lettura (ROM).

---

## Random Access Memory (RAM) - Classificazione: SRAM e DRAM

Le prime progettazioni di memoria erano circuiti di memoria statica (SRAM, *Static RAM*) in cui le informazioni rimangono memorizzate nella memoria finché la tensione di alimentazione è mantenuta.

La cella SRAM richiede l'equivalente di 6 transistor (4 a inverter, due al set e reset) per bit di memoria e presenta una lettura non distruttiva.

Nel circuito di memoria dinamica (DRAM), le informazioni sono memorizzate come carica su un condensatore, e i dati devono essere periodicamente aggiornati per evitare la perdita di informazioni.

D'altra parte si usa il condensatore per sfruttarne le capacità parassite, condensatore che:
- quando è acceso, la carica si scarica;
- quando è spento, la carica viene mantenuta.

Il processo di lettura dei dati dalla maggior parte delle DRAM distrugge le informazioni, e i dati devono essere reinseriti nella memoria come parte dell'operazione di lettura.

Poiché la cella SRAM occupa considerevolmente più spazio rispetto alla cella DRAM, un chip di memoria SRAM ha tipicamente solo un quarto del numero di bit di una memoria DRAM della stessa generazione tecnologica.

---

## Random Access Memory (RAM) - Static Memory (SRAM: cella-6T)

Una tipica cella di memoria statica CMOS volatile è un latch composto da due invertitori accoppiati tra loro e due transistor di accesso, `M5` e `M6` (chiamati **cella 6T**).

`M5` e `M6` vengono attivati quando la *Word Line* è selezionata (la sua tensione viene alzata a $V_{DD}$) e collegano il latch alle linee di colonna (`bit` o `b`).

Le *Bit Line* invece presentano il dato che è possibile leggere o scrivere.

Ad ogni modo le celle condividono la stessa *Bit Line*, MA hanno *Word Line* separate che però devono essere attivate contemporaneamente per abilitare `M5` e `M6`.

Una cella 6T fornisce entrambe le uscite complementari, comunemente indicate come $b$ e $\bar{b}$.

### Schema circuitale: Cella SRAM 6T

```text
          V_DD
           |
     +-----+-----+
     |           |
   [M3] PMOS   [M4] PMOS
     |           |
     +---(b)-----+---(b_bar)
     |    |      |     |
   [M1]   |    [M2]    |
   NMOS   |    NMOS    |
     |    |      |     |
    GND   |     GND    |
          |            |
   bit ---[M5]---(b)   (b_bar)---[M6]--- bit_bar (bit line)
   line    |                      |
       word line              word line
```

- **Topologia:**
  - **Invertitore sinistro:** PMOS `M3` (source a $V_{DD}$, drain al nodo interno `b`) e NMOS `M1` (drain al nodo interno `b`, source a `GND`). I gate di `M3` e `M1` sono collegati insieme al nodo `b_bar` (uscita dell'invertitore destro).
  - **Invertitore destro:** PMOS `M4` (source a $V_{DD}$, drain al nodo interno `b_bar`) e NMOS `M2` (drain al nodo interno `b_bar`, source a `GND`). I gate di `M4` e `M2` sono collegati insieme al nodo `b` (uscita dell'invertitore sinistro).
  - **Transistor di accesso:**
    - `M5` (NMOS): collega il nodo `b` alla *bit line* sinistra (`bit line`); il gate è collegato alla *word line*.
    - `M6` (NMOS): collega il nodo `b_bar` alla *bit line* destra (`bit line` complementare); il gate è collegato alla *word line*.
- **Funzionamento:** Quando `word line` $= V_{DD}$, `M5` e `M6` conducono collegando i nodi complementari $b$ e $\bar{b}$ alle rispettive *bit line* per lettura o scrittura. Quando `word line` $= 0$, `M5` e `M6` sono spenti e il latch mantiene il dato finché $V_{DD}$ è presente.

### Schema circuitale: Stadio di lettura/scrittura sulla Bit Line e Multiplexer di colonna

1. **Circuito di interfaccia Lettura/Scrittura (`Leggere` / `Scrivere`):**
   - La linea di ingresso/uscita è collegata all'ingresso di un buffer invertente (o buffer) verso l'uscita `Leggere`.
   - In scrittura (`Scrivere`), due transistor in serie tra $V_{DD}$ e `GND` (pull-up pilotato da $V_A$, pull-down pilotato da $V_B$) pilotano la *bit line* con tre possibili stati logici (`1 / 0 / Z`):
     - `1)`: $V_A = V_B = 0 \implies$ uscita alta ($V_{DD}$);
     - `0)`: $V_A = V_B = V_{DD} \implies$ uscita bassa (`0`);
     - `Z)`: $V_A = V_B$ con $V_B = 0$ (alta impedenza: entrambi i transistor di scrittura spenti, $V_A$ alto/PMOS spento e $V_B = 0$/NMOS spento, così la linea è libera per la lettura).

2. **Architettura a matrice con Multiplexer (`MUX`):**
   - Una matrice di celle (es. 3 righe × colonne $b_{n-1}, b_{n-2}, \dots, b_0$) ha le *Bit Line* verticali condivise per colonna e le *Word Line* orizzontali condivise per riga.
   - Le uscite di riga/colonna entrano in un blocco `MUX` (*Multiplexer*) controllato dal segnale di selezione `sel`, che instrada le parole selezionate (`W1`, `W2`, ...).

---

## Random Access Memory (RAM) - Memoria dinamica (DRAM: cella-1T)

La cella di memoria DRAM volatile più importante è composta da un singolo transistor NMOS, noto come **transistor di accesso**, e un **condensatore di memoria** $C_S$.

Il gate del transistor è collegato alla *Word Line*, e il suo drain è collegato alla *Bit Line*.

La *Word Line* decide se l'interruttore è acceso o spento.

Durante la lettura sulla *Bit Line*, il transistor MOS viene acceso e la carica viene condivisa tra il condensatore $C_S$ e la capacità della linea di bit; se c'è un inverter attaccato, la lettura è distruttiva.

Poiché la fase di lettura è distruttiva per le informazioni, la cella deve essere riscritta nuovamente. Inoltre, le correnti di saturazione inverse dovute ai diodi di substrato tendono a scaricare la cella, e quindi è necessaria un'operazione di **refresh** (lettura e scrittura).

- Quando la cella memorizza un `'1'`, il condensatore viene caricato a $V_{DD}$.
- Quando viene memorizzato un `'0'`, il condensatore viene scaricato a zero.

### Schema circuitale: Cella DRAM 1T1C

```text
   word line --------+--------+
                     |        | (incrocio)
                   -----      |
                  |  G  |     |
   C_S ----+------|S   D|-----+--- bit line
   (cap)   |      |  M  |
          GND      -----
```

- **Topologia:**
  - Un singolo transistor NMOS `M` (transistor di accesso).
  - **Gate (`G`)** di `M` collegato alla `word line`.
  - **Drain (`D`)** di `M` collegato alla `bit line`.
  - **Source (`S`)** di `M` collegato al terminale superiore del condensatore di memoria $C_S$; l'altro terminale di $C_S$ è collegato a massa (`GND`).
- **Funzionamento:**
  - **Scrittura:** si attiva la `word line` (accendendo `M`) e si porta la `bit line` a $V_{DD}$ (per scrivere `'1'`, caricando $C_S$) oppure a `0` (per scrivere `'0'`, scaricando $C_S$).
  - **Lettura:** si attiva la `word line`; la carica su $C_S$ si ridistribuisce con la capacità parassita della `bit line` (*charge sharing*). Poiché ciò altera la tensione su $C_S$, la lettura è **distruttiva** e richiede riscrittura immediata (oltre al *refresh* periodico contro le correnti di perdita).

---

## Read Only Memory (ROM) - MOS ROM

La memoria è composta da un array di transistor NMOS i cui gate sono collegati alle *Word Lines*, le cui sorgenti (source) sono messe a massa e i cui drenaggi (drain) sono collegati alle *Bit Line*.

Ogni linea di bit è collegata a $V_{DD}$ tramite un transistor di carico PMOS.

Un transistor NMOS esiste in una cella particolare se la cella sta memorizzando un `0`. D'ALTRA PARTE, una cella che memorizza un `1` non ha un transistor MOS.

### Schema circuitale: Matrice MOS ROM (NOR/pull-down array)

```text
        V_DD
         |
   [PMOS] [PMOS] [PMOS] [PMOS]   (transistor di carico con gate a GND, sempre accesi)
     |      |      |      |
   BL[0]  BL[1]  BL[2]  BL[3]
     |      |      |      |
WL[0] ------+---[NMOS]----+------
     |      |      |      |
    GND    GND    GND    GND
     |      |      |      |
WL[1] --[NMOS]-----+--[NMOS]-----
     |      |      |      |
WL[2] ------+--[NMOS]-----[NMOS]-
     |      |      |      |
    GND    GND    GND    GND
     |      |      |      |
WL[3] ------+------+------+------
```

- **Topologia:**
  - 4 linee di bit verticali `BL[0]`, `BL[1]`, `BL[2]`, `BL[3]`, ciascuna collegata in alto a $V_{DD}$ tramite un transistor PMOS di carico (con gate a massa).
  - 4 linee di parola orizzontali `WL[0]`, `WL[1]`, `WL[2]`, `WL[3]`.
  - Linee di massa `GND` condivise tra le righe per collegare i source degli NMOS presenti.
  - Presenza dei transistor NMOS nelle celle (esempio mostrato in figura):
    - `WL[0]`: NMOS presente su `BL[1]`.
    - `WL[1]`: NMOS presenti su `BL[0]` e `BL[2]`.
    - `WL[2]`: NMOS presenti su `BL[1]` e `BL[3]`.
    - `WL[3]`: nessun NMOS disegnato.
- **Funzionamento:**
  - Quando il transistor su `WL[0]` è acceso (selezionando `WL[0]`), la `BL[1]` va a massa e il valore letto è `0`.
  - Per quanto riguarda gli altri bit (senza transistor), la *bit line* resta tirata su a $V_{DD}$ dal PMOS di carico, quindi si leggerà `1`, anche in assenza del transistor.

---

## Read Only Memory (ROM) - Erasable Programmable ROMs (EPROM)

Una ROM cancellabile e programmabile, o **EPROM**, è una ROM che può essere cancellata e riprogrammata dall'utente.

È il tipo più versatile di memoria solo di lettura.

Il processo di cancellazione e riprogrammazione richiede tempo.

Le EPROM utilizzano un dispositivo NMOS con due gate sovrapposti noto come **transistor a gate galleggiante** (*floating-gate transistor*), del quale il gate superiore è detto **di controllo** (*control gate*) ed è accessibile esternamente.

La cella di memoria è conosciuta come **cella a gate sovrapposto** (*stacked-gate cell*).

Il gate inferiore non è elettricamente collegato ad altre parti del circuito; piuttosto, viene lasciato flottante ed è appropriatamente chiamato **"floating gate"**.

Il gate superiore, chiamato **"select gate"** (o *control gate*), funziona come il gate di un normale dispositivo MOS di miglioramento.

La carica nel floating gate può essere programmata e controllata correttamente.

Una volta programmata, la carica rimane intrappolata nel floating gate.

- In una cella **non programmata**, non esiste carica nel floating gate e il transistor funziona come il normale dispositivo NMOS nella curva `(a)`; viene memorizzato un **`"1"` logico**.
- In una cella **programmata**, la carica memorizzata nel floating gate aumenta la tensione di soglia, $V_{TN}$, come nella curva `(b)`; viene memorizzato un **`'0'` logico**.

Una volta programmato, il dispositivo a floating gate conserva le sue caratteristiche corrente-tensione ($i$-$v$) anche quando l'alimentazione è spenta.

### Schema fisico e simbolo: Transistor a Floating Gate (Stacked-Gate)

- **Struttura fisica (sezione trasversale):**
  - Substrato di tipo $p^-$ (`substrate`).
  - Due regioni $n^+$ diffuse nel substrato: `source` (a sinistra) e `drain` (a destra).
  - Sopra il canale tra source e drain si trova uno strato isolante di ossido (`oxide`) che circonda completamente il **floating gate** inferiore (elettricamente isolato).
  - Sopra l'ossido che separa i due gate si trova il **control gate** superiore, accessibile esternamente.
- **Simbolo circuitale:** simbolo NMOS standard con una barra/linea aggiuntiva tratteggiata/parallela tra il gate di controllo e il canale a rappresentare il *floating gate*.

### Grafico: Caratteristica $i_D$ – $v_{GS}$ (spostamento della tensione di soglia)

- **Assi:**
  - Asse verticale: corrente di drain $i_D$.
  - Asse orizzontale: tensione gate-source $v_{GS}$.
- **Curve:**
  - **Curva `(a)` (viola, a sinistra):** cella non programmata (stato `'1'`), tensione di soglia $V_{TN}$ bassa.
  - **Curva `(b)` (verde, a destra):** cella programmata (stato `'0'`), tensione di soglia $V_{TN}$ alta (traslata verso destra rispetto alla curva `(a)`).
  - **Linea tratteggiata verticale (`sense voltage`):** tensione di lettura $V_{GS}^*$ posizionata tra la soglia bassa della curva `(a)` e la soglia alta della curva `(b)`.
- **Interpretazione fisica:**
  - Modificare la soglia vuol dire passare da una transcaratteristica verde a una viola (o viceversa): `0` logico = alta soglia, `1` logico = bassa soglia.

### Lettura della cella a stacked-gate e celle multilivello

Per leggere una cella a *stacked-gate*, una tensione di sensibilità adeguata, $V_{GS}^*$, posizionata tra i valori di soglia bassa e alta, viene applicata al gate selezionato.

Mentre un dispositivo programmato (che sta memorizzando un `0`) **non condurrà corrente**, un dispositivo non programmato (che sta memorizzando un `1`) **condurrà in modo significativo**.

- Circuito di lettura e scrittura molto preciso.
- Memorizzando **4 soglie** si possono memorizzare **due bit** in una singola cella (*cellula*), complicando ancora di più il circuito.
- Affidabilità scarsa, tecniche di correzione necessarie.
